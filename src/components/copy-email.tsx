"use client";

import { useState } from "react";
import { profile } from "@/lib/portfolio";

export function CopyEmail() {
  const [message, setMessage] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Select the email address above to copy it.");
    }
  }

  return (
    <div className="copy-email">
      <button type="button" onClick={copyEmail}>
        Copy email address
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
