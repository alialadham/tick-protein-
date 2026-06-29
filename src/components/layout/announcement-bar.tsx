"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const MESSAGES = [
  "100% Premium Ingredients",
  "Gold Standard Whey",
  "Delivery across Jordan",
];

export function AnnouncementBar() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % MESSAGES.length), 4200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="border-b border-line bg-black text-bone">
      <div className="shell flex h-9 items-center justify-between gap-4 text-xs">
        <p className="flex items-center gap-2 font-medium" aria-live="polite">
          <span className="size-1.5 shrink-0 rounded-full bg-tick" aria-hidden />
          <span className="truncate uppercase tracking-wide">{MESSAGES[i]}</span>
        </p>
        <a href={site.phoneHref} className="tnum hidden shrink-0 font-medium text-muted transition-colors hover:text-bone sm:block">
          {site.phone}
        </a>
      </div>
    </div>
  );
}
