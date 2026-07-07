import { NextResponse } from "next/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let supabase: SupabaseClient | null = null;

function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    return null;
  }

  if (!supabase) {
    supabase = createClient(url, key, {
      auth: {
        persistSession: false,
      },
    });
  }

  return supabase;
}

export async function POST(req: Request) {
  try {
    const client = getSupabase();
    const table = process.env.SUPABASE_WAITLIST_TABLE;

    if (!client || !table) {
      console.error("Missing Supabase environment variables.");
      return NextResponse.json(
        { message: "Waitlist is temporarily unavailable. Please try again later." },
        { status: 503 },
      );
    }

    const body = await req.json();

    const { name, email, phone, goal } = body;

    if (!name || !email || !phone || !goal) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 },
      );
    }

    const { data, error } = await client.from(table).insert([
      {
        name,
        email,
        phone,
        primary_health_goal: goal,
        source: "fitnum_launch_page",
      },
    ]).select();

    if (error) {
      console.error(error);

      return NextResponse.json(
        {
          message: error.message,
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}
