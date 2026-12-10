"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Heart, MessageCircle, Palette, Play, Smartphone, Sparkles } from "lucide-react";
import ButtonLink from "./ui/Button";
import { BrowserFrame, PhoneFrame } from "./mockups/Devices";
import SiteConcept from "./mockups/SiteConcept";
import { designs } from "@/lib/designs";
import { site } from "@/lib/site";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const float = (delay = 0, distance = 10) => ({
  animate: { y: [0, -distance, 0] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay },
});

export default function Hero() {
  const desktop = designs.find((d) => d.slug === "kindred-goods-shop")!;
  const mobile = designs.find((d) => d.slug === "olive-ember-cafe")!;

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
      {/* soft background shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-sage-100/70 blur-3xl" />
        <div className="absolute -right-32 top-40 h-[380px] w-[380px] rounded-full bg-sky-100/70 blur-3xl" />
        <div className="bg-dots absolute inset-x-0 top-0 h-[560px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>

      <div className="container grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-xl">
          <motion.span variants={item} className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" /> Independent digital studio
          </motion.span>
          <motion.h1
            id="hero-title"
            variants={item}
            className="mt-6 text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]"
          >
            Your Ideas. Our Creativity.{" "}
            <span className="relative whitespace-nowrap text-sage-600">
              Affordable
              <svg className="absolute -bottom-2 left-0 w-full text-sage-200" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                <motion.path
                  d="M2 9C50 3 150 3 198 8"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.9, ease: "easeInOut" }}
                />
              </svg>
            </span>{" "}
            Digital Solutions.
          </motion.h1>
          <motion.p variants={item} className="mt-6 text-lg leading-relaxed text-ink-soft">
            {site.description}
          </motion.p>
          <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#services" size="lg">
              Explore Our Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink href="/#designs" variant="secondary" size="lg">
              View Website Designs
            </ButtonLink>
          </motion.div>
          <motion.ul variants={item} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-soft">
            {["Websites", "Mobile apps", "Social content", "Branding"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
                {t}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Visual composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[560px] pb-10 pr-6 sm:pr-10 lg:max-w-none"
          aria-label="Examples of websites, mobile screens and social content we design"
          role="img"
        >
          <motion.div {...float(0, 8)}>
            <BrowserFrame url="kindredgoods.demo">
              <SiteConcept concept={desktop} length="preview" />
            </BrowserFrame>
          </motion.div>

          <motion.div {...float(1.2, 12)} className="absolute -bottom-2 right-0 w-[30%] min-w-[110px]">
            <PhoneFrame>
              <SiteConcept concept={mobile} length="preview" />
            </PhoneFrame>
          </motion.div>

          {/* social post card */}
          <motion.div
            {...float(0.6, 10)}
            className="absolute -left-3 bottom-4 hidden w-44 rounded-2xl border border-ink/[0.06] bg-white p-2.5 shadow-lift sm:block md:-left-8"
          >
            <div className="relative grid aspect-square place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#F4B6A6] to-[#EADFD3]">
              <span className="text-center text-[13px] font-extrabold leading-tight text-ink">
                New
                <br />
                Collection
              </span>
              <span className="absolute bottom-2 right-2 grid h-6 w-6 place-items-center rounded-full bg-white/90">
                <Play className="h-3 w-3 fill-ink text-ink" />
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3 px-1 text-ink-muted">
              <Heart className="h-3.5 w-3.5 fill-[#F28B82] text-[#F28B82]" />
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="ml-auto text-[10px] font-medium">Reel concept</span>
            </div>
          </motion.div>

          {/* floating chips */}
          <motion.div
            {...float(2, 6)}
            className="absolute -top-5 right-8 flex items-center gap-2 rounded-full border border-ink/[0.06] bg-white px-3 py-2 text-xs font-semibold text-ink shadow-soft"
          >
            <Palette className="h-3.5 w-3.5 text-sage-600" /> Brand kit
            <span className="flex -space-x-1">
              {["#2E5E4E", "#F4B6A6", "#EADFD3", "#4A7FB5"].map((c) => (
                <span key={c} className="h-3.5 w-3.5 rounded-full ring-2 ring-white" style={{ background: c }} />
              ))}
            </span>
          </motion.div>
          <motion.div
            {...float(3, 6)}
            className="absolute -top-5 left-4 hidden items-center gap-2 rounded-full border border-ink/[0.06] bg-white px-3 py-2 text-xs font-semibold text-ink shadow-soft md:flex"
          >
            <Smartphone className="h-3.5 w-3.5 text-sky-500" /> Fully responsive
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
