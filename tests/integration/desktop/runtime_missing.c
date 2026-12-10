/* Test-only loader for discovery, initialization failure, and delayed completion. */
#include <windows.h>
#include <string.h>
#ifdef PORTICO_TEST_DELAYED
#define COBJMACROS
#include <WebView2.h>
#include <stdio.h>
static ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler* pending;
static HHOOK destroy_hook;
static HWND target;

static BOOL CALLBACK find_owned_window(HWND window, LPARAM context) {
    wchar_t title[32];
    if (GetWindowTextW(window, title, 32) && lstrcmpW(title, L"Portico Desktop") == 0) {
        *(HWND*)context = window;
        return FALSE;
    }
    return TRUE;
}

static LRESULT CALLBACK complete_late(int code, WPARAM action, LPARAM data) {
    const CWPSTRUCT* msg = (const CWPSTRUCT*)data;
    if (code >= 0 && msg->hwnd == target && msg->message == WM_NCDESTROY) {
        UnhookWindowsHookEx(destroy_hook);
        HRESULT result = ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler_Invoke(
            pending, E_FAIL, NULL);
        ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler_Release(pending);
        pending = NULL;
        if (result == S_OK) { fputs("late_completion_ignored\n", stderr); fflush(stderr); }
    }
    return CallNextHookEx(NULL, code, action, data);
}
#endif

__declspec(dllexport) HRESULT WINAPI GetAvailableCoreWebView2BrowserVersionString(
    PCWSTR executable_folder, LPWSTR* version) {
    (void)executable_folder;
    *version = NULL;
#if defined(PORTICO_TEST_CREATE_FAILURE) || defined(PORTICO_TEST_DELAYED)
    const wchar_t fixture[] = L"1.2.3.4";
    *version = CoTaskMemAlloc(sizeof fixture);
    if (!*version) return E_OUTOFMEMORY;
    memcpy(*version, fixture, sizeof fixture);
    return S_OK;
#else
    return HRESULT_FROM_WIN32(ERROR_FILE_NOT_FOUND);
#endif
}

#ifdef PORTICO_TEST_CREATE_FAILURE
__declspec(dllexport) HRESULT WINAPI CreateCoreWebView2EnvironmentWithOptions(
    PCWSTR executable_folder, PCWSTR profile, void* options, void* completed) {
    (void)executable_folder;
    (void)profile;
    (void)options;
    (void)completed;
    return E_FAIL;
}
#endif

#ifdef PORTICO_TEST_DELAYED
__declspec(dllexport) HRESULT WINAPI CreateCoreWebView2EnvironmentWithOptions(
    PCWSTR executable_folder, PCWSTR profile, ICoreWebView2EnvironmentOptions* options,
    ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler* completed) {
    (void)executable_folder; (void)profile; (void)options;
    HWND window = NULL;
    EnumThreadWindows(GetCurrentThreadId(), find_owned_window, (LPARAM)&window);
    if (!window) return E_FAIL;
    target = window;
    destroy_hook = SetWindowsHookExW(WH_CALLWNDPROC, complete_late, NULL, GetCurrentThreadId());
    if (!destroy_hook) return E_FAIL;
    if (!PostMessageW(window, WM_CLOSE, 0, 0)) {
        UnhookWindowsHookEx(destroy_hook);
        return E_FAIL;
    }
    pending = completed;
    ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler_AddRef(pending);
    return S_OK;
}
#endif
