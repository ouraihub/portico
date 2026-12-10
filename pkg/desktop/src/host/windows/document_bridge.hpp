#pragma once
#include "loopback_http.hpp"
#include <windows.h>
#include <WebView2.h>
#include <bcrypt.h>
#include <array>
#include <cstdint>
#include <winhttp.h>
#include <atomic>
#include <cwchar>
#include <cstdio>
#include <optional>
#include <thread>
#include <string_view>

namespace portico {
// Matches host/windows/bridge.zig. Keep JSON transport and UTF-8 bounded even
// when WebView2 has escaped every byte of the inner request string.
struct HttpOperation { const char* method; const wchar_t* path; };
struct BridgeDispatch {
    std::uint8_t id[6 * 128 + 2];
    std::uint8_t text[4096];
    std::uint16_t text_len;
    std::uint16_t id_len;
    std::uint8_t outcome;
    const wchar_t* path;
};
extern "C" void portico_bridge_parse(const char*, size_t, const HttpOperation*, size_t, BridgeDispatch*);
extern "C" int portico_bridge_operation(const BridgeDispatch*, bool);
struct NativeResult { char* data; size_t size; };
extern "C" int portico_bridge_native(const BridgeDispatch*, HWND, std::uint32_t, NativeResult*);
extern "C" void portico_bridge_free_result(char*, size_t);
extern "C" bool portico_window_accepts_bridge(HWND);
extern "C" bool portico_bridge_unknown(const BridgeDispatch*);
extern "C" size_t portico_bridge_response(const BridgeDispatch*, int, char*, size_t);
extern "C" size_t portico_bridge_capabilities(const BridgeDispatch*, std::uint32_t, char*, size_t);
extern "C" bool portico_bridge_valid_result(const char*, size_t);
extern "C" bool portico_bridge_document_path(const wchar_t*, size_t);

// STA owns document state. The worker only uses immutable native request data.
class DocumentBridge {
    struct Job { BridgeDispatch request; unsigned generation; };
    static constexpr size_t queue_capacity = 32;
    std::array<std::optional<BridgeDispatch>, queue_capacity> pending;
    size_t pending_count = 0;
    unsigned pending_generation = 0;
    unsigned generation = 0;
    wchar_t document[33]{};
    unsigned short port = 0;
    unsigned short observer_port = 0;
    const wchar_t* credential = nullptr;
    const HttpOperation* operations = nullptr;
    const wchar_t* const* documents = nullptr;
    size_t document_count = 0;
    size_t operation_count = 0;
    std::uint32_t grants = 0;
    bool window_allowed = false;
    std::optional<Job> active;
    std::thread worker;
    std::atomic_bool finished{false};
    HANDLE cancel = nullptr;
    bool request_canceled = false;
    const BridgeDispatch* native_request = nullptr;
    unsigned native_generation = 0;
    bool native_canceled = false;
    bool close_requested = false;
    unsigned successful_stale_jobs = 0;
    unsigned closing_jobs_dropped = 0;
    bool result = false;
    std::string output;
    unsigned response_status = 0;

    void receiveJson(const wchar_t* frame) {
        if (pending_count == pending.size()) return;
        auto& next = pending[pending_count++].emplace();
        pending_generation = generation;
        constexpr int max_outer = 6 * (16 * 1024) + 64;
        const auto length = wcsnlen(frame, max_outer + 1);
        char utf8[max_outer];
        const int size = length <= max_outer ? WideCharToMultiByte(CP_UTF8, WC_ERR_INVALID_CHARS,
            frame, static_cast<int>(length), utf8, sizeof utf8, nullptr, nullptr) : 0;
        portico_bridge_parse(utf8, size, operations, operation_count, &next);
        if (portico_bridge_unknown(&next)) ++unknown;
    }

    // SDK-generated correlation IDs are canonical decimal strings.
    void cancelRequest(const wchar_t* encoded) {
        const auto len = wcsnlen(encoded, 19);
        if (len < 2 || len > 17 || encoded[len - 1] != L'"') return;
        for (size_t i = 0; i < len - 1; ++i)
            if (encoded[i] < L'0' || encoded[i] > L'9') return;
        const auto matches = [&](const BridgeDispatch& item) {
            if (item.id_len != len + 1 || item.id[0] != '"' || item.id[len] != '"') return false;
            for (size_t i = 0; i < len - 1; ++i)
                if (item.id[i + 1] != encoded[i]) return false;
            return true;
        };
        for (size_t i = 0; i < pending_count; ++i) {
            auto& item = pending[i];
            if (!item || !matches(*item)) continue;
            if (item->text_len) SecureZeroMemory(item->text, item->text_len);
            item.reset();
        }
        if (native_request && native_generation == generation && matches(*native_request))
            native_canceled = true;
        if (active && active->generation == generation && matches(active->request)) {
            request_canceled = true;
            SetEvent(cancel);
        }
    }

