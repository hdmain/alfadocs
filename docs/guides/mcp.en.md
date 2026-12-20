# Connecting AlfaHost MCP to AI tools

AlfaHost has a built-in **MCP** (Model Context Protocol) server. It lets an AI assistant manage your servers: read and write files, send console commands, restart a server or change startup variables. It authenticates with the same [API key](api-keys.md) you use in the panel.

## What you need

- **MCP server URL:** `https://cp.alfahost.eu/api/mcp` (alias: `https://cp.alfahost.eu/mcp`)
- **API key** (starts with `ahk_`). Create it in **Settings → API** (see [API keys](api-keys.md)). API access must be enabled.
- Header: `Authorization: Bearer ahk_...`

The transport is **Streamable HTTP**. The same section in the panel (**Settings → API → MCP for AI clients**) shows a ready-to-copy configuration.

## Available tools

| Tool | What it does |
|---|---|
| `list_servers`, `open_server` | list servers and pick the active one |
| `list_files`, `read_file`, `write_file`, `create_folder` | file operations |
| `upload_file`, `pull_file` | uploading files (large ones: `pull_file` from a URL) |
| `list_startup_vars`, `set_startup_var` | startup variables (e.g. a bot `TOKEN`) |
| `power` | start, stop, restart, kill |
| `send_command`, `read_console` | server console |
| `web_search` | web search |

!!! warning "Mind the permissions"
    The key gives the assistant the same abilities you have in the server panel. Do not enable **Allow purchases** unless needed, and never paste the key into a chat. You can delete the key in the panel at any time.

## Claude Code

One command in your terminal:

```bash
claude mcp add --transport http alfahost https://cp.alfahost.eu/api/mcp \
  --header "Authorization: Bearer ahk_YOUR_KEY"
```

Check with `claude mcp list`, or `/mcp` inside a session. Add `--scope user` to make it available in every project.

## Claude (Desktop app)

The **Connectors** window in Claude supports remote servers with no authentication or with OAuth, while AlfaHost uses a key in a header. The simplest way is the `mcp-remote` bridge (needs Node.js). In the config file (**Settings → Developer → Edit Config**, file `claude_desktop_config.json`) add:

```json
{
  "mcpServers": {
    "alfahost": {
      "command": "npx",
      "args": [
        "-y", "mcp-remote",
        "https://cp.alfahost.eu/api/mcp",
        "--header", "Authorization:${ALFAHOST_AUTH}"
      ],
      "env": { "ALFAHOST_AUTH": "Bearer ahk_YOUR_KEY" }
    }
  }
}
```

Restart the app. The AlfaHost tools appear in the chat window.

## Cursor

Open **Settings → MCP → Add new MCP server** or edit `~/.cursor/mcp.json` (per project: `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "alfahost": {
      "url": "https://cp.alfahost.eu/api/mcp",
      "headers": {
        "Authorization": "Bearer ahk_YOUR_KEY"
      }
    }
  }
}
```

The server should turn green. You can copy the same configuration from the panel with the **Copy configuration** button.

## Codex (OpenAI)

In `~/.codex/config.toml`:

```toml
[mcp_servers.alfahost]
url = "https://cp.alfahost.eu/api/mcp"
bearer_token_env_var = "ALFAHOST_API_KEY"
```

Pass the key as an environment variable so it is not stored in the file:

```bash
export ALFAHOST_API_KEY="ahk_YOUR_KEY"
codex
```

`codex mcp list` shows configured servers. Older Codex versions may need an update, as remote MCP servers with a token were added later.

## ChatGPT

Connectors in ChatGPT work with remote MCP servers that need no authentication or use OAuth sign-in. AlfaHost uses a key in the `Authorization` header, so you **cannot connect it directly** in ChatGPT settings. To work with servers through an OpenAI tool, use **Codex** (above).

!!! note
    AI tools change quickly. If your ChatGPT version allows a custom authorization header, use `https://cp.alfahost.eu/api/mcp` with the header `Authorization: Bearer ahk_...`.

## Testing the connection

Ask the assistant:

> List my AlfaHost servers and show the last 20 console lines of the first one.

If you get the server list, the connection works.

## Troubleshooting

| Symptom | Cause |
|---|---|
| `401 unauthorized` | wrong or deleted key, missing `Bearer` in the header |
| `403 customer API is disabled` | enable API access in **Settings → API** |
| `429 too many requests` | too many requests or failed attempts, wait a moment |
| no tools in the client | restart the client after changing the config |
