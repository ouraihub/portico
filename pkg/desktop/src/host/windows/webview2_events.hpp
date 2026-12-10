#pragma once
#include <windows.h>
#include <WebView2.h>
#include <new>
#include <utility>

namespace portico {
template<class Interface, class A, class B, class F>
class Callback final : public Interface {
    const IID& iid;
    F fn;
    ULONG refs = 1; // All WebView2 interfaces and callbacks live on the UI STA.
public:
    Callback(const IID& i, F cb) : iid(i), fn(std::move(cb)) {}
    HRESULT STDMETHODCALLTYPE QueryInterface(REFIID id, void** out) override {
        *out = nullptr;
        if (id != IID_IUnknown && id != iid) return E_NOINTERFACE;
        *out = static_cast<Interface*>(this);
        AddRef();
        return S_OK;
    }
    ULONG STDMETHODCALLTYPE AddRef() override { return ++refs; }
    ULONG STDMETHODCALLTYPE Release() override {
        auto n = --refs;
        if (!n) delete this;
        return n;
    }
    HRESULT STDMETHODCALLTYPE Invoke(A a, B b) override { return fn(a, b); }
};

template<class Interface, class A, class B, class F>
HRESULT register_callback(const IID& iid, F fn, auto register_fn) {
    auto* cb = new (std::nothrow) Callback<Interface, A, B, F>(iid, std::move(fn));
    if (!cb) return E_OUTOFMEMORY;
    const HRESULT hr = register_fn(cb);
    cb->Release();
    return hr;
}
}
