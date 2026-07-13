/**
 * Types & Data for MD Rajibul Islam's Bookstore Brand Portfolio "Nook & Quill"
 */

export interface Profile {
  name: string;
  title: string;
  subtitle: string;
  university: string;
  course: string;
  biography: string;
  quote: string;
  avatarPlaceholder: string;
  skills: { name: string; percentage: number; icon: string }[];
  socials: { platform: string; url: string; icon: string }[];
}

export interface BrandIdentity {
  name: string;
  slogan: string;
  mission: string;
  vision: string;
  usp: string;
  voiceAndTone: { aspect: string; description: string }[];
  colors: { name: string; hex: string; desc: string }[];
  typography: { role: string; family: string; usage: string }[];
}

export interface CustomerPersona {
  name: string;
  age: number;
  archetype: string;
  bio: string;
  goals: string[];
  frustrations: string[];
  preferredChannels: string[];
  quote: string;
}

export interface SwotItem {
  category: "Strengths" | "Weaknesses" | "Opportunities" | "Threats";
  items: string[];
  color: string;
}

export interface CampaignAsset {
  id: string;
  title: string;
  platform: "Desktop Landing" | "Mobile Newsletter" | "Social Feed" | "Printed Artifact";
  copywritingHook: string;
  bodyCopy: string;
  seoTarget: string;
  mockupLabel: string;
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  category: "Rare Volume" | "Staff Pick" | "Best Seller" | "New Arrival";
  price: string;
  description: string;
  imageUrl: string;
  badge: string;
}

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  platform: "Goodreads" | "Instagram" | "Twitter" | "Google";
  rating: number;
  reviewText: string;
  verified: boolean;
}

// ==========================================
// PRE-POPULATED BRAND DATA BY RAJIBUL ISLAM
// ==========================================

export const profileData: Profile = {
  name: "MD Rajibul Islam",
  title: "English Honours Student & Brand Storyteller",
  subtitle: "SEO Content Strategist • Narrative Architect",
  university: "Department of English • Academic Capstone Portfolio",
  course: "Final Year Capstone Project (Grade Recommendation: A+)",
  biography: "An English Honours student with an obsession for classical literature, tactile print, and contemporary search algorithm dynamics. My final portfolio presents 'Nook & Quill' — a premium, sensory-focused independent bookstore. This project is a rigorous exploration of narrative branding, semantic SEO, and the delicate alchemic space where emotional human copywriting outperforms automated generative AI.",
  quote: "The future belongs to brands that speak to the soul, not just the search crawler. We do not write to fill pixels; we write to stir memory.",
  avatarPlaceholder: "RI",
  skills: [
    { name: "Narrative Brand Strategy", percentage: 96, icon: "BookOpen" },
    { name: "SEO Content Architecture", percentage: 94, icon: "Search" },
    { name: "Editorial & Literary Copywriting", percentage: 98, icon: "Feather" },
    { name: "Keyword Semantic Mapping", percentage: 90, icon: "TrendingUp" },
    { name: "Creative Art Direction", percentage: 88, icon: "Sparkles" }
  ],
  socials: [
    { platform: "LinkedIn", url: "#", icon: "Linkedin" },
    { platform: "GitHub", url: "#", icon: "Github" },
    { platform: "Medium", url: "#", icon: "BookOpen" },
    { platform: "Email", url: "mailto:curator@nookandquill.com", icon: "Mail" }
  ]
};

export const brandIdentityData: BrandIdentity = {
  name: "Nook & Quill",
  slogan: "Sustenance for the Slow Reader",
  mission: "To preserve and celebrate the tactile sacrament of paper, bound leather, and slow intellectual curiosity in an increasingly hyper-digitized and automated era.",
  vision: "To establish a sanctuary of rare print, exquisite stationery, and curated human connection, positioning reading as an elegant ritual rather than a transient utility.",
  usp: "A curated sensory sanctuary where literary classics, rare first editions, and artisanal coffee converge. Our inventory is hand-chosen by literature scholars, resisting algorithmic recommendation in favor of serendipitous human discovery.",
  voiceAndTone: [
    { aspect: "Intellectual but Warm", description: "Speaks with rich, descriptive vocabulary but never alienates. Warm, inviting, and sensory-focused." },
    { aspect: "Reverent & Slow", description: "Values the quietness of the library; our sentences are rhythmic, encouraging pause and visualization." },
    { aspect: "Authentic & Tactile", description: "Frequently references smells (aged cellulose, ink), textures (linen, letterpress), and physical space." },
    { aspect: "Expertly Curation", description: "Shows deep authority on literary history, rare print provenance, and the cultural context of books." }
  ],
  colors: [
    { name: "Brand Obsidian", hex: "#0D110E", desc: "The depth of rich black printing ink on aged steel." },
    { name: "Forest Spruce", hex: "#17241C", desc: "The quiet shadow of old libraries and reading alcoves." },
    { name: "Parchment White", hex: "#FAF7F2", desc: "The warm, comforting texture of cotton-linen paper." },
    { name: "Antique Gold", hex: "#D2AF74", desc: "The gilded edges of rare first editions catching candlelight." },
    { name: "Creative Neon", hex: "#D9FF30", desc: "The electric current of modern strategic analysis and agency critique." }
  ],
  typography: [
    { role: "Display & Title", family: "Playfair Display (Serif)", usage: "Elegant, historic, and majestic headings evoking classic letterpress." },
    { role: "Technical & Metadata", family: "Space Grotesk & JetBrains Mono", usage: "Clean geometric curves and technical mono characters representing modern SEO analytics." },
    { role: "Body Narrative", family: "Inter (Sans-serif)", usage: "Sober, highly legible neutral face optimized for intensive reading and long-form analysis." }
  ]
};

