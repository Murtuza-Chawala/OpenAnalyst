# Settings

The backend reads environment variables, and the file `backend/.env` when it runs from the `backend` folder.
Start from `backend/.env.example`: its values work on your own computer.

| Variable | Description | Example |
|---|---|---|
| `DATABASE_URL` | App database | `postgresql+psycopg://user:pass@localhost/openanalyst` |
| `SECRET_KEY` | JWT signing secret | *(generate a long random string)* |
| `ENVIRONMENT` | `production` refuses to start with the default or a short `SECRET_KEY` | `development` |
| `REGISTRATION_ENABLED` | Whether new accounts can be created | `true` |
| `DEMO_MODE` | Adds **Try the demo** to the sign-in page: made-up data and no key. See [Let people try it](demo.md) | `false` |
| `CUSTOM_MODEL_ADDRESSES_ENABLED` | Lets users enter a model address, for Ollama and OpenAI-compatible servers. Set to `false` on a shared server, because the server calls the addresses users enter | `true` |
| `KEY_STORAGE_MODE` | `browser` (keys sent per request) or `server` (encrypted at rest) | `browser` |
| `ENCRYPTION_KEY` | Required if `KEY_STORAGE_MODE=server` | *(32-byte base64 key)* |
| `ENCRYPTION_KEY_PREVIOUS` | Comma-separated retired master keys, kept only while rotating | *(32-byte base64 keys)* |
| `LLM_MAX_RETRIES` | Retries for rate limits, provider outages and connection errors | `2` |
| `LLM_RETRY_BASE_DELAY_SECONDS` | First retry delay; later delays double with jitter | `1.0` |
| `SANDBOX_BACKEND` | `docker`, `e2b`, or `local-dev` (⚠️ unsafe) | `docker` |
| `DATABASE_CONNECTORS_ENABLED` | Lets users import tables from PostgreSQL and MySQL. Set to `false` on a shared server, because the server opens connections to the hosts users enter | `true` |
| `MAX_UPLOAD_MB` | Upload limit | `200` |
| `UPLOAD_STORAGE_DIR` | Local directory for uploaded dataset files | `./storage/uploads` |
| `MAX_REQUEST_SIZE_MB` | Maximum size for any request body | `200` |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Both keys turn on the Free and Pro plans. Without them every feature is free. See [Selling Pro](payments.md) | *(empty)* |
| `RAZORPAY_WEBHOOK_SECRET` | Lets Razorpay report payments and refunds | *(empty)* |
| `PRO_MONTHLY_INR`, `PRO_YEARLY_INR` | Prices in whole rupees | `499`, `4999` |
| `PRO_EMAILS` | Comma-separated accounts that always have Pro, such as your own | *(empty)* |
| `CORS_ORIGINS` | Allowed frontend origins | `http://localhost:5173` |
| `RATE_LIMIT_REQUESTS` | Requests allowed per client within the rate-limit window | `120` |
| `RATE_LIMIT_WINDOW_SECONDS` | Rate-limit window length in seconds | `60` |
| `CONVERSATION_RETENTION_DAYS` | Days to keep conversations nobody opened again. `0` means forever. See [What is kept](data.md) | `0` |
| `SENTRY_DSN` | Sends unexpected errors to Sentry or a compatible server. See [Monitoring](monitoring.md) | *(empty)* |
| `USAGE_RETENTION_DAYS` | Days to keep the log of model calls. `0` means forever | `400` |
| `UPLOADS_PER_HOUR` | Uploads and imports for each user. `0` means no limit, also below | `60` |
| `QUERIES_PER_HOUR` | Questions, queries and analyses for each user | `600` |
| `SANDBOX_MINUTES_PER_DAY` | Python analysis time for each user | `30` |
| `STORAGE_MB_PER_USER` | Total size of a user's uploaded files | `5000` |

- Rate limits and quotas are counted in the memory of the API process, so run one process, as the Docker setup does. More of them need a shared store such as Redis.
- `CORS_ORIGINS` takes several addresses, separated by commas.
- To make an `ENCRYPTION_KEY`, run this in `backend/`:

```bash
python -c "from app.core.encryption import generate_encryption_key as g; print(g())"
```

How stored keys are encrypted, and how to change the key: [encrypting stored keys](decisions/0005-server-side-key-encryption.md).

Never commit `.env` files or API keys.
