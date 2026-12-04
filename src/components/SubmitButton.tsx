"use client";
import { useFormStatus } from "react-dom";
import type { ButtonHTMLAttributes, MouseEvent } from "react";

// Submit button for server-action forms. While the form is saving it is
// disabled and shows a spinner, so a slow server (cold start) never looks
// like a dead button and nobody double-submits.
//
// A button's own name/value (e.g. status=approved) did not reliably reach the
// server action: the button turns disabled as soon as the form goes pending,
// and a disabled button is not sent. So on click the value is copied into a
// hidden field of the form, which is always sent.
export function SubmitButton({ children, className = "", disabled, name, value, onClick, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { pending, data } = useFormStatus();
  const mine = pending && (!name || data?.get(String(name)) === String(value ?? ""));

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    const form = e.currentTarget.form;
    if (!name || !form) return;
    let field = form.querySelector<HTMLInputElement>(`input[type="hidden"][data-submitter="${name}"]`);
    if (!field) {
      field = document.createElement("input");
      field.type = "hidden";
      field.name = String(name);
      field.dataset.submitter = String(name);
      form.appendChild(field);
    }
    field.value = String(value ?? "");
  };

  return (
    <button
      type="submit"
      {...rest}
      data-name={name}
      onClick={handleClick}
      disabled={disabled || pending}
      aria-busy={mine || undefined}
      className={`${className} inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {mine && <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-current border-r-transparent" />}
      {children}
    </button>
  );
}
