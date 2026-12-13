"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";

import React from "react";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";

import Link from "next/link";
import { FIELD_NAMES, FIELD_TYPES } from "../../constants/index";
import { useRouter } from "next/navigation";
import { signInWithGoogle } from "@/auth";

const AuthForm = ({ type, schema, defaultValues, onSubmit }) => {
  const router = useRouter();
  const isSignIn = type === "SIGN_IN";
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaultValues,
  });

  const handleSubmit = async (data) => {
    console.log(data, "data");
    const result = await onSubmit(data);
    if (result.success) {
      isSignIn
        ? toast.success("You have successfully signed in.", {
            duration: 1000,
          })
        : toast.success("You have successfully signed in.", {
            duration: 1000,
          });
      router.push("/");
    } else {
      toast.success(`Error ${isSignIn ? "signing in" : "signing up"}`, {
        duration: 1000,
      });
    }
  };
  return (
    <div className="flex flex-col justify-center lg:h-screen items-center gap-4 ">
      <h1 className="text-2xl font-semibold text-white title_text">
        {isSignIn ? "Buildyours" : "Create an account"}
      </h1>
      <p className="text-black font-bosch sm:text-xl">
        {isSignIn
          ? "Access the vast collection of resources, and stay updated"
          : "Please complete all fields and upload"}
      </p>

      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="space-y-6 w-full"
      >
        {Object.keys(defaultValues).map((field) => (
          <Controller
            key={field}
            control={form.control}
            name={field}
            //render is a function that returns a react element and provides the ability to attach events and value into the component.It provides onChange, onBlur, name, ref and value to the child component.
            render={({ field }) => (
              <div>
                <label className="capitalize">{FIELD_NAMES[field.name]}</label>
                <div>
                  <input
                    required
                    type={FIELD_TYPES[field.name]}
                    {...field}
                    className="form-input"
                  />
                </div>
              </div>
            )}
          />
        ))}

        <Button type="submit" className="form-btn">
          {isSignIn ? "Sign In" : "Sign Up"}
        </Button>
        <Button
          onClick={() => signInWithGoogle()}
          className="form-btn bg-green-400"
        >
          Continue With Google
        </Button>
      </form>

      <p className="text-center text-base font-medium">
        {isSignIn ? "New to BookWise " : "Already have an account "}
        <Link
          className="font-bold text-primary"
          href={isSignIn ? "/sign-up" : "/sign-in"}
        >
          {isSignIn ? "Create an account " : "Sign in"}
        </Link>
      </p>
    </div>
  );
};

export default AuthForm;
