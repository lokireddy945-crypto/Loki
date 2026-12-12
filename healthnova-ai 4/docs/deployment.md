# Deployment guide

## Frontend
Deploy `frontend/` to Vercel. Configure `VITE_API_BASE_URL`, `VITE_SUPABASE_URL`, and `VITE_SUPABASE_ANON_KEY`.

## Backend
Deploy `backend/` to Render, Railway or another Python host. Configure environment variables, database connectivity, CORS and JWT verification. Run migrations before accepting traffic.

## Database and Auth
Use Supabase. Configure production redirect URLs, email provider settings, RLS and private storage buckets.

## Production gate
Do not deploy with permissive RLS, development secrets, public medical buckets, untested role checks or unvalidated medical AI claims. Complete security, privacy and applicable regulatory reviews.
