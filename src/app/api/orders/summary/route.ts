import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get("order_id");

  if (!orderId)
    return NextResponse.json({ error: "Missing order_id" }, { status: 400 });

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("orders")
    .select("id, amount, status, guest_name, guest_email, shipping_address")
    .eq("id", orderId)
    .single();

  if (error || !data)
    return NextResponse.json({ error: "Order not found" }, { status: 404 });

  return NextResponse.json({ order: data });
}
