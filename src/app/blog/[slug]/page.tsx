import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import { generateMetadataObj } from "@/config/seo";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_POSTS } from "@/data/blog";
import { BRAND_DATA } from "@/data/content";

function renderParagraphWithLinks(text: string, links?: { text: string; href: string }[]) {
  if (!links || links.length === 0) return text;

  let remaining = text;
  const nodes: ReactNode[] = [];
  let key = 0;

  for (const link of links) {
    const index = remaining.indexOf(link.text);
    if (index === -1) continue;
    if (index > 0) nodes.push(remaining.slice(0, index));
    nodes.push(
      <Link key={key++} href={link.href} className="text-gold underline hover:text-espresso transition-colors">
        {link.text}
      </Link>
    );
    remaining = remaining.slice(index + link.text.length);
  }
  nodes.push(remaining);

  return nodes;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return generateMetadataObj({
    title: `${post.title} | Bright & Beauty`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <JsonLd
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Blog", item: "/blog" },
          { name: post.title, item: `/blog/${post.slug}` },
        ]}
        blogPostSchema={{
          headline: post.title,
          description: post.excerpt,
          image: post.coverImage,
          datePublished: post.isoDate,
          authorName: post.author,
        }}
      />

      <main className="min-h-screen bg-ivory text-espresso py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold hover:text-espresso transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </Link>

          <header className="mb-8">
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-gold font-medium">
              {post.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl text-espresso font-light leading-tight mt-3 mb-4">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-espresso/60 font-light">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-gold" />
                {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-gold" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-gold" />
                {post.readTime}
              </span>
            </div>
          </header>

          <div className="relative aspect-[16/9] w-full overflow-hidden border border-gold/30 shadow-luxury mb-10">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <article className="space-y-6">
            {post.body.map((block, idx) => {
              if (block.type === "heading") {
                return (
                  <h2 key={idx} className="font-serif text-2xl text-espresso font-normal pt-2">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "list") {
                return (
                  <ul key={idx} className="space-y-2 pl-1">
                    {block.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-espresso/80 font-light leading-relaxed">
                        <span className="text-gold mt-1.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="text-sm sm:text-base text-espresso/80 font-light leading-relaxed">
                  {renderParagraphWithLinks(block.text, block.links)}
                </p>
              );
            })}
          </article>

          <div className="mt-14 bg-espresso text-ivory p-8 text-center border border-gold/30">
            <h3 className="font-serif text-2xl sm:text-3xl text-ivory font-light mb-3">
              Book a Consultation with Jiya Vadhwani
            </h3>
            <p className="text-xs sm:text-sm text-ivory/75 font-light max-w-lg mx-auto mb-6">
              Discuss your outfit tones, jewelry, skin type, and bridal roadmap.
            </p>
            <a
              href={BRAND_DATA.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-white text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold-bright transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Consultation</span>
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