    static bool trustedOrigin(const wchar_t* source, unsigned short port) {
        URL_COMPONENTS uri{};
        uri.dwStructSize = sizeof uri;
        uri.dwHostNameLength = 1;
        if (!source || !WinHttpCrackUrl(source, 0, 0, &uri)) return false;
        constexpr wchar_t loopback[] = L"127.0.0.1";
        return uri.nScheme == INTERNET_SCHEME_HTTP && uri.nPort == port &&
            uri.dwHostNameLength == 9 && std::wmemcmp(uri.lpszHostName, loopback, 9) == 0;
    }

public:
    unsigned stale = 0, unknown = 0, navigation = 0, popup = 0;
    void configure(unsigned short actual_port, const wchar_t* token, unsigned short observer,
                   std::uint32_t grant_mask, bool window_grant, const HttpOperation* table, size_t count,
                   const wchar_t* const* paths, size_t path_count) {
        port = actual_port;
        observer_port = observer;
        credential = token;
        window_allowed = window_grant;
        grants = grant_mask;
        operations = table;
        operation_count = count;
        documents = paths;
        document_count = path_count;
    }
    bool enabled() const { return credential != nullptr; }
    bool beforeClose(ICoreWebView2* view) const {
        return window_allowed && document[0] && SUCCEEDED(event(view, L"window.beforeClose", L"null"));
    }
    HRESULT windowEvents(ICoreWebView2* view, RECT rect, bool focused, bool resized, bool focus_changed) const {
        if (!window_allowed) return S_OK;
        if (resized) {
            wchar_t payload[64];
            if (std::swprintf(payload, std::size(payload), L"{\"width\":%ld,\"height\":%ld}",
                rect.right - rect.left, rect.bottom - rect.top) < 0) return E_FAIL;
            if (FAILED(event(view, L"window.resized", payload))) return E_FAIL;
        }
        return focus_changed ? event(view, L"window.focused", focused ? L"true" : L"false") : S_OK;
    }
    bool allowsDocument(const wchar_t* source, const wchar_t* entry) const {
        if (!trustedOrigin(source, port)) return false;
        if (std::wcscmp(source, entry) == 0) return true;
        if (!document_count) return false;
        URL_COMPONENTS uri{};
        uri.dwStructSize = sizeof uri;
        uri.dwUrlPathLength = 1;
        uri.dwExtraInfoLength = 1;
        if (!WinHttpCrackUrl(source, 0, 0, &uri) || uri.dwExtraInfoLength ||
            !portico_bridge_document_path(uri.lpszUrlPath, uri.dwUrlPathLength))
            return false;
        for (size_t i = 0; i < document_count; ++i) {
            const auto path = documents[i];
            const auto len = std::wcslen(path);
            if (len > 2 && path[len - 1] == L'*') {
                if (uri.dwUrlPathLength >= len && std::wmemcmp(path, uri.lpszUrlPath, len - 1) == 0) return true;
            } else if (len == uri.dwUrlPathLength && std::wmemcmp(path, uri.lpszUrlPath, len) == 0) return true;
        }
        return false;
    }
    bool allowsResource(const wchar_t* source) const { return trustedOrigin(source, port); }
    void invalidate() {
        document[0] = 0;
        ++generation;
        // The observer fixture deliberately lets its held response complete after navigation.
        if (cancel && (!observer_port || active->request.path)) SetEvent(cancel);
        for (size_t i = 0; i < pending_count; ++i) {
            auto& item = pending[i];
            if (item && item->text_len) SecureZeroMemory(item->text, item->text_len);
            item.reset();
        }
        pending_count = 0;
    }
    HRESULT event(ICoreWebView2* view, const wchar_t* name, const wchar_t* payload) const {
        if (!document[0]) return S_OK;
        wchar_t message[256];
        if (std::swprintf(message, std::size(message),
            L"{\"document\":\"%ls\",\"event\":\"%ls\",\"payload\":%ls}", document, name, payload) < 0) return E_FAIL;
        return view->PostWebMessageAsJson(message);
    }
    HRESULT publish(ICoreWebView2* view) {
        unsigned char bytes[16];
        if (BCryptGenRandom(nullptr, bytes, sizeof bytes, BCRYPT_USE_SYSTEM_PREFERRED_RNG) < 0)
            return E_FAIL;
        constexpr wchar_t hex[] = L"0123456789abcdef";
        wchar_t envelope[43] = L"doc:";
        for (unsigned i = 0; i < sizeof bytes; ++i) {
            document[2*i] = hex[bytes[i] >> 4];
            document[2*i+1] = hex[bytes[i] & 15];
        }
        std::wmemcpy(envelope + 4, document, 33);
        if (observer_port && std::swprintf(envelope + 36, 7, L":%u",
                                         static_cast<unsigned>(observer_port)) < 0) return E_FAIL;
        return view->PostWebMessageAsString(envelope);
    }
    HRESULT receive(ICoreWebView2WebMessageReceivedEventArgs* args) {
        if (!document[0] || close_requested) return S_OK;
        LPWSTR source = nullptr;
        // Same-document SPA routing can change the URI, but cannot acquire a new grant.
        const bool trusted = SUCCEEDED(args->get_Source(&source)) && trustedOrigin(source, port);
        CoTaskMemFree(source);
        if (!trusted) return S_OK;
        // The JSON view preserves embedded NULs and separates string messages
        // from objects. Authenticate the grant before invoking the parser.
        LPWSTR json = nullptr;
        if (FAILED(args->get_WebMessageAsJson(&json)) || !json) {
            CoTaskMemFree(json);
            return S_OK;
        }
        const auto length = wcsnlen(json, 44);
        if (length >= 35 && json[0] == L'"' && json[33] == L':') {
            if (std::wmemcmp(json + 1, document, 32) != 0) ++stale;
            else if (std::wcsncmp(json + 33, L":json:", 6) == 0) receiveJson(json);
            else if (std::wcsncmp(json + 33, L":cancel:", 8) == 0) cancelRequest(json + 41);
        }
        CoTaskMemFree(json);
        return S_OK;
    }
    HRESULT reply(ICoreWebView2* view, const BridgeDispatch& item, int status) const {
        char json[sizeof(BridgeDispatch::id) + 512];
        const auto size = status == 10 ? portico_bridge_capabilities(&item, grants, json, sizeof json) :
            portico_bridge_response(&item, status, json, sizeof json);
        wchar_t wide[sizeof json + 1];
        const int length = MultiByteToWideChar(CP_UTF8, MB_ERR_INVALID_CHARS,
            json, static_cast<int>(size), wide, sizeof json);
        if (!length) return E_FAIL;
        wide[length] = 0;
        return view->PostWebMessageAsJson(wide);
    }

