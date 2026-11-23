import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { generateMetadataObj } from "@/config/seo";
import { JsonLd } from "@/components/JsonLd";
import { BlogSection } from "@/components/BlogSection";

export const metadata = generateMetadataObj({
  title: "Bridal Makeup Blog | Bright & Beauty by Jiya Vadhwani",
  description:
    "Bridal beauty tips, HD makeup guides, and wedding makeup advice from Jiya Vadhwani, a professional makeup artist in Udaipur.",
  path: "/blog",
  image: "/images/instagram/ig1.jpeg",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Blog", item: "/blog" },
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

      <BlogSection />
    </>
  );
}
