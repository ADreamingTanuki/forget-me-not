# Forget Me Not

A mobile app built with Tauri 2, React 19 and TypeScript.

> **Status:** early development. The app is currently a blank, phone-shaped window with a faded forget-me-not flower in the background.

<!-- TODO: add a one or two sentence description of what the app is for. -->

## Prerequisites

- [Node.js](https://nodejs.org/) and npm
- [Rust](https://www.rust-lang.org/tools/install)
- The [Tauri 2 system prerequisites](https://tauri.app/start/prerequisites/) for your platform

## Getting started

```sh
npm install
npm run tauri dev
```

## Commands

| Command | Purpose |
|---|---|
| `npm run tauri dev` | Run the full desktop app |
| `npm run dev` | Run the frontend only, in a browser |
| `npm run build` | Type-check and build the frontend |
| `npm run tauri build` | Build a production bundle |

## Project layout

- `src/` is the React frontend. Components live in `src/components/`.
- `src-tauri/` is the Rust backend and Tauri configuration.
- `app-icon.svg` is the source for the app icons. After editing it, run `npx tauri icon app-icon.svg` to regenerate everything in `src-tauri/icons/`.

## Recommended IDE setup

- [VS Code](https://code.visualstudio.com/) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)