    HRESULT replyResult(ICoreWebView2* view, const BridgeDispatch& item, std::string_view value) const {
        try {
            std::string json = "{\"id\":";
            json.append(reinterpret_cast<const char*>(item.id), item.id_len);
            json += ",\"ok\":true,\"result\":";
            json += value;
            json += '}';
            const auto bytes = static_cast<int>(json.size());
            const auto length = MultiByteToWideChar(CP_UTF8, MB_ERR_INVALID_CHARS, json.data(), bytes, nullptr, 0);
            if (!length) return reply(view, item, 2);
            std::wstring wide(length, L'\0');
            if (!MultiByteToWideChar(CP_UTF8, MB_ERR_INVALID_CHARS, json.data(), bytes, wide.data(), length))
                return reply(view, item, 2);
            return view->PostWebMessageAsJson(wide.c_str());
        } catch (const std::bad_alloc&) { return reply(view, item, 2); }
    }

    HRESULT update(ICoreWebView2* view, HWND hwnd) {
        if (close_requested || native_request) return S_OK;
        if (active && finished.load(std::memory_order_acquire)) {
            worker.join();
            const auto job = *active;
            if (cancel) { CloseHandle(cancel); cancel = nullptr; }
            active.reset();
            if (!request_canceled && job.generation == generation && document[0]) {
                const auto hr = result && job.request.path ? replyResult(view, job.request, output) :
                    reply(view, job.request, result ? 0 : response_status == 400 ? 7 :
                          response_status == 429 ? 8 : response_status == 401 ? 9 :
                          response_status == 403 ? 4 : 2);
                if (FAILED(hr)) return hr;
            } else if (!request_canceled && result) {
                ++successful_stale_jobs;
            }
            if (request_canceled && observer_port) {
                std::fputs("bridge_request_canceled\n", stderr);
                std::fflush(stderr);
            }
            if (!output.empty()) SecureZeroMemory(output.data(), output.size());
            output.clear();
        }
        if (!pending_count || pending_generation != generation || !document[0]) return S_OK;
        const bool stale_worker = active && active->generation != generation;
        // ponytail: one loopback worker; reject overlapping work instead of starting more threads.
        const auto count = pending_count;
        size_t retained = 0;
        for (size_t i = 0; i < count; ++i) {
            if (!pending[i]) continue;
            auto& queued = *pending[i];
            const int op = portico_bridge_operation(&queued, observer_port != 0);
            if (op >= 0 && stale_worker) continue;
            auto item = queued;
            if (queued.text_len) SecureZeroMemory(queued.text, queued.text_len);
            pending[i].reset();
            int status = 3;
            if (op < 0) {
                // A modal Windows dialog can pump navigation and cancellation callbacks.
                // Neither may invalidate the request currently on this stack.
                struct OwnedResult : NativeResult {
                    ~OwnedResult() { if (data) portico_bridge_free_result(data, size); }
                } native{{nullptr, 0}};
                native_request = &item;
                native_generation = generation;
                native_canceled = false;
                status = portico_bridge_native(&item, hwnd, grants, &native);
                native_request = nullptr;
                if (item.text_len) SecureZeroMemory(item.text, item.text_len);
                if (native_generation != generation || !portico_window_accepts_bridge(hwnd)) return S_OK;
                if (native_canceled) continue;
                const auto hr = native.data ? replyResult(view, item, {native.data, native.size}) : reply(view, item, status);
                if (FAILED(hr)) return hr;
                if (status == 6) {
                    close_requested = true;
                    return S_OK;
                }
                continue;
            }
            if (!active) {
                finished.store(false, std::memory_order_relaxed);
                try {
                    cancel = CreateEventW(nullptr, TRUE, FALSE, nullptr);
                    if (!cancel) return E_FAIL;
                    request_canceled = false;
                    active = Job{item, generation};
                    response_status = 0;
                    worker = std::thread([this, op] {
                        auto& request = active->request;
                        try {
                            result = forward(port, credential, static_cast<Operation>(op), request.path,
                                {reinterpret_cast<const char*>(request.text), request.text_len}, output, response_status, cancel);
                            if (result && request.path)
                                result = portico_bridge_valid_result(output.data(), output.size());
                        } catch (const std::bad_alloc&) { result = false; }
                        if (request.text_len) SecureZeroMemory(request.text, request.text_len);
                        finished.store(true, std::memory_order_release);
                    });
                    if (item.text_len) SecureZeroMemory(item.text, item.text_len);
                    continue;
                } catch (const std::system_error&) {
                    if (cancel) { CloseHandle(cancel); cancel = nullptr; }
                    active.reset();
                    status = 2;
                }
            }
            if (item.text_len) SecureZeroMemory(item.text, item.text_len);
            const auto hr = reply(view, item, status);
            if (FAILED(hr)) return hr;
        }
        for (size_t i = 0; i < pending_count; ++i) {
            auto& item = pending[i];
            if (!item) continue;
            if (retained != i) {
                pending[retained] = *item;
                if (item->text_len) SecureZeroMemory(item->text, item->text_len);
                item.reset();
            }
            ++retained;
        }
        pending_count = retained;
        return S_OK;
    }
    void stop() {
        invalidate();
        if (worker.joinable()) {
            if (observer_port) {
                std::fprintf(stderr, "bridge_closing_in_flight\n");
                std::fflush(stderr);
            }
            worker.join();
            if (cancel) { CloseHandle(cancel); cancel = nullptr; }
            active.reset();
            ++closing_jobs_dropped;
            if (!output.empty()) SecureZeroMemory(output.data(), output.size());
            output.clear();
        }
        if (observer_port) {
            std::fprintf(stderr, "bridge_rejected(stale/unknown/navigation/popup)=%u/%u/%u/%u\n",
                         stale, unknown, navigation, popup);
            std::fprintf(stderr, "bridge_successful_stale_jobs_dropped=%u\n", successful_stale_jobs);
            std::fprintf(stderr, "bridge_closing_jobs_dropped=%u\n", closing_jobs_dropped);
            std::fflush(stderr);
        }
    }
};
}
