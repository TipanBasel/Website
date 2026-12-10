import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SiteConcept from "@/components/mockups/SiteConcept";
import { designs, getDesign } from "@/lib/designs";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return designs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const d = getDesign(slug);
  if (!d) return {};
  return {
    title: `${d.category} Website Design Concept`,
    description: `Live preview of a ${d.category.toLowerCase()} website design concept by ${site.name}. ${d.description}`,
    alternates: { canonical: `/designs/${d.slug}` },
  };
}

export default async function DesignPreviewPage({ params }: Params) {
  const { slug } = await params;
  const d = getDesign(slug);
  if (!d) notFound();

  return (
    <div className="min-h-screen bg-white">
      {/* Preview toolbar */}
      <div className="sticky top-0 z-50 border-b border-ink/[0.06] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3">
          <Link
            href="/#designs"
            className="focus-ring inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold text-ink hover:text-sage-700"
          >
            <ArrowLeft className="h-4 w-4" /> <span className="hidden sm:inline">Back to designs</span><span className="sm:hidden">Back</span>
          </Link>
          <p className="hidden text-center text-xs text-ink-muted md:block">
            <span className="font-semibold text-ink">{d.category}</span> design concept · fictional brand, for demonstration
          </p>
          <Link
            href={`/?design=${d.slug}#contact`}
            className="focus-ring inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-sage-700"
          >
            Request This Design <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <main>
        <SiteConcept concept={d} length="full" />
      </main>
    </div>
  );
}
