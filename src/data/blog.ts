export type BlogBlock =
  | { type: "paragraph"; text: string; links?: { text: string; href: string }[] }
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
    slug: "bridal-makeup-cost-in-udaipur",
    title: "Bridal Makeup Cost in Udaipur: Packages, Prices & What Every Bride Should Know",
    excerpt:
      "Planning your wedding in Udaipur? Here's everything you should know about bridal makeup pricing, package inclusions and what actually affects the cost before you book.",
    coverImage: "/images/instagram/ig1.jpeg",
    category: "Bridal Pricing",
    author: "Jiya Vadhwani",
    date: "December 2026",
    isoDate: "2026-12-26",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "Planning your wedding in Udaipur? One of the important decisions during wedding preparations is choosing the right bridal makeup artist. From selecting the makeup style to understanding package inclusions, knowing the bridal makeup cost in Udaipur can help you plan your wedding beauty budget more confidently.",
      },
      {
        type: "paragraph",
        text: "Bridal makeup pricing depends on the type of makeup, products used, hairstyling, draping and services included in the package. At Bright & Beauty by Jiya Vadhwani, we offer personalized bridal makeup services designed around your features, wedding outfit and preferred look.",
      },
      {
        type: "paragraph",
        text: "Here is everything you should know before booking your bridal makeup.",
      },
      {
        type: "heading",
        text: "How Much Does Bridal Makeup Cost in Udaipur?",
      },
      {
        type: "paragraph",
        text: "The cost of bridal makeup in Udaipur varies depending on the makeup artist, experience, products and services included.",
      },
      {
        type: "paragraph",
        text: "At Bright & Beauty by Jiya Vadhwani, our current bridal packages are:",
      },
      {
        type: "list",
        items: [
          "Basic Bridal Makeup Package: ₹10,000 per event",
          "HD Bridal Makeup Package: ₹15,000 per event",
        ],
      },
      {
        type: "paragraph",
        text: "Both packages include professional makeup products, advanced hair styling, hair extensions, accessories and complete saree or lehenga draping.",
      },
      {
        type: "paragraph",
        text: "The right package depends on your preferred finish, wedding photography requirements and overall bridal look.",
      },
      {
        type: "heading",
        text: "What Is Included in a Bridal Makeup Package?",
      },
      {
        type: "paragraph",
        text: "A professional bridal makeup package should cover more than foundation and eye makeup. Hair styling and outfit draping also contribute to the complete bridal appearance.",
      },
      {
        type: "paragraph",
        text: "At Bright & Beauty, our bridal packages include:",
      },
      {
        type: "list",
        items: [
          "Customized skin preparation and shade matching.",
          "Professional international makeup products.",
          "Advanced bridal hairstyling.",
          "Hair extensions and accessories.",
          "Complete saree or lehenga draping.",
        ],
      },
      {
        type: "paragraph",
        text: "These services help create a coordinated look that complements your wedding outfit, jewellery and personal style.",
      },
      {
        type: "heading",
        text: "What Is the Difference Between Basic and HD Bridal Makeup?",
      },
      {
        type: "paragraph",
        text: "The main difference between Basic and HD bridal makeup is the desired makeup finish and camera presentation.",
      },
      {
        type: "heading",
        text: "Basic Bridal Makeup – ₹10,000",
      },
      {
        type: "paragraph",
        text: "This package is suitable for brides who prefer a beautifully finished bridal look with professional products, hairstyling, extensions, accessories and outfit draping.",
      },
      {
        type: "heading",
        text: "HD Bridal Makeup – ₹15,000",
      },
      {
        type: "paragraph",
        text: "This package offers an HD, camera-ready finish using premium international products. It is an option for brides who want particular attention to how their makeup appears in professional wedding photography and videography.",
      },
      {
        type: "paragraph",
        text: "Both packages include hairstyling and draping, so your decision should be based on your preferred finish and requirements.",
      },
      {
        type: "heading",
        text: "Which Factors Should You Consider Before Choosing a Bridal Makeup Artist in Udaipur?",
      },
      {
        type: "paragraph",
        text: "Before confirming your booking, consider these important factors:",
      },
      {
        type: "list",
        items: [
          "Makeup portfolio: Check actual bridal transformations to understand the artist's style and consistency.",
          "Product quality: Ask about the makeup products used and whether they suit your skin requirements.",
          "Personal consultation: Your makeup should complement your facial features, skin tone, jewellery and wedding outfit.",
          "Complete package inclusions: Confirm whether hairstyling, extensions, accessories and draping are included.",
          "Wedding schedule: Discuss your function timings and getting-ready requirements in advance.",
        ],
      },
      {
        type: "paragraph",
        text: "At Bright & Beauty, Jiya Vadhwani is certified by Samaira Sandhu Academy and focuses on personalized bridal makeup for weddings and celebrations in Udaipur.",
      },
      {
        type: "heading",
        text: "How Early Should You Book Your Bridal Makeup Artist?",
      },
      {
        type: "paragraph",
        text: "It is better to start enquiring once your wedding dates and venue are confirmed. Popular wedding dates can have limited artist availability, particularly during busy wedding seasons.",
      },
      {
        type: "paragraph",
        text: "Share your wedding date, venue, function schedule and preferred makeup style while enquiring. This helps the artist understand your requirements and check availability.",
      },
      {
        type: "paragraph",
        text: "At Bright & Beauty, a 20% advance payment is required to confirm a booking. The advance is non-refundable, and the remaining balance is payable on the event day.",
      },
      {
        type: "heading",
        text: "Book Your Bridal Makeup in Udaipur with Bright & Beauty",
      },
      {
        type: "paragraph",
        text: "Your bridal makeup should reflect your personality, outfit and vision for your wedding day. At Bright & Beauty by Jiya Vadhwani, every bridal look is planned with attention to individual preferences, professional products, hairstyling and complete outfit draping.",
      },
      {
        type: "paragraph",
        text: "Whether you prefer a classic bridal appearance or an HD camera-ready finish, explore our bridal makeup packages in Udaipur to understand the available options.",
        links: [{ text: "bridal makeup packages in Udaipur", href: "/packages" }],
      },
      {
        type: "paragraph",
        text: "You can also explore our professional bridal makeup services and bridal portfolio.",
        links: [{ text: "professional bridal makeup services", href: "/services/bridal-makeup" }],
      },
      {
        type: "paragraph",
        text: "Planning your wedding in Udaipur? Contact Jiya Vadhwani at +91 80056 49056 to discuss your requirements and check availability for your wedding date.",
      },
      {
        type: "heading",
        text: "Frequently Asked Questions About Bridal Makeup in Udaipur",
      },
      {
        type: "paragraph",
        text: "What is the starting price of bridal makeup in Udaipur at Bright & Beauty?\nThe Basic Bridal Makeup Package at Bright & Beauty starts at ₹10,000 per event. The HD Bridal Makeup Package is priced at ₹15,000 per event.",
      },
      {
        type: "paragraph",
        text: "Does bridal makeup include hairstyling and lehenga draping?\nYes. Both bridal packages include advanced hairstyling, hair extensions, accessories and complete saree or lehenga draping.",
      },
      {
        type: "paragraph",
        text: "Is HD bridal makeup worth choosing for wedding photography?\nHD bridal makeup is an option for brides who want a camera-ready finish for professional photography and videography. The choice depends on your preferred makeup appearance and requirements.",
      },
      {
        type: "paragraph",
        text: "How much advance payment is required to book bridal makeup?\nBright & Beauty requires a 20% advance payment to confirm the wedding date. This advance is non-refundable, and the remaining amount is payable on the event day.",
      },
      {
        type: "paragraph",
        text: "How can I book a bridal makeup artist in Udaipur?\nYou can contact Bright & Beauty by Jiya Vadhwani at +91 80056 49056. Share your wedding date and venue to enquire about availability and discuss your bridal makeup requirements.",
      },
    ],
  },
  {
    slug: "destination-wedding-makeup-in-udaipur",
    title: "Destination Wedding Makeup in Udaipur: A Complete Guide for Brides",
    excerpt:
      "Planning a destination wedding in Udaipur? Here's what to know about booking a local makeup artist for every function, from Mehendi to the reception.",
    coverImage: "/images/portfolio/img21.jpg",
    category: "Destination Weddings",
    author: "Jiya Vadhwani",
    date: "December 2026",
    isoDate: "2026-12-26",
    readTime: "6 min read",
    body: [
      {
        type: "paragraph",
        text: "Planning a destination wedding in Udaipur? Along with choosing the perfect venue, outfits and wedding arrangements, finding the right makeup artist is an important part of your bridal preparations. Your wedding may include multiple celebrations, from Mehendi and Haldi to Sangeet, the wedding ceremony and reception. Each occasion deserves a makeup look that complements your outfit, jewellery and personal style.",
      },
      {
        type: "paragraph",
        text: "Choosing a professional destination wedding makeup artist in Udaipur can also make your wedding preparations more convenient, especially when you are travelling from another city. At Bright & Beauty by Jiya Vadhwani, we provide personalized bridal and multi-function makeup services for destination weddings in Udaipur, Rajasthan and beyond.",
      },
      {
        type: "paragraph",
        text: "Here are some important things to consider before booking your makeup artist.",
      },
      {
        type: "heading",
        text: "Why Should You Hire a Local Makeup Artist for Your Destination Wedding in Udaipur?",
      },
      {
        type: "paragraph",
        text: "Hiring a Udaipur-based makeup artist can simplify coordination when your wedding celebrations are taking place in the city. You can discuss your bridal look, function schedule, outfits and makeup preferences before arriving at the wedding destination.",
      },
      {
        type: "paragraph",
        text: "A local artist can also coordinate on-location arrangements according to your wedding schedule and venue requirements.",
      },
      {
        type: "paragraph",
        text: "At Bright & Beauty, Jiya Vadhwani is based in Udaipur and offers destination wedding makeup services across India and internationally.",
      },
      {
        type: "heading",
        text: "What Makeup Services Do You Need for a Destination Wedding?",
      },
      {
        type: "paragraph",
        text: "Destination weddings usually involve several functions, and your makeup requirements may differ for each occasion.",
      },
      {
        type: "paragraph",
        text: "Here are some common makeup requirements:",
      },
      {
        type: "list",
        items: [
          "Mehendi: Fresh, comfortable makeup that complements colourful outfits.",
          "Haldi: A soft, natural look suitable for daytime celebrations.",
          "Sangeet: Glamorous makeup that works with evening outfits and event lighting.",
          "Wedding Ceremony: Personalized bridal makeup that complements your lehenga, jewellery and wedding theme.",
          "Reception: An elegant look tailored to your reception outfit and personal preferences.",
        ],
      },
      {
        type: "paragraph",
        text: "Planning these looks in advance helps maintain consistency while allowing each appearance to reflect the occasion.",
      },
      {
        type: "heading",
        text: "How Do You Choose the Right Bridal Makeup for a Udaipur Wedding?",
      },
      {
        type: "paragraph",
        text: "Your bridal makeup should complement your overall wedding appearance rather than follow a particular trend.",
      },
      {
        type: "paragraph",
        text: "Consider these factors before finalizing your look:",
      },
      {
        type: "list",
        items: [
          "Wedding outfit: Choose makeup shades that complement your lehenga, saree and outfit colours.",
          "Jewellery: Your jewellery style can influence your eye makeup, base finish and overall bridal appearance.",
          "Skin type and preferences: Discuss your skin requirements, preferred coverage and desired makeup finish with your artist.",
          "Wedding photography: Consider the lighting conditions and photography style when selecting your makeup finish.",
        ],
      },
      {
        type: "paragraph",
        text: "At Bright & Beauty, Jiya Vadhwani plans bridal looks around individual facial features, skin tone, outfit, jewellery and personal preferences.",
      },
      {
        type: "heading",
        text: "What Should You Ask Your Makeup Artist Before Booking?",
      },
      {
        type: "paragraph",
        text: "Before confirming a destination wedding makeup artist, discuss the practical details of your wedding.",
      },
      {
        type: "paragraph",
        text: "Ask these questions:",
      },
      {
        type: "list",
        items: [
          "What bridal and HD makeup options are available?",
          "Can you manage makeup for multiple wedding functions?",
          "Do you provide makeup for family members and wedding guests?",
          "Is an on-location makeup setup available?",
          "Can you share your actual bridal makeup portfolio?",
          "What are the travel arrangements and additional charges, if applicable?",
        ],
      },
      {
        type: "paragraph",
        text: "Discussing these details beforehand helps avoid confusion during wedding preparations.",
      },
      {
        type: "heading",
        text: "Does Bright & Beauty Provide Makeup for Multiple Wedding Functions?",
      },
      {
        type: "paragraph",
        text: "Yes. Bright & Beauty by Jiya Vadhwani offers multi-function destination wedding makeup services.",
      },
      {
        type: "paragraph",
        text: "The service includes coordinated bridal look planning across different wedding functions, along with associate makeup artist support for mothers, sisters and other wedding guests.",
      },
      {
        type: "paragraph",
        text: "An on-location makeup setup with portable makeup and lighting equipment is also available for wedding preparations at the selected destination.",
      },
      {
        type: "paragraph",
        text: "For complete service details, explore our destination wedding makeup services in Udaipur.",
        links: [{ text: "destination wedding makeup services in Udaipur", href: "/services/destination-weddings" }],
      },
      {
        type: "heading",
        text: "How Can You Book a Destination Wedding Makeup Artist in Udaipur?",
      },
      {
        type: "paragraph",
        text: "Start by confirming your wedding dates, venue and function schedule. Share these details with your preferred makeup artist so they can check availability and understand the services you require.",
      },
      {
        type: "paragraph",
        text: "At Bright & Beauty, you can contact Jiya Vadhwani directly to discuss your bridal makeup preferences, family makeup requirements and destination wedding arrangements.",
      },
      {
        type: "paragraph",
        text: "You can also explore our bridal makeup services in Udaipur to understand the available bridal makeup options.",
        links: [{ text: "bridal makeup services in Udaipur", href: "/services/bridal-makeup" }],
      },
      {
        type: "paragraph",
        text: "Planning your destination wedding in Udaipur? Contact Bright & Beauty by Jiya Vadhwani at +91 80056 49056 to discuss your wedding dates and create a personalized bridal makeup plan.",
      },
      {
        type: "heading",
        text: "Frequently Asked Questions",
      },
      {
        type: "paragraph",
        text: "How do I find a destination wedding makeup artist in Udaipur?\nLook for an experienced makeup artist with a genuine bridal portfolio, clear service details and experience in handling wedding-day requirements. Discuss your wedding dates, venue and makeup preferences before booking.",
      },
      {
        type: "paragraph",
        text: "Does Jiya Vadhwani provide destination wedding makeup outside Udaipur?\nYes. Bright & Beauty provides destination wedding makeup services across Rajasthan, other parts of India and international destinations. Travel arrangements can be discussed during the enquiry.",
      },
      {
        type: "paragraph",
        text: "Can a makeup artist manage multiple wedding functions?\nYes. Bright & Beauty offers multi-function makeup planning for occasions such as Mehendi, Haldi, Sangeet, the wedding ceremony and reception. Requirements should be discussed in advance.",
      },
      {
        type: "paragraph",
        text: "Is makeup available for family members and wedding guests?\nYes. Bright & Beauty offers associate makeup artist support for mothers, sisters and wedding guests as part of destination wedding arrangements. The number of artists and requirements can be discussed during booking.",
      },
      {
        type: "paragraph",
        text: "How can I enquire about destination wedding makeup packages?\nYou can contact Jiya Vadhwani at +91 80056 49056. Share your wedding dates, destination, number of functions and makeup requirements to discuss availability and service arrangements.",
      },
    ],
  },
];
