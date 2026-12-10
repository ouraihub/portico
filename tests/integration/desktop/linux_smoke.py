#!/usr/bin/env python3
r"""Linux x64; build with `zig build` in examples/desktop (pkg-config, GTK 3 and WebKitGTK 4.1 development packages).

Smoke dependencies: python3-pyatspi and dbus-run-session. Run as a normal user.
On WSLg omit xvfb-run; set GDK_BACKEND=wayland to exercise native Wayland.

    dbus-run-session -- xvfb-run -a /usr/bin/python3 tests/integration/desktop/linux_smoke.py \
        examples/desktop/zig-out/bin/portico-desktop-example
"""

import json
import os
from pathlib import Path
import re
import select
import socket
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request

import pyatspi
from gi.repository import GLib


def wait_for(process, description, check):
    deadline = time.monotonic() + 20
    while time.monotonic() < deadline:
        if process.poll() is not None:
            raise AssertionError(f"App exited ({process.returncode}) while waiting for {description}")
        try:
            result = check()
            if result:
                return result
        except GLib.Error:
            # AT-SPI objects from the previous document can disappear during reload.
            pass
        time.sleep(0.1)
    raise AssertionError(f"Timed out waiting for {description}")


def descendants(root):
    if root is not None:
        yield root
        for index in range(root.childCount):
            yield from descendants(root.getChildAtIndex(index))


def find(root, name_or_text, *, enabled=False):
    for item in descendants(root):
        if enabled and not item.getState().contains(pyatspi.STATE_ENABLED):
            continue
        if item.name == name_or_text:
            return item
        try:
            text = item.queryText()
            if text.getText(0, text.characterCount) == name_or_text:
                return item
        except NotImplementedError:
            pass
    return None


