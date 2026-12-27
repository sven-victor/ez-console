# Global Search

This guide describes the console-wide search entry: a header field that opens a command palette, local navigation hits, and backend retrievers aggregated by `GET /api/search`.

## Overview

- The header control looks like a search field. Click it, or press `Ctrl+K` / `Cmd+K`, to open a centered command palette.
- Empty queries show recent visits and permitted navigation pages. They do not call the backend.
- Non-empty queries filter local pages immediately, then debounce a backend search by 250ms.
- Built-in retrievers cover users, roles, service accounts, and tasks. Host applications can register extra retrievers and navigation items.

## Header and palette

The shortcut hint is `Ctrl K` on Windows and Linux, and `⌘ K` on macOS. `Esc`, the mask, or a successful jump closes the palette. Arrow keys move the active hit; `Enter` opens it.

Layout placement:

- `classic`, `workspace`, and `topnav`: the field sits in the header.
- `mix`: a narrower field sits between the module menu and the right-side actions.
- Custom layout functions receive the same node on `LayoutContext.search`.

## Backend registration

Register host retrievers during process startup, before the server accepts traffic:

```go
if err := server.RegisterSearchRetriever(logsRetriever{}); err != nil {
    return err
}
```

A retriever implements:

```go
type Retriever interface {
    Name() string
    Priority() int
    Permissions() []string
    Match(query search.Query) bool
    Search(ctx context.Context, req search.Request) ([]search.Hit, error)
}
```

Rules:

- `Name` is a stable unique id such as `logs.entries`. Duplicate names fail.
- Empty `Permissions` means any authenticated caller may run the retriever. Otherwise the caller needs any listed permission.
- `Match` must be cheap and local. A false result skips `Search`.
- Retrievers enforce row-level visibility themselves. The framework supplies identity, organization, language, and a permission checker on `search.Request`.

`GET /api/search` accepts `q` (1 to 100 characters), optional `limit` (max 32), and optional `lang`. Success uses the existing `{code:"0", data}` envelope. A completed search is `200` even when some retrievers fail; failures appear in `data.errors`.

## Hit contract

Required hit fields: `id`, `provider`, `type`, `group`, `title`, `url`. `url` must be an in-app path that starts with `/`.

Optional fields: `subtitle`, `tags`, `icon`, `score`.

`group`, `type`, and `tags` are stable keys. The palette translates `search.group.<group>` and `search.tag.<tag>`. Entity titles and most subtitles stay as stored.

Built-in status tags use stored keys:

- User: `active`, `disabled`, `locked`, `password_expired`, `pending_activation`
- Service account: `active`, `disabled`
- Task: `pending`, `running`, `success`, `failed`, `cancelled`

## Frontend registration

Export from `ez-console`:

```ts
import { registerSearchItem, unregisterSearchItem } from 'ez-console';

registerSearchItem({
  id: 'logs.viewer',
  group: 'navigation',
  type: 'page',
  url: '/logs',
  titleKey: 'menu.logs',
  keywords: ['audit', '日志'],
  permissions: ['system:audit_log:view'],
});
```

Registering the same `id` replaces the previous item. Items whose `url` does not start with `/` are ignored.

Host applications can add group and tag strings with `registerI18nResource`.

## Built-in retrievers

| Provider | Permission | Result URL |
|---|---|---|
| `authorization.users` | `authorization:user:list` | `/authorization/users/:id` with `authorization:user:view`, otherwise `/authorization/users` |
| `authorization.roles` | `authorization:role:view` | `/authorization/roles` |
| `authorization.service_accounts` | `authorization:service_account:list` | `/authorization/service-accounts/:id` with `authorization:service_account:view`, otherwise the list page |
| `task.tasks` | authenticated caller; `task:list` sees all tasks, others see their own | `/tasks/:id` |
