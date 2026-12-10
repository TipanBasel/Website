"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, Eye, Info } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { BrowserFrame, PhoneFrame } from "./mockups/Devices";
import SiteConcept from "./mockups/SiteConcept";
import { designCategories, designs, type DesignConcept } from "@/lib/designs";

type Filter = (typeof designCategories)[number];

function DesignCard({ d }: { d: DesignConcept }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="card group flex flex-col overflow-hidden"
    >
      {/* Preview */}
      <div className="relative overflow-hidden px-6 pb-2 pt-7" style={{ background: d.palette.accent }}>
        <motion.div
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          whileInView={{ clipPath: "inset(0% 0 0 0)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative pb-6 pr-10 transition-transform duration-700 ease-out group-hover:-translate-y-1.5"
        >
          <BrowserFrame url={`${d.slug.split("-")[0]}.demo`}>
            <SiteConcept concept={d} length="preview" />
          </BrowserFrame>
          <div className="absolute bottom-0 right-0 w-[26%] min-w-[78px] transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:rotate-2">
            <PhoneFrame>
              <SiteConcept concept={d} length="preview" />
            </PhoneFrame>
          </div>
        </motion.div>
        <span className="absolute left-4 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink shadow-sm backdrop-blur">
          {d.category}
        </span>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-bold text-ink">{d.name}</h3>
          <span className="shrink-0 text-xs font-medium text-ink-muted">Design concept</span>
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{d.description}</p>
        <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
          <Link
            href={`/designs/${d.slug}`}
            className="focus-ring inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink/10 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-sage-400 hover:text-sage-700"
            aria-label={`Live preview of the ${d.name} ${d.category} design`}
          >
            <Eye className="h-4 w-4" /> Live Preview
          </Link>
          <Link
            href={`/?design=${d.slug}#contact`}
            scroll={false}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="focus-ring inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sage-700"
            aria-label={`Request the ${d.name} ${d.category} design`}
          >
            Request This Design <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function DesignGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = useMemo(() => (filter === "All" ? designs : designs.filter((d) => d.category === filter)), [filter]);

  return (
    <section id="designs" aria-labelledby="designs-title" className="section relative">
      <div className="container">
        <SectionHeading
          id="designs-title"
          eyebrow="Website designs"
          title="Explore website design concepts"
          description="Browse ready-to-customize design concepts for different kinds of businesses. Pick one you like, and we'll tailor the colors, content and features to your brand."
        />

        {/* Filters */}
        <LayoutGroup>
          <div
            role="toolbar"
            aria-label="Filter designs by category"
            className="-mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:px-0"
          >
            {designCategories.map((c) => {
              const active = filter === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  aria-pressed={active}
                  className={`focus-ring relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active ? "text-white" : "bg-white text-ink-soft shadow-soft hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-sage-600"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{c === "Personal" ? "Personal Websites" : c}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((d) => (
              <DesignCard key={d.slug} d={d} />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mx-auto mt-10 flex max-w-xl items-start justify-center gap-2 text-center text-sm text-ink-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          These are design concepts with fictional brand names, created to show what&apos;s possible — not client projects.
        </p>
      </div>
    </section>
  );
}
