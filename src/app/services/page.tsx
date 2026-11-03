import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { generateMetadataObj } from "@/config/seo";
import { JsonLd } from "@/components/JsonLd";
import { ServicesSection } from "@/components/ServicesSection";

export const metadata = generateMetadataObj({
  title: "Makeup Services in Udaipur | Bright & Beauty",
  description:
    "Explore bridal, party, HD and destination wedding makeup services by Bright & Beauty by Jiya Vadhwani, a professional makeup artist in Udaipur.",
  path: "/services",
  image: "/images/instagram/ig2.jpg",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Services", item: "/services" },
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

      <ServicesSection />
    </>
  );
}
