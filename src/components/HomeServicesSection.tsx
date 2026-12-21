import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

const HOME_SERVICE_CARDS = [
  {
    title: "Bridal Makeup",
    description:
      "Long-lasting, camera-ready looks for your wedding day, with hair styling and draping included. Packages start at ₹10,000.",
    href: "/services/bridal-makeup",
    anchor: "Explore bridal makeup in Udaipur",
  },
  {
    title: "HD Makeup",
    description:
      "A flawless finish designed for 4K video and strobe lighting. Ideal for weddings and receptions.",
    href: "/services/hd-makeup",
    anchor: "See HD makeup in Udaipur",
  },
  {
    title: "Party Makeup",
    description: "Sangeet, cocktail, engagement and family or guest looks.",
    href: "/services/party-makeup",
    anchor: "View party makeup in Udaipur",
  },
  {
    title: "Destination Wedding Makeup",
    description: "Complete bridal and entourage makeup across Rajasthan, India and abroad.",
    href: "/services/destination-weddings",
    anchor: "Plan destination wedding makeup",
  },
];

export function HomeServicesSection() {
  return (
    <section className="py-24 bg-ivory-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-gold font-medium">
              Bespoke Artistry
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-espresso font-light">
            Makeup Services in Udaipur for Every Occasion
          </h2>
          <div className="h-[1px] w-20 bg-gold mx-auto my-4" />
          <p className="text-sm sm:text-base text-espresso/70 font-light max-w-xl mx-auto">
            Whether it&apos;s your wedding day or a family celebration, choose the service that fits your event.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOME_SERVICE_CARDS.map((service) => (
            <div
              key={service.href}
              className="group bg-ivory border border-champagne/40 hover:border-gold/60 shadow-luxury transition-all duration-300 p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-serif text-xl text-espresso font-normal mb-3 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-espresso/70 font-light leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>
              <Link
                href={service.href}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-gold hover:text-espresso transition-colors"
              >
                <span>{service.anchor}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold text-espresso text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold hover:text-white transition-all"
          >
            <span>View all makeup packages and pricing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
