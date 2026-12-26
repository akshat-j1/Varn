"use client";

import { useSyncExternalStore } from "react";
import { copy } from "@/lib/copy";

type WhatsAppButtonProps = {
  phone: string;
  productName: string;
  productCode: string;
  available: boolean;
  fallbackPath: string;
};

function sanitizePhone(phone: string): string {
  return phone.replace(/[^\d]/g, "");
}

const subscribeNoop = () => () => {};

export default function WhatsAppButton({
  phone,
  productName,
  productCode,
  available,
  fallbackPath,
}: WhatsAppButtonProps) {
  const pageUrl = useSyncExternalStore(
    subscribeNoop,
    () => window.location.href,
    () => fallbackPath,
  );

  const cleanPhone = sanitizePhone(phone);
  const message = copy.whatsapp.message({
    name: productName,
    code: productCode,
    url: pageUrl,
  });

  const href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="flex flex-col gap-2">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-maroon px-5 py-3 text-base font-semibold text-ivory shadow-[var(--shadow-tray)] transition-colors hover:bg-maroon-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0 fill-current"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm5.82 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.14.11-1.84-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.14-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.58.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.34.07.13.07.72-.17 1.4Z" />
        </svg>
        <span>
          {available ? copy.whatsapp.buttonLabel : copy.whatsapp.soldOutLabel}
        </span>
      </a>
      <p className="text-center text-xs text-ink-muted">{copy.whatsapp.helperText}</p>
    </div>
  );
}
