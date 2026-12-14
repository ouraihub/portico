# Portico

Portico is a small HTTP API framework for Zig. Applications declare routes and
beans in Zig; the route table, handler shape checks, dependency graph, and
error-catalog checks are resolved at compile time where possible.

The public application API is the `portico` module. The framework currently
builds against Zig **0.17.1**.

Read the [Portico architecture overview](docs/03-架构与设计.md) for module layers,
compile-time composition, and the HTTP and desktop request paths. See the
[engineering standards](docs/02-工程规范.md) for repository conventions and platform verification.

## Framework and application boundary

| Portico provides | Your application provides |
| --- | --- |
| HTTP serving, connection lifecycle and graceful shutdown | Deployment settings and process startup |
| Compile-time route checks, typed request extraction and dependency injection | URLs, handlers, services and data access |
| Middleware, error catalogs, configuration and logging | Validation rules, authentication, authorization and storage |
| JSON, HTML, redirects and explicitly registered embedded assets | Page markup, UI components, themes and browser interactions |

`src/` and `pkg/` implement the framework; `examples/` contains runnable
applications. The dashboard is an example, not a module you have to import.
For instance, Portico can route a POST, bind its form and inject a service;
only the application decides what that service does with the submitted data.

## Use Portico in another Zig project

Add `.portico = .{ .path = "../portico" }` to your `build.zig.zon`
dependencies (adjust the path). In your `build.zig`, use
`b.dependency("portico", .{ .target = target, .optimize = optimize })` and
`root_module.addImport("portico", dependency.module("portico"))`. The local
package is usable with only `build.zig`, `build_examples.zig`, `build.zig.zon`, `src/` and `pkg/`.
No Node.js, package manager, example files or frontend assets are required.

For web pages, use `portico.Html(status)` for rendered HTML,
`portico.html.escape(writer, value)` for text and ordinary quoted attributes,
`portico.Form(T)` for URL-encoded string fields and `portico.SeeOther.init(path)`
for an empty same-origin 303. Register static bytes explicitly with
`portico.Embedded(mime, bytes).serve`; `EmbeddedWithCache` accepts a custom
cache policy. Do not use the HTML escaper for URLs, scripts, or CSS.

The optional [SSR + Svelte example](examples/ssr-svelte/README.md) includes a
daily dashboard and a gallery with runnable components and their source.
Only asset regeneration uses Node.js and pnpm. Use `zig build test-web` for
the HTTP contracts and `zig build test-consumers` for isolated consumers.

For desktop code, pass `.desktop = true` in the Portico dependency options and
add `dependency.module("portico_desktop")` as a separate `portico_desktop`
import. Web projects can leave their build configuration unchanged.

## Three-minute quickstart

From the repository root:

```sh
zig version
zig build run-hello
```

`run-hello` keeps the server in the foreground. In a second terminal, call it
with curl:

```sh
# macOS, Linux, and Git Bash
curl -i http://127.0.0.1:8080/

# Windows PowerShell or cmd.exe (use curl.exe in PowerShell)
curl.exe -i http://127.0.0.1:8080/
```

The response is a JSON greeting (`{"message":"hello"}`). Stop the server
with `Ctrl-C`.

### Run the users example

The users example demonstrates typed path/query/body extraction, validation,
DI, external configuration, middleware, and an in-memory DAO:

```sh
zig build run-users
```

