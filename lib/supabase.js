import { env } from "@/env/index";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
            ``````;
          } catch {
            // Safe to ignore when called from a Server Component
          }
        },
      },
    }
  );
}

export async function updateSession(request) {
  const supabase = createClient();
  let supabaseResponse = NextResponse.next({
    request,
  });

  const { data: user } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  // 1. Protect private customer routes (e.g., /dashboard, /orders)
  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // 2. Protect admin/POS routes based on app_metadata role
  if (pathname.startsWith("/admin")) {
    const role = user?.app_metadata?.role;
    const isAdmin = role === "super_admin";

    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }

    if (!isAdmin) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  // 3. Redirect already-logged-in users away from /login or /signup
  if (user && pathname === "/signup") {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

/* 
  import { updateSession } from "./lib/supabase";

export async function middleware(request) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

*/
