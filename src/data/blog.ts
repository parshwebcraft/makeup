export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  category: string;
  author: string;
  date: string;
  isoDate: string;
  readTime: string;
  body: BlogBlock[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-choose-bridal-makeup-artist-in-udaipur",
    title: "How to Choose the Right Bridal Makeup Artist in Udaipur",
    excerpt:
      "From Rajasthan's heat and humidity to checking real portfolios instead of filtered photos, here's what actually matters when picking your bridal makeup artist in Udaipur.",
    coverImage: "/images/instagram/ig1.jpeg",
    category: "Bridal Tips",
    author: "Jiya Vadhwani",
    date: "November 2026",
    isoDate: "2026-11-01",
    readTime: "5 min read",
    body: [
      {
        type: "paragraph",
        text: "Choosing a bridal makeup artist in Udaipur is about more than finding someone whose work looks pretty on Instagram. Udaipur weddings come with their own set of challenges — palace venues by the lake, long rituals that stretch across hours, and a climate that can test even the most expensive makeup products. Here's what to actually look for before you book.",
      },
      {
        type: "heading",
        text: "1. Understand Rajasthan's Weather and Humidity",
      },
      {
        type: "paragraph",
        text: "Udaipur weddings are often held at heritage havelis and lakeside palaces, where humidity, evening breeze off the lake, and long outdoor rituals can all affect how makeup holds up. A good bridal makeup artist builds your base and setting technique around the actual weather on your wedding dates, not a generic routine. Ask your artist how they adjust their process for Rajasthan's climate — the answer tells you a lot about their experience with real Udaipur weddings.",
      },
      {
        type: "heading",
        text: "2. Look at Real Portfolio Photos, Not Just Edited Filters",
      },
      {
        type: "paragraph",
        text: "Heavily filtered reels can make almost any makeup look flawless. Before booking, ask to see raw, unedited photos from real weddings — ideally in natural daylight and under evening function lighting. This shows you how the makeup actually performs on skin, not just how well it was edited afterward.",
      },
      {
        type: "heading",
        text: "3. Insist on a Trial Consultation and Skin Preparation",
      },
      {
        type: "paragraph",
        text: "A trial session isn't just about picking a look — it's where your artist studies your skin type, undertone, and how your skin reacts to different products. At Bright & Beauty, every bridal package begins with a consultation covering outfit colors, jewelry, skin hydration needs, and your wedding-day timeline, so there are no surprises on the actual day.",
      },
      {
        type: "heading",
        text: "4. Ask What Products They Actually Use",
      },
      {
        type: "paragraph",
        text: "High-end, long-wear products make a visible difference in how makeup photographs and how long it lasts through sangeet, pheras, and late-night celebrations. We work with premium international brands like MAC, NARS, and Charlotte Tilbury specifically because they hold up to Udaipur's heat and 4K wedding photography.",
      },
      {
        type: "paragraph",
        text: "If you're planning your wedding in Udaipur or nearby Rajasthan, Bright & Beauty by Jiya Vadhwani offers a consultation before every booking to walk through exactly this — your skin, your outfit, and your venue.",
      },
    ],
  },
  {
    slug: "hd-bridal-makeup-vs-traditional-makeup",
    title: "HD Bridal Makeup vs Traditional Makeup: What Every Bride Should Know",
    excerpt:
      "HD makeup isn't just a trend — it's a different product science built for 4K cameras and flash photography. Here's what actually separates it from traditional bridal makeup.",
    coverImage: "/images/portfolio/img21.jpg",
    category: "HD Makeup",
    author: "Jiya Vadhwani",
    date: "November 2026",
    isoDate: "2026-11-01",
    readTime: "4 min read",
    body: [
      {
        type: "paragraph",
        text: "\"HD makeup\" gets used a lot in bridal marketing, but most brides have never had it explained clearly. The difference from traditional makeup isn't just a buzzword — it comes down to how the products are engineered and how they behave in front of a camera.",
      },
      {
        type: "heading",
        text: "The Science: Micro-Light Diffusing Pigments",
      },
      {
        type: "paragraph",
        text: "Traditional makeup pigments reflect light in a way that can look fine to the naked eye but shows up as a visible, cakey layer under high-resolution 4K or 8K camera sensors. HD makeup uses micro-fine, light-diffusing pigments that scatter light evenly across the skin instead of sitting on top of it — which is why it reads as smooth, natural-looking skin on camera rather than a layer of product.",
      },
      {
        type: "heading",
        text: "Preventing Flashback Under Palace Reception Lighting",
      },
      {
        type: "paragraph",
        text: "Udaipur's evening receptions often involve strobe lighting, flash photography, and low ambient light from palace chandeliers. Traditional makeup with heavier mineral content can cause \"flashback\" — a pale, ghostly cast when a camera flash hits the skin. HD formulas are built to avoid this, which matters enormously for reception and sangeet photography where flash is unavoidable.",
      },
      {
        type: "heading",
        text: "Built to Last Through a Full Wedding Day",
      },
      {
        type: "paragraph",
        text: "A single wedding function in Udaipur can run 10–16 hours between getting-ready, rituals, and late-night celebration. HD makeup is formulated to be sweat- and humidity-resistant over that entire window, so your look from the morning ceremony still holds through the night's dancing.",
      },
      {
        type: "list",
        items: [
          "Smoother, more natural finish under 4K/8K wedding photography and videography",
          "No flashback under flash or strobe lighting at evening receptions",
          "16+ hours of wear, built for long Rajasthan wedding days",
          "Better suited to outdoor and palace venues where lighting changes throughout the day",
        ],
      },
      {
        type: "paragraph",
        text: "If camera-ready, long-lasting makeup matters for your wedding day, our HD Bridal Package (₹15,000) is built around exactly this — premium international HD products, advanced hair styling, and a full consultation before your big day.",
      },
    ],
  },
];
