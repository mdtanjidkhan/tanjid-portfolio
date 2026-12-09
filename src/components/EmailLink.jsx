"use client";

import toast from "react-hot-toast";
import { FaEnvelope, FaRegCopy } from "react-icons/fa";

const EMAIL = "tanjidkhan.dev@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(
  "Portfolio inquiry"
)}`;

export default function EmailLink({ className = "" }) {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast.success("Email copied!");
    } catch {
      toast.error(`Could not copy. Please copy it manually: ${EMAIL}`);
    }
  };

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {/* Opens Gmail in a new tab (works without a mail app on the computer) */}
      <a
        href={GMAIL_COMPOSE}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 transition-colors hover:text-primary"
      >
        <FaEnvelope aria-hidden="true" />
        {EMAIL}
      </a>

      {/* Works on every device and with every email service */}
      <button
        type="button"
        onClick={copyEmail}
        aria-label="Copy email address"
        title="Copy email address"
        className="btn btn-ghost btn-circle btn-xs"
      >
        <FaRegCopy aria-hidden="true" />
      </button>
    </span>
  );
}



