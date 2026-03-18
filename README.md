# WidgetBridge SDK

WidgetBridge SDK bundles UI widgets and an MCP server that let ChatGPT search and preview blog/text content, and render interactive UI inside the chat interface.

## What's inside

- UI widgets built with Vite + React in [ui-sdk/src](ui-sdk/src).
- Widget build orchestration in [ui-sdk/build-all.mts](ui-sdk/build-all.mts), producing self-contained HTML/JS/CSS bundles in [ui-sdk/dist](ui-sdk/dist).
- MCP server implementation in [mcp-server/src/server.js](mcp-server/src/server.js), backed by [blogposts.en.json](blogposts.en.json).

## Prerequisites

- Node.js 18+
- pnpm 10.x (workspace uses pnpm; npm/yarn will need adjustments)

## Install dependencies

From the repository root:

```bash
pnpm install
```

## Build and serve widget assets

```bash
# from repository root
pnpm build
```

Notes:

- `pnpm build` runs the `ui-sdk` build script and writes output to `ui-sdk/dist`.
- `pnpm serve` serves `ui-sdk/dist` on `http://localhost:4444` with CORS enabled.

## Local development

- Widget dev server: `pnpm dev`
- Type checks: `pnpm tsc`

## Run the MCP server

```bash
pnpm --filter mcp-server start
```

The server listens on `PORT` (default `8001`) and exposes:

- MCP HTTP endpoint at `POST /mcp` (session managed via `Mcp-Session-Id` header)
- Optional transport/session lifecycle calls on `GET /mcp` and `DELETE /mcp`

Tools available via the server:

- `search_articles` – keyword search across title, lead, and author
- `filter_articles_by_date` – date range filtering
- `filter_articles_by_author` – author search
- `list_recent_articles` – latest articles (newest first)
- `get_article_preview` – formatted preview by title

## Using with ChatGPT (Apps SDK)

1. Build and serve assets so they are reachable at your `BASE_URL`.
2. Start the MCP server and note the MCP endpoint (`/mcp`).
3. In ChatGPT Developer Mode, add a connector that points to the MCP endpoint. The widgets load from the asset host you configured.

## Customization tips

- Replace or enrich article data in [blogposts.en.json](blogposts.en.json). Entries with missing slugs, titles, or invalid publication dates are filtered at load time.
- Adjust build outputs or CSS bundling behavior in [ui-sdk/build-all.mts](ui-sdk/build-all.mts).
