import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Calendar, User } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";

export function BlogSection() {
  return (
    <section className="py-24 bg-ivory-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-gold font-medium">
              Beauty Journal
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-espresso font-light">
            Makeup Blog
          </h1>
          <div className="h-[1px] w-20 bg-gold mx-auto my-4" />
          <p className="text-sm sm:text-base text-espresso/70 font-light max-w-xl mx-auto">
            Bridal beauty tips, makeup science, and advice for brides planning weddings in Udaipur and beyond.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-ivory border border-champagne/40 hover:border-gold/60 shadow-luxury transition-all duration-500 flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent opacity-70 group-hover:opacity-50 transition-opacity" />
                <span className="absolute bottom-3 left-4 text-xs tracking-widest text-champagne uppercase font-light drop-shadow-md">
                  {post.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h2 className="font-serif text-xl text-espresso font-normal mb-2 group-hover:text-gold transition-colors">
                  {post.title}
                </h2>

                <p className="text-xs sm:text-sm text-espresso/70 font-light leading-relaxed mb-5 flex-1">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-4 text-[11px] text-espresso/60 font-light mb-5 border-t border-champagne/30 pt-4">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-gold" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gold" />
                    {post.date}
                  </span>
                </div>

                <div className="w-full py-3 border border-espresso/20 group-hover:border-gold group-hover:bg-gold group-hover:text-white text-espresso text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 flex items-center justify-center gap-2">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
