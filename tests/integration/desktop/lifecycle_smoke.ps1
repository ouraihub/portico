# Dot-sourced by webview_smoke.ps1 -LifecycleOnly.
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class LifecycleWindows {
    [StructLayout(LayoutKind.Sequential)] public struct Point { public int x,y; }
    [StructLayout(LayoutKind.Sequential)] public struct Rect { public int left,top,right,bottom; }
    [StructLayout(LayoutKind.Sequential)] public struct Placement {
        public uint size,flags,show;
        public Point minimized,maximized;
        public Rect normal;
    }
    [DllImport("user32.dll")] private static extern bool GetWindowPlacement(IntPtr h, ref Placement p);
    [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h, IntPtr after, int x,int y,int w,int height,uint flags);
    [DllImport("user32.dll")] private static extern IntPtr SetThreadDpiAwarenessContext(IntPtr c);
    [DllImport("user32.dll")] public static extern IntPtr SendMessageW(IntPtr h,uint m,IntPtr w,IntPtr l);
    public static Placement Read(IntPtr h) {
        IntPtr old = SetThreadDpiAwarenessContext(new IntPtr(-4));
        try {
            Placement p = new Placement(); p.size = (uint)Marshal.SizeOf(p);
            if (!GetWindowPlacement(h,ref p)) throw new InvalidOperationException("GetWindowPlacement");
            return p;
        } finally { SetThreadDpiAwarenessContext(old); }
    }
    public static void Move(IntPtr h) {
        IntPtr old = SetThreadDpiAwarenessContext(new IntPtr(-4));
        try { if (!SetWindowPos(h,IntPtr.Zero,70,85,900,650,0x14)) throw new InvalidOperationException("SetWindowPos"); }
        finally { SetThreadDpiAwarenessContext(old); }
    }
}
'@
function Start-Lifecycle([string]$Name) {
    $script:lifecycleLog = Join-Path $scratch "$Name.log"
    $p = Start-Process $exe -ArgumentList '--lifecycle-smoke' -PassThru -RedirectStandardError $script:lifecycleLog
    $null = $p.Handle
    try {
        Wait-Condition {
            $p.Refresh()
            if ($p.HasExited) { throw "Lifecycle startup failed: $(Get-Content $script:lifecycleLog -Raw)" }
            @(Owned-TopLevelHandles $p.Id).Count -eq 1 -and (Find-InWindow (@(Owned-TopLevelHandles $p.Id)[0]) 'Local Portico API is ready.')
        } 'lifecycle main document' 20
        return $p
    } catch { if (-not $p.HasExited) { $p.Kill(); $p.WaitForExit() }; $p.Dispose(); throw }
}
function Send-Handoff([string]$Request) {
    $log = Join-Path $scratch 'handoff.log'
    $second = Start-Process $exe -ArgumentList '--handoff',$Request -PassThru -RedirectStandardError $log
    try {
        $null = $second.Handle
        if (-not $second.WaitForExit(5000) -or $second.ExitCode -ne 0) { throw "Handoff failed: $(Get-Content $log -Raw)" }
        if ((Get-Content $log -Raw).Trim() -ne 'handoff_sent') { throw 'Second instance started a business service' }
    } finally { if (-not $second.HasExited) { $second.Kill(); $second.WaitForExit() }; $second.Dispose() }
}
function Lifecycle-Port {
    if ((Get-Content $script:lifecycleLog -Raw) -notmatch '(?m)^listening_port=(\d+)\r?$') { throw 'Lifecycle listener missing' }
    return [int]$Matches[1]
}
function Close-LifecycleWindow([IntPtr]$Handle, [int]$ProcessId, [int]$Remaining) {
    $null = [DesktopSmokeWindows]::PostMessageW($Handle,0x10,[IntPtr]::Zero,[IntPtr]::Zero)
    Wait-Condition { @(Owned-TopLevelHandles $ProcessId).Count -eq $Remaining } 'window teardown'
}
function Assert-NormalPlacement([IntPtr]$Handle, $Expected) {
    $actual = [LifecycleWindows]::Read($Handle).normal
    foreach ($field in @('left','top','right','bottom')) {
        if ($actual.$field -ne $Expected.$field) { throw "Placement $field mismatch: $($actual.$field) versus $($Expected.$field)" }
    }
}
function Assert-LifecycleExit($Process, [int]$Port) {
    if (-not $Process.WaitForExit(10000) -or $Process.ExitCode -ne 0) { throw 'Lifecycle owner failed graceful shutdown' }
    if ((Get-Content $script:lifecycleLog -Raw) -notmatch '(?m)^lifecycle_cleanup_complete\r?$') { throw 'Lifecycle cleanup marker missing' }
    Assert-Closed $Port
    if (-not [DesktopSmokeWindows]::SampleHotkeyReleased()) { throw 'Lifecycle shortcut leaked after exit' }
}
function Assert-Lifecycle {
    $owner = $null
    try {
        $owner = Start-Lifecycle 'lifecycle-first'
        $port = Lifecycle-Port
        $main = @(Owned-TopLevelHandles $owner.Id)[0]
        [LifecycleWindows]::Move($main)
        $mainNormal = [LifecycleWindows]::Read($main).normal
        $null = [DesktopSmokeWindows]::ShowWindow($main,6)
        Wait-Condition { [DesktopSmokeWindows]::IsIconic($main) } 'minimized owner'
        Send-Handoff 'activate'
        Wait-Condition { -not [DesktopSmokeWindows]::IsIconic($main) } 'activation through pipe'
        Send-Handoff 'denied'
        Wait-Condition { (Get-Content $script:lifecycleLog -Raw) -match 'handoff_denied' } 'application deep link rejection'
        if (@(Owned-TopLevelHandles $owner.Id).Count -ne 1) { throw 'Unapproved route created a window' }
        Send-Handoff 'details'
        Wait-Condition { @(Owned-TopLevelHandles $owner.Id).Count -eq 2 } 'deep link second window'
        $details = @(Owned-TopLevelHandles $owner.Id | Where-Object { $_ -ne $main })[0]
        Wait-Condition { Find-InWindow $details 'Desktop deep link is ready.' } 'details document' 20
        [LifecycleWindows]::Move($details)
        $detailsNormal = [LifecycleWindows]::Read($details).normal
        $null = [DesktopSmokeWindows]::ShowWindow($details,3)
        Wait-Condition { [DesktopSmokeWindows]::IsZoomed($details) } 'maximized details'
        Close-LifecycleWindow $details $owner.Id 1
        Close-LifecycleWindow $main $owner.Id 0
        Assert-HttpStatus $port '/' 200 @{}
        if ($owner.HasExited) { throw 'Tray failed to retain owner' }
        Send-Handoff 'activate'
        Wait-Condition { @(Owned-TopLevelHandles $owner.Id).Count -eq 1 } 'windowless owner reactivation' 20
        $main = @(Owned-TopLevelHandles $owner.Id)[0]
        Wait-Condition { Find-InWindow $main 'Local Portico API is ready.' } 'reactivated document' 20
        Assert-NormalPlacement $main $mainNormal
        Send-Handoff 'new'
        Wait-Condition { @(Owned-TopLevelHandles $owner.Id).Count -eq 2 } 'new window request' 20
        $details = @(Owned-TopLevelHandles $owner.Id | Where-Object { $_ -ne $main })[0]
        Wait-Condition { Find-InWindow $details 'Desktop deep link is ready.' } 'new details document' 20
        if (-not [DesktopSmokeWindows]::IsZoomed($details)) { throw 'Details maximized state not restored' }
        Assert-NormalPlacement $details $detailsNormal
        if (@(Select-String -Path $script:lifecycleLog -Pattern '^listening_port=').Count -ne 1) { throw 'Owner started duplicate service' }
        Invoke-TrayItem 'Portico Lifecycle' 'Exit' $owner.Id
        Assert-LifecycleExit $owner $port
        $owner.Dispose(); $owner = $null
        'lifecycle=multiwindow_label_geometry_maximize_handoff_tray_reactivation_exit_passed'

        $owner = Start-Lifecycle 'lifecycle-restart'
        $port = Lifecycle-Port
        $main = @(Owned-TopLevelHandles $owner.Id)[0]
        Assert-NormalPlacement $main $mainNormal
        $statePath = Join-Path $appData 'window-main.json'
        $beforeSessionEnd = Get-Content -LiteralPath $statePath -Raw
        $null = [DesktopSmokeWindows]::ShowWindow($main,3)
        Wait-Condition { [DesktopSmokeWindows]::IsZoomed($main) } 'maximized main before session end'
        # Canceled end-session query must leave the document usable.
        if ([LifecycleWindows]::SendMessageW($main,0x11,[IntPtr]::Zero,[IntPtr]::Zero) -ne [IntPtr]1) { throw 'End-session query rejected' }
        $null = [LifecycleWindows]::SendMessageW($main,0x16,[IntPtr]::Zero,[IntPtr]::Zero)
        Assert-HttpStatus $port '/' 200 @{}
        if (-not (Find-InWindow $main 'Local Portico API is ready.')) { throw 'Canceled session lost document' }
        if ((Get-Content -LiteralPath $statePath -Raw) -cne $beforeSessionEnd) { throw 'Canceled session changed placement on disk' }
        $null = [LifecycleWindows]::SendMessageW($main,0x16,[IntPtr]1,[IntPtr]::Zero)
        $saved = Get-Content -LiteralPath $statePath -Raw | ConvertFrom-Json
        if (-not $saved.maximized) { throw 'Confirmed session end did not persist the latest placement' }
        Assert-LifecycleExit $owner $port
        $owner.Dispose(); $owner = $null
        'lifecycle=restart_restore_canceled_session_shutdown_message_passed'

        Set-Content -LiteralPath (Join-Path $appData 'window-main.json') -Value '{broken' -Encoding UTF8
        $owner = Start-Lifecycle 'lifecycle-corrupt'
        $port = Lifecycle-Port
        $main = @(Owned-TopLevelHandles $owner.Id)[0]
        if ([DesktopSmokeWindows]::IsZoomed($main)) { throw 'Corrupt record changed safe default' }
        [LifecycleWindows]::Move($main)
        $beforeCrash = [LifecycleWindows]::Read($main).normal
        Close-LifecycleWindow $main $owner.Id 0
        Send-Handoff 'activate'
        Wait-Condition {
            $handles = @(Owned-TopLevelHandles $owner.Id)
            $handles.Count -eq 1 -and (Find-InWindow $handles[0] 'Local Portico API is ready.')
        } 'reopened main before forced exit' 20
        $owner.Kill(); $owner.WaitForExit(); $owner.Dispose(); $owner = $null
        if ((Get-Content $script:lifecycleLog -Raw) -match '(?m)^lifecycle_cleanup_complete\r?$') { throw 'Killed owner reported graceful cleanup' }
        Assert-Closed $port
        # The killed process held the mutex, pipe and a tray registration.
        $owner = Start-Lifecycle 'lifecycle-crash-recovery'
        $port = Lifecycle-Port
        $main = @(Owned-TopLevelHandles $owner.Id)[0]
        Assert-NormalPlacement $main $beforeCrash
        $null = [DesktopSmokeWindows]::ShowWindow($main,6)
        Wait-Condition { [DesktopSmokeWindows]::IsIconic($main) } 'minimized recovered main'
        Send-Handoff 'activate'
        Wait-Condition { (Get-Content $script:lifecycleLog -Raw) -match 'handoff_handled' } 'recovered pipe'
        Wait-Condition { -not [DesktopSmokeWindows]::IsIconic($main) } 'reactivated recovered main'
        Close-LifecycleWindow $main $owner.Id 0
        Assert-HttpStatus $port '/' 200 @{}
        $shell = [DesktopSmokeWindows]::FindShellWindow($owner.Id)
        if ($shell -eq [IntPtr]::Zero) { throw 'Hidden shell window missing' }
        if ([LifecycleWindows]::SendMessageW($shell,0x11,[IntPtr]::Zero,[IntPtr]::Zero) -ne [IntPtr]1) { throw 'Shell rejected end-session query' }
        $null = [LifecycleWindows]::SendMessageW($shell,0x16,[IntPtr]::Zero,[IntPtr]::Zero)
        Assert-HttpStatus $port '/' 200 @{}
        if (-not [DesktopSmokeWindows]::PostMessageW($shell,0x16,[IntPtr]1,[IntPtr]::Zero)) { throw 'Could not post shell end-session message' }
        Assert-LifecycleExit $owner $port
        $owner.Dispose(); $owner = $null
        'lifecycle=corrupt_state_crash_placement_lock_pipe_service_recovery_windowless_shutdown_message_passed'

        $owner = Start-Lifecycle 'lifecycle-shell-first'
        $port = Lifecycle-Port
        $main = @(Owned-TopLevelHandles $owner.Id)[0]
        Send-Handoff 'details'
        Wait-Condition { @(Owned-TopLevelHandles $owner.Id).Count -eq 2 } 'open details before shell end-session'
        $details = @(Owned-TopLevelHandles $owner.Id | Where-Object { $_ -ne $main })[0]
        Wait-Condition { Find-InWindow $details 'Desktop deep link is ready.' } 'details ready before shell end-session' 20
        $null = [DesktopSmokeWindows]::ShowWindow($main,3)
        $null = [DesktopSmokeWindows]::ShowWindow($details,9)
        Wait-Condition { [DesktopSmokeWindows]::IsZoomed($main) -and -not [DesktopSmokeWindows]::IsZoomed($details) } 'changed placement in both windows'
        $shell = [DesktopSmokeWindows]::FindShellWindow($owner.Id)
        if ($shell -eq [IntPtr]::Zero) { throw 'Hidden shell window missing' }
        $null = [LifecycleWindows]::SendMessageW($shell,0x16,[IntPtr]1,[IntPtr]::Zero)
        $savedMain = Get-Content -LiteralPath $statePath -Raw | ConvertFrom-Json
        $savedDetails = Get-Content -LiteralPath (Join-Path $appData 'window-details.json') -Raw | ConvertFrom-Json
        if (-not $savedMain.maximized -or $savedDetails.maximized) { throw 'Shell end-session did not save both window placements' }
        Assert-LifecycleExit $owner $port
        $owner.Dispose(); $owner = $null
        'lifecycle=shell_first_shutdown_saved_multiwindow_placement'
    } finally {
        if ($owner) { if (-not $owner.HasExited) { $owner.Kill(); $owner.WaitForExit() }; $owner.Dispose() }
    }
}
