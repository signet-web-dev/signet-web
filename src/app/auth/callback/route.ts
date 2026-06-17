import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  // Read pending_order_id from cookie
  const cookieHeader = request.headers.get("cookie") ?? "";
  const orderMatch = cookieHeader.match(/pending_order_id=([^;]+)/);
  const pendingOrderId = orderMatch ? orderMatch[1] : null;
  const emailMatch = cookieHeader.match(/pending_guest_email=([^;]+)/);
  const pendingGuestEmail = emailMatch
    ? decodeURIComponent(emailMatch[1])
    : null;

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Associate guest order with the now-logged-in user
      if (pendingOrderId) {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user && pendingOrderId && pendingGuestEmail) {
          await supabase
            .from("orders")
            .update({
              user_id: user.id,
              guest_email: null,
              guest_name: null,
              guest_phone: null,
            })
            .eq("id", pendingOrderId)
            .eq("guest_email", pendingGuestEmail)
            .select(); // matches original order email, not SSO email
          console.log("Order association result:", {
            user,
            error,
            pendingOrderId,
            pendingGuestEmail,
            userId: user.id,
          });
        }
      }

      const response = NextResponse.redirect(`${origin}${next}`);
      // Clear the cookie
      response.cookies.set("pending_order_id", "", { maxAge: 0, path: "/" });
      response.cookies.set("pending_guest_email", "", { maxAge: 0, path: "/" });
      return response;
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_failed`);
}
