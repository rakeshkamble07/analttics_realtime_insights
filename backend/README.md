# Analytics Realtime Insights API

FastAPI backend using PostgreSQL, SQLAlchemy, and Alembic. The first API
milestone provides health/readiness checks and cookie-based account
registration, login, logout, and current-user endpoints.

## Run with Docker

From this directory:

```powershell
docker compose up --build
```

The API is available at `http://localhost:8000`; interactive API docs are at
`http://localhost:8000/docs`. The compose setup uses a development-only
PostgreSQL password. Do not use it outside local development.

To stop the services, run `docker compose down`. The database data remains in
the named Docker volume.

## Run the API locally

Start PostgreSQL first, then from this directory:

```powershell
Copy-Item .env.example .env
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload
```

Set `DATABASE_URL` in `.env` to the PostgreSQL instance. `FRONTEND_ORIGINS`
accepts a comma-separated list. Set `SESSION_COOKIE_SECURE=true` when serving
the API over HTTPS. For a frontend hosted on a different site, use HTTPS and
set `SESSION_COOKIE_SAMESITE=none`; keep the allowed frontend origins exact.

Before production, replace the development database credentials and configure
HTTPS, a secure cookie, and a production database. Rate limiting, email
verification, and password recovery are not part of this initial milestone.

## Frontend

Set `NEXT_PUBLIC_API_URL=http://localhost:8000` in the Next.js environment.
Login and signup send requests to `/api/v1/auth/login` and
`/api/v1/auth/register` with credentials enabled so the API can set its
HTTP-only session cookie. The API's allowed origins must include the frontend
origin.

## Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/health` | Liveness check |
| `GET` | `/api/v1/ready` | Database readiness check |
| `POST` | `/api/v1/auth/register` | Create account and session |
| `POST` | `/api/v1/auth/login` | Authenticate and create session |
| `POST` | `/api/v1/auth/logout` | Revoke session and clear cookie |
| `GET` | `/api/v1/auth/me` | Return the authenticated account |
| `GET` | `/api/v1/products` | List products; supports search, category, active status, and pagination |
| `POST` | `/api/v1/products` | Create a product |
| `GET` | `/api/v1/products/{product_id}` | Get a product |
| `PUT` | `/api/v1/products/{product_id}` | Replace a product |
| `DELETE` | `/api/v1/products/{product_id}` | Delete a product |
| `GET` | `/api/v1/orders` | List orders; supports search, status, payment method, and pagination |
| `POST` | `/api/v1/orders` | Create an order |
| `GET` | `/api/v1/orders/{order_id}` | Get an order |
| `PATCH` | `/api/v1/orders/{order_id}` | Update order fields |
| `DELETE` | `/api/v1/orders/{order_id}` | Delete an order |

Product and order endpoints require an authenticated session. Monetary values
are returned as decimal strings to preserve precision. The initial order model
matches the current dashboard's single-product-per-order view.

Run tests from this directory with `pytest`.
