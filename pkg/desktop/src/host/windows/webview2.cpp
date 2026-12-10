#include "webview2_events.hpp"
#include "document_bridge.hpp"
#include <memory>
#include <cwchar>

namespace {
constexpr int waiting = 0, ready = 1, failed = 2;
using Create = decltype(&CreateCoreWebView2EnvironmentWithOptions);
using Version = decltype(&GetAvailableCoreWebView2BrowserVersionString);

struct View {
    HWND hwnd;
    ICoreWebView2Controller* controller = nullptr;
    ICoreWebView2* web = nullptr;
    ICoreWebView2Environment* environment = nullptr;
    ICoreWebView2_22* resource_filter = nullptr;
    ICoreWebView2WebResourceResponse* denied_resource = nullptr;
    EventRegistrationToken resource_requested{};
    bool resource_subscribed = false;
    int status = waiting;
    enum class Phase { starting, loaded, closing } phase = Phase::starting;
    const wchar_t* startup; // Zig keeps the buffer alive until close on the STA.
    bool embedded;
    UINT64 navigation_id = 0;
    bool initial_navigation = false;
    RECT last{};
    RECT reported_bounds{};
    bool reported_focus = false, report_initial = true;
    EventRegistrationToken navigation{}, frame{}, completed{}, popup{}, process{}, close{};
    unsigned subscribed = 0;
    portico::DocumentBridge bridge;
    EventRegistrationToken message{};
    bool message_subscribed = false;

