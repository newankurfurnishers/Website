"use client";

import { useState } from "react";
import { telHref } from "@/lib/format";

// Mobile "Call us" control. With one number it dials directly; with several it
// opens a small chooser so the caller can pick which number to ring.
export function MobileCallButton({ phones }: { phones: string[] }) {
  const [open, setOpen] = useState(false);
  if (phones.length === 0) return null;

  const btn =
    "btn btn-line min-h-12 w-full justify-center whitespace-nowrap px-3 text-[0.95rem] text-sand";

  if (phones.length === 1) {
    return (
      <a href={telHref(phones[0])} className={`${btn} flex-1`}>
        Call us
      </a>
    );
  }

  return (
    <div className="relative flex-1">
      {open && (
        <>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-0 cursor-default"
          />
          <div
            role="menu"
            className="absolute bottom-full left-0 z-10 mb-2 w-full overflow-hidden rounded-xl border border-sand/15 bg-forest-deep shadow-[0_12px_30px_-12px_rgba(0,0,0,0.6)]"
          >
            <p className="border-b border-sand/10 px-4 py-2 text-center text-xs uppercase tracking-[0.18em] text-sand/55">
              Choose a number
            </p>
            {phones.map((p) => (
              <a
                key={p}
                href={telHref(p)}
                role="menuitem"
                className="block px-4 py-3 text-center text-[0.95rem] text-sand hover:bg-sand/10"
              >
                {p}
              </a>
            ))}
          </div>
        </>
      )}
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={btn}
      >
        Call us
      </button>
    </div>
  );
}
