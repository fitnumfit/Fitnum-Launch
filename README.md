# FitNum Launch Page

Official launch page for FitNum, an AI-powered preventive health platform for India.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Supabase Waitlist

Create a Supabase table with fields that match the API payload:

```sql
create table waitlist (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  phone text not null,
  primary_health_goal text not null,
  source text not null default 'fitnum_launch_page',
  created_at timestamptz not null default now()
);
```

Then copy `.env.example` to `.env.local` and add:

```bash
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_WAITLIST_TABLE=waitlist
```
# Fitnum-Launch
