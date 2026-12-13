"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "./lib/supabase";

export async function signInWithGoogle() {
  const supabase = createClient();
  const origin = headers().get("origin");

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback`,
    },
  });

  if (error) {
    redirect("/login?error=Could not initiate Google sign in");
  }

  if (data.url) {
    redirect(data.url);
  }
}

export async function signInWithPassword({ email, password }) {
  "use client";
  const supabase = createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  return { success: true };
}

export async function signUp({ email, password, fullName }) {
  const supabase = createClient();
  const origin = headers().get("origin");

  const { data, error } = await supabase.auth.signUp({
    email,
    password,

    options: {
      data: fullName ? { full_name: fullName } : undefined,
    },
  });

  console.log(data, error, "tryingAgain");

  if (error) {
    return { error: error.message };
  }

  // If email confirmation is disabled in Supabase, a session is created immediately
  if (data.session) {
    return { success: true };
  }

  return { message: "Check your email to confirm your account." };
}

export async function signInAnonymously() {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signInAnonymously();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  return { user: data.user };
}