def smoke(executable, root):
    # Use a separate instance ID, browser profile, and state root for every run.
    env = dict(os.environ, PORTICO_TEST_APP_ID="org.portico.linux-smoke-" + root.name,
               HOME=str(root))
    env.setdefault("GDK_BACKEND", "x11")
    # A WebKit child can flush Mesa's shader cache after the host exits.
    env["MESA_SHADER_CACHE_DISABLE"] = "true"
    # Exercise the GTK chooser with stable control names, not a session portal.
    env.update(GTK_USE_PORTAL="0", LC_ALL="C.UTF-8")
    if env["GDK_BACKEND"] == "wayland":
        # Resolve the compositor socket before replacing XDG_RUNTIME_DIR.
        env["WAYLAND_DISPLAY"] = str(Path(env["XDG_RUNTIME_DIR"]) / env["WAYLAND_DISPLAY"])
    env.pop("NO_AT_BRIDGE", None)
    for variable in ("XDG_DATA_HOME", "XDG_CACHE_HOME", "XDG_CONFIG_HOME",
                     "XDG_STATE_HOME", "XDG_RUNTIME_DIR"):
        path = root / variable.lower()
        path.mkdir(mode=0o700)
        env[variable] = str(path)

    log_path = root / "desktop.log"
    def launch(mode="--lifecycle-smoke"):
        with log_path.open("wb") as log:
            return subprocess.Popen([executable, mode], cwd=root, env=env,
                                    stdout=log, stderr=subprocess.STDOUT)

    def handoff(action):
        result = subprocess.run([executable, "--handoff", action], env=env,
                                capture_output=True, text=True, timeout=10, check=True)
        assert "handoff_sent" in result.stderr, result.stderr

    process = launch()
    try:
        def window(title):
            desktop = pyatspi.Registry.getDesktop(0)
            for app in desktop:
                if app and app.get_process_id() == process.pid:
                    for frame in app:
                        if frame and frame.name == title:
                            return frame
            return None

        def text(title, value):
            return wait_for(process, f"{title}: {value}", lambda: find(window(title), value))

        def click(title, label):
            button = wait_for(process, f"enabled {label} in {title}",
                              lambda: find(window(title), label, enabled=True))
            action = button.queryAction()
            assert action.doAction(0), f"Could not activate {label} in {title}"

        main = "Portico Desktop"
        details = "Portico Details"
        # This status is published after the document grant, native GET/POST
        # round trips, and capabilities response all reach the actual page.
        text(main, "Local Portico API is ready.")
        port = int(re.search(r"^listening_port=(\d+)$", log_path.read_text(), re.M)[1])
        http = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        try:
            with http.open(f"http://127.0.0.1:{port}/api/health", timeout=3):
                raise AssertionError("API accepted a request without a native credential")
        except urllib.error.HTTPError as denied:
            assert denied.code == 401
            denied.close()
        click(main, "Refresh page")
        text(main, "Local Portico API is ready after reload.")
        text(main, "Clipboard: available; dialogs: denied; paths: app_data,cache,logs")
        click(main, "Open file")
        text(main, "dialog.openFile: permission_denied")

        handoff("denied")
        wait_for(process, "unapproved deep link rejected", lambda: "handoff_denied" in log_path.read_text())
        handoff("activate")
        wait_for(process, "second instance activation", lambda: "handoff_handled" in log_path.read_text())
        handoff("details")
        text(details, "Desktop deep link is ready.")
        click(details, "Close window")
        wait_for(process, "details window closed", lambda: window(details) is None)
        click(main, "Close window")
        assert process.wait(timeout=15) == 0, "App exited unsuccessfully"
        assert "lifecycle_cleanup_complete" in log_path.read_text(errors="replace")
        with socket.socket() as probe:
            probe.settimeout(3)
            assert probe.connect_ex(("127.0.0.1", port)) != 0, "Listener survived desktop shutdown"
        for label in ("main", "details"):
            files = list(root.rglob(f"window-{label}.json"))
            assert len(files) == 1, f"Missing or ambiguous {label} window state: {files}"
            placement = json.loads(files[0].read_text())
            assert placement["version"] == 1
            assert placement["right"] > placement["left"] and placement["bottom"] > placement["top"]

        state_file, = root.rglob("window-main.json")
        placement = json.loads(state_file.read_text())
        placement.update(left=0, top=0, right=720, bottom=540, maximized=False)
        state_file.write_text(json.dumps(placement))
        process = launch()
        text(main, "Local Portico API is ready.")
        text(main, "Native size: 720 × 540")
        click(main, "Close window")
        assert process.wait(timeout=15) == 0

        if env["GDK_BACKEND"] == "wayland":
            # The X11 smoke may run under Xvfb without a window manager.
            placement["maximized"] = True
            state_file.write_text(json.dumps(placement))
            process = launch()
            text(main, "Local Portico API is ready.")
            click(main, "Close window")
            assert process.wait(timeout=15) == 0
            assert json.loads(state_file.read_text())["maximized"] is True
            process = launch()
            text(main, "Local Portico API is ready.")
            click(main, "Toggle maximize")
            text(main, "window.toggleMaximize: ok")
            text(main, "Native size: 720 × 540")
            click(main, "Close window")
            assert process.wait(timeout=15) == 0
            assert json.loads(state_file.read_text())["maximized"] is False

        source = root / "portico-source.txt"
        source.write_text("Portico dialog smoke\n")
        folder = root / "portico-folder"
        folder.mkdir()
        destination = root / "portico-destination.txt"
        # GTK otherwise opens the Recent view for Open and Select Folder.
        settings = Path(env["XDG_CONFIG_HOME"]) / "glib-2.0" / "settings" / "keyfile"
        settings.parent.mkdir(parents=True)
        settings.write_text("[org/gtk/settings/file-chooser]\nstartup-mode='cwd'\n")
        env["GSETTINGS_BACKEND"] = "keyfile"
        process = launch("--shell-smoke")
        text(main, "Local Portico API is ready.")

        click(main, "Save file")
        entry = wait_for(process, "save filename entry", lambda: next((
            item for item in descendants(window("Save File"))
            if item.getState().contains(pyatspi.STATE_SHOWING)
            and "EditableText" in item.get_interfaces()), None))
        assert entry.queryEditableText().setTextContents(str(destination))
        click("Save File", "Save")
        text(main, f"dialog.saveFile: {destination}")
        assert not destination.exists(), "Selecting a save path must not create the file"

        for label, title, method, path in (
            ("Open file", "Open File", "openFile", source),
            ("Select folder", "Select Folder", "selectFolder", folder),
        ):
            click(main, label)
            chooser = wait_for(process, title, lambda: window(title))
            files = wait_for(process, "chooser file table", lambda: find(chooser, "Files"))
            table = files.queryTable()

            def select_row():
                for row in range(table.nRows):
                    # The Name cell can wrap icon and text accessibles.
                    if find(table.getAccessibleAt(row, 0), path.name) is not None:
                        return table.addRowSelection(row)

            wait_for(process, f"selecting {path.name}", select_row)
            click(title, "Open")
            text(main, f"dialog.{method}: {path}")

        assert source.read_text() == "Portico dialog smoke\n"
        click(main, "Close window")
        assert process.wait(timeout=15) == 0

        with socket.socket() as observer:
            observer.bind(("127.0.0.1", 0))
            observer.listen()
            env["PORTICO_TEST_OBSERVER_PORT"] = str(observer.getsockname()[1])
            process = launch("--transport-probe")
            text(main, "Local Portico API is ready.")
            port = int(re.search(r"^listening_port=(\d+)$", log_path.read_text(), re.M)[1])
            for label, result in (
                ("Check redirect isolation", "Redirect response stopped."),
                ("Check unknown operation", "Unknown operation rejected."),
                ("Check invalid parameters", "Invalid parameters rejected."),
                ("Check stale document", "Stale document check sent."),
                ("Check external navigation", "External navigation check sent."),
                ("Check new window", "New window check sent."),
                ("Check CSP", "CSP blocked script, connection and frame."),
            ):
                click(main, label)
                text(main, result)

            click(main, "Start slow read")
            wait_for(process, "first native slow handler", lambda: log_path.read_text().count("slow_entered") == 1)
            click(main, "Cancel slow read")
            text(main, "Slow read canceled.")
            click(main, "Read after cancellation")
            text(main, "Read after cancellation completed.")

            click(main, "Start slow read")
            wait_for(process, "second native slow handler", lambda: log_path.read_text().count("slow_entered") == 2)
            click(main, "Close window")
            wait_for(process, "window closes with pending request", lambda: window(main) is None)
            try:
                release = urllib.request.Request(f"http://127.0.0.1:{port}/probe/release", method="POST")
                with http.open(release, timeout=2) as response:
                    assert response.status == 200
            except urllib.error.URLError as error:
                if not isinstance(error.reason, (ConnectionRefusedError, ConnectionResetError)):
                    raise
            assert process.wait(timeout=12) == 0
            assert "handler_counts=2/1/1" in log_path.read_text()
            assert not select.select([observer], [], [], 0)[0], "Observer received an external connection"
            with socket.socket() as probe:
                probe.settimeout(3)
                assert probe.connect_ex(("127.0.0.1", port)) != 0, "Listener survived desktop shutdown"

            process = launch("--transport-probe")
            text(main, "Local Portico API is ready.")
            port = int(re.search(r"^listening_port=(\d+)$", log_path.read_text(), re.M)[1])
            click(main, "Start slow read")
            wait_for(process, "native slow handler before reload", lambda: "slow_entered" in log_path.read_text())
            click(main, "Refresh page")
            text(main, "Local Portico API is ready after reload.")
            release = urllib.request.Request(f"http://127.0.0.1:{port}/probe/release", method="POST")
            with http.open(release, timeout=2) as response:
                assert response.status == 200
            click(main, "Read after cancellation")
            text(main, "Read after cancellation completed.")
            click(main, "Close window")
            assert process.wait(timeout=12) == 0
            assert "handler_counts=3/2/0" in log_path.read_text()
    except Exception:
        print(log_path.read_text(errors="replace"), file=sys.stderr)
        if process.poll() is None:
            for item in descendants(window("Portico Desktop")):
                print(item.getRoleName(), repr(item.name), file=sys.stderr)
        raise
    finally:
        if process.poll() is None:
            process.terminate()
            try:
                process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(f"usage: {sys.argv[0]} <path-to-linux-desktop-example>")
    display = "WAYLAND_DISPLAY" if os.environ.get("GDK_BACKEND") == "wayland" else "DISPLAY"
    if not os.environ.get(display) or not os.environ.get("DBUS_SESSION_BUS_ADDRESS"):
        raise SystemExit("Run within a graphical session under dbus-run-session, or use xvfb-run for X11.")
    with tempfile.TemporaryDirectory(prefix="portico-") as tmp:
        smoke(Path(sys.argv[1]).resolve(strict=True), Path(tmp))
    print("linux_webkitgtk_smoke=passed")
