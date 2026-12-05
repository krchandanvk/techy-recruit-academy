"use client";
import type { ReactNode } from "react";

// Opens the browser's print dialog; "Save as PDF" turns the page into a PDF.
export function PrintButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      {children}
    </button>
  );
}