It reads `examples/users/resources/application.zon` and listens on port 8081.
Open [the users page](http://127.0.0.1:8081/users) to register users, paginate,
or confirm deletion without JavaScript. Registration errors appear next to
the fields; successful writes redirect back to the list. The list starts
empty. The same operations are also available through the JSON API:

```sh
# macOS, Linux, and Git Bash
curl -i -X POST http://127.0.0.1:8081/api/users \
  -H 'content-type: application/json' \
  -d '{"name":"ann","email":"ann@example.com","password":"correct horse"}'

curl -i 'http://127.0.0.1:8081/api/users?page=1&page_size=20'
curl -i http://127.0.0.1:8081/api/users/1
```

```powershell
# Windows PowerShell (the native alternative to shell quoting)
Invoke-RestMethod -Method Post `
  -Uri http://127.0.0.1:8081/api/users `
  -ContentType 'application/json' `
  -Body '{"name":"ann","email":"ann@example.com","password":"correct horse"}'

Invoke-RestMethod -Uri 'http://127.0.0.1:8081/api/users?page=1&page_size=20'
```

The password is accepted for registration but is not included in a user
response. The example uses memory storage, so data disappears when the process
stops.

To try pagination with two or more users, open
[page one with one user per page](http://127.0.0.1:8081/users?page=1&page_size=1).
The page's forms accept same-origin requests on the local HTTP demo. Do not
expose this example publicly or use real credentials.
Run `zig build test-users` to test the example on its own.

Use the theme picker to switch between Forest, Graphite and Dark. The choice
is stored in this browser. With JavaScript off, the page uses Forest and the
forms still work.

Theme values live in `examples/users/src/view/styles/tokens.css`, separate
from the Tailwind component styles. After changing only tokens, rebuild with
Zig. After changing Tailwind classes or components, run
`pnpm install --frozen-lockfile`, `pnpm check`, and `pnpm build` in that
directory, then rebuild with Zig. The Vega Table,
registration fields and AlertDialog share `tokens.css`. The list and form
work without scripts; Delete then opens the confirmation page. Running the
server does not require Node.js or a CDN.

Configuration can be overridden without editing the ZON file:

```sh
# Any shell: command-line override
zig build run-users -- --server.port=9000

# POSIX shells
APP_SERVER_PORT=9001 zig build run-users

# PowerShell
$env:APP_SERVER_PORT = "9001"; zig build run-users
```

## A small typed route

A controller declares route patterns and typed handlers. `Path`, `Query`,
`Json`, and the return type are part of the handler signature:

```zig
const portico = @import("portico");
const domain = @import("domain");

pub fn UserController(comptime Service: type) type {
    return struct {
        pub const prefix = "/api/users";
        pub const routes = .{
            portico.get("/{id}", getById),
        };

        fn getById(
            svc: *Service,
            id: portico.Path(domain.UserId),
        ) !portico.json(domain.UserVo) {
            const user = try svc.getById(id.value);
            return .{ .value = domain.UserVo.from(user) };
        }
    };
}
```

Route conflicts, missing route declarations, invalid path parameters, and
unsupported handler shapes are compile errors rather than runtime routing
configuration failures.

## Composition, DI, and configuration

The application module is the composition root: it chooses implementations,
registers beans, selects middleware, and collects controller routes.

```zig
const portico = @import("portico");
const app_config = @import("app_config");
const user_service = @import("user_service");
const user_controller = @import("user_controller");
const MemoryUserDao = @import("memory_user_dao");

pub const AppConfig = app_config.AppConfig;
pub const UserDao = MemoryUserDao;
pub const UserService = user_service.UserService(UserDao);
pub const UserController = user_controller.UserController(UserService);

const spec: portico.Spec = .{
    .beans = &.{ UserDao, UserService },
    .config = AppConfig,
    .middleware = &.{ portico.mw.TraceId, portico.mw.Recover },
    .errors = &.{user_service.catalog},
};

pub const App = portico.App(
    spec,
    portico.collectRoutes(spec, &.{UserController}),
);
```

A configuration type is an ordinary Zig struct. Portico applies defaults, the
base `application.zon`, explicit fields from an optional profile file,
environment variables, and command-line overrides in that order. The users
example supplies its base values in `resources/application.zon`.

## Example layout

The users example follows the conventional controller/service/DAO split while
keeping the application wiring explicit:

```text
examples/users/
  main.zig                         # process entry point and server startup
  application.zig                  # composition root: beans, config, routes
  resources/
    application.zon                # external configuration
  src/
    controller/user_controller.zig # HTTP routes, extraction, DTO/VO mapping
    service/user_service.zig       # business orchestration and rules
    service/user_rules.zig         # reusable validation rules
    dao/user_dao.zig               # storage contract
    dao/memory/memory_user_dao.zig # in-memory DAO implementation
    domain/                        # entities, DTOs, VOs, query types
    exception/user_error.zig       # service/DAO errors and catalog
    config/app_config.zig          # typed configuration and Options mapping
  tests/
    controller/                    # HTTP contract tests
    service/                       # business-rule tests
    dao/                           # persistence-semantics tests
    config/                        # configuration-loading tests
```

`main.zig` loads `AppConfig`, derives `portico.Options`, initializes the
application, installs a log sink, and calls `app.run()`. Replacing the memory
DAO is a composition-root change; the service depends on the DAO contract, not
on HTTP or a concrete storage backend.

## Windows packaging

Run `scripts\build-app.bat [none|light|full]` in the project you want to package.
Each entry uses Zig 0.17.1 for Windows x64 ReleaseSafe and installs to its own `dist\`.
The root packages the two framework examples, not a separate framework executable.

| Project directory | Output | Additional requirements |
| --- | --- | --- |
| Repository root | `hello.exe`, `users.exe`, initial `resources/application.zon` | Git Bash on PATH for the repository checks |
| `examples/ssr-svelte` | `ssr-svelte.exe` | None |
| `examples/personal-workbench` | `personal-workbench.exe` | Node.js 24 for the isolated HTTP smoke test |
| `examples/desktop` | `portico-desktop-example.exe`, WebView2 loader and license | WebView2 SDK 1.0.4370.26 |
| `examples/workbench-desktop` | `workbench-desktop.exe`, loader, license, guide and ZIP | WebView2 SDK 1.0.4370.26, Git, Node.js 24 and pnpm 12.29.0 |

Set `WEBVIEW2_SDK` to the extracted SDK directory before running a desktop build.
Set `ZIG_EXE` to select a Zig executable or `CI=true` for unattended operation.
Run `users.exe` from its `dist` directory. Existing `resources/application.zon` is preserved.
The web examples and `desktop` package the checked-in assets. After frontend changes,
regenerate assets first with the pinned pnpm 12.29.0 and the project's frozen lockfile.

`light` (default after successful packaging) removes the project's local Zig cache.
`none` keeps it. `full` also removes the known intermediate binaries and debug files.
Run `scripts\clean.bat [none|light|full]` in the same project to clean separately (default `full`).
Do not run cleanup while that project is building. The release, data, logs, embedded assets,
installed packages and SDK remain in place. The root cleaner does not clean child projects.

### zig-publish pilot

Each project in the table has its own `zig-publish.json`. Run the CLI from that
project directory:

```text
zig-publish check
zig-publish clean --dry-run --mode full
zig-publish build --mode light
zig-publish verify
```

For either desktop project, set `WEBVIEW2_SDK` to the absolute path of the
extracted SDK if it is outside the default NuGet package location. For
`workbench-desktop`, use Node.js 24 with Corepack or set `PNPM_EXE` to an
absolute path to a native pnpm 12.29.0 executable. The project uses the frozen
frontend lockfile. Both entry points extract the four-file ZIP into a private
verification directory and compare all payload hashes before installation.
Run `node examples/workbench-desktop/tests/release-files.mjs` from the repository
root on Windows to check the valid, mismatched, damaged and extra-file cases.

The pilot is validated against the BAT scripts at `3ea45f1`. Use the BAT
scripts for production releases. The pilot cleaner lists individual staged
executables, PDBs, WebView2 loaders, and licenses. The Workbench acceptance
prefix is included in `full`. The pilot keeps the retired
`dist/personal-workbench.exe` and `dist/personal-workbench-windows-x64.zip`.
The Workbench BAT installer removes these two files during migration.

## Build and test commands

Run these from `portico/`:

```sh
zig build                 # build and install the hello/users executables
zig build check             # version, formatting, file length, and test locations
zig build test             # framework and example test suites
zig build test-fuzz        # parser fuzz corpus test
zig build bench -Doptimize=ReleaseFast  # routing and in-memory request benchmarks
```

`check` and the separate compile-error assertions use Bash scripts in `scripts/`.

```sh
zig build test-compile-errors
```

Both steps need `bash` on `PATH`; on Windows, use Git Bash or WSL.
Controller tests dispatch HTTP in memory using `portico.testing.TestApp`.
Fixture initialization binds an ephemeral port but does not start an accept loop.
Server integration tests send requests over loopback.

`bench` compares routing with a simple linear scan, then measures JSON and
text responses in memory, including a 100-worker run. It is not a network load test.

## Linux desktop example

On Ubuntu 24.04 x86_64 (including WSLg), install the system development packages:

```sh
sudo apt install pkg-config libgtk-3-dev libwebkit2gtk-4.1-dev
cd examples/desktop
zig build run
zig build -Doptimize=ReleaseSafe
```

Run from a graphical session. The install tree contains `bin/portico-desktop-example`,
a `.desktop` launcher and its SVG icon under `share/`; install them under a standard
prefix with `bin` on `PATH`. The binary uses the system GTK 3 and WebKitGTK 4.1
runtime (`libgtk-3-0t64`, `libwebkit2gtk-4.1-0` on Ubuntu 24.04), not a bundled browser.

Build the Ubuntu example package from `examples/desktop` with:

```sh
stage=$(mktemp -d)
zig build -Doptimize=ReleaseSafe --prefix "$stage/usr"
cp -R packaging/DEBIAN "$stage/"
dpkg-deb --root-owner-group --build "$stage" portico-desktop-example_0.1.0_amd64.deb
```

The package declares the system runtime dependencies. Window size can be restored;
the compositor controls position and focus. Linux notifications, tray and global
shortcuts are unavailable.

## Portico compared with Spring Boot 3 and axum

| Capability | Portico | Spring Boot 3 | axum |
| --- | --- | --- | --- |
| Typed routing | Compile-time route declarations (`get`, `post`, etc.), route-conflict checks, and typed extractors such as `Path(T)`, `Query(T)`, and `Json(T)`. | Annotation-based mappings such as `@GetMapping`; Java types are checked by the compiler, while mapping/context errors are generally discovered during application startup. | Typed `Router` handlers and extractor traits such as `Path<T>`, `Query<T>`, and `Json<T>`; the router is composed in Rust code. |
| DI | `Spec.beans` declares a compile-time bean graph; handler parameters can receive registered typed beans. | Runtime application context with annotations/configuration and a mature ecosystem of scopes and integrations. | No built-in bean-container convention; shared state is normally passed with `State` or application-owned layers. |
| Configuration | Typed Zig struct plus ZON files, profile files, `APP_*` environment overrides, and `--section.field=value` command-line overrides. | Rich property binding, profiles, environment/config-file conventions, and many integrations. | No single framework-wide configuration model; applications choose crates and their own loading/validation. |
| BF.Core alignment | `portico.core_contracts` provides the concepts used by the examples: `PageQuery`/`PageResult`, `ErrorCatalog`, `ValidationErrors`, and `ErrorResponse`. This is conceptual alignment, not a BF.Core binary or wire-compatibility dependency. | No built-in BF.Core dependency; equivalent DTO, validation, pagination, and error contracts are application code or library choices. | No built-in BF.Core dependency; equivalent contracts are application types and extractors/layers. |

Portico is intentionally closer to a compile-time application toolkit than to a
full enterprise platform. It does not currently promise database drivers or an
ORM, authentication/authorization, OpenAPI generation, distributed tracing,
transactions/AOP, or a Spring-sized integration catalog. The examples are
intended to show the wiring and HTTP contracts, not to imply production
readiness for every deployment. `Options` exposes basic body, connection, and
graceful-drain limits, but no performance or resource-pooling result is claimed
here.