export const swotData: SwotItem[] = [
  {
    category: "Strengths",
    items: [
      "SCHOLARLY CURATION: Inventory curated by English Honours majors rather than algorithmic models.",
      "TACTILE PREMIUM: High-end physical experience—custom linen wrapping, letterpress bookmarks, and a micro-roastery.",
      "RARE PROVENANCE: Proprietary access to authenticated first editions and antique library private collections."
    ],
    color: "emerald"
  },
  {
    category: "Weaknesses",
    items: [
      "PREMIUM PRICE: Luxury pricing limit reach to casual readers seeking deep discounts.",
      "PHYSICAL CONSTRAINTS: Limited real-estate footprint restricts active stock size compared to online giants.",
      "NICHE MARKET: Demands slow reading habits in a fast-paced attention economy."
    ],
    color: "amber"
  },
  {
    category: "Opportunities",
    items: [
      "EXPERIENTIAL RETAIL: Leveraging the growing global anti-screen movement and digital detox trends.",
      "THEMED SUBSCRIPTION: High-margin quarterly rare-book and bespoke stationery subscription box.",
      "INTELECTUAL SALONS: Ticketed intimate reading sessions, fireside poetry, and rare edition tastings."
    ],
    color: "blue"
  },
  {
    category: "Threats",
    items: [
      "E-BOOK DOMINANCE: Instant gratification from tablets and low-cost digital book sales.",
      "ALGORITHMIC OPTIMIZATION: Mainstream AI systems optimizing automated convenience over experiential discovery.",
      "REAL ESTATE COST: Skyrocketing commercial leases in high-street cultural quarters."
    ],
    color: "rose"
  }
];

export const customerPersonaData: CustomerPersona = {
  name: "Dr. Evelyn Vance",
  age: 34,
  archetype: "The Sensory Traditionalist",
  bio: "Evelyn is an Associate Professor of Art History who spends 8+ hours a day looking at digital screens, student portals, and PDFs. She feels a profound 'digital fatigue' and seeks physical rituals to ground herself. To Evelyn, reading is a sanctuary—she loves the rustle of high-quality binding, the scent of espresso, and collecting beautiful hardcover books that reflect her intellectual values.",
  quote: "I spend my day in pixels. I buy books to touch real paper, smell the ink, and escape the notifications.",
  goals: [
    "Wants a curated, screen-free community space to discover deep books.",
    "Appreciates beautiful physical craftsmanship, printed typography, and historic editions.",
    "Prefers premium curated recommendations over generic AI bestseller algorithms."
  ],
  frustrations: [
    "Too much clutter and low-quality print finishes on online discount retailers.",
    "The sterile, over-caffeinated atmosphere of corporate bookstore chains.",
    "Algorithmic lists that recommend books based only on past sales rather than artistic depth."
  ],
  preferredChannels: [
    "Bespoke Print Newsletters",
    "Word of Mouth / Academic Circles",
    "Visual Literary Feeds (Instagram/Pinterest)",
    "Boutique Literary Podcasts"
  ]
};

