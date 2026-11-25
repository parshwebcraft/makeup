import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { generateMetadataObj } from "@/config/seo";
import { JsonLd } from "@/components/JsonLd";
import { PortfolioGallery } from "@/components/PortfolioGallery";

export const metadata = generateMetadataObj({
  title: "Makeup Artist Portfolio in Udaipur | Jiya Vadhwani",
  description:
    "Explore Jiya Vadhwani's makeup portfolio featuring bridal transformations, party makeup, HD looks and elegant wedding makeup styles in Udaipur.",
  path: "/portfolio",
  image: "/images/instagram/ig2.jpg",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Portfolio", item: "/portfolio" },
        ]}
      />

      <main className="min-h-screen bg-ivory text-espresso py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold hover:text-espresso transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <header className="border-b border-champagne/40 pb-8 mb-12 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-xs uppercase tracking-[0.3em] font-sans text-gold font-medium">
                Visual Showcase
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl text-espresso font-light leading-tight mb-4">
              Makeup Artist Portfolio in Udaipur - Jiya Vadhwani
            </h1>

            <p className="text-base text-espresso/80 font-light leading-relaxed">
              Real brides, engagement looks, HD reception glam, and destination wedding transformations by Jiya Vadhwani in Udaipur.
            </p>
          </header>

          <PortfolioGallery />
        </div>
      </main>
    </>
  );
}
