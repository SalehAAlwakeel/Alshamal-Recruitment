"use client";

import { useFormState, useFormStatus } from "react-dom";
import { loginAction } from "@/app/actions/auth";

function LoginButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-blue mt-6 w-full">
      {pending ? "Logging in..." : "Log in"}
    </button>
  );
}

export default function AdminLoginPage() {
  const [state, formAction] = useFormState(loginAction, {});

  return (
    <div dir="ltr" lang="en" className="wrap max-w-md py-16 md:py-24">
      <h1 className="section-title">Admin login</h1>
      <form action={formAction} className="mt-8">
        <label htmlFor="password" className="mb-2 block font-semibold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="field"
        />
        {state.error && (
          <p role="alert" className="mt-3 text-red-700">
            {state.error}
          </p>
        )}
        <LoginButton />
      </form>
    </div>
  );
}
