#pragma once
#include <string>
#include <string_view>
#include <windows.h>

namespace portico {
enum class Operation { read, write, redirect, slow, app_post };

// Worker-only. Success means verified health data or an observed, unfollowed 303.
bool forward(unsigned short port, const wchar_t* token, Operation op,
             const wchar_t* app_path, std::string_view params, std::string& output, unsigned& response_status,
             HANDLE cancel);
}
