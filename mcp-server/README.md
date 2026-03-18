# Unic Blog MCP Server

A **Model Context Protocol (MCP)** server that enables ChatGPT to discover, search, and display rich previews of blog articles from `blogposts.en.json`.

## 🎯 Features

### 1. Content Discovery & Navigation

The server provides multiple tools for discovering and navigating blog content:

- **Search Articles** - Search by keyword in titles, summaries, and author names
- **Filter by Date** - Find articles within a specific date range
- **Filter by Author** - Find all articles by a specific author
- **List Recent** - Get the most recently published articles
- **Get Preview** - Get detailed information about a specific article

### 2. Rich Article Previews

Each article preview includes:

- **Title** - Full article title with formatting
- **Publication Date** - Formatted publication date
- **Author** - Author name
- **Article URL** - Link to full article
- **Lead/Summary** - Article summary or introduction

## 📦 Installation

```bash
cd mcp-server
pnpm install
```

## 🚀 Running the Server

### Start the server (default port 8001)

```bash
pnpm start
```

### Development mode with auto-reload

```bash
pnpm dev
```

### Custom port

```bash
PORT=9000 pnpm start
```

### Server Endpoints

Once running, the server provides:

- **MCP HTTP Endpoint**: `POST http://localhost:8001/mcp` (session via `Mcp-Session-Id` header)
- **Optional Lifecycle Methods**: `GET http://localhost:8001/mcp`, `DELETE http://localhost:8001/mcp`

## 🛠️ Available Tools

### `search_articles`

Search blog articles by keyword.

**Parameters:**

- `query` (required) - Search keyword or phrase
- `limit` (optional) - Maximum results to return (default: 10)

**Example:**

```json
{
  "query": "artificial intelligence",
  "limit": 5
}
```

### `filter_articles_by_date`

Filter articles by publication date range.

**Parameters:**

- `startDate` (optional) - Start date in ISO format (YYYY-MM-DD)
- `endDate` (optional) - End date in ISO format (YYYY-MM-DD)
- `limit` (optional) - Maximum results to return (default: 10)

**Example:**

```json
{
  "startDate": "2025-01-01",
  "endDate": "2025-12-31",
  "limit": 10
}
```

### `filter_articles_by_author`

Filter articles by author name.

**Parameters:**

- `authorName` (required) - Author name or partial name
- `limit` (optional) - Maximum results to return (default: 10)

**Example:**

```json
{
  "authorName": "Philippe Surber",
  "limit": 5
}
```

### `list_recent_articles`

List the most recent articles.

**Parameters:**

- `limit` (optional) - Maximum results to return (default: 10)

**Example:**

```json
{
  "limit": 10
}
```

### `get_article_preview`

Get detailed preview of a specific article.

**Parameters:**

- `title` (required) - Article title or partial title

**Example:**

```json
{
  "title": "AI agents are coming"
}
```

## 📚 Widget Resources

The server exposes widget templates as MCP resources (for Apps SDK rendering):

- `ui://widget/article-list.html`
- `ui://widget/article-preview.html`

These resources return `text/html+skybridge` content used by ChatGPT to render interactive UI widgets.

## 💬 Integration with ChatGPT

### Example Natural Language Queries

Once connected to ChatGPT, you can use natural language:

**Search Examples:**

- "Find articles about artificial intelligence"
- "Search for posts mentioning Holacracy"
- "What articles talk about digital transformation?"

**Filter by Date:**

- "Show me articles from December 2025"
- "Find blog posts published in 2025"
- "What articles were published between January and March 2025?"

**Filter by Author:**

- "Show me articles written by Philippe Surber"
- "Find all posts by Jörg Nölke"
- "What has Manfred Bacher written?"

**Recent Articles:**

- "What are the 10 most recent blog posts?"
- "Show me the latest articles"
- "List recent blog posts"

**Article Preview:**

- "Show me details about the article 'AI agents are coming: How to get your website ready'"
- "Get the preview for 'Hellobetty'"
- "Display the article about holacracy"

## 📊 Article Data Structure

Each article includes:

```typescript
{
  slug: string;           // Unique identifier
  title: string;          // Article title
  publicationDate: string; // ISO date string
  lead: string;           // Summary/intro
  author: {
    name: string;         // Author name
  };
  keyvisual?: object;     // Optional image data
  body?: object;          // Optional full content
}
```

## 🎨 Example Article Preview

```markdown
**AI agents are coming: How to get your website ready**

📅 Published: February 3, 2025
✍️ Author: Marco Ghinolfi
🔗 Read full article: https://www.unic.com/en/magazine/ai-agents-are-coming-how-to-get-your-website-ready

Imagine this: A potential customer commissions a digital assistant to analyse
your products and compare them with those of the competition. This is not
science fiction - it will soon be part of everyday life, thanks to AI agents
like OpenAI's Operator.

With the introduction of such AI agents, it is becoming increasingly important
to optimise your website not only for humans, but also for digital assistants.
```

## 🏗️ Architecture

The server is built using:

- **Node.js** - Runtime environment
- **MCP SDK** - Model Context Protocol implementation
- **SSE Transport** - Server-Sent Events for real-time communication
- **Zod** - Schema validation for tool inputs
- **JavaScript (ESM)** - Server implementation

## 📁 Data Source

The server reads blog articles from:

```
../blogposts.en.json
```

Articles with null slugs or titles are automatically filtered out for better usability.

## 🔧 Troubleshooting

### Server not starting?

```bash
cd mcp-server
pnpm install
pnpm start
```

### Port already in use?

Change the port:

```bash
PORT=9000 pnpm start
```

### Blog data not loading?

Verify the blogposts.en.json file exists in the parent directory:

```bash
ls -la ../blogposts.en.json
```

## 📝 Development

### Project Structure

```
mcp-server/
├── src/
│   ├── server.js        # Main MCP server implementation
│   ├── article-service.js
│   ├── widget.js
│   ├── config.js
│   └── cors-utils.js
├── package.json        # Package configuration
└── README.md          # This file
```

### Technologies Used

- **@modelcontextprotocol/sdk** - MCP protocol implementation
- **zod** - Runtime type validation
- **Node.js HTTP** - Local/serverless runtime transport

## 📄 License

Private package for Unic internal use.
