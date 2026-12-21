import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Sparkles, Calendar, ShieldCheck, MapPin, Star, Quote, ChevronRight } from "lucide-react";
import { generateMetadataObj } from "@/config/seo";
import { JsonLd } from "@/components/JsonLd";
import { BRAND_DATA, TESTIMONIALS } from "@/data/content";

export const metadata = generateMetadataObj({
  title: "Bridal Makeup Artist in Udaipur | Jiya Vadhwani",
  description:
    "Looking for a bridal makeup artist in Udaipur? Explore Jiya Vadhwani's bridal makeup packages, HD looks and personalized wedding makeup services.",
  path: "/services/bridal-makeup",
  image: "/images/instagram/ig2.jpg",
});

export default function BridalMakeupPage() {
  const faqs = [
    {
      question: "What is included in Jiya Vadhwani's bridal makeup packages in Udaipur?",
      answer:
        "Our bridal makeup packages include customized skin prep, premium international makeup products (MAC, NARS, Charlotte Tilbury), advanced hair styling, hair extensions, hair accessories, and complete saree or lehenga draping.",
    },
    {
      question: "How early should I book a bridal makeup artist in Udaipur?",
      answer:
        "Since wedding dates in Udaipur heritage venues get booked 6 to 9 months in advance, we recommend securing your bridal date with a 20% advance as soon as your venue and function dates are fixed.",
    },
    {
      question: "What is the price of bridal makeup in Udaipur by Bright & Beauty?",
      answer:
        "Our Basic Bridal Package starts at ₹10,000, while our premium HD Bridal Package is priced at ₹15,000, which includes full camera-ready finishing, hair styling, extensions, accessories, and lehenga draping.",
    },
    {
      question: "Do you travel for weddings outside Udaipur?",
      answer: "Yes. We offer destination wedding makeup anywhere in India and abroad.",
    },
    {
      question: "What is the difference between the Basic and HD Bridal Package?",
      answer:
        "The HD package adds premium international products and an HD camera-ready finish. Both include hair styling, extensions, accessories and draping.",
    },
    {
      question: "What is your booking and advance payment policy?",
      answer:
        "A 20% advance confirms your date. The balance is due on the event day. See the full booking terms.",
    },
  ];

  const ananyaReview = TESTIMONIALS.find((t) => t.id === "1");

  return (
    <>
      <JsonLd
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Services", item: "/services" },
          { name: "Bridal Makeup Artist Udaipur", item: "/services/bridal-makeup" },
        ]}
        faqs={faqs}
        serviceSchema={{
          name: "Bridal Makeup Artist in Udaipur",
          description:
            "Luxury royal bridal makeup artistry in Udaipur, Rajasthan by Jiya Vadhwani. Customized skin hydration, HD camera-ready finish, advanced hair styling, extensions, and lehenga draping.",
          image: "/images/instagram/ig2.jpg",
        }}
      />

      <main className="min-h-screen bg-ivory text-espresso py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Back Navigation */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold hover:text-espresso transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          {/* Visible Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center flex-wrap gap-1.5 text-xs text-espresso/60 font-light">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="hover:text-gold transition-colors">Home</Link>
                <ChevronRight className="w-3 h-3 text-espresso/30" />
              </li>
              <li className="flex items-center gap-1.5">
                <Link href="/services" className="hover:text-gold transition-colors">Services</Link>
                <ChevronRight className="w-3 h-3 text-espresso/30" />
              </li>
              <li className="text-espresso/80">Bridal Makeup</li>
            </ol>
          </nav>

          {/* Hero Header */}
          <header className="border-b border-champagne/40 pb-8 mb-12">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-xs uppercase tracking-[0.3em] font-sans text-gold font-medium">
                Signature Bridal Artistry
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl text-espresso font-light leading-tight mb-4">
              Bridal Makeup Artist in Udaipur for Your Dream Wedding
            </h1>

            <p className="text-base sm:text-lg text-espresso/80 font-light max-w-3xl leading-relaxed">
              Timeless, camera-ready bridal looks for palace weddings across Udaipur, Lake Pichola and Rajasthan. Certified MUA Jiya Vadhwani blends international techniques with traditional Indian wedding aesthetics.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-6 text-xs text-gold-muted font-light">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                <span>Udaipur, Rajasthan</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                <span>Certified MUA by Samaira Sandhu</span>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a
                href={`https://wa.me/${BRAND_DATA.whatsappNumber}?text=Hi%20Jiya%2C%20I%20found%20your%20Bridal%20Makeup%20page%20and%20would%20like%20to%20check%20availability%20for%20my%20wedding%20date.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gold text-white text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold-bright transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Check Bridal Availability</span>
              </a>
              <a
                href="#packages"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-espresso/30 text-espresso text-xs uppercase tracking-[0.25em] font-medium hover:border-gold hover:text-gold transition-all"
              >
                <span>View Packages</span>
              </a>
            </div>
          </header>

          {/* Editorial Image & Visual Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-6 relative aspect-[4/5] border border-gold/30 p-3 bg-ivory-cream shadow-luxury">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src="/images/instagram/ig2.jpg"
                  alt="Bridal makeup by Jiya Vadhwani in Udaipur"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-espresso font-normal">
                Your Bridal Experience
              </h2>

              <p className="text-sm text-espresso/80 font-light leading-relaxed">
                Every Indian bride deserves a look that reflects her individuality, enhances her natural facial structure, and remains flawless from the morning rituals until late-night pheras.
              </p>

              <p className="text-sm text-espresso/80 font-light leading-relaxed">
                Jiya&apos;s bridal makeup in Udaipur starts with a consultation about your outfit, jewellery, skin type and the lighting at your venue. Your look is planned around the real conditions of your wedding day, not a standard template. For brides who want maximum camera finish, see our{" "}
                <Link href="/services/hd-makeup" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-espresso transition-colors">
                  HD makeup in Udaipur
                </Link>
                .
              </p>
            </div>
          </div>

          {/* What's Included */}
          <section className="mb-16">
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso font-normal mb-6">
              What&apos;s Included in Every Bridal Package
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 bg-ivory-cream border border-champagne/40 p-8">
              {[
                "Customized skin preparation and shade matching",
                "International products: MAC, NARS, Charlotte Tilbury, Bobbi Brown, Huda Beauty",
                "Advanced hair styling, extensions and accessories",
                "Complete saree or lehenga draping",
                "Humidity-resistant, long-wear formulation for Rajasthan weather",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <span className="text-xs sm:text-sm text-espresso/85 font-light">{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Official Bridal Packages Table / Cards */}
          <section id="packages" className="bg-ivory-cream border border-gold/30 p-8 mb-6 shadow-luxury scroll-mt-24">
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso font-normal mb-6 text-center">
              Bridal Makeup Packages &amp; Rates in Udaipur
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-ivory p-6 border border-champagne/40 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl text-espresso font-normal">Basic Bridal Package</h3>
                  <p className="font-serif text-3xl text-gold font-light my-3">₹10,000</p>
                  <ul className="space-y-2 text-xs text-espresso/80 font-light mb-6">
                    <li className="flex items-center gap-2">✓ High-End & International Products</li>
                    <li className="flex items-center gap-2">✓ Advanced Hair Styling</li>
                    <li className="flex items-center gap-2">✓ Hair Extensions & Accessories</li>
                    <li className="flex items-center gap-2">✓ Saree / Lehenga Draping</li>
                  </ul>
                </div>
                <a
                  href={`https://wa.me/${BRAND_DATA.whatsappNumber}?text=Hi%20Jiya%2C%20I%20am%20interested%20in%20booking%20the%20Basic%20Bridal%20Package%20(%E2%82%B910%2C000)%20in%20Udaipur.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 border border-espresso text-espresso text-xs uppercase tracking-widest text-center font-medium hover:bg-espresso hover:text-white transition-colors"
                >
                  Enquire via WhatsApp
                </a>
              </div>

              <div className="bg-ivory p-6 border border-gold shadow-gold-glow flex flex-col justify-between relative">
                <span className="absolute -top-3 right-4 bg-gold text-white text-[10px] uppercase tracking-widest px-3 py-1 font-medium">
                  Most Popular
                </span>
                <div>
                  <h3 className="font-serif text-xl text-espresso font-normal">HD Bridal Package</h3>
                  <p className="font-serif text-3xl text-gold font-light my-3">₹15,000</p>
                  <ul className="space-y-2 text-xs text-espresso/80 font-light mb-6">
                    <li className="flex items-center gap-2">✓ Premium International Products</li>
                    <li className="flex items-center gap-2">✓ HD Finish Camera-Ready Makeup</li>
                    <li className="flex items-center gap-2">✓ Advanced Hair Styling</li>
                    <li className="flex items-center gap-2">✓ Hair Extensions & Accessories</li>
                    <li className="flex items-center gap-2">✓ Complete Saree / Lehenga Draping</li>
                  </ul>
                </div>
                <a
                  href={`https://wa.me/${BRAND_DATA.whatsappNumber}?text=Hi%20Jiya%2C%20I%20am%20interested%20in%20booking%20the%20HD%20Bridal%20Package%20(%E2%82%B915%2C000)%20in%20Udaipur.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-gold text-white text-xs uppercase tracking-widest text-center font-medium hover:bg-gold-bright transition-colors"
                >
                  Book HD Bridal Package
                </a>
              </div>
            </div>
          </section>

          <p className="text-xs sm:text-sm text-espresso/70 font-light mb-16 px-1">
            Looking for makeup for your family or guests? See{" "}
            <Link href="/packages" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-espresso transition-colors">
              family and guest makeup rates
            </Link>
            . Want to know what &ldquo;HD&rdquo; means? Read about{" "}
            <Link href="/services/hd-makeup" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-espresso transition-colors">
              HD makeup in Udaipur
            </Link>
            .
          </p>

          {/* Palace & Lake Weddings */}
          <section className="mb-16">
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso font-normal mb-6">
              Bridal Makeup for Udaipur&apos;s Palace &amp; Lake Weddings
            </h2>
            <div className="space-y-4 text-sm text-espresso/80 font-light leading-relaxed">
              <p>
                Udaipur weddings often mean long days, outdoor ceremonies, heat and close-up photography. Jiya has done bridal makeup for weddings at venues including Jagmandir Island Palace, The Leela Palace and Oberoi Udaivilas.
              </p>
              <p>
                Travelling outside the city? We also offer{" "}
                <Link href="/services/destination-weddings" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-espresso transition-colors">
                  destination wedding makeup
                </Link>{" "}
                across Rajasthan and beyond.
              </p>
            </div>
          </section>

          {/* What Brides Say */}
          {ananyaReview && (
            <section className="mb-16">
              <h2 className="font-serif text-2xl sm:text-3xl text-espresso font-normal mb-6">
                What Brides Say
              </h2>
              <div className="bg-ivory-cream border border-champagne/40 p-8 relative">
                <Quote className="w-10 h-10 text-champagne/40 absolute top-6 right-6" />
                <div className="flex items-center gap-1 mb-4 text-gold">
                  {[...Array(ananyaReview.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-espresso/80 font-serif italic leading-relaxed mb-4">
                  &ldquo;{ananyaReview.quote}&rdquo;
                </p>
                <p className="font-serif text-lg text-espresso font-normal">
                  {ananyaReview.brideName}, <span className="font-sans text-xs text-espresso/60 font-light">{ananyaReview.venue}</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-6 mt-5 text-xs uppercase tracking-[0.2em] font-medium">
                <Link href="/reviews" className="inline-flex items-center gap-2 text-gold hover:text-espresso transition-colors">
                  <span>Read all reviews</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/portfolio" className="inline-flex items-center gap-2 text-gold hover:text-espresso transition-colors">
                  <span>See bridal portfolio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>
          )}

          {/* Bridal FAQs */}
          <section className="mb-16">
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso font-normal mb-6">
              Bridal Makeup FAQs (Udaipur Weddings)
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="border border-champagne/40 p-6 bg-ivory-cream">
                  <h3 className="font-serif text-lg text-espresso font-normal mb-2">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-espresso/75 font-light leading-relaxed">
                    {faq.answer}{" "}
                    {faq.question.startsWith("Do you travel") && (
                      <Link href="/services/destination-weddings" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-espresso transition-colors">
                        Explore destination wedding makeup.
                      </Link>
                    )}
                    {faq.question.startsWith("What is your booking") && (
                      <Link href="/packages" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-espresso transition-colors">
                        See the full booking terms.
                      </Link>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <div className="bg-espresso text-ivory p-8 text-center border border-gold/30">
            <h3 className="font-serif text-2xl sm:text-3xl text-ivory font-light mb-3">
              Plan Your Dream Bridal Look
            </h3>
            <p className="text-xs sm:text-sm text-ivory/75 font-light max-w-lg mx-auto mb-6">
              Connect directly with Jiya Vadhwani to check availability for your wedding date in Udaipur.
            </p>
            <a
              href={`https://wa.me/${BRAND_DATA.whatsappNumber}?text=Hi%20Jiya%2C%20I%20found%20your%20Bridal%20Makeup%20page%20and%20would%20like%20to%20check%20availability%20for%20my%20wedding%20date.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-white text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold-bright transition-all mb-6"
            >
              <Calendar className="w-4 h-4" />
              <span>Check Bridal Availability</span>
            </a>
            <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.2em] font-medium">
              <Link href="/" className="text-champagne hover:text-gold transition-colors">Makeup Artist in Udaipur</Link>
              <Link href="/services/hd-makeup" className="text-champagne hover:text-gold transition-colors">HD Makeup</Link>
              <Link href="/services/party-makeup" className="text-champagne hover:text-gold transition-colors">Party Makeup</Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
