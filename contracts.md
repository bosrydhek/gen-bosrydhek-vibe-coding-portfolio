# API Contracts — Gen Bosrydhek Portfolio

## Database: Neon (Postgres)
Connection via `DATABASE_URL` env var (format: `postgresql+asyncpg://...?sslmode=require`)

## Tables & Endpoints

| Table | Endpoint | Method | Notes |
|---|---|---|---|
| profile | `/api/profile` | GET | Single row — bio, title, location, etc. |
| tools | `/api/tools` | GET | Toolset list |
| services | `/api/services` | GET | Service offerings |
| current_work | `/api/current-work` | GET | Active project(s) |
| portfolio_items | `/api/portfolio` | GET | Portfolio gallery |
| support_tiers | `/api/support-tiers` | GET | Donation tiers (Stripe MOCKED) |
| important_links | `/api/links` | GET | External links |
| recent_posts | `/api/posts` | GET | Blog posts |
| social_links | `/api/social` | GET | Social profiles |
| contact_messages | `/api/contact` | POST | Contact form submissions |

## Frontend Integration
- Each component fetches from its API endpoint on mount
- Falls back to mock data if the API is unreachable
- `src/utils/api.js` centralises all fetch calls

## Seed
- `POST /api/seed` populates all tables with initial mock data (run once)