    void request_close() const { PostMessageW(hwnd, WM_CLOSE, 0, 0); }
    HRESULT fail(HRESULT hr) {
        if (phase == Phase::closing) return hr;
        status = failed;
        request_close();
        return hr;
    }
    HRESULT resize() {
        if (!controller) return S_OK;
        RECT rect{};
        if (!GetClientRect(hwnd, &rect)) return E_FAIL;
        if (EqualRect(&rect, &last)) return S_OK;
        last = rect;
        return controller->put_Bounds(rect);
    }
    HRESULT windowEvents() {
        const auto focused = GetForegroundWindow() == hwnd;
        const auto hr = bridge.windowEvents(web, last, focused,
            report_initial || !EqualRect(&last, &reported_bounds), report_initial || reported_focus != focused);
        reported_bounds = last;
        reported_focus = focused;
        report_initial = false;
        return hr;
    }
    bool stop() {
        phase = Phase::closing;
        bool ok = true;
        if (message_subscribed) ok &= SUCCEEDED(web->remove_WebMessageReceived(message));
        bridge.stop();
        if (subscribed >= 6) ok &= SUCCEEDED(web->remove_WindowCloseRequested(close));
        if (subscribed >= 5) ok &= SUCCEEDED(web->remove_ProcessFailed(process));
        if (subscribed >= 4) ok &= SUCCEEDED(web->remove_NewWindowRequested(popup));
        if (subscribed >= 3) ok &= SUCCEEDED(web->remove_NavigationCompleted(completed));
        if (subscribed >= 2) ok &= SUCCEEDED(web->remove_FrameNavigationStarting(frame));
        if (subscribed >= 1) ok &= SUCCEEDED(web->remove_NavigationStarting(navigation));
        if (resource_subscribed)
            ok &= SUCCEEDED(web->remove_WebResourceRequested(resource_requested));
        if (controller) ok &= SUCCEEDED(controller->Close());
        if (web) web->Release();
        if (controller) controller->Release();
        if (resource_filter) resource_filter->Release();
        if (denied_resource) denied_resource->Release();
        if (environment) environment->Release();
        return ok;
    }
};

// Destination policy only. This event cannot authenticate a sending document.
HRESULT installResourcePolicy(const std::shared_ptr<View>& view) {
    auto* web = view->web;
    HRESULT hr = web->QueryInterface(IID_ICoreWebView2_22,
        reinterpret_cast<void**>(&view->resource_filter));
    if (FAILED(hr)) return hr;
    hr = view->environment->CreateWebResourceResponse(nullptr, 403, L"Forbidden",
        L"Cache-Control: no-store\r\nContent-Length: 0", &view->denied_resource);
    if (FAILED(hr) || !view->denied_resource) return FAILED(hr) ? hr : E_POINTER;
    const std::weak_ptr<View> weak = view;
    using Handler = ICoreWebView2WebResourceRequestedEventHandler;
    using Args = ICoreWebView2WebResourceRequestedEventArgs;
    hr = portico::register_callback<Handler, ICoreWebView2*, Args*>(
        IID_ICoreWebView2WebResourceRequestedEventHandler, [weak](auto*, Args* args) {
            const auto host = weak.lock();
            if (!host) return E_ABORT;
            ICoreWebView2WebResourceRequest* request = nullptr;
            LPWSTR uri = nullptr;
            if (SUCCEEDED(args->get_Request(&request)) && request) {
                if (FAILED(request->get_Uri(&uri))) { CoTaskMemFree(uri); uri = nullptr; }
                request->Release();
            }
            const bool allowed = host->phase != View::Phase::closing &&
                host->bridge.allowsResource(uri);
            CoTaskMemFree(uri);
            return allowed ? S_OK : args->put_Response(host->denied_resource);
        }, [&](auto* cb) { return web->add_WebResourceRequested(cb, &view->resource_requested); });
    if (FAILED(hr)) return hr;
    view->resource_subscribed = true;
    return view->resource_filter->AddWebResourceRequestedFilterWithRequestSourceKinds(
        L"*", COREWEBVIEW2_WEB_RESOURCE_CONTEXT_ALL,
        COREWEBVIEW2_WEB_RESOURCE_REQUEST_SOURCE_KINDS_ALL);
}

HRESULT attach(const std::shared_ptr<View>& view, ICoreWebView2Controller* controller) {
    view->controller = controller;
    controller->AddRef();
    HRESULT hr = controller->get_CoreWebView2(&view->web);
    if (FAILED(hr) || !view->web) return FAILED(hr) ? hr : E_POINTER;
    auto* web = view->web;
    if (!view->embedded && FAILED(hr = installResourcePolicy(view))) return hr;
    ICoreWebView2Settings* settings = nullptr;
    hr = web->get_Settings(&settings);
    if (FAILED(hr) || !settings) return FAILED(hr) ? hr : E_POINTER;
    const bool configured = SUCCEEDED(settings->put_AreHostObjectsAllowed(FALSE)) &&
        SUCCEEDED(settings->put_IsScriptEnabled(!view->embedded)) &&
        SUCCEEDED(settings->put_IsWebMessageEnabled(view->bridge.enabled())) &&
        SUCCEEDED(settings->put_AreDevToolsEnabled(FALSE)) &&
        SUCCEEDED(settings->put_IsStatusBarEnabled(FALSE)) &&
        SUCCEEDED(settings->put_IsZoomControlEnabled(FALSE));
    settings->Release();
    if (!configured) return E_FAIL;
    const std::weak_ptr<View> weak = view;

    using Nav = ICoreWebView2NavigationStartingEventHandler;
    using NavArgs = ICoreWebView2NavigationStartingEventArgs;
    hr = portico::register_callback<Nav, ICoreWebView2*, NavArgs*>(
        IID_ICoreWebView2NavigationStartingEventHandler, [weak](auto*, NavArgs* args) {
            const auto host = weak.lock();
            if (!host || host->phase == View::Phase::closing ||
                (host->embedded && host->initial_navigation))
                return args->put_Cancel(TRUE);
            LPWSTR uri = nullptr;
            // Full navigation uses the app document policy; redirects are never followed.
            BOOL redirected = TRUE;
            if (FAILED(args->get_IsRedirected(&redirected)) || redirected) return args->put_Cancel(TRUE);
            const bool allowed = SUCCEEDED(args->get_Uri(&uri)) && uri && (host->embedded
                ? std::wcsncmp(uri, L"data:text/html;", 15) == 0
                : host->bridge.allowsDocument(uri, host->startup));
            CoTaskMemFree(uri);
            if (!allowed) {
                ++host->bridge.navigation;
                return args->put_Cancel(TRUE);
            }
            if (FAILED(args->get_NavigationId(&host->navigation_id)))
                return args->put_Cancel(TRUE);
            host->bridge.invalidate();
            host->phase = View::Phase::starting;
            host->initial_navigation = true;
            return S_OK;
        }, [&](auto* cb) { return web->add_NavigationStarting(cb, &view->navigation); });
    if (FAILED(hr)) return hr;
    ++view->subscribed;
    hr = portico::register_callback<Nav, ICoreWebView2*, NavArgs*>(
        IID_ICoreWebView2NavigationStartingEventHandler,
        [](auto*, NavArgs* args) { return args->put_Cancel(TRUE); },
        [&](auto* cb) { return web->add_FrameNavigationStarting(cb, &view->frame); });
    if (FAILED(hr)) return hr;
    ++view->subscribed;

    using Completed = ICoreWebView2NavigationCompletedEventHandler;
    using CompletedArgs = ICoreWebView2NavigationCompletedEventArgs;
    hr = portico::register_callback<Completed, ICoreWebView2*, CompletedArgs*>(
        IID_ICoreWebView2NavigationCompletedEventHandler, [weak](auto*, CompletedArgs* args) {
            const auto host = weak.lock();
            if (!host || host->phase != View::Phase::starting || !host->initial_navigation)
                return S_OK;
            UINT64 id = 0;
            if (FAILED(args->get_NavigationId(&id)) || id != host->navigation_id) return S_OK;
            BOOL success = FALSE;
            if (FAILED(args->get_IsSuccess(&success)) || !success) return host->fail(E_FAIL);
            host->phase = View::Phase::loaded;
            host->status = ready;
            host->report_initial = true;
            if (host->bridge.enabled()) {
                LPWSTR source = nullptr;
                const bool trusted = SUCCEEDED(host->web->get_Source(&source)) &&
                    host->bridge.allowsDocument(source, host->startup);
                CoTaskMemFree(source);
                if (!trusted || FAILED(host->bridge.publish(host->web))) return host->fail(E_FAIL);
            }
            return S_OK;
        }, [&](auto* cb) { return web->add_NavigationCompleted(cb, &view->completed); });
    if (FAILED(hr)) return hr;
    ++view->subscribed;

    using Popup = ICoreWebView2NewWindowRequestedEventHandler;
    using PopupArgs = ICoreWebView2NewWindowRequestedEventArgs;
    hr = portico::register_callback<Popup, ICoreWebView2*, PopupArgs*>(
        IID_ICoreWebView2NewWindowRequestedEventHandler,
        [weak](auto*, PopupArgs* args) {
            if (const auto host = weak.lock()) ++host->bridge.popup;
            return args->put_Handled(TRUE);
        },
        [&](auto* cb) { return web->add_NewWindowRequested(cb, &view->popup); });
    if (FAILED(hr)) return hr;
    ++view->subscribed;

    using Process = ICoreWebView2ProcessFailedEventHandler;
    hr = portico::register_callback<Process, ICoreWebView2*, ICoreWebView2ProcessFailedEventArgs*>(
        IID_ICoreWebView2ProcessFailedEventHandler, [weak](auto*, auto*) {
            if (const auto host = weak.lock()) host->fail(E_FAIL);
            return S_OK;
        }, [&](auto* cb) { return web->add_ProcessFailed(cb, &view->process); });
    if (FAILED(hr)) return hr;
    ++view->subscribed;

    using Close = ICoreWebView2WindowCloseRequestedEventHandler;
    hr = portico::register_callback<Close, ICoreWebView2*, IUnknown*>(
        IID_ICoreWebView2WindowCloseRequestedEventHandler, [weak](auto*, auto*) {
            if (const auto host = weak.lock(); host && host->phase != View::Phase::closing)
                host->request_close();
            return S_OK;
        }, [&](auto* cb) { return web->add_WindowCloseRequested(cb, &view->close); });
    if (FAILED(hr)) return hr;
    ++view->subscribed;

    if (view->bridge.enabled()) {
        using Handler = ICoreWebView2WebMessageReceivedEventHandler;
        using Args = ICoreWebView2WebMessageReceivedEventArgs;
        hr = portico::register_callback<Handler, ICoreWebView2*, Args*>(
            IID_ICoreWebView2WebMessageReceivedEventHandler, [weak](auto* sender, Args* args) {
                const auto host = weak.lock();
                if (!host || host->phase != View::Phase::loaded || sender != host->web ||
                    !portico::portico_window_accepts_bridge(host->hwnd))
                    return S_OK;
                return host->bridge.receive(args);
            }, [&](auto* cb) { return web->add_WebMessageReceived(cb, &view->message); });
        if (FAILED(hr)) return hr;
        view->message_subscribed = true;
    }

    if (FAILED(hr = view->resize())) return hr;
    if (FAILED(hr = controller->put_IsVisible(TRUE))) return hr;
    return view->embedded ? web->NavigateToString(view->startup) : web->Navigate(view->startup);
}

HMODULE loader() {
    // Process lifetime: WebView2 can release async completion handlers after close.
    static const auto module = LoadLibraryExW(L"WebView2Loader.dll", nullptr,
                                             LOAD_LIBRARY_SEARCH_APPLICATION_DIR);
    return module;
}
}

