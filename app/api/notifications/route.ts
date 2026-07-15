import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET /api/notifications — List notifications
export async function GET() {
  try {
    const { data: notifications, error } = await supabase
      .from("notifications")
      .select("*")
      .order("timestamp", { ascending: false })
      .limit(50);

    if (error) {
      throw error;
    }

    return NextResponse.json(notifications || []);
  } catch (error) {
    console.error("Error fetching notifications from Supabase:", error);
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 });
  }
}

// PATCH /api/notifications — Mark read
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    const { data: updated, error } = await supabase
      .from("notifications")
      .update({ read: true })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating notification status on Supabase:", error);
    return NextResponse.json({ error: "Failed to update notification" }, { status: 500 });
  }
}

// DELETE /api/notifications — Clear all
export async function DELETE() {
  try {
    const { error } = await supabase.from("notifications").delete().neq("id", "");

    if (error) {
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error purging notifications from Supabase:", error);
    return NextResponse.json({ error: "Failed to clear notifications" }, { status: 500 });
  }
}