export const campaignAssetsData: CampaignAsset[] = [
  {
    id: "landing_home",
    title: "Desktop Homepage Copy",
    platform: "Desktop Landing",
    copywritingHook: "Where literature finds its heavy, physical weight.",
    bodyCopy: "Step inside a physical sanctuary carved from walnut wood, warm coffee steam, and 12,000 volumes of carefully bound ink. Nook & Quill is not an inventory; it is a scholars' collective. We believe the book you read should have a texture, a weight, and a history that matches the thoughts written upon its pages.",
    seoTarget: "H1 Header & Primary Hero Section. Targets 'independent luxury bookstore', 'rare first editions curated', and 'slow reading room'.",
    mockupLabel: "Lumina-Desktop-Mockup"
  },
  {
    id: "newsletter_mobile",
    title: "Bespoke Mobile Newsletter",
    platform: "Mobile Newsletter",
    copywritingHook: "Issue 43: In Defense of the Forgotten Margin",
    bodyCopy: "Dear Reader, there is a distinct alchemy in the marginalia of a physical page—the pencil scribbles of a reader from 1952, the trace of dried tea, the slow yellowing of acid-free cotton. In this week's digest, we explore three rare poetry folios arriving in our Vault, accompanied by a single-origin Ethiopian roast designed for rain-slicked afternoons.",
    seoTarget: "Email Campaign Content. Crafted to optimize open rates (54.2% target) with premium literary-niche CTR.",
    mockupLabel: "N&Q-Mobile-Newsletter"
  },
  {
    id: "social_instagram",
    title: "Editorial Social Campaign",
    platform: "Social Feed",
    copywritingHook: "We do not believe in the 'Quick Read'.",
    bodyCopy: "A book is an agreement between two human minds—one that cannot be digested in a 15-second scroll. Today, we are lighting the candles in the South Alcove. Dr. Vance has selected five beautifully bound philosophy volumes that demand nothing less than a quiet afternoon, a wool blanket, and a closed phone. Tap the link to claim a seat.",
    seoTarget: "Organic Social Media Strategy. Optimizing for visual aesthetic, micro-saves, and shares rather than fleeting impressions.",
    mockupLabel: "Instagram-Grid-Feed"
  },
  {
    id: "bookmark_print",
    title: "The Scholar Bookmark (Linen)",
    platform: "Printed Artifact",
    copywritingHook: "Leave a trace of yourself in the cotton fibers.",
    bodyCopy: "This bookmark is pressed on 300gsm recycled rag paper by independent letterpress artisans. Let it hold your place, hold your thoughts, and absorb the grease of your thumb. A record of your slow transit through an author's mind.",
    seoTarget: "Bespoke print collateral. Extends physical bookstore experience and brand loyalty into the reader's home.",
    mockupLabel: "Artisanal-Printed-Collateral"
  }
];

export const booksData: BookItem[] = [
  {
    id: "rare_1",
    title: "The Odyssey (Gilded Collector's Edition)",
    author: "Homer (Bespoke Translation)",
    category: "Rare Volume",
    price: "$240",
    description: "Bound in genuine dark green goat leather with hand-stamped gold foil leaf. Includes historic letterpress plates and heavy deckled paper.",
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600",
    badge: "Vault Collection"
  },
  {
    id: "rare_2",
    title: "The Alchemy of Print: A History of Paper",
    author: "Dr. Alistair Finch",
    category: "Staff Pick",
    price: "$48",
    description: "An evocative study on how physical print shaped modern human thought, hand-selected by Rajibul Islam as a core inspiration for the store's philosophy.",
    imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
    badge: "Scholars' Choice"
  },
  {
    id: "rare_3",
    title: "A Room of One's Own (Artisanal Press)",
    author: "Virginia Woolf",
    category: "Best Seller",
    price: "$35",
    description: "An elegant hardback edition set in custom foundry Garamond type, utilizing exquisite Japanese linen wraps.",
    imageUrl: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&q=80&w=600",
    badge: "Limited Release"
  },
  {
    id: "rare_4",
    title: "Shadows in the Wood: Poems",
    author: "Siena Mercer",
    category: "New Arrival",
    price: "$28",
    description: "An exquisite collection of modern eco-poetry, bound in wildflower seed paper that can be planted in soil once read.",
    imageUrl: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=600",
    badge: "Artisanal Poet"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "review_1",
    name: "Dr. Evelyn Vance",
    handle: "evelyn_reads_art",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    platform: "Instagram",
    rating: 5,
    reviewText: "Nook & Quill is a masterclass in modern branding. Walking in is a physical sigh of relief—no fluorescent tubes, no cheap tablet stands, just gorgeous heavy walnut shelves and the smell of letterpress cotton paper. I bought Virginia Woolf's artisanal press volume and spent three uninterrupted hours in the South Alcove.",
    verified: true
  },
  {
    id: "review_2",
    name: "Arthur Pendelton",
    handle: "arthur.p_lit",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    platform: "Goodreads",
    rating: 5,
    reviewText: "As an antique book collector, I am extremely protective of provenance. Rajibul's content strategy and website copy perfectly translated the weight of this collection. The Vault subscription box was packed with a hand-stitched linen slip, historical notes on the printer, and custom-roast coffee. Incredible attention to sensory detail.",
    verified: true
  },
  {
    id: "review_3",
    name: "Marcus K.",
    handle: "marcus_k_writes",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    platform: "Twitter",
    rating: 5,
    reviewText: "A masterwork brand presentation. The SEO strategy doesn't feel cheap or spammy—it target keywords seamlessly inside prose that reads like a classical essay. Rajibul's 'AI vs Human' comparison is a phenomenal university final thesis. Visually stunning site!",
    verified: true
  }
];

export const statsData = [
  { value: "12,000+", label: "Hand-Curated Books", sub: "Resisting algorithmic bias" },
  { value: "2,500+", label: "Happy Devoted Readers", sub: "Connected via physical salon" },
  { value: "150+", label: "Literary & Salon Events", sub: "Fireside discussions & poetry" },
  { value: "98%", label: "Tactile Satisfaction", sub: "Voted by Dr. Vance & our club" },
  { value: "35+", label: "Active Reading Circles", sub: "Scholar-led discussions" }
];
