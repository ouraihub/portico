# Portico SSR + Svelte starter

This template previews two display densities, Default and Compact. The choice lives only in the URL: no account, database, cookie, or server-side state. Zig renders the page and handles form submission; Svelte mounts only the optional preview and theme controls.

## Copy and run (Zig only)

Use Zig 0.17.1. Copy this directory beside a directory named `portico` containing the Portico core package (`build.zig`, `build.zig.zon`, `pkg/`, `src/`). For example, from the repository root in a POSIX shell:

```sh
mkdir -p demo/portico
cp portico/build.zig portico/build.zig.zon demo/portico/
cp -R portico/pkg portico/src demo/portico/
mkdir -p demo/ssr-svelte
tar -C portico/templates/ssr-svelte --exclude=node_modules --exclude=.zig-cache --exclude=zig-out -cf - . \
  | tar -C demo/ssr-svelte -xf -
cd demo/ssr-svelte
zig build test
zig build run
```

The checked-in files in `src/assets/` are embedded by Zig. You don't need Node.js, pnpm, or `node_modules` to build, test, or run; leave `frontend/node_modules/` behind when copying from a working tree with dependencies installed. Use `zig build` to install `zig-out/bin/ssr-svelte` (with `.exe` on Windows).

Open <http://127.0.0.1:8080/preview>. The server binds loopback only. Override the port with `PORTICO_PREVIEW_PORT=8090 zig build run` (PowerShell: `$env:PORTICO_PREVIEW_PORT = '8090'; zig build run`).

## Browser checks

1. Disable JavaScript, reload `/preview`, select **Compact**, and click **Apply density**. In the Network panel with Preserve log enabled, the POST should return `303` and the following GET `/preview?density=compact` should show Compact selected and tighter spacing. Apply **Default** to switch back. A submitted value other than `default` or `compact` returns `400`.
2. Enable JavaScript and reload. Select **Compact** and click **Try selected density**. The spacing changes in place without navigation or an HTTP request, but **Current density** stays unchanged until **Apply density** submits the native form. Click **Dark theme** to switch the SSR surface and the Vega controls together.
3. Visit <http://127.0.0.1:8080/preview.json?density=compact> for the JSON sibling (`{"density":"compact"}`).

## Optional frontend rebuild

Use Node.js 24 and pnpm 12.17.0 (pinned in `frontend/package.json`). From the template directory:

```sh
cd frontend
pnpm install --frozen-lockfile
pnpm check
pnpm build
```

The build regenerates `src/assets/app.css`, `app.js`, and `licenses.txt` in the template (not in `frontend/`). Commit these outputs and `frontend/pnpm-lock.yaml` when frontend changes need them. The Vega Button and FieldDescription are vendored from the Portico users registry with their MIT license; no registry or generator CLI is needed. Zig serves the assets, tokens, and notices from `/assets/` on the same origin.

Edit values in `src/assets/tokens.css` to restyle both the SSR surface and Vega controls. Tailwind's semantic mappings in `frontend/src/app.tailwind.css` reference the root variables instead of embedding theme values, so a token-value change needs only a Zig rebuild. The template's optional theme switch sets `data-theme` on the root so the same variables are inherited across the document, including by components portaled to the body.
