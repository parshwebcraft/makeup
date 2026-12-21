import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { AboutSection } from "@/components/AboutSection";
import { HomeServicesSection } from "@/components/HomeServicesSection";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { BridalExperience } from "@/components/BridalExperience";
import { WhyUsSection } from "@/components/WhyUsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { InstagramSection } from "@/components/InstagramSection";
import { DestinationWeddings } from "@/components/DestinationWeddings";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FinalCTASection } from "@/components/FinalCTASection";
import { JsonLd } from "@/components/JsonLd";
import { FAQ_ITEMS } from "@/data/content";

export default function Home() {
  return (
    <main className="min-h-screen bg-ivory text-espresso selection:bg-blush selection:text-espresso">
      <JsonLd
        breadcrumbs={[
          { name: "Home", item: "/" },
        ]}
        faqs={FAQ_ITEMS}
      />

      <Hero />
      <TrustStrip />
      <AboutSection />
      <HomeServicesSection />
      <PortfolioGallery />
      <BridalExperience />
      <WhyUsSection />
      <TestimonialsSection />
      <InstagramSection />
      <DestinationWeddings />
      <FAQAccordion />
      <FinalCTASection />
    </main>
  );
}
