"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Code2, Megaphone, PenTool, Smartphone, type LucideIcon } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { services, type Service } from "@/lib/services";

const icons: Record<string, LucideIcon> = { web: Code2, mobile: Smartphone, content: Megaphone, branding: PenTool };
const tints: Record<Service["tint"], string> = {
  sage: "bg-sage-50 text-sage-700",
  sky: "bg-sky-50 text-sky-500",
  peach: "bg-[#FCEEE8] text-[#C2593A]",
  sand: "bg-cream-100 text-[#8A6A3A]",
};

function ServiceCard({ s, index }: { s: Service; index: number }) {
  const [open, setOpen] = useState(false);
  const Icon = icons[s.id];
  const panelId = `service-${s.id}-details`;

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="card group flex h-full flex-col p-7 transition-shadow duration-300 hover:shadow-lift"
      >
        <div className={`grid h-12 w-12 place-items-center rounded-2xl ${tints[s.tint]} transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`}>
          <Icon className="h-6 w-6" strokeWidth={1.8} />
        </div>
        <h3 className="mt-6 text-xl font-bold text-ink">{s.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.description}</p>
        <ul className="mt-5 space-y-2.5">
          {s.items.map((it) => (
            <li key={it} className="flex items-center gap-2.5 text-[15px] text-ink">
              <Check className="h-4 w-4 shrink-0 text-sage-500" strokeWidth={2.5} />
              {it}
            </li>
          ))}
        </ul>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-5 rounded-2xl bg-cream p-4 text-sm leading-relaxed text-ink-soft">
                <p>{s.details}</p>
                <p className="mt-2 font-semibold text-ink">{s.timeline}</p>
                <Link
                  href={`/?service=${encodeURIComponent(s.title)}#contact`}
                  scroll={false}
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="focus-ring mt-3 inline-flex items-center gap-1.5 rounded font-semibold text-sage-700 hover:underline"
                >
                  Discuss this service <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="focus-ring inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-ink transition-colors hover:text-sage-700"
          >
            {open ? "Show less" : "Learn More"}
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
          </button>
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section bg-white">
      <div className="container">
        <SectionHeading
          id="services-title"
          eyebrow="What we do"
          title="Everything you need to grow online"
          description="From your first website to a steady stream of social content — practical digital services at prices that make sense for small businesses and individuals."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => (
            <ServiceCard key={s.id} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
