import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { verifyRazorpaySignature } from "@/lib/razorpay";

export async function POST(request: Request) {
  const supabase = await createClient();

  const body = await request.json();
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    order_id,
  } = body;

  if (
    !razorpay_order_id ||
    !razorpay_payment_id ||
    !razorpay_signature ||
    !order_id
  ) {
    return NextResponse.json(
      { error: "Missing payment fields" },
      { status: 400 },
    );
  }

  // Verify signature — this is the real auth, not session
  const isValid = verifyRazorpaySignature({
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  });

  if (!isValid) {
    return NextResponse.json(
      { error: "Invalid payment signature" },
      { status: 400 },
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Update order — match by id and razorpay_order_id for security
  // For guests user_id is null, for users match user_id too
  const query = supabase
    .from("orders")
    .update({ status: "paid", razorpay_payment_id })
    .eq("id", order_id)
    .eq("razorpay_order_id", razorpay_order_id); // prevents tampering with order_id

  const { error: updateError } = user
    ? await query.eq("user_id", user.id)
    : await query.is("user_id", null);

  if (updateError) {
    return NextResponse.json(
      { error: "Failed to update order" },
      { status: 500 },
    );
  }

  // Clear cart
  if (user) {
    await supabase.from("cart_items").delete().eq("user_id", user.id);
  }
  // Guest cart is in localStorage — cleared client-side after redirect

  return NextResponse.json({ success: true, orderId: order_id });
}
