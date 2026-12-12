/**
 * Public URL of the site, used for SEO (canonical links, sitemap, social cards).
 * Order: your own NEXT_PUBLIC_SITE_URL → Vercel's production domain (set automatically) → localhost.
 */
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`) ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");

/**
 * Central site configuration.
 * Update the brand name, contact details and social links here —
 * every component reads from this file.
 */
export const site = {
  name: "websitesnepal",
  shortName: "websitesnepal",
  tagline: "Affordable digital solutions with a creative touch.",
  description:
    "We create modern websites, mobile applications, and engaging digital content to help individuals and businesses build their online presence without spending a fortune.",
  url: siteUrl,
  email: "tipannbasel@gmail.com",
  phone: "+9779867390138", // international format, digits only after "+"
  phoneDisplay: "+977 986-7390138",
  whatsappMessage: "Hi! I'd like to discuss a project with your studio.",
  location: "Working remotely with clients everywhere",
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "Behance", href: "https://behance.net/" },
    { label: "GitHub", href: "https://github.com/" },
  ],
} as const;

export const whatsappLink = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Website Designs", href: "/#designs" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const serviceOptions = [
  "Website Development",
  "Mobile App Development",
  "Content Creation",
  "Branding & Digital Services",
  "Not sure yet",
] as const;
