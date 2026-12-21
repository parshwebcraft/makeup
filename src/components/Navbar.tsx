"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle, Calendar, ChevronDown } from "lucide-react";
import { BRAND_DATA } from "@/data/content";
import { useBooking } from "@/context/BookingContext";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Packages", href: "/packages" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Reviews", href: "/reviews" },
  { name: "Contact", href: "/support" },
];

const SERVICE_DROPDOWN_LINKS = [
  { name: "Bridal Makeup", href: "/services/bridal-makeup" },
  { name: "HD Makeup", href: "/services/hd-makeup" },
  { name: "Party Makeup", href: "/services/party-makeup" },
  { name: "Destination Wedding Makeup", href: "/services/destination-weddings" },
];

const BOOK_CTA_LABEL = "Book Your Date";

export function Navbar() {
  const { openBooking } = useBooking();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(!isHome);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setIsScrolled(true);
      return;
    }

    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "bg-ivory/85 backdrop-blur-md border-b border-champagne/40 py-2.5 shadow-luxury"
            : "bg-gradient-to-b from-espresso/50 to-transparent py-4 text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo with Image & Typography */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 overflow-hidden rounded-full border border-gold/40 shadow-sm shrink-0 bg-espresso/30 p-0.5">
              <Image
                src="/bblogo.png"
                alt="Bright & Beauty by Jiya Vadhwani Logo"
                fill
                sizes="44px"
                className="object-contain p-0.5"
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-serif text-xl sm:text-2xl tracking-wider font-light uppercase transition-colors duration-300 ${
                  isScrolled ? "text-espresso group-hover:text-gold" : "text-white group-hover:text-champagne-light"
                }`}
              >
                Bright & Beauty
              </span>
              <span
                className={`text-[9px] sm:text-[10px] tracking-[0.25em] uppercase font-sans -mt-1 font-light ${
                  isScrolled ? "text-gold-muted" : "text-champagne/80"
                }`}
              >
                By Jiya Vadhwani
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              const linkClassName = `text-xs sm:text-sm tracking-widest uppercase transition-colors duration-300 hover:text-gold font-light ${
                isActive ? "text-gold" : isScrolled ? "text-espresso/80" : "text-white/90"
              }`;

              if (link.name === "Services") {
                return (
                  <div key={link.name} className="relative group">
                    <Link href={link.href} className={`${linkClassName} inline-flex items-center gap-1`}>
                      {link.name}
                      <ChevronDown className="w-3 h-3" />
                    </Link>
                    <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 z-50">
                      <div className="bg-ivory border border-champagne/40 shadow-luxury min-w-[240px] py-2">
                        {SERVICE_DROPDOWN_LINKS.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-5 py-2.5 text-xs uppercase tracking-widest text-espresso/80 hover:text-gold hover:bg-ivory-cream transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link key={link.name} href={link.href} className={linkClassName}>
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right side CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => openBooking()}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-medium border transition-all duration-300 rounded-none flex items-center gap-2 ${
                isScrolled
                  ? "border-gold text-espresso hover:bg-gold hover:text-white"
                  : "border-white/60 text-white hover:bg-white hover:text-espresso"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{BOOK_CTA_LABEL}</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className={`md:hidden p-2 rounded-md transition-colors ${
              isScrolled ? "text-espresso hover:text-gold" : "text-white hover:text-champagne"
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-espresso/60 backdrop-blur-sm md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-ivory shadow-2xl p-8 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex justify-between items-center pb-6 border-b border-champagne/40">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 overflow-hidden rounded-full border border-gold/40 shrink-0 bg-espresso/20 p-0.5">
                      <Image
                        src="/bblogo.png"
                        alt="Bright & Beauty Logo"
                        fill
                        sizes="40px"
                        className="object-contain p-0.5"
                      />
                    </div>
                    <div>
                      <span className="font-serif text-xl text-espresso tracking-wide block uppercase">
                        Bright & Beauty
                      </span>
                      <span className="text-[10px] text-gold font-sans tracking-widest block">
                        BY JIYA VADHWANI
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-espresso hover:text-gold"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col space-y-5">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-base font-serif tracking-wider text-espresso/90 hover:text-gold transition-colors border-b border-champagne/20 pb-2"
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>

                <div className="mt-6 space-y-1">
                  <p className="text-xs text-espresso/60 uppercase tracking-widest">
                    Location
                  </p>
                  <p className="text-sm font-serif text-espresso">{BRAND_DATA.location}</p>
                  <p className="text-xs text-gold font-light">{BRAND_DATA.certification}</p>
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-champagne/40">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openBooking();
                  }}
                  className="w-full py-3 bg-gold text-white text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-gold-muted transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{BOOK_CTA_LABEL}</span>
                </button>

                <a
                  href={BRAND_DATA.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 border border-espresso/30 text-espresso text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-espresso hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Bar for Mobile Visitors */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-espresso text-ivory py-3 px-3 sm:px-4 shadow-2xl border-t border-gold/30 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="relative w-7 h-7 overflow-hidden rounded-full border border-gold/40 shrink-0 bg-espresso/40">
            <Image
              src="/bblogo.png"
              alt="Bright & Beauty Logo"
              fill
              sizes="28px"
              className="object-contain p-0.5"
            />
          </div>
          <div className="hidden min-[400px]:flex flex-col min-w-0">
            <span className="text-xs font-serif tracking-wider text-champagne truncate">BRIGHT & BEAUTY</span>
            <span className="text-[10px] text-ivory/70 font-sans truncate">Titardi, Udaipur</span>
          </div>
        </div>
        <button
          onClick={() => openBooking()}
          className="shrink-0 whitespace-nowrap bg-gold hover:bg-gold-bright text-white px-3 sm:px-4 py-2 text-xs font-medium uppercase tracking-widest flex items-center gap-1.5 sm:gap-2 rounded-sm shadow-md active:scale-95 transition-all"
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" />
          <span>Book Date</span>
        </button>
      </div>
    </>
  );
}
