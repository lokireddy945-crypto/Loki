# Implementation status

## Included in this starter
- React/Vite landing page and basic navigation.
- Supabase Auth sign-up/sign-in integration when frontend credentials are configured.
- FastAPI health endpoint.
- Bearer-token protected identity endpoint (starter HS256 verification; configure correctly).
- Assessment create/list/read API scaffold using SQLAlchemy.
- AI endpoint that explicitly reports `not_configured`.
- PostgreSQL schema starter and initial RLS policies.
- Docker Compose, Dockerfiles and a basic backend test.

## Not yet implemented or not production-ready
- Full OTP UI, Google OAuth UI, password recovery UI and two-factor authentication.
- Production JWKS verification and key rotation.
- Complete SQLAlchemy migrations and all required entities.
- Complete doctor/admin authorization and doctor-patient assignment workflows.
- Secure upload endpoints, signed URLs and full Storage policies.
- Camera/body selector assessment workflow.
- Background worker, Redis queue and persistent AI job lifecycle.
- Trained/validated DEEPDERM, hair, body or ALZMIND models.
- AI chatbot provider integration.
- Full appointments, reports/PDF, product catalogue and notification workflows.
- Complete end-to-end, security and privacy testing.

This status is intentionally honest. Do not represent this starter as a complete or clinically validated healthcare product.
