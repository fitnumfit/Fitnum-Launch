import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

type WaitlistPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  goal?: unknown;
};

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function getSupabaseHint(error: { code?: string; message?: string }) {
  const message = error.message ?? "";

  if (error.code === "42P01" || message.includes("relation")) {
    return "Supabase table was not found. Create a table named waitlist or set SUPABASE_WAITLIST_TABLE to your table name.";
  }

  if (
    error.code === "42703" ||
    error.code === "PGRST204" ||
    message.includes("column")
  ) {
    return "Supabase table columns do not match the app. Make sure waitlist has name, email, phone, primary_health_goal, source, and created_at.";
  }

  if (
    error.code === "42501" ||
    message.includes("row-level security") ||
    message.includes("permission denied")
  ) {
    return "Supabase rejected the insert because of permissions or RLS. Use the service_role key for SUPABASE_SERVICE_ROLE_KEY, not the anon key.";
  }

  if (message.includes("Invalid API key") || message.includes("JWT")) {
    return "Supabase key is invalid. Use the Project Settings > API service_role key and redeploy Vercel after saving it.";
  }

  if (error.code === "23502") {
    return "A required Supabase column is missing a value or has a different name than the app expects.";
  }

  return "Check Vercel Function Logs for the Supabase error details.";
}

export async function POST(request: Request) {
  let payload: WaitlistPayload;

  try {
    payload = (await request.json()) as WaitlistPayload;
  } catch {
    return NextResponse.json(
      { message: "Please submit a valid waitlist form." },
      { status: 400 },
    );
  }

  const name = readString(payload.name);
  const email = readString(payload.email).toLowerCase();
  const phone = readString(payload.phone);
  const goal = readString(payload.goal);

  if (!name || !email || !phone || !goal) {
    return NextResponse.json(
      { message: "Please complete all waitlist fields." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { message: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const table = process.env.SUPABASE_WAITLIST_TABLE ?? "waitlist";

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      {
        message:
          "Waitlist storage is not configured yet. Add Supabase env vars to enable signups.",
      },
      { status: 503 },
    );
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  const { error } = await supabase.from(table).insert({
    name,
    email,
    phone,
    primary_health_goal: goal,
    source: "fitnum_launch_page",
  });

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({
        message: "You're already on the founding community list.",
      });
    }

    console.error("Waitlist Supabase insert failed", {
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
      table,
    });

    return NextResponse.json(
      {
        message: "Waitlist database setup needs attention.",
        code: error.code,
        hint: getSupabaseHint(error),
      },
      { status: 500 },
    );
  }

  return NextResponse.json({
    message: "You're on the founding community list. Welcome to FitNum.",
  });
}
