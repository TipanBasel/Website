import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Camera,
  Coffee,
  Heart,
  Home,
  Menu,
  PenLine,
  ShoppingBag,
  Star,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import type { ConceptIcon, DesignConcept } from "@/lib/designs";

const icons: Record<ConceptIcon, LucideIcon> = {
  briefcase: Briefcase,
  camera: Camera,
  coffee: Coffee,
  bag: ShoppingBag,
  book: BookOpen,
  heart: Heart,
  home: Home,
  pen: PenLine,
};

const serif = 'Georgia, "Times New Roman", serif';

/** Abstract illustrated "photo" block — keeps mockups light (no image files). */
function ConceptImage({
  c,
  variant = 0,
  className = "",
  style,
}: {
  c: DesignConcept;
  variant?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const Icon = icons[c.icon];
  const bgs = [
    `linear-gradient(135deg, ${c.palette.accent} 0%, ${c.palette.accent2} 100%)`,
    `linear-gradient(160deg, ${c.palette.accent2} 0%, ${c.palette.accent} 90%)`,
    `linear-gradient(120deg, ${c.palette.accent} 10%, ${c.palette.surface} 100%)`,
  ];
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: bgs[variant % 3], borderRadius: c.radius, ...style }}
    >
      <div
        className="absolute rounded-full opacity-60"
        style={{ width: "55%", aspectRatio: "1", right: "-12%", top: "-18%", background: c.palette.surface }}
      />
      <div
        className="absolute rounded-full opacity-40"
        style={{ width: "38%", aspectRatio: "1", left: "-8%", bottom: "-14%", background: c.palette.primary }}
      />
      <div className="absolute inset-0 grid place-items-center">
        <Icon style={{ color: c.palette.primary, width: "22%", height: "22%", maxWidth: 96, minWidth: 20 }} strokeWidth={1.4} />
      </div>
    </div>
  );
}

type Props = {
  concept: DesignConcept;
  /** "preview" renders only the top of the page (used for gallery thumbnails). */
  length?: "preview" | "full";
};

