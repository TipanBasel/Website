import type { ReactNode } from "react";
import ScaledFrame from "./ScaledFrame";

export function BrowserFrame({ children, url = "yourwebsite.com", className = "" }: { children: ReactNode; url?: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-ink/10 bg-white shadow-lift ${className}`}>
      <div className="flex items-center gap-2 border-b border-ink/[0.06] bg-cream-100 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#F28B82]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F6C26B]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#8FCB9B]" />
        </span>
        <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 text-[10px] text-ink-muted">{url}</span>
        <span className="w-8" />
      </div>
      <ScaledFrame baseWidth={1280} baseHeight={800}>
        {children}
      </ScaledFrame>
    </div>
  );
}

export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[1.6rem] border border-ink/10 bg-ink p-1.5 shadow-lift ${className}`}>
      <div className="relative overflow-hidden rounded-[1.25rem] bg-white">
        <span className="absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-ink/80" aria-hidden />
        <ScaledFrame baseWidth={390} baseHeight={800}>
          {children}
        </ScaledFrame>
      </div>
    </div>
  );
}
