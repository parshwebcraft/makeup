import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { generateMetadataObj } from "@/config/seo";
import { JsonLd } from "@/components/JsonLd";
import { PackagesSection } from "@/components/PackagesSection";

export const metadata = generateMetadataObj({
  title: "Makeup Packages & Prices in Udaipur | Bright & Beauty",
  description:
    "Explore makeup packages and pricing by Bright & Beauty in Udaipur. View bridal, HD bridal, family, guest and pre-wedding makeup options and booking details.",
  path: "/packages",
  image: "/images/instagram/ig2.jpg",
});

export default function PackagesPage() {
  return (
    <>
      <JsonLd
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Packages", item: "/packages" },
        ]}
      />

      <div className="bg-ivory text-espresso pt-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold hover:text-espresso transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      <PackagesSection />
    </>
  );
}
