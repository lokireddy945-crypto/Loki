# Setup guide

## Requirements
- Python 3.12+
- Node.js 20+
- Docker Desktop (optional)
- Supabase project for hosted authentication and database/storage

## Local setup
1. Copy `.env.example` to `.env` at repository root.
2. Set `DATABASE_URL` to a PostgreSQL database.
3. Set Supabase URL and anon key for the frontend.
4. Set backend Supabase JWT verification configuration.
5. Start backend and frontend using commands in README.

## Supabase Auth
- Enable email/password provider.
- Configure email confirmation.
- Add local and production redirect URLs.
- Customize verification and recovery email templates.
- For Google sign-in, configure OAuth credentials in Supabase.
- Do not treat a requested role in user metadata as trusted authorization. Provision verified roles server-side.

## Storage
Create private buckets for patient-profile-images, skin-images, hair-images, medical-documents, mri-images, doctor-credentials and generated-reports. Add restrictive storage policies. Use signed URLs and validate object ownership on the backend.

## Important
The included SQL is a starter schema. Review all policies and add complete doctor assignment, admin, storage, consent and audit authorization rules before handling real data.
