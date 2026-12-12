"use client";

import { Suspense, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, Clock, Mail, MessageCircle, Send } from "lucide-react";
import Reveal from "./ui/Reveal";
import { site, whatsappLink } from "@/lib/site";
import { getDesign } from "@/lib/designs";

type Compose = { name: string; subject: string; message: string };
type ComposeErrors = Partial<Record<keyof Compose, string>>;

const empty: Compose = { name: "", subject: "", message: "" };

function validate(v: Compose): ComposeErrors {
  const e: ComposeErrors = {};
  if (!v.subject.trim()) e.subject = "Please add a subject.";
  if (v.message.trim().length < 10) e.message = "Please write a short message (at least 10 characters).";
  return e;
}

function buildBody(v: Compose) {
  const sign = v.name.trim() ? `\n\n— ${v.name.trim()}` : "";
  return `${v.message.trim()}${sign}`;
}

const gmailLink = (v: Compose) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(
    v.subject.trim()
  )}&body=${encodeURIComponent(buildBody(v))}`;

const mailtoLink = (v: Compose) =>
  `mailto:${site.email}?subject=${encodeURIComponent(v.subject.trim())}&body=${encodeURIComponent(buildBody(v))}`;

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-center justify-between text-sm font-semibold text-ink">
        {label}
        {optional && <span className="text-xs font-normal text-ink-muted">Optional</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#C2412D]"
            role="alert"
          >
            <AlertCircle className="h-3.5 w-3.5" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function ContactForm() {
  const params = useSearchParams();
  const [values, setValues] = useState<Compose>(empty);
  const [errors, setErrors] = useState<ComposeErrors>({});

  // Pre-fill from links such as "Request This Design" or service links
  useEffect(() => {
    const design = params.get("design");
    const service = params.get("service");
    const d = design ? getDesign(design) : undefined;
    if (!d && !service) return;
    setValues((v) => ({
      ...v,
      subject: d ? `Website design request: ${d.name}` : `Inquiry: ${service}`,
      message: d ? `Hi! I'm interested in the "${d.name}" ${d.category} website design concept. ` : v.message,
    }));
  }, [params]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof Compose]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  /** Validate, then open the chosen email client with everything filled in. */
  const send = (via: "gmail" | "app") => {
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    if (via === "gmail") window.open(gmailLink(values), "_blank", "noopener,noreferrer");
    else window.location.href = mailtoLink(values);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send("gmail");
  };

  const describedBy = (k: keyof Compose) => (errors[k] ? `contact-${k}-error` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-label="Compose an email">
      <div className="flex items-center gap-3 rounded-xl border border-ink/[0.06] bg-cream/60 px-4 py-3 text-[15px]">
        <span className="font-semibold text-ink-muted">To</span>
        <span className="font-medium text-ink">{site.email}</span>
      </div>
      <Field id="contact-name" label="Your Name" optional>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={onChange}
          className="field"
          placeholder="Your name"
        />
      </Field>
      <Field id="contact-subject" label="Subject" error={errors.subject}>
        <input
          id="contact-subject"
          name="subject"
          value={values.subject}
          onChange={onChange}
          className="field"
          placeholder="e.g. New website for my business"
          aria-invalid={!!errors.subject}
          aria-describedby={describedBy("subject")}
          required
        />
      </Field>
      <Field id="contact-message" label="Message" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={7}
          value={values.message}
          onChange={onChange}
          className="field resize-y"
          placeholder="Tell us about your idea, goals, timeline, budget and any websites or styles you like."
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          required
        />
      </Field>

      <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
        <motion.button
          type="submit"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="focus-ring group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-[15px] font-semibold text-white shadow-soft transition-colors hover:bg-sage-700"
        >
          <Send className="h-4 w-4" /> Send with Gmail
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </motion.button>
        <motion.button
          type="button"
          onClick={() => send("app")}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-white px-6 py-4 text-[15px] font-semibold text-ink transition-colors hover:border-sage-400 hover:text-sage-700"
        >
          <Mail className="h-4 w-4" /> Other mail app
        </motion.button>
      </div>
      <p className="text-center text-xs text-ink-muted">
        Opens your email with this message ready to send to {site.email}.
      </p>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-sage-100/60 blur-3xl" />
        <div className="absolute -right-40 top-10 h-[360px] w-[360px] rounded-full bg-sky-100/60 blur-3xl" />
      </div>
      <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.2fr] lg:gap-16">
        <Reveal className="lg:pt-6">
          <span className="eyebrow">Contact</span>
          <h2 id="contact-title" className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-5xl md:leading-[1.08]">
            Have an Idea? <span className="text-sage-600">Let&apos;s Make It Happen.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Tell us a little about your project and we&apos;ll get back to you with ideas, a timeline and a clear quote — no obligation.
          </p>

          <div className="mt-9 space-y-3">
            <motion.a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              className="focus-ring group flex items-center gap-4 rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-soft transition-shadow hover:shadow-lift"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#E7F7EE] text-[#1F9D55]">
                <MessageCircle className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold text-ink">Chat on WhatsApp</span>
                <span className="block text-sm text-ink-soft">{site.phoneDisplay}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href={`mailto:${site.email}`}
              whileHover={{ x: 4 }}
              className="focus-ring group flex items-center gap-4 rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-soft transition-shadow hover:shadow-lift"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-sky-50 text-sky-500">
                <Mail className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold text-ink">Send us an email</span>
                <span className="block text-sm text-ink-soft">{site.email}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1" />
            </motion.a>
            <p className="flex items-center gap-2 px-1 pt-2 text-sm text-ink-muted">
              <Clock className="h-4 w-4" /> We aim to reply as quickly as we can.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card p-6 sm:p-9">
            <Suspense fallback={<div className="min-h-[460px]" />}>
              <ContactForm />
            </Suspense>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
