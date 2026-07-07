# FitNum Launch Page

Official launch page for FitNum, an AI-powered preventive health platform for India.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Supabase Waitlist

You need to provide these Vercel environment variables:

```bash
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_WAITLIST_TABLE=waitlist
```

Where to find them in Supabase:

- `SUPABASE_URL`: Supabase dashboard, Project Settings, API, Project URL.
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase dashboard, Project Settings, API, service role key. Keep this secret and add it only in Vercel environment variables or `.env.local`.
- `SUPABASE_WAITLIST_TABLE`: the table name. Use `waitlist` unless you change the API route.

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

Optional but recommended if you create the table in a locked-down project:

```sql
alter table waitlist enable row level security;
```

The app writes through the server API route using the service role key, so browser users do not need direct table insert permissions.

For local development, copy `.env.example` to `.env.local` and add:

```bash
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_WAITLIST_TABLE=waitlist
```

For Vercel, add the same variables in Project Settings, Environment Variables, then redeploy.

## Fixing Waitlist 500 Errors

If `/api/waitlist` returns `500`, open the request in browser DevTools, go to Network, select `waitlist`, then open the Response tab. The API returns a `hint` that points to the Supabase issue.

The fastest clean setup is to run this in Supabase SQL Editor:

```sql
create table if not exists waitlist (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  phone text not null,
  primary_health_goal text not null,
  source text not null default 'fitnum_launch_page',
  created_at timestamptz not null default now()
);

alter table waitlist enable row level security;
```

Then confirm these Vercel environment variables exactly:

```bash
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_WAITLIST_TABLE=waitlist
```

Use the `service_role` key, not the `anon public` key. After changing Vercel environment variables, redeploy the project because running deployments do not automatically receive new env values.
# Fitnum-Launch
