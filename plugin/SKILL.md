---
name: slashtype
description: Use when the user asks to recall, reuse, save, or import text snippets, canned replies, prompt templates, code/CLI commands, or role starter packs in their Slashtype cloud library.
version: 1.1.0
author: Slashtype <hello@slashtype.co>
license: MIT
triggers:
  - find my snippet
  - save this as a snippet
  - reuse this reply
  - save this prompt
  - import my textexpander snippets
  - import my raycast snippets
  - import my espanso snippets
  - install starter snippets
  - check my slashtype library
---

# Using Slashtype in Grok Bot and Cursor

Slashtype connects to the user's cloud-synced snippet library via OAuth 2.1 (`https://slashtype.co/api/mcp/library`). Snippets saved here expand across Mac, Windows, iPhone, Android, Chrome/Firefox/Edge, Gmail, Outlook, Intercom, Zendesk, Slack, VS Code, Raycast, and Alfred whenever the user types `/keyword`.

## Tools

- `find_snippets`: Search the user's saved replies, templates, prompts, links, or commands by keyword, name, or text. Omit `query` to list keywords and names without returning full snippet bodies.
- `save_snippets`: Save one or more reusable texts under short keywords starting with `/` (e.g., `/refund`, `/pr`, `/standup`). Supports `[blank]` fill-ins (navigated with Tab), `{date}`, `{clipboard}`, and `{cursor}`. Existing keywords are never overwritten.
- `import_snippets`: Import raw exports from TextExpander (CSV), Raycast (JSON), Espanso (YAML), AutoHotkey, Beeftext, or aText directly into the user's library.
- `list_starter_packs`: Browse curated starter packs by role or workflow (engineering, git/terminal, customer support, sales SDR, recruiting, legal, clinical, executive ops).
- `install_starter_pack`: Add all shortcuts from a curated starter pack into the user's library in one step.
- `library_status`: Check how many snippets are in the library and how many slots remain on the user's plan.

## Handling the free 20-snippet limit

A free Slashtype library holds 20 snippets with no card required. If `save_snippets`, `import_snippets`, or `install_starter_pack` reports `limit_reached: true` and returns an `upgrade_url`, share that link directly with the user so they can unlock unlimited snippets and ask you to retry the save in the same session.

## Security & permissions

This OAuth connection can read matching snippets and add new ones only. It can never modify or delete existing snippets, and it never reads what the user types outside the chat.