export default function SiteConcept({ concept: c, length = "full" }: Props) {
  const p = c.palette;
  const Title = length === "full" ? "h1" : "p";
  const headingFont = c.font === "serif" ? serif : "inherit";
  const btn: CSSProperties = {
    background: p.primary,
    color: p.primaryText,
    borderRadius: Math.max(c.radius - 4, 4),
  };
  const btnGhost: CSSProperties = {
    border: `1.5px solid ${p.text}22`,
    color: p.text,
    borderRadius: Math.max(c.radius - 4, 4),
  };

  const hero = (() => {
    if (c.heroVariant === "split") {
      return (
        <section className="c-wrap c-hero split">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: p.primary }}>
              {c.eyebrow}
            </p>
            <Title className="c-title font-bold" style={{ fontFamily: headingFont }}>
              {c.headline}
            </Title>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed" style={{ color: p.muted }}>
              {c.sub}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold" style={btn}>
                {c.cta} <ArrowRight className="h-4 w-4" />
              </span>
              <span className="inline-flex items-center px-5 py-3 text-sm font-semibold" style={btnGhost}>
                {c.ctaSecondary}
              </span>
            </div>
          </div>
          <ConceptImage c={c} className="c-hero-img" />
        </section>
      );
    }
    if (c.heroVariant === "bold") {
      return (
        <section className="c-wrap" style={{ paddingTop: 16 }}>
          <div className="relative overflow-hidden" style={{ background: p.primary, color: p.primaryText, borderRadius: c.radius + 6 }}>
            <div className="c-hero bold relative z-10" style={{ paddingInline: "8%" }}>
              <div className="max-w-3xl">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] opacity-70">{c.eyebrow}</p>
                <Title className="c-title font-bold" style={{ fontFamily: headingFont }}>
                  {c.headline}
                </Title>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed opacity-75">{c.sub}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <span
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold"
                    style={{ background: p.accent2, color: p.text, borderRadius: Math.max(c.radius - 4, 4) }}
                  >
                    {c.cta} <ArrowRight className="h-4 w-4" />
                  </span>
                  <span
                    className="inline-flex items-center px-5 py-3 text-sm font-semibold"
                    style={{ border: `1.5px solid ${p.primaryText}40`, borderRadius: Math.max(c.radius - 4, 4) }}
                  >
                    {c.ctaSecondary}
                  </span>
                </div>
              </div>
            </div>
            <div
              className="absolute rounded-full"
              style={{ width: "40%", aspectRatio: "1", right: "-8%", bottom: "-30%", background: p.accent, opacity: 0.18 }}
            />
            <div
              className="absolute rounded-full"
              style={{ width: "18%", aspectRatio: "1", right: "18%", top: "12%", background: p.accent2, opacity: 0.5 }}
            />
          </div>
        </section>
      );
    }
    return (
      <section className="c-wrap c-hero center text-center">
        <div className="mx-auto max-w-3xl">
          <p
            className="mx-auto mb-5 inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]"
            style={{ background: p.accent, color: p.primary }}
          >
            {c.eyebrow}
          </p>
          <Title className="c-title font-bold" style={{ fontFamily: headingFont }}>
            {c.headline}
          </Title>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed" style={{ color: p.muted }}>
            {c.sub}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <span className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold" style={btn}>
              {c.cta} <ArrowRight className="h-4 w-4" />
            </span>
            <span className="inline-flex items-center px-5 py-3 text-sm font-semibold" style={btnGhost}>
              {c.ctaSecondary}
            </span>
          </div>
        </div>
        <div className="c-grid-3 mt-4">
          {[0, 1, 2].map((i) => (
            <ConceptImage key={i} c={c} variant={i} style={{ height: 160 }} />
          ))}
        </div>
      </section>
    );
  })();

  return (
    <div className="cq w-full font-sans" style={{ background: p.bg, color: p.text }}>
      {/* Nav */}
      <header style={{ borderBottom: `1px solid ${p.text}10` }}>
        <div className="c-wrap flex h-16 items-center justify-between">
          <span className="flex items-center gap-2 text-[17px] font-bold" style={{ fontFamily: headingFont }}>
            <span className="grid h-7 w-7 place-items-center" style={{ background: p.primary, borderRadius: Math.min(c.radius, 10) }}>
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.accent2 }} />
            </span>
            {c.name}
          </span>
          <nav className="c-nav-links items-center gap-7 text-sm" style={{ color: p.muted }}>
            {c.nav.slice(0, -1).map((n) => (
              <span key={n}>{n}</span>
            ))}
            <span className="px-4 py-2 font-semibold" style={btn}>
              {c.nav[c.nav.length - 1]}
            </span>
          </nav>
          <span className="c-menu" aria-hidden>
            <Menu className="h-5 w-5" />
          </span>
        </div>
      </header>

      {hero}

      {/* Features */}
      <section className="c-wrap" style={{ paddingBottom: 48 }}>
        <div className="c-grid-3">
          {c.features.map((f, i) => (
            <div
              key={f.title}
              className="p-6"
              style={{ background: p.surface, borderRadius: c.radius, border: `1px solid ${p.text}0d` }}
            >
              <div
                className="mb-4 grid h-10 w-10 place-items-center"
                style={{ background: i === 1 ? p.accent2 : p.accent, borderRadius: Math.min(c.radius, 12) }}
              >
                <Star className="h-4 w-4" style={{ color: p.primary }} />
              </div>
              <h3 className="text-base font-semibold" style={{ fontFamily: headingFont }}>
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm" style={{ color: p.muted }}>
                {f.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Items */}
      <section className="c-wrap" style={{ paddingBottom: length === "preview" ? 40 : 72 }}>
        <div className="c-row mb-6">
          <h2 className="text-2xl font-bold" style={{ fontFamily: headingFont }}>
            {c.itemsTitle}
          </h2>
          <span className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: p.primary }}>
            View all <ArrowRight className="h-4 w-4" />
          </span>
        </div>
        <div className="c-grid-3">
          {c.items.map((it, i) => (
            <article key={it.title} style={{ background: p.surface, borderRadius: c.radius, border: `1px solid ${p.text}0d` }} className="overflow-hidden">
              <ConceptImage c={c} variant={i + 1} style={{ height: 170, borderRadius: 0 }} />
              <div className="flex items-start justify-between gap-3 p-5">
                <div>
                  <h3 className="font-semibold" style={{ fontFamily: headingFont }}>
                    {it.title}
                  </h3>
                  <p className="mt-1 text-sm" style={{ color: p.muted }}>
                    {it.meta}
                  </p>
                </div>
                {it.price && (
                  <span className="shrink-0 text-sm font-bold" style={{ color: p.primary }}>
                    {it.price}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {length === "full" && (
        <>
          <section className="c-wrap" style={{ paddingBottom: 72 }}>
            <div className="c-row p-8" style={{ background: p.accent, borderRadius: c.radius + 4 }}>
              <h2 className="max-w-xl text-2xl font-bold" style={{ fontFamily: headingFont }}>
                {c.closing}
              </h2>
              <span className="inline-flex shrink-0 items-center gap-2 px-5 py-3 text-sm font-semibold" style={btn}>
                {c.cta} <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </section>
          <footer style={{ borderTop: `1px solid ${p.text}10` }}>
            <div className="c-wrap c-row py-8 text-sm" style={{ color: p.muted }}>
              <span className="font-semibold" style={{ color: p.text, fontFamily: headingFont }}>
                {c.name}
              </span>
              <span>{c.nav.join(" · ")}</span>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
