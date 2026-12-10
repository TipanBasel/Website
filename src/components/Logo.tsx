import Link from "next/link";
import { site } from "@/lib/site";
import NepalFlag from "./NepalFlag";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/#home" className={`focus-ring group inline-flex items-center gap-2.5 rounded-lg ${className}`} aria-label={`${site.name} — home`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-sage-600 shadow-soft transition-transform duration-500 group-hover:rotate-[8deg]">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path d="M12 21V9" />
          <path d="M12 13c-3 0-5-2-5-5 3 0 5 2 5 5Z" />
          <path d="M12 10c0-3 2-5 5-5 0 3-2 5-5 5Z" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-sky-400 ring-2 ring-cream" />
      </span>
      <span className="text-[17px] font-bold tracking-tight text-ink">
        websites<span className="text-[#DC143C]">nepal</span>
      </span>
      <NepalFlag className="h-6 w-auto drop-shadow-sm" />
    </Link>
  );
}
