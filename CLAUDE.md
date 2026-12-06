# CLAUDE.md


## Status

Tauri 2 + React 19 + TypeScript (Vite), targeting mobile. The starter demo has been removed. The app is currently a blank, phone-shaped (390x693, 16:9, non-resizable) window with a warm brown background and a low-contrast forget-me-not SVG behind an empty `<main className="app">` in [src/App.tsx](src/App.tsx). The Rust backend has no commands yet (`generate_handler![]` in [src-tauri/src/lib.rs](src-tauri/src/lib.rs)). There are no tests, linter, or formatter configured, and the directory is not a git repository.

The app icon source is [app-icon.svg](app-icon.svg) (high-contrast cream flower on dark brown). Regenerate all icon sizes in `src-tauri/icons/` with `npx tauri icon app-icon.svg`. [README.md](README.md) is the project's own readme.

### Styling conventions

- Colours live in CSS variables on `:root` in [src/App.css](src/App.css): `--bg`, `--flower`, `--flower-heart`, `--text`.
- "Faded" visuals are achieved with close colour values, not `opacity` (user preference).
- The background flower is [src/components/ForgetMeNot.tsx](src/components/ForgetMeNot.tsx): an inline SVG (five rotated petal ellipses plus a centre circle) positioned absolutely behind content via the `.flower` class.


## The Agent's Role

This is a project for learning and growth of the developer writing it. The agent should take care to carefully and clearly explain the steps that are being taken, and leave appropriate documentation comments using the jsdoc format to explain the purpose of all code it writes. 
- When commenting, only comment about the purpose and intended use of a function.
- Never use comments to explain what a function does directly plain english.
- Keep track of what code concepts the user understands in project memory. Only use these concepts when generating code. If the agent is not sure what the user understands, it should ask.

## Comment Rules

Do not use unncessary negative qualifers, and simplify comments as much as possible to minimize reading time.
```js
/**
 * Gives the screens the newest `count` entries together with the
 * sessions they belong to, and nothing else.
 */
function getRecentEntriesWithSessions(count: number) {}
```
contains redundant information through 'and nothing else'.
Corrected:
```js
/**
 * returns the newest `count` entries and sessions they belong to.
 */
function getRecentEntriesWithSessions(count: number) {}
```

Another example
```js
/**
 * Gives access to the whole store (tags, both colour palettes,
 * sessions and entries) for screens that need more than recent items.
 */
```
Is too wordy. Instead write:
```js
/**
 * @returns all data in the store.
 */
```

## Commands

Run from the repo root (npm is the package manager):

- `npm run tauri dev` — run the full desktop app (starts Vite via `beforeDevCommand`, then compiles and launches the Rust shell)
- `npm run dev` — Vite frontend only, in a browser (Tauri `invoke` calls will fail outside the Tauri webview)
- `npm run build` — `tsc` type-check, then `vite build` into `dist/`
- `npm run tauri build` — production bundle (runs `npm run build` first, then `cargo build --release`)
- `cargo check` / `cargo build` in `src-tauri/` — Rust-only compile checks

There is no test runner. Type-checking happens only via `npm run build` (`tsc`).

## Architecture

Two-process Tauri app: a React frontend rendered in a webview and a Rust backend that owns the window and native capabilities.

- **Frontend** (`src/`, entry [src/main.tsx](src/main.tsx)): Vite + React; components live in `src/components/`. Calls Rust through `invoke("<command>", args)` from `@tauri-apps/api/core` (no commands exist yet).
- **Backend** (`src-tauri/`): the crate is a lib + bin split. Real logic lives in `run()` in [src-tauri/src/lib.rs](src-tauri/src/lib.rs) (lib name `forget_me_not_lib`, also the mobile entry point); [src-tauri/src/main.rs](src-tauri/src/main.rs) only calls it. Commands are `#[tauri::command]` functions and must be registered in `tauri::generate_handler![...]` in `run()` or the frontend `invoke` will fail.
- **Permissions**: Tauri 2 capability files in [src-tauri/capabilities/default.json](src-tauri/capabilities/default.json) gate which plugins/APIs the webview may use. Adding a plugin (e.g. `tauri-plugin-opener`, already installed) usually requires both `.plugin(...)` in `run()` and a permission entry here.
- **Config**: [src-tauri/tauri.conf.json](src-tauri/tauri.conf.json) wires the two sides together: dev URL `http://localhost:1420`, `frontendDist` is `../dist`, window is 390x693 (16:9 portrait) and not resizable, CSP is disabled (`null`).

## Gotchas

- Vite is pinned to port **1420** with `strictPort: true` ([vite.config.ts](vite.config.ts)); `tauri dev` fails if the port is taken. The Vite watcher ignores `src-tauri/`.
- `src-tauri/target/` (large Rust build output) and `node_modules/` are in the tree; exclude them when searching.
- Release profile uses LTO, `opt-level = 3`, `panic = "abort"`, and stripped symbols, so release builds are slow.

