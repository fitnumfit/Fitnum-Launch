import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

type WaitlistPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  goal?: unknown;
};

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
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

    return NextResponse.json(
      { message: "We couldn't save your request yet. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json({
    message: "You're on the founding community list. Welcome to FitNum.",
  });
}
