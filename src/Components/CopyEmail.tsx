import * as React from "react";
import { Copy, Check } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = React.useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked (e.g. insecure context) — fall back to opening mail client
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${email} to clipboard`}
        className="group inline-flex items-center gap-3 font-serif text-xl font-medium tracking-tight transition-opacity hover:opacity-70 sm:text-3xl md:text-5xl"
      >
        <span className="accent-text">{email}</span>
        <span className="shrink-0 accent-text">
          {copied ? (
            <Check size={22} />
          ) : (
            <Copy size={20} className="transition-opacity opacity-0 group-hover:opacity-100" />
          )}
        </span>
      </button>

      <p
        className={`text-xs tracking-widest uppercase text-muted-foreground transition-opacity duration-300 ${
          copied ? "opacity-100" : "opacity-0"
        }`}
        aria-live="polite"
      >
        Copied to clipboard
      </p>

      <a href={`mailto:${email}`} className="link-underline text-sm text-muted-foreground">
        or open in your mail app
      </a>
    </div>
  );
}
