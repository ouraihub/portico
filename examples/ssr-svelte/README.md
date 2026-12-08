# Portico SSR + Svelte example

This example demonstrates a server-rendered density preview, a daily dashboard and a component gallery. None needs a database or backend business logic. Zig serves the pages; Svelte adds local browser interactions.

## Run (Zig only)

Use Zig 0.17.1. From the Portico repository root:

```sh
cd examples/ssr-svelte
zig build test
zig build run
```

The checked-in files in `src/assets/` are embedded by Zig. You don't need Node.js, pnpm, or `node_modules` to build, test, or run. Use `zig build` to install `zig-out/bin/ssr-svelte` (with `.exe` on Windows). To copy the example to a standalone project, update the `portico` path dependency in `build.zig.zon` to point at your Portico checkout.

Open <http://127.0.0.1:8080/preview>. The server binds loopback only. Override the port with `PORTICO_PREVIEW_PORT=8090 zig build run` (PowerShell: `$env:PORTICO_PREVIEW_PORT = '8090'; zig build run`).

Open [the daily dashboard](http://127.0.0.1:8080/workbench) for metrics, charts, tasks, a schedule and goals. The three example routes share one sidebar and appearance bar. Navigation updates only the content pane, supports browser Back and Forward, and keeps task edits until a full reload. The [dashboard source](frontend/src/workbench) shows how the cards and charts fit together.

Open [the component gallery](http://127.0.0.1:8080/components) to try **Button**, **Badge**, **Card**, and **Input with FieldDescription**. Each example expands to the exact `.svelte` source used in the preview. The catalog and navigation remain visible with JavaScript disabled. More components are available from the [upstream catalog](https://www.shadcn-svelte.com/docs/components) and can be added on demand.

The [example files](frontend/src/gallery) are separate from the generated UI primitives in `frontend/src/lib/components/ui/`. Use them as starting points for your own Svelte components and keep server forms and write routes in Zig.

## Browser checks

1. Disable JavaScript, reload `/preview`, select **Compact**, and click **Apply density**. In the Network panel with Preserve log enabled, the POST should return `303` and the following GET `/preview?density=compact` should show Compact selected and tighter spacing. Apply **Default** to switch back. A submitted value other than `default` or `compact` returns `400`.
2. Enable JavaScript and reload. Select **Compact** and click **Try selected density**. The spacing changes in place, but **Current density** stays unchanged until **Apply density** submits the native form. Change the palette or toggle dark mode in the top-right of the shared header; the SSR surface and the Vega controls change together.
3. Visit <http://127.0.0.1:8080/preview.json?density=compact> for the JSON sibling (`{"density":"compact"}`).
4. Add or check off a task on `/workbench`, switch to the component gallery and SSR preview using the shared sidebar, and return with Back or the sidebar. Verify the task state survives and the current entry is highlighted. With JavaScript disabled, the sidebar links still open the corresponding server-rendered pages.

## Optional frontend rebuild

Use Node.js 24 and pnpm 12.17.0 (pinned in `frontend/package.json`). From the example directory:

```sh
cd frontend
pnpm install --frozen-lockfile
pnpm check
pnpm build
```

The build regenerates `src/assets/app.css`, `app.js`, and `licenses.txt` in the template (not in `frontend/`). Commit these outputs and `frontend/pnpm-lock.yaml` when frontend changes need them. Zig serves the assets, tokens, and notices from `/assets/` on the same origin.

The shared appearance bar previews each palette's sidebar, background, card and primary colors in the active light or dark mode. Forest is the default. Neutral, Slate and Stone start from [shadcn-svelte's base colors](https://www.shadcn-svelte.com/docs/theming#base-colors). Wisteria, Rose and Lagoon use tinted surfaces and matching accents, following the palette approach in [Radix Colors](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette). The browser remembers both choices. Without JavaScript, the example uses light Forest.

Edit `src/assets/tokens.css` to restyle both the SSR surface and Vega controls. Tailwind's semantic mappings in `frontend/src/app.tailwind.css` use these same variables, so changing token values only requires a Zig rebuild.

## Add shadcn-svelte components on demand

From the starter directory, run:

```sh
cd frontend
pnpm install --frozen-lockfile
pnpm dlx shadcn-svelte@1.8.2 add table
```

[`components.json`](frontend/components.json) already configures the Vega registry (the CLI default for Tailwind 4), the Tailwind input and the `$lib` aliases. **Use `add`, not `init` or `apply`**: the template already defines a shared theme. Check the generated sources in `frontend/src/lib/components/ui/` and any dependency or stylesheet diff before keeping it. If the CLI offers to overwrite an existing file, keep the existing version unless you explicitly intend to replace it. The starter includes `FieldDescription`, not the full `field` family.

Import from the generated component entry in a Svelte component mounted by `frontend/src/main.ts`. The preinstalled Card example shows the same import pattern:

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

Keep palette values in `src/assets/tokens.css`. If a new component needs more semantic colors, map them to tokens in `frontend/src/app.tailwind.css`. Review component-specific CSS imports and dependencies as part of adding it.

From `frontend/`, run `pnpm check` and `pnpm build`, then rebuild Zig from the starter root (`cd ..` and `zig build run`). Commit the component sources, any `package.json` and `pnpm-lock.yaml` changes, and the regenerated assets. Leave primary content and form submission available in Zig when scripts are disabled. The CLI is only used to add components, not to build or run Zig.

