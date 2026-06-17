"use client";

import { createClient } from "@/lib/supabase/client";
import { get } from "http";

export default function LoginPage() {
  const supabase = createClient();

  //source: supabase documentation for handling OAuth redirect URLs in Next.js
  const getURL = () => {
    let url =
      process?.env?.NEXT_PUBLIC_SITE_URL ?? // Set this to your site URL in production env.
      process?.env?.NEXT_PUBLIC_VERCEL_URL ?? // Automatically set by Vercel.
      "http://localhost:3000/";
    // Make sure to include `https://` when not localhost.
    url = url.startsWith("http") ? url : `https://${url}`;
    // Make sure to include a trailing `/`.
    url = url.endsWith("/") ? url : `${url}/`;
    return url;
  };

  const handleGoogleLogin = async () => {
    const next = new URLSearchParams(window.location.search).get("next") ?? "/";
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: getURL() + next,
      },
    });
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-8">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="flex items-center gap-3 mb-16">
          <span className="material-symbols-outlined text-primary text-3xl">
            factory
          </span>
          <span className="font-black uppercase tracking-tighter text-3xl text-on-surface">
            SIGNET TAPES
          </span>
        </div>

        {/* Card */}
        <div className="bg-on-surface text-surface p-12">
          <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">
            SIGN IN
          </h1>
          <p className="text-surface/60 text-sm uppercase tracking-widest mb-12">
            Industrial partner portal
          </p>

          <button
            onClick={handleGoogleLogin}
            className="w-full bg-primary-container text-on-primary-fixed py-5 font-black uppercase tracking-widest flex items-center justify-center gap-4 hover:brightness-110 active:scale-95 transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            CONTINUE WITH GOOGLE
          </button>

          <p className="text-surface/30 text-[10px] text-center mt-8 uppercase tracking-widest">
            By signing in you agree to our terms of service
          </p>
        </div>
      </div>
    </div>
  );
}
