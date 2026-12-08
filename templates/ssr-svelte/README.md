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

The build regenerates `src/assets/app.css`, `app.js`, and `licenses.txt` in the template (not in `frontend/`). Commit these outputs and `frontend/pnpm-lock.yaml` when frontend changes need them. The starter ships only the Vega Button and FieldDescription used by the preview. Zig serves the assets, tokens, and notices from `/assets/` on the same origin.

Edit values in `src/assets/tokens.css` to restyle both the SSR surface and Vega controls. Tailwind's semantic mappings in `frontend/src/app.tailwind.css` reference the root variables instead of embedding theme values, so a token-value change needs only a Zig rebuild. The template's optional theme switch sets `data-theme` on the root so the same variables are inherited across the document, including by components portaled to the body.

## Add shadcn-svelte components on demand

From the starter directory, run:

```sh
cd frontend
pnpm install --frozen-lockfile
pnpm dlx shadcn-svelte@1.8.2 add card
```

[`components.json`](frontend/components.json) already configures the Vega registry (the CLI default for Tailwind 4), the Tailwind input and the `$lib` aliases. **Use `add`, not `init` or `apply`**: the template already defines a shared theme. Check the generated sources in `frontend/src/lib/components/ui/` and any dependency or stylesheet diff before keeping it. If the CLI offers to overwrite an existing file, keep the existing version unless you explicitly intend to replace it. The starter includes `FieldDescription`, not the full `field` family.

Import from the generated component entry in a Svelte component mounted by `frontend/src/main.ts`. For example, after adding `card`:

```svelte
<script lang="ts">
  import * as Card from '$lib/components/ui/card/index.js';
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Preview details</Card.Title>
  </Card.Header>
  <Card.Content>Only the enhanced UI uses this component.</Card.Content>
</Card.Root>
```

Keep palette values in `src/assets/tokens.css`. If a new component needs more semantic colors, map them to tokens in `frontend/src/app.tailwind.css`; do not copy a second theme or replace the `data-theme` dark variant. Review component-specific CSS imports and dependencies as part of adding it.

From `frontend/`, run `pnpm check` and `pnpm build`, then rebuild Zig from the starter root (`cd ..` and `zig build run`). Commit the component sources, any `package.json` and `pnpm-lock.yaml` changes, and the regenerated assets. Leave primary content and form submission available in Zig when scripts are disabled. The CLI is only used to add components, not to build or run Zig.

