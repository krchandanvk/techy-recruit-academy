"use client";
import { useEffect } from "react";

// Server redirects drop the #hash, so scroll to a section after e.g. a task submit.
export function ScrollTo({ id }: { id: string }) {
  useEffect(() => {
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, [id]);
  return null;
}
