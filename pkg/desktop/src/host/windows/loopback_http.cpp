#include "loopback_http.hpp"

#include <windows.h>
#include <winhttp.h>
#include <cstring>
#include <cwchar>
#include <memory>
#include <new>

namespace portico {
namespace {
constexpr DWORD timeout_ms = 2000;
constexpr char expected[] = R"({"status":"ok"})";
constexpr char fixture_write[] = R"({"value":7})";
constexpr DWORD fixture_read_capacity = sizeof expected;
using HttpHandle = std::unique_ptr<void, decltype(&WinHttpCloseHandle)>;

struct RequestState {
    HANDLE event = CreateEventW(nullptr, FALSE, FALSE, nullptr);
    DWORD status = 0;
    DWORD read = 0;
    char payload[8192];
    char write_body[4096];

    ~RequestState() {
        SecureZeroMemory(write_body, sizeof write_body);
        SecureZeroMemory(payload, sizeof payload);
        if (event) CloseHandle(event);
    }

    bool await(DWORD completion, ULONGLONG deadline, HANDLE cancel) const {
        const auto now = GetTickCount64();
        const HANDLE events[] = {cancel, event};
        return now < deadline &&
            WaitForMultipleObjects(cancel ? 2 : 1, cancel ? events : events + 1, FALSE,
                static_cast<DWORD>(deadline - now)) == WAIT_OBJECT_0 + (cancel ? 1 : 0) &&
            status == completion;
    }
};

void CALLBACK on_status(HINTERNET, DWORD_PTR context, DWORD status, void*, DWORD bytes) {
    auto* state = reinterpret_cast<RequestState*>(context);
    if (!state) return;
    switch (status) {
    case WINHTTP_CALLBACK_STATUS_HANDLE_CLOSING:
        delete state;
        return;
    case WINHTTP_CALLBACK_STATUS_READ_COMPLETE:
        state->read = bytes;
        [[fallthrough]];
    case WINHTTP_CALLBACK_STATUS_SENDREQUEST_COMPLETE:
    case WINHTTP_CALLBACK_STATUS_HEADERS_AVAILABLE:
    case WINHTTP_CALLBACK_STATUS_REQUEST_ERROR:
        state->status = status;
        SetEvent(state->event);
    }
}

bool add_token(HINTERNET request, const wchar_t* token) {
    constexpr size_t max_token = 256;
    size_t length = 0;
    for (; length < max_token && token[length]; ++length) {
        if (token[length] < L'!' || token[length] > L'~') return false;
    }
    if (length == 0 || token[length]) return false;

    constexpr wchar_t prefix[] = L"X-Portico-Desktop-Token: ";
    constexpr auto prefix_length = sizeof prefix / sizeof *prefix - 1;
    wchar_t header[prefix_length + max_token + 1]{};
    std::wmemcpy(header, prefix, prefix_length);
    std::wmemcpy(header + prefix_length, token, length);
    const bool added = WinHttpAddRequestHeaders(request, header, DWORD(-1), WINHTTP_ADDREQ_FLAG_ADD_IF_NEW);
    SecureZeroMemory(header, sizeof header);
    return added;
}
} // namespace

bool forward(unsigned short port, const wchar_t* token, Operation op,
             const wchar_t* app_path, std::string_view params, std::string& output, unsigned& response_status,
             HANDLE cancel) {
    if (!port || !token) return false;
    if (cancel && WaitForSingleObject(cancel, 0) == WAIT_OBJECT_0) return false;
    const wchar_t* method = L"GET";
    const wchar_t* path = L"/api/health";
    switch (op) {
    case Operation::read: break;
    case Operation::write: method = L"POST"; break;
    case Operation::redirect: path = L"/api/redirect"; break;
    case Operation::slow: path = L"/api/slow"; break;
    case Operation::app_post: method = L"POST"; path = app_path; break;
    default: return false;
    }
    if (!path) return false;
    const bool app = op == Operation::app_post;
    const std::string_view body = app ? params : op == Operation::write ? fixture_write : "";

    const HttpHandle session{WinHttpOpen(L"Portico Desktop", WINHTTP_ACCESS_TYPE_NO_PROXY,
        WINHTTP_NO_PROXY_NAME, WINHTTP_NO_PROXY_BYPASS, WINHTTP_FLAG_ASYNC), WinHttpCloseHandle};
    const DWORD budget = op == Operation::slow || app ? 10000 : timeout_ms;
    if (!session || !WinHttpSetTimeouts(session.get(), timeout_ms, timeout_ms, timeout_ms, budget)) return false;
    const HttpHandle connection{WinHttpConnect(session.get(), L"127.0.0.1", port, 0), WinHttpCloseHandle};
    if (!connection) return false;
    const HttpHandle request{WinHttpOpenRequest(connection.get(), method, path, nullptr,
        WINHTTP_NO_REFERER, WINHTTP_DEFAULT_ACCEPT_TYPES, 0), WinHttpCloseHandle};
    if (!request) return false;

    DWORD disabled = WINHTTP_DISABLE_REDIRECTS | WINHTTP_DISABLE_COOKIES |
        WINHTTP_DISABLE_AUTHENTICATION | WINHTTP_DISABLE_KEEP_ALIVE;
    const bool write = app || op == Operation::write;
    if (!WinHttpSetOption(request.get(), WINHTTP_OPTION_DISABLE_FEATURE, &disabled, sizeof disabled) ||
        !add_token(request.get(), token) || (write && !WinHttpAddRequestHeaders(request.get(),
            L"Content-Type: application/json", DWORD(-1), WINHTTP_ADDREQ_FLAG_ADD_IF_NEW))) return false;

    // WinHTTP may still touch request buffers after a timeout. HANDLE_CLOSING
    // releases them once WinHTTP has finished with this request.
    auto owned = std::unique_ptr<RequestState>{new (std::nothrow) RequestState};
    if (!owned || !owned->event || WinHttpSetStatusCallback(request.get(), on_status,
            WINHTTP_CALLBACK_FLAG_ALL_COMPLETIONS | WINHTTP_CALLBACK_FLAG_HANDLES, 0) ==
            WINHTTP_INVALID_STATUS_CALLBACK) return false;
    auto context = reinterpret_cast<DWORD_PTR>(owned.get());
    if (!WinHttpSetOption(request.get(), WINHTTP_OPTION_CONTEXT_VALUE, &context, sizeof context)) return false;
    auto& state = *owned.release();

    const auto deadline = GetTickCount64() + budget;
    if (body.size() > sizeof state.write_body) return false;
    const DWORD bytes = static_cast<DWORD>(body.size());
    if (bytes) std::memcpy(state.write_body, body.data(), bytes);
    if (!WinHttpSendRequest(request.get(), WINHTTP_NO_ADDITIONAL_HEADERS, 0,
            write ? state.write_body : nullptr, bytes, bytes, context) ||
        !state.await(WINHTTP_CALLBACK_STATUS_SENDREQUEST_COMPLETE, deadline, cancel) ||
        !WinHttpReceiveResponse(request.get(), nullptr) ||
        !state.await(WINHTTP_CALLBACK_STATUS_HEADERS_AVAILABLE, deadline, cancel)) return false;

    DWORD status = 0, size = sizeof status;
    if (!WinHttpQueryHeaders(request.get(), WINHTTP_QUERY_STATUS_CODE | WINHTTP_QUERY_FLAG_NUMBER,
            WINHTTP_HEADER_NAME_BY_INDEX, &status, &size, WINHTTP_NO_HEADER_INDEX)) return false;
    if (op == Operation::redirect) return status == HTTP_STATUS_REDIRECT_METHOD;
    if (app) {
        response_status = status;
        if (status < 200 || status >= 300) return false;
        constexpr size_t max_output = 512 * 1024;
        while (true) {
            if (!WinHttpReadData(request.get(), state.payload, sizeof state.payload, nullptr) ||
                !state.await(WINHTTP_CALLBACK_STATUS_READ_COMPLETE, deadline, cancel)) return false;
            if (!state.read) return !output.empty();
            if (state.read > max_output - output.size()) return false;
            output.append(state.payload, state.read);
        }
    }
    if (status != HTTP_STATUS_OK) return false;

    DWORD used = 0;
    while (used < fixture_read_capacity) {
        if (!WinHttpReadData(request.get(), state.payload + used, fixture_read_capacity - used, nullptr) ||
            !state.await(WINHTTP_CALLBACK_STATUS_READ_COMPLETE, deadline, cancel)) return false;
        if (state.read == 0)
            return used == sizeof expected - 1 && std::memcmp(state.payload, expected, used) == 0;
        used += state.read;
    }
    return false;
}
} // namespace portico
