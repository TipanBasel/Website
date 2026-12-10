import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import NepalFlag from "./NepalFlag";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink/[0.06] bg-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink-soft">
              A small creative studio building modern websites, mobile apps and digital content — at prices that make sense.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 rounded-full border border-ink/10 px-3 py-1.5 text-xs font-semibold text-ink-soft transition-colors hover:border-sage-400 hover:text-sage-700"
                  >
                    {s.label} <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Services">
            <h3 className="text-sm font-bold text-ink">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href="/#services" className="focus-ring rounded text-[15px] text-ink-soft hover:text-sage-700">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer navigation">
            <h3 className="text-sm font-bold text-ink">Navigation</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="focus-ring rounded text-[15px] text-ink-soft hover:text-sage-700">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-bold text-ink">Contact</h3>
            <ul className="mt-4 space-y-3 text-[15px] text-ink-soft">
              <li>
                <a href={`mailto:${site.email}`} className="focus-ring inline-flex items-center gap-2.5 rounded hover:text-sage-700">
                  <Mail className="h-4 w-4 text-sage-600" /> {site.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-2.5 rounded hover:text-sage-700"
                >
                  <MessageCircle className="h-4 w-4 text-sage-600" /> WhatsApp {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-sage-600" /> {site.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-ink/[0.06] pt-8 text-sm text-ink-muted sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2">
            Designed &amp; built with care in Nepal <NepalFlag className="h-3.5 w-auto" />
          </p>
        </div>
      </div>
    </footer>
  );
}
