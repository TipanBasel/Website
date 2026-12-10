"use client";

import { motion } from "framer-motion";
import { Cpu, Layers, LifeBuoy, MessagesSquare, MonitorSmartphone, Sparkles, Wallet, type LucideIcon } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Wallet, title: "Affordable Solutions", text: "Honest, transparent pricing designed for small businesses, startups and individuals." },
  { icon: Sparkles, title: "Creative Designs", text: "Fresh, thoughtful visuals that feel like your brand — never a generic template." },
  { icon: Cpu, title: "Technical Experience", text: "Hands-on experience across web, mobile and digital tools, so things work properly." },
  { icon: Layers, title: "Modern Technologies", text: "Built with current, reliable tools that keep your site fast, secure and easy to grow." },
  { icon: MonitorSmartphone, title: "Responsive Websites", text: "Every design looks and works great on phones, tablets and desktops." },
  { icon: MessagesSquare, title: "Clear Communication", text: "Plain language, regular updates and no confusing jargon — you always know what's next." },
  { icon: LifeBuoy, title: "Dedicated Support", text: "We stay available after launch to help with updates, questions and small fixes." },
];

export default function WhyUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="section bg-white">
      <div className="container grid gap-14 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="why-title"
            align="left"
            eyebrow="Why choose us"
            title="Quality work without the agency price tag"
            description="We keep things simple and personal. You work directly with the people designing and building your project — which means better communication and fair prices."
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 2) * 0.08} className={i === reasons.length - 1 ? "sm:col-span-2" : ""}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="group flex h-full gap-4 rounded-3xl border border-ink/[0.06] bg-cream/60 p-6 transition-colors duration-300 hover:bg-white hover:shadow-soft"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-sage-600 shadow-soft transition-colors duration-300 group-hover:bg-sage-600 group-hover:text-white">
                  <r.icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="font-bold text-ink">{r.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{r.text}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
