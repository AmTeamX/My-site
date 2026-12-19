"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyEmailButton({
  email = "amteamxmail@gmail.com",
  label = "Copy email",
  compact = false,
  className = "",
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        return;
      }
    }

    setCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const baseClass = compact ? "sdev-copy-btn" : "sdev-pill sdev-copy-pill";

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-copied={copied ? "true" : "false"}
      className={`${baseClass} ${className}`.trim()}
      aria-label={copied ? `Copied ${email}` : `Copy ${email}`}
    >
      <span aria-live="polite">{copied ? "COPIED ✓" : label}</span>
    </button>
  );
}
