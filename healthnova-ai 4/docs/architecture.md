# Architecture

Browser React app -> Supabase Auth for identity -> FastAPI for application operations -> PostgreSQL and private Supabase Storage.

AI orchestration (SENTIS) dispatches background jobs to module adapters. An adapter must report `not_configured` until an actual validated model is available. Job state and actual model metadata belong in the database.

Never expose service-role credentials to the browser. Backend authorization must independently verify identity, role and resource-level permissions.