extern "C" int portico_webview_probe(wchar_t* buffer, size_t capacity) {
    const auto dll = loader();
    const auto version = dll ? reinterpret_cast<Version>(
        GetProcAddress(dll, "GetAvailableCoreWebView2BrowserVersionString")) : nullptr;
    if (!version) return 2;
    LPWSTR value = nullptr;
    const HRESULT hr = version(nullptr, &value);
    const size_t size = value ? std::wcslen(value) : 0;
    // Official discovery can return an Edge preview channel when Runtime is absent.
    const bool evergreen = SUCCEEDED(hr) && size && std::wcsspn(value, L"0123456789.") == size;
    if (evergreen && size < capacity) std::wmemcpy(buffer, value, size + 1);
    CoTaskMemFree(value);
    if (hr == HRESULT_FROM_WIN32(ERROR_FILE_NOT_FOUND) || (SUCCEEDED(hr) && !evergreen)) return 1;
    return FAILED(hr) || size >= capacity ? 2 : 0;
}

extern "C" void* portico_webview_start(
    HWND hwnd, const wchar_t* profile, const wchar_t* startup, bool embedded,
    unsigned short port, const wchar_t* credential, unsigned short observer_port,
    std::uint32_t grants, bool window_allowed, const portico::HttpOperation* operations, size_t count,
    const wchar_t* const* documents, size_t document_count) {
    const auto dll = loader();
    const auto create = dll ? reinterpret_cast<Create>(
        GetProcAddress(dll, "CreateCoreWebView2EnvironmentWithOptions")) : nullptr;
    if (!create) return nullptr;
    try {
        const auto view = std::make_shared<View>();
        view->hwnd = hwnd;
        view->startup = startup;
        view->embedded = embedded;
        view->bridge.configure(port, credential, observer_port, grants, window_allowed,
                               operations, count, documents, document_count);
        auto owner = std::make_unique<std::shared_ptr<View>>(view);
        const std::weak_ptr<View> weak = view;
        using Env = ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler;
        const HRESULT started = portico::register_callback<Env, HRESULT, ICoreWebView2Environment*>(
            IID_ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler,
            [weak](HRESULT result, ICoreWebView2Environment* env) -> HRESULT {
                const auto host = weak.lock();
                if (!host) return S_OK;
                if (FAILED(result) || !env) return host->fail(FAILED(result) ? result : E_POINTER);
                host->environment = env;
                env->AddRef();
                using Ctl = ICoreWebView2CreateCoreWebView2ControllerCompletedHandler;
                const HRESULT hr = portico::register_callback<Ctl, HRESULT, ICoreWebView2Controller*>(
                    IID_ICoreWebView2CreateCoreWebView2ControllerCompletedHandler,
                    [weak](HRESULT status, ICoreWebView2Controller* controller) -> HRESULT {
                        const auto active = weak.lock();
                        if (!active) {
                            if (controller) controller->Close();
                            return S_OK;
                        }
                        if (FAILED(status) || !controller)
                            return active->fail(FAILED(status) ? status : E_POINTER);
                        const auto attached = attach(active, controller);
                        return FAILED(attached) ? active->fail(attached) : attached;
                    }, [&](auto* cb) { return env->CreateCoreWebView2Controller(host->hwnd, cb); });
                return FAILED(hr) ? host->fail(hr) : hr;
            }, [&](auto* cb) { return create(nullptr, profile, nullptr, cb); });
        return SUCCEEDED(started) ? owner.release() : nullptr;
    } catch (const std::bad_alloc&) {
        return nullptr;
    }
}

