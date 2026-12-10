"use client";

import { Suspense, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, CheckCircle2, Clock, Loader2, Mail, MessageCircle } from "lucide-react";
import Reveal from "./ui/Reveal";
import { budgetOptions, serviceOptions, site, whatsappLink } from "@/lib/site";
import { getDesign } from "@/lib/designs";
import { validateContact, type ContactErrors, type ContactPayload } from "@/lib/contact";

const empty: ContactPayload = { name: "", email: "", phone: "", service: "", budget: "", details: "", company: "" };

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
  const [values, setValues] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Pre-fill from links such as "Request This Design" or service links
  useEffect(() => {
    const design = params.get("design");
    const service = params.get("service");
    const d = design ? getDesign(design) : undefined;
    if (!d && !service) return;
    setValues((v) => ({
      ...v,
      service: d ? "Website Development" : service && (serviceOptions as readonly string[]).includes(service) ? service : v.service,
      details: d
        ? `I'm interested in the "${d.name}" ${d.category} website design concept. `
        : v.details,
    }));
  }, [params]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof ContactPayload]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error("Request failed");
      }
      setStatus("sent");
      setValues(empty);
    } catch {
      setStatus("error");
    }
  };

  const describedBy = (k: keyof ContactPayload) => (errors[k] ? `contact-${k}-error` : undefined);

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex min-h-[460px] flex-col items-center justify-center text-center"
        role="status"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
          className="grid h-16 w-16 place-items-center rounded-full bg-sage-50 text-sage-600"
        >
          <CheckCircle2 className="h-8 w-8" />
        </motion.span>
        <h3 className="mt-6 text-2xl font-bold text-ink">Thank you — message received!</h3>
        <p className="mt-2 max-w-sm text-ink-soft">We&apos;ll review your project details and get back to you soon.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="focus-ring mt-6 rounded-full px-4 py-2 text-sm font-semibold text-sage-700 hover:bg-sage-50"
        >
          Send another inquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-label="Project inquiry form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Name" error={errors.name}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={onChange}
            className="field"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            required
          />
        </Field>
        <Field id="contact-email" label="Email" error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange}
            className="field"
            placeholder="you@email.com"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            required
          />
        </Field>
      </div>
      <Field id="contact-phone" label="Phone / WhatsApp" error={errors.phone} optional>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={onChange}
          className="field"
          placeholder="+1 234 567 890"
          aria-invalid={!!errors.phone}
          aria-describedby={describedBy("phone")}
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-service" label="Required Service" error={errors.service}>
          <select
            id="contact-service"
            name="service"
            value={values.service}
            onChange={onChange}
            className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%237A847F%22 stroke-width=%222%22><path d=%22m4 6 4 4 4-4%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10"
            aria-invalid={!!errors.service}
            aria-describedby={describedBy("service")}
            required
          >
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field id="contact-budget" label="Estimated Budget" error={errors.budget}>
          <select
            id="contact-budget"
            name="budget"
            value={values.budget}
            onChange={onChange}
            className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%237A847F%22 stroke-width=%222%22><path d=%22m4 6 4 4 4-4%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10"
            aria-invalid={!!errors.budget}
            aria-describedby={describedBy("budget")}
            required
          >
            <option value="" disabled>
              Select a range
            </option>
            {budgetOptions.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="contact-details" label="Project Details" error={errors.details}>
        <textarea
          id="contact-details"
          name="details"
          rows={5}
          value={values.details}
          onChange={onChange}
          className="field resize-y"
          placeholder="Tell us about your idea, goals, timeline and any websites or styles you like."
          aria-invalid={!!errors.details}
          aria-describedby={describedBy("details")}
          required
        />
      </Field>

      {/* Honeypot — hidden from people, catches simple bots */}
      <div className="hidden" aria-hidden>
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={onChange} />
      </div>

      {status === "error" && (
        <p className="flex items-center gap-2 rounded-xl bg-[#FDECEA] px-4 py-3 text-sm text-[#9B2C1F]" role="alert">
          <AlertCircle className="h-4 w-4 shrink-0" />
          Something went wrong. Please try again, or reach us on WhatsApp or email.
        </p>
      )}

      <motion.button
        type="submit"
        disabled={status === "sending"}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="focus-ring group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-[15px] font-semibold text-white shadow-soft transition-colors hover:bg-sage-700 disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send Inquiry <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </motion.button>
      <p className="text-center text-xs text-ink-muted">We only use your details to reply to your inquiry.</p>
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
