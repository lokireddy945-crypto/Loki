# Security checklist

- Use HTTPS in production.
- Keep all secrets in deployment environment variables.
- Never commit `.env`.
- Never expose Supabase service-role credentials to frontend code.
- Verify Supabase access tokens on every protected backend request.
- Prefer Supabase JWKS verification with key rotation for production; the included HS256 verifier is only a starter for compatible legacy projects.
- Enforce least privilege and RLS.
- Verify patient/doctor assignment for every clinical record access.
- Keep storage buckets private and use short-lived signed URLs.
- Validate MIME type, file size and file contents.
- Rate-limit authentication, upload and AI endpoints.
- Avoid logging tokens, passwords or sensitive medical content.
- Conduct security and privacy review before real patient data is used.
