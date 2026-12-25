"use client";

import { useEffect } from "react";

export function ChunkLoadErrorHandler() {
  useEffect(() => {
    const handleError = (event) => {
      if (
        event.error?.name === "ChunkLoadError" ||
        event.error?.message?.includes("Loading chunk")
      ) {
        event.preventDefault();
        window.location.reload();
      }
    };
    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, []);
  return null;
}
