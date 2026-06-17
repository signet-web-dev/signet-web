import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createRazorpayOrder } from "@/lib/razorpay";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { shippingInfo, isGuest, guestItems } = await request.json();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let cartItems;

  if (user) {
    const { data, error } = await supabase
      .from("cart_items")
      .select("*, product:products(id, price, name, sku)")
      .eq("user_id", user.id);

    if (error || !data?.length) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }
    cartItems = data;
  } else {
    if (!guestItems?.length) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }
    const productIds = guestItems.map(
      (i: { product_id: string }) => i.product_id,
    );
    const { data: products, error } = await supabase
      .from("products")
      .select("*")
      .in("id", productIds);

    if (error || !products?.length) {
      return NextResponse.json(
        { error: "Failed to validate products" },
        { status: 400 },
      );
    }

    cartItems = guestItems
      .map(
        (item: {
          product_id: string;
          quantity: number;
          config: unknown;
          id: string;
        }) => ({
          ...item,
          product: products.find((p) => p.id === item.product_id),
        }),
      )
      .filter((i: { product: unknown }) => i.product);
  }

  const totalAmount = cartItems.reduce(
    (sum: number, item: { product: { price: number }; quantity: number }) =>
      sum + item.product.price * item.quantity,
    0,
  );

  // Create order
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: user?.id ?? null,
      guest_email: !user ? shippingInfo.email : null,
      guest_name: !user ? shippingInfo.name : null,
      guest_phone: !user ? shippingInfo.phone : null,
      shipping_address: {
        line1: shippingInfo.address_line1,
        line2: shippingInfo.address_line2,
        city: shippingInfo.city,
        state: shippingInfo.state,
        pincode: shippingInfo.pincode,
      },
      gst_number: shippingInfo.gst || null,
      amount: totalAmount,
      status: "pending",
    })
    .select()
    .single();

  if (orderError || !order) {
    console.error("Order error:", orderError);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 },
    );
  }

  // Insert order items ← this was missing
  const orderItems = cartItems.map(
    (item: {
      product_id: string;
      quantity: number;
      config: unknown;
      product: { price: number };
    }) => ({
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.product.price,
      config: item.config,
    }),
  );

  const { error: itemsError } = await supabase
    .from("order_items")
    .insert(orderItems);
  if (itemsError) console.error("Failed to insert order items:", itemsError);

  // Create Razorpay order and save ID back
  const razorpayOrder = await createRazorpayOrder(totalAmount, order.id);

  await supabase
    .from("orders")
    .update({ razorpay_order_id: razorpayOrder.id })
    .eq("id", order.id);

  return NextResponse.json({
    orderId: order.id,
    razorpayOrderId: razorpayOrder.id,
    amount: razorpayOrder.amount,
    currency: razorpayOrder.currency,
    keyId: process.env.RAZORPAY_KEY_ID,
  });
}
