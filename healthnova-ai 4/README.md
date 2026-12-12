# HealthNova AI

A full-stack healthcare research platform starter with a React/Vite frontend, FastAPI backend, Supabase integration points, PostgreSQL schema, private-storage workflow, and modular AI service interfaces.

> **Medical safety:** This starter does not diagnose. AI modules return an explicit `not_configured` status until validated models are integrated and clinically reviewed. Do not use with real patient data until security, privacy, clinical, and regulatory reviews are complete.

## Architecture

- `frontend/`: React + TypeScript + Vite
- `backend/`: FastAPI + Pydantic + SQLAlchemy-ready structure
- `database/`: PostgreSQL schema and RLS policy examples
- `ai-services/`: DEEPDERM, hair, body, ALZMIND and SENTIS interfaces
- `docs/`: setup, security, deployment and AI integration guides
- `infrastructure/`: Docker and GitHub Actions

## Quick start

### 1. Configure environment

Copy `.env.example` to `.env` and fill in values. Never commit `.env`.

### 2. Start with Docker

```bash
docker compose up --build
```

Frontend: http://localhost:5173  
Backend API: http://localhost:8000  
API docs: http://localhost:8000/docs

### 3. Run locally without Docker

Backend:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Frontend (new terminal):

```bash
cd frontend
npm install
npm run dev
```

## Supabase setup

1. Create a Supabase project.
2. Apply `database/schema.sql` using the Supabase SQL editor or migrations.
3. Configure Auth email templates and redirect URLs.
4. Create private Storage buckets as described in `docs/setup.md`.
5. Set the environment variables in `.env`.
6. Configure RLS and test with separate patient/doctor accounts before using real data.

The frontend uses Supabase Auth directly. The FastAPI backend verifies Supabase access tokens using the configured JWT secret/JWKS approach. Do not expose the service-role key in the browser.

## Current implementation status

Implemented starter functionality:
- Responsive React landing page and navigation.
- Supabase client initialization (requires credentials).
- Registration/login UI connected to Supabase Auth when configured.
- FastAPI health endpoint and protected `/api/v1/auth/me` endpoint.
- Assessment creation/list/status API scaffold with database persistence when `DATABASE_URL` is configured.
- AI job interface that honestly returns `not_configured` when no validated model is registered.
- SQL schema and RLS policy starting points.
- Docker and CI scaffolding.

Requires configuration or further implementation:
- Supabase project credentials, email delivery and redirect URLs.
- Production-grade JWT/JWKS verification configuration.
- Full RLS policy review and role provisioning.
- Private Storage buckets and signed upload/download implementation.
- Validated medical AI models and clinical validation.
- Full doctor/admin workflows, appointments, PDF reports, chatbot provider, notifications, monitoring and production security review.

Do not represent unfinished items as operational. See `docs/implementation-status.md`.

## Tests

Backend:

```bash
cd backend
pytest
```

Frontend:

```bash
cd frontend
npm install
npm test
```
