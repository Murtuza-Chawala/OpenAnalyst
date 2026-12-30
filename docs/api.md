# Using the API

The backend describes every route at `http://localhost:8000/docs` while it runs. This page explains what that list does not.
All routes start with `/api/v1`.

## Sign in

`POST /auth/register` and `POST /auth/login` return an access token that is valid for a short time, and set the session as an
HTTP-only cookie. Only `/auth/refresh` and `/auth/logout` read the cookie.

Send the token with every other request:

```
Authorization: Bearer <access_token>
```

`GET /auth/me` returns the account that is signed in.

## Test a model

`POST /providers/test` makes one tiny request. Send `{"config_id": "..."}` for a saved configuration, or
`{"provider": "...", "model": "...", "api_key": "..."}`.

It always answers with status `200`. `ok` says whether the model answered. If it did not, `error` has a `code` and a `message` in
plain words. See the [list of codes](providers.md#error-codes). `usage` and `cost` are those of the test itself.

## What a model can do

- `GET /models?provider=<id>` lists the chat models of a provider.
- `GET /models/capabilities?provider=<id>&model=<name>` takes any name, also of a local model.

| Field | Meaning |
|---|---|
| `supports_json_schema`, `supports_tool_calling` | `null` means unknown, not unsupported |
| `supports_streaming`, `context_window`, `max_output_tokens` | As the names say |
| `source` | Where the values come from: `catalog`, `provider_default` or `unknown` |
| `context_window_is_upper_bound` | `true` for a server you run yourself, which may have loaded the model with less |

## Usage and costs

`GET /usage/summary?days=<n>` returns your totals, and the same for each provider and model.

Every call to a model is logged with its provider, model, purpose, tokens, cost in US dollars and duration. Questions, answers and
keys are never in that log.

- If a provider does not report tokens, they are counted locally and marked `estimated`.
- `cost.source` is `catalog` (priced with LiteLLM's list), `local` (Ollama, free) or `unknown` (then the cost is `null`, not zero).
- Costs are estimates. Discounts, such as for prompt caching or volume, are not included.
