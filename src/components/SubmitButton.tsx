"use client";
import { useFormStatus } from "react-dom";
import type { ButtonHTMLAttributes } from "react";

// Submit button for server-action forms. While the form is saving it is
// disabled and shows a spinner, so a slow server (cold start) never looks
// like a dead button and nobody double-submits.
export function SubmitButton({ children, className = "", disabled, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { pending, data } = useFormStatus();
  // With several submit buttons in one form (name/value), only the clicked one spins.
  const mine = pending && (!rest.name || data?.get(String(rest.name)) === String(rest.value ?? ""));
  return (
    <button
      type="submit"
      {...rest}
      disabled={disabled || pending}
      aria-busy={mine || undefined}
      className={`${className} inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {mine && <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-current border-r-transparent" />}
      {children}
    </button>
  );
}
