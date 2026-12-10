"use client";

import { motion } from "framer-motion";
import { Code2, Coffee, Lightbulb, PenTool, Smartphone } from "lucide-react";
import Reveal from "./ui/Reveal";
import ButtonLink from "./ui/Button";

const values = [
  { icon: Lightbulb, label: "Practical ideas over buzzwords" },
  { icon: Coffee, label: "Friendly, personal collaboration" },
  { icon: PenTool, label: "Care for the small details" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section overflow-hidden">
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Visual */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto aspect-[5/4] max-w-[520px]">
            <div className="absolute inset-0 rotate-[-3deg] rounded-4xl bg-sage-100" />
            <div className="absolute inset-0 overflow-hidden rounded-4xl border border-ink/[0.06] bg-white p-8 shadow-lift">
              <div className="bg-dots absolute inset-0 opacity-60" aria-hidden />
              <div className="relative grid h-full grid-cols-2 gap-4">
                {[
                  { icon: Code2, t: "Web development", c: "bg-sage-50 text-sage-700" },
                  { icon: Smartphone, t: "Mobile apps", c: "bg-sky-50 text-sky-500" },
                  { icon: PenTool, t: "Brand & design", c: "bg-[#FCEEE8] text-[#C2593A]" },
                  { icon: Lightbulb, t: "Digital creativity", c: "bg-cream-100 text-[#8A6A3A]" },
                ].map((b, i) => (
                  <motion.div
                    key={b.t}
                    animate={{ y: [0, i % 2 ? 6 : -6, 0] }}
                    transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col justify-between rounded-2xl border border-ink/[0.05] bg-white p-4 shadow-soft"
                  >
                    <span className={`grid h-10 w-10 place-items-center rounded-xl ${b.c}`}>
                      <b.icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-ink">{b.t}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="eyebrow">About us</span>
            <h2 id="about-title" className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-5xl md:leading-[1.08]">
              Small Studio. <span className="text-sage-600">Big Ideas.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              We are a creative digital team passionate about technology, design, and building meaningful digital experiences. With experience
              in web development, mobile applications, and digital creativity, we focus on delivering practical, modern, and affordable
              solutions.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Being small is our strength. You won&apos;t be passed between departments or lost in a queue — you&apos;ll talk directly with
              the people working on your project, and we&apos;ll treat it with the same care we&apos;d give our own.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-3">
              {values.map((v) => (
                <li key={v.label} className="flex items-center gap-3 text-[15px] font-medium text-ink">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-sage-600 shadow-soft">
                    <v.icon className="h-4 w-4" />
                  </span>
                  {v.label}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <ButtonLink href="/#contact" size="lg">
                Say hello
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
