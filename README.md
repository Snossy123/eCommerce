# Uomo Storefront Frontend

Next.js App Router storefront and admin UI integrated with the Senso-ERP Laravel API.

## Environment Variables

Create `.env.local`:

```bash
NEXT_PUBLIC_ERP_URL=http://localhost:8000
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000
```

## Scripts

```bash
npm run dev         # local development
npm run lint        # eslint checks
npm run test        # unit tests (vitest)
npm run test:e2e    # smoke e2e (playwright)
npm run build       # production build
```

## API/Auth Contract

- Auth uses Sanctum token from `POST /sanctum/token`.
- Token is stored in localStorage (`uomo_sanctum_token`).
- Authenticated requests send `Authorization: Bearer <token>`.
- Theme settings are loaded from `GET /api/theme` and saved to `POST /api/theme`.

## Deployment

- Deploy frontend to Vercel.
- Configure `NEXT_PUBLIC_ERP_URL` in Vercel environment settings.
- Ensure ERP CORS allows local and production storefront domains.
