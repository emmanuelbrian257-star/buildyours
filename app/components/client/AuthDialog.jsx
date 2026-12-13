"use client";

import AuthForm from "./AuthForm";
import { signInSchema } from "../../../lib/validations";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { signInWithPassword } from "../../../auth";
import React from "react";

const AuthDialog = ({ open, setOpen }) => (
  <Dialog open={open} onOpenChange={() => setOpen(!open)}>
    <DialogContent className="bg-gray-500">
      <AuthForm
        type="SIGN_IN"
        schema={signInSchema}
        defaultValues={{
          email: "",
          password: "",
        }}
        onSubmit={signInWithPassword}
      />
    </DialogContent>
  </Dialog>
);

export default AuthDialog;
