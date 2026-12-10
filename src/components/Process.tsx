"use client";

import { motion } from "framer-motion";
import { Lightbulb, MessagesSquare, PencilRuler, Rocket } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

const steps = [
  { icon: Lightbulb, title: "Tell Us Your Idea", text: "Share what you have in mind through the form, WhatsApp or email — even a rough idea is a great start." },
  { icon: MessagesSquare, title: "Discuss Your Requirements", text: "We talk through your goals, features, timeline and budget, then send a clear proposal and quote." },
  { icon: PencilRuler, title: "Design & Development", text: "We design, share progress, gather your feedback and build — with regular updates along the way." },
  { icon: Rocket, title: "Delivery & Support", text: "We launch, walk you through everything and stay available for questions and updates." },
];

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section bg-white">
      <div className="container">
        <SectionHeading
          id="process-title"
          eyebrow="How it works"
          title="A simple process, from idea to launch"
          description="No complicated steps. Just clear communication and steady progress."
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* connecting line */}
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px origin-left bg-gradient-to-r from-sage-200 via-sage-400 to-sky-400 md:block"
          />
          <motion.span
            aria-hidden
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-8 left-7 top-8 w-px origin-top bg-gradient-to-b from-sage-200 via-sage-400 to-sky-400 md:hidden"
          />
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex gap-5 md:flex-col md:items-center md:text-center"
            >
              <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-ink/[0.06] bg-white text-sage-600 shadow-soft">
                <s.icon className="h-6 w-6" strokeWidth={1.8} />
                <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-ink text-[11px] font-bold text-white">
                  {i + 1}
                </span>
              </span>
              <div className="md:mt-6">
                <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft md:mx-auto md:max-w-[240px]">{s.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