extern "C" int portico_webview_update(void* ptr) {
    const auto& view = *static_cast<std::shared_ptr<View>*>(ptr);
    if (view->status != failed && FAILED(view->resize())) view->fail(E_FAIL);
    if (view->phase == View::Phase::loaded && view->status == ready &&
        (FAILED(view->windowEvents()) || FAILED(view->bridge.update(view->web, view->hwnd)))) view->fail(E_FAIL);
    return view->status;
}

extern "C" void portico_webview_shell_event(void* ptr, std::uint32_t kind, std::uint32_t id) {
    const auto& view = *static_cast<std::shared_ptr<View>*>(ptr);
    if (view->phase != View::Phase::loaded || view->status != ready || !view->bridge.enabled()) return;
    switch (kind) {
    case 0: (void)view->bridge.event(view->web, L"tray.action", LR"({"id":"tray","action":"show"})"); break;
    case 1: (void)view->bridge.event(view->web, L"notification.action", LR"({"id":"notification","action":"activate"})"); break;
    case 2: {
        wchar_t payload[64];
        if (std::swprintf(payload, std::size(payload), L"{\"id\":%u}", id) >= 0)
            (void)view->bridge.event(view->web, L"shortcut.activated", payload);
        break;
    }
    }
}

// A close notification is advisory. The Zig pump keeps the view alive briefly,
// but no page callback can veto shutdown or submit more native work.
extern "C" bool portico_webview_begin_close(void* ptr) {
    const auto& view = *static_cast<std::shared_ptr<View>*>(ptr);
    if (view->phase != View::Phase::loaded || view->status != ready || !view->bridge.enabled()) return false;
    view->phase = View::Phase::closing;
    const bool notified = view->bridge.beforeClose(view->web);
    view->bridge.invalidate();
    return notified;
}

extern "C" int portico_webview_stop(void* ptr) {
    std::unique_ptr<std::shared_ptr<View>> owner(static_cast<std::shared_ptr<View>*>(ptr));
    const bool stopped = (*owner)->stop();
    return stopped ? (*owner)->status : failed;
}
