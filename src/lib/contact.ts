import { budgetOptions, serviceOptions } from "./site";

export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  details: string;
  /** honeypot — must stay empty */
  company?: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[+()\-\s\d]{7,20}$/;

/** Shared validation — used by the form (client) and the API route (server). */
export function validateContact(v: ContactPayload): ContactErrors {
  const e: ContactErrors = {};
  if (!v.name || v.name.trim().length < 2) e.name = "Please enter your name.";
  else if (v.name.length > 100) e.name = "Name is too long.";
  if (!v.email || !emailRe.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.phone && !phoneRe.test(v.phone.trim())) e.phone = "Please enter a valid phone or WhatsApp number.";
  if (!v.service || !(serviceOptions as readonly string[]).includes(v.service)) e.service = "Please choose a service.";
  if (!v.budget || !(budgetOptions as readonly string[]).includes(v.budget)) e.budget = "Please choose a budget range.";
  if (!v.details || v.details.trim().length < 20) e.details = "Please tell us a little more (at least 20 characters).";
  else if (v.details.length > 3000) e.details = "Please keep project details under 3000 characters.";
  return e;
}
