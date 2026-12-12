-- Starter schema. Review and extend before production.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  role text not null default 'patient' check (role in ('patient','doctor','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.patient_profiles (
  id uuid primary key references public.profiles(id) on delete cascade,
  date_of_birth date,
  gender text,
  emergency_contact jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.doctor_profiles (
  id uuid primary key references public.profiles(id) on delete cascade,
  specialization text,
  qualifications text,
  registration_number text,
  experience_years integer,
  verification_status text not null default 'pending'
    check (verification_status in ('pending','verified','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles(id) on delete restrict,
  assessment_type text not null check (assessment_type in ('skin','hair','body','medical_image')),
  body_region text,
  symptoms text,
  status text not null default 'submitted',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists assessments_patient_created_idx on public.assessments(patient_id, created_at desc);

create table if not exists public.ai_analysis_jobs (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  module text not null,
  status text not null default 'queued' check (status in ('queued','processing','completed','failed','not_configured')),
  model_name text,
  model_version text,
  error_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_analysis_results (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.ai_analysis_jobs(id) on delete cascade,
  output jsonb not null,
  limitations text,
  created_at timestamptz not null default now()
);

create table if not exists public.medical_uploads (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  bucket text not null,
  object_path text not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes > 0),
  created_at timestamptz not null default now(),
  unique(bucket, object_path)
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles(id),
  doctor_id uuid not null references public.profiles(id),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'requested' check (status in ('requested','accepted','rejected','cancelled','completed')),
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);

create table if not exists public.doctor_patient_assignments (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references public.profiles(id),
  patient_id uuid not null references public.profiles(id),
  granted_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  unique(doctor_id, patient_id)
);

create table if not exists public.doctor_comments (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  doctor_id uuid not null references public.profiles(id),
  comment text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.medical_reports (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  created_by uuid not null references public.profiles(id),
  storage_path text,
  version integer not null default 1,
  review_status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  action text not null,
  resource_type text not null,
  resource_id text,
  created_at timestamptz not null default now()
);

-- Enable RLS. Policies below are a restrictive starting point, not a complete
-- production authorization design. Test every policy with separate accounts.
alter table public.profiles enable row level security;
alter table public.patient_profiles enable row level security;
alter table public.doctor_profiles enable row level security;
alter table public.assessments enable row level security;
alter table public.medical_uploads enable row level security;
alter table public.notifications enable row level security;

create policy "profile owner can read own profile" on public.profiles
for select using (auth.uid() = id);
create policy "profile owner can update own profile" on public.profiles
for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "patient owns patient profile" on public.patient_profiles
for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "doctor can read own doctor profile" on public.doctor_profiles
for select using (auth.uid() = id);

create policy "patient owns assessments" on public.assessments
for select using (auth.uid() = patient_id);
create policy "patient can create own assessments" on public.assessments
for insert with check (auth.uid() = patient_id);

create policy "owner can read own upload metadata" on public.medical_uploads
for select using (auth.uid() = owner_id);
create policy "owner can create own upload metadata" on public.medical_uploads
for insert with check (auth.uid() = owner_id);

create policy "user can read own notifications" on public.notifications
for select using (auth.uid() = user_id);
create policy "user can update own notifications" on public.notifications
for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- IMPORTANT:
-- Do not let users self-assign admin/doctor roles. Provision roles using a trusted
-- server-side administrative workflow. Add explicit authorized-doctor case policies
-- and admin policies only after defining and testing your authorization model.
