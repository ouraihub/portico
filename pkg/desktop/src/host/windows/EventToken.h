#pragma once
// WinRT event token ABI, absent from the bundled MinGW headers.
typedef struct EventRegistrationToken { __int64 value; } EventRegistrationToken;
