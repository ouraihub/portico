#include <windows.h>
#include <shobjidl.h>

#include <cwchar>

namespace {

constexpr int result_ok = 0;
constexpr int result_cancelled = 1;
constexpr int result_failed = 2;

struct ComScope {
    HRESULT result;

    ComScope() : result(CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED)) {}
    ~ComScope() {
        if (SUCCEEDED(result)) CoUninitialize();
    }

    explicit operator bool() const { return SUCCEEDED(result); }
};

template <typename T>
struct ComRelease {
    T* value = nullptr;

    ~ComRelease() {
        if (value) value->Release();
    }

    T** operator&() { return &value; }
    T* operator->() const { return value; }
    operator T*() const { return value; }
};

bool cancelled(HRESULT result) {
    return result == HRESULT_FROM_WIN32(ERROR_CANCELLED);
}

} // namespace

extern "C" int portico_dialog_pick(HWND owner, unsigned kind, wchar_t** path, unsigned* length) {
    if (!path || !length || kind > 2) return result_failed;
    *path = nullptr;
    *length = 0;

    ComScope com;
    if (!com) return result_failed;

    ComRelease<IFileDialog> dialog;
    HRESULT result;
    if (kind == 1) {
        IFileSaveDialog* save = nullptr;
        result = CoCreateInstance(CLSID_FileSaveDialog, nullptr, CLSCTX_INPROC_SERVER,
            IID_PPV_ARGS(&save));
        dialog.value = save;
    } else {
        IFileOpenDialog* open = nullptr;
        result = CoCreateInstance(CLSID_FileOpenDialog, nullptr, CLSCTX_INPROC_SERVER,
            IID_PPV_ARGS(&open));
        dialog.value = open;
    }
    if (FAILED(result) || !dialog) return result_failed;

    DWORD options = 0;
    if (FAILED(dialog->GetOptions(&options))) return result_failed;
    options |= FOS_FORCEFILESYSTEM;
    options &= ~FOS_ALLOWMULTISELECT;
    if (kind == 2) options |= FOS_PICKFOLDERS;
    if (FAILED(dialog->SetOptions(options))) return result_failed;

    result = dialog->Show(owner);
    if (cancelled(result)) return result_cancelled;
    if (FAILED(result)) return result_failed;

    ComRelease<IShellItem> item;
    if (FAILED(dialog->GetResult(&item.value)) || !item) return result_failed;
    result = item->GetDisplayName(SIGDN_FILESYSPATH, path);
    if (FAILED(result) || !*path || std::wcslen(*path) > 32767) {
        CoTaskMemFree(*path);
        *path = nullptr;
        return result_failed;
    }
    const size_t units = std::wcslen(*path);
    *length = static_cast<unsigned>(units);
    return result_ok;
}

extern "C" void portico_dialog_free(wchar_t* path) {
    CoTaskMemFree(path);
}
