"use client";

import AuthForm from "../../../components/client/AuthForm";
import { signUpSchema } from "../../../../lib/validations";
import { signUp } from "../../../../auth";
import React from "react";

const page = () => (
  <AuthForm
    type="SIGN_UP"
    schema={signUpSchema}
    defaultValues={{
      email: "",
      password: "",
      fullName: "",
    }}
    onSubmit={signUp}
  />
);

export default page;
