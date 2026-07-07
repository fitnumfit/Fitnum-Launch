import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      persistSession: false,
    },
  }
);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, email, phone, goal } = body;

    if (!name || !email || !phone || !goal) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from(process.env.SUPABASE_WAITLIST_TABLE!)
      .insert([
        {
          name,
          email,
          phone,
          primary_health_goal: goal,
          source: "fitnum_launch_page",
        },
      ])
      .select();

    if (error) {
      console.error(error);

      return NextResponse.json(
        {
          message: error.message,
        },
        { status: 500 }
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
      }
    );
  }
}