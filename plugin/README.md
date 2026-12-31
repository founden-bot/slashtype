# Slashtype Plugin for Grok Bot, Cursor & MCP

Connect your [Slashtype](https://slashtype.co/claude) snippet library to **Grok Bot**, **Cursor**, **Claude**, **ChatGPT**, and **VS Code** via OAuth 2.1 remote MCP (`https://slashtype.co/api/mcp/library`).

## What it does

- **Recall saved replies & prompts (`find_snippets`):** Search your personal or team library by `/keyword`, title, or topic and pull the exact text into your conversation or code editor.
- **Save new shortcuts (`save_snippets`):** Turn any reply, prompt, or command into a `/keyword` snippet with `[blank]` Tab fill-ins, `{date}`, `{clipboard}`, and `{cursor}` — synced automatically to Mac, Windows, iPhone, Android, and browsers.
- **Start fast with role packs (`list_starter_packs`, `install_starter_pack`):** Load curated engineering, git/terminal, support, recruiting, sales, and operations packs straight into your library.
- **Import existing expanders (`import_snippets`):** Bring over TextExpander CSV, Raycast JSON, Espanso YAML, AutoHotkey, Beeftext, or aText exports without losing keywords.
- **Check capacity (`library_status`):** Inspect snippet count and plan headroom before bulk imports.

## Authentication & Privacy

- Standard OAuth 2.1 Authorization Code + PKCE (`S256`) with RFC 9728 (`/.well-known/oauth-protected-resource/api/mcp/library`) and RFC 7591 Dynamic Client Registration (`/api/oauth/register`).
- Scoped to **read and add only** — assistants can never edit or delete existing snippets.
- Free for 20 snippets with no card required. Turn off any connection anytime at `slashtype.co/app/keys`.

## Endpoints

- **Remote MCP (OAuth 2.1, Streamable HTTP):** `https://slashtype.co/api/mcp/library`
- **Documentation:** [slashtype.co/claude](https://slashtype.co/claude)
- **Privacy Policy:** [slashtype.co/legal/privacy](https://slashtype.co/legal/privacy)
- **Terms of Service:** [slashtype.co/legal/terms](https://slashtype.co/legal/terms)
- **Support:** hello@slashtype.co
