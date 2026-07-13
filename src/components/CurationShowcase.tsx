import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { booksData, BookItem } from "../types";
import { Check, Star, BookOpen, Gift, Ticket, Compass, ArrowUpRight, Award, Flame } from "lucide-react";

interface CurationShowcaseProps {
  nookImage: string;
}

export default function CurationShowcase({ nookImage }: CurationShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [recommendationResult, setRecommendationResult] = useState<{ book: string; quote: string; reasons: string[] } | null>(null);

  const categories = ["All", "Rare Volume", "Staff Pick", "Best Seller", "New Arrival"];

  const filteredBooks = activeCategory === "All"
    ? booksData
    : booksData.filter(b => b.category === activeCategory);

  const recommendationProfiles = [
    {
      genre: "Classical Poetic",
      book: "The Odyssey (Gilded Collector's Edition)",
      quote: "A sensory transit through historic memory, perfect for candlelight.",
      reasons: ["Bound in genuine hand-stamped goat leather", "Preserves classical rhythmic meter and deckled paper", "Quarterly private salon invitation included"]
    },
    {
      genre: "Modernist Philosophical",
      book: "A Room of One's Own (Artisanal Press)",
      quote: "Rhythmic and intellectual, designed for active contemplation.",
      reasons: ["Set in custom Garamond typography", "Hand-wrapped in Japanese silk-linen", "Targets deep academic reading groups"]
    },
    {
      genre: "Art & Tactile History",
      book: "The Alchemy of Print: A History of Paper",
      quote: "An immersive sensory analysis of physical paper craftsmanship.",
      reasons: ["Curated specifically by MD Rajibul Islam", "Explores ink-on-steel letterpress processes", "Includes three high-quality photographic plates"]
    }
  ];

  return (
    <section id="showcase" className="py-24 px-4 md:px-8 bg-brand-obsidian/95 relative book-texture border-b border-brand-gold/10">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-moss/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="mono-text text-xs uppercase tracking-[0.25em] text-brand-neon font-semibold mb-2">
              DELIVERABLE 04 • EXPERIENTIAL CURATION
            </p>
            <h2 className="font-serif text-4xl md:text-6xl text-brand-parchment font-bold tracking-tight">
              Bookstore Showcase
            </h2>
            <div className="h-1 w-20 bg-brand-gold mt-4 rounded-full" />
          </div>
          <p className="max-w-md text-sm text-brand-parchment-dark/70 leading-relaxed text-left">
            We reject the endless online catalog in favor of intentional, high-end sensory curation. Below is a tactile inspection of our rare volumes, subscription modules, and literary circles.
          </p>
        </div>

        {/* Bento Grid layout for premium catalog */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Box Subscription Card (5 cols) */}
          <div className="lg:col-span-5 glass-panel p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-brand-gold/10 px-3 py-1 text-[8px] mono-text text-brand-gold uppercase tracking-wider rounded-bl-xl">
              Subscription Sanctuary
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Gift className="w-5 h-5 text-brand-gold animate-bounce" />
                <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest font-bold">
                  THE Bespoke BOOK BOX
                </span>
              </div>

              <h3 className="font-serif text-2xl md:text-3xl text-brand-parchment font-bold mb-4">
                Quarterly Book Box
              </h3>
              <p className="text-xs text-brand-parchment-dark/85 leading-relaxed font-light mb-6">
                Receive a curated wooden parcel wrapped in natural linen thread at the turn of each season. Every chest contains a hand-stitched leather classical volume, a pouch of single-origin beans roasted for rainy slicked afternoons, and coordinates to an invitation-only online discussion forum led by English scholars.
              </p>

              {/* Visual image container */}
              <div className="w-full h-80 lg:h-[440px] rounded-2xl overflow-hidden border border-brand-gold/15 relative group mb-6 flex-grow">
                <img
                  src={nookImage}
                  alt="Cozy Bookstore Nook Box Details"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian via-transparent to-transparent z-10" />
                <div className="absolute bottom-3 left-3 flex gap-2">
                  <span className="bg-brand-obsidian/80 px-2 py-0.5 rounded text-[8px] mono-text text-brand-neon uppercase">
                    Tactile Experience
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-brand-gold/10 pt-6">
              <div className="flex justify-between items-center text-xs">
                <div>
                  <span className="text-brand-parchment-dark/50 block font-mono text-[9px] uppercase">MEMBERSHIP FEE</span>
                  <span className="text-brand-gold font-bold text-lg font-serif">$95 <span className="text-xs font-sans font-light text-brand-parchment/60">/ quarter</span></span>
                </div>
                <button className="bg-brand-neon hover:bg-brand-parchment text-brand-obsidian px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all">
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>

          {/* Catalog Filter & Grid (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Category selector */}
              <div className="flex flex-wrap items-center gap-1.5 border-b border-brand-gold/5 pb-4">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-[10px] uppercase tracking-wider font-semibold transition-all ${
                      activeCategory === cat
                        ? "bg-brand-gold text-brand-obsidian"
                        : "text-brand-parchment-dark hover:text-brand-gold hover:bg-brand-spruce/30"
                    }`}
                  >
                    {cat === "All" ? "Full Library" : `${cat}s`}
                  </button>
                ))}
              </div>

              {/* Grid of Books */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <AnimatePresence mode="wait">
                  {filteredBooks.map((book: BookItem) => (
                    <motion.div
                      key={book.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="glass-panel rounded-2xl overflow-hidden hover:border-brand-neon/40 group flex flex-col justify-between min-h-[350px] transition-all"
                    >
                      {/* Image container */}
                      <div className="w-full aspect-[4/3] overflow-hidden relative border-b border-brand-gold/5">
                        <img
                          src={book.imageUrl}
                          alt={book.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2.5 left-2.5 bg-brand-obsidian/85 px-2 py-0.5 rounded text-[8px] mono-text text-brand-gold uppercase tracking-wider border border-brand-gold/20">
                          {book.badge}
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-5 flex-grow flex flex-col justify-between text-left">
                        <div>
                          <span className="mono-text text-[8px] text-brand-neon uppercase tracking-widest font-semibold">
                            {book.category}
                          </span>
                          <h4 className="font-serif text-sm font-bold text-brand-parchment group-hover:text-brand-neon transition-colors mt-1">
                            {book.title}
                          </h4>
                          <p className="text-[10px] text-brand-gold/80 italic mt-0.5">
                            by {book.author}
                          </p>
                          <p className="text-xs text-brand-parchment-dark/70 font-light leading-relaxed mt-2.5">
                            {book.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-brand-gold/5 pt-3.5 mt-4">
                          <span className="font-serif text-brand-gold font-bold text-sm">
                            {book.price}
                          </span>
                          <button className="text-[10px] uppercase font-bold text-brand-neon hover:text-brand-parchment flex items-center gap-1">
                            Inspect Folio <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

        </div>

        {/* Section 2: Interactive Personalized Recommendations & Salon Calendars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Personalized Recommendation Engine (7 cols) */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-3xl text-left flex flex-col justify-between">
            <div>
              <span className="mono-text text-[10px] text-brand-neon uppercase tracking-widest block mb-1">
                LITERARY ADVISORY DESK
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-brand-parchment font-bold mb-4">
                Personalized Curation Engine
              </h3>
              <p className="text-xs text-brand-parchment-dark/85 leading-relaxed font-light mb-6">
                Tell us your intellectual inclination, and our Capstone Strategist will instantly reveal a hand-curated recommendation structured to match your cognitive profile.
              </p>

              {/* Selection cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                {recommendationProfiles.map((profile, idx) => (
                  <button
                    key={idx}
                    onClick={() => setRecommendationResult(profile)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      recommendationResult?.genre === profile.genre
                        ? "bg-brand-spruce border-brand-neon text-brand-parchment"
                        : "bg-brand-spruce/20 border-brand-gold/10 text-brand-parchment-dark/70 hover:border-brand-neon/30"
                    }`}
                  >
                    <span className="mono-text text-[8px] text-brand-gold uppercase tracking-widest block mb-2">
                      PROFILE 0{idx + 1}
                    </span>
                    <h4 className="font-serif text-sm font-bold block leading-tight">
                      {profile.genre}
                    </h4>
                  </button>
                ))}
              </div>
            </div>

            {/* Recommendation Result display with animations */}
            <div className="min-h-[140px] flex-grow flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {recommendationResult ? (
                  <motion.div
                    key={recommendationResult.genre}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="bg-brand-spruce/45 border border-brand-gold/15 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                  >
                    <div>
                      <span className="mono-text text-[8px] text-brand-neon uppercase tracking-widest bg-brand-neon/15 px-2 py-0.5 rounded">
                        RECOMENDED TITLE
                      </span>
                      <h4 className="font-serif text-md font-bold text-brand-parchment mt-2">
                        {recommendationResult.book}
                      </h4>
                      <p className="text-xs text-brand-gold font-light italic mt-0.5">
                        "{recommendationResult.quote}"
                      </p>
                      
                      <ul className="mt-3 space-y-1">
                        {recommendationResult.reasons.map((r, i) => (
                          <li key={i} className="text-[10px] text-brand-parchment-dark/80 list-none relative pl-3.5">
                            <span className="absolute left-0 top-1.5 w-1 h-1 rounded-full bg-brand-gold" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <button className="bg-brand-gold hover:bg-brand-neon text-brand-obsidian px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all self-end md:self-center">
                      Acquire Folio
                    </button>
                  </motion.div>
                ) : (
                  <div className="border border-dashed border-brand-gold/20 p-6 rounded-2xl text-center italic text-xs text-brand-parchment/40">
                    Click an intellectual profile above to generate advisory recommendation coordinates.
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Literary Events / Salon Board (5 cols) */}
          <div className="lg:col-span-5 glass-panel p-8 rounded-3xl text-left flex flex-col justify-between">
            <div>
              <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest block mb-1">
                LITERARY SALONS & DISCUSSION CIRCLES
              </span>
              <h3 className="font-serif text-2xl text-brand-parchment font-bold mb-4">
                Human Salons
              </h3>
              <p className="text-xs text-brand-parchment-dark/85 leading-relaxed font-light mb-6">
                Active human community is the ultimate safeguard of intellectual culture. We host ticketed fireside discussions, private poetry readings, and rare volume tastings.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: "In Defense of physical Margins",
                    host: "Dr. Evelyn Vance",
                    date: "July 24, 2026",
                    badge: "Book Club Special"
                  },
                  {
                    title: "Alchemic Word: AI Copywriting vs Human Soul",
                    host: "MD Rajibul Islam",
                    date: "August 12, 2026",
                    badge: "Final Thesis Debate"
                  }
                ].map((event, idx) => (
                  <div key={idx} className="bg-brand-spruce/30 border border-brand-gold/10 p-4 rounded-2xl flex items-center justify-between hover:border-brand-gold/30 transition-all">
                    <div>
                      <span className="bg-brand-gold/15 text-brand-gold text-[8px] mono-text px-2 py-0.5 rounded">
                        {event.badge}
                      </span>
                      <h4 className="font-serif text-xs font-bold text-brand-parchment mt-1.5">
                        {event.title}
                      </h4>
                      <p className="text-[10px] text-brand-parchment-dark/70 font-light mt-0.5">
                        Led by {event.host} • {event.date}
                      </p>
                    </div>
                    <button className="p-1.5 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/25 hover:bg-brand-gold hover:text-brand-obsidian transition-all">
                      <Ticket className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-brand-gold/10 pt-6 mt-6">
              <span className="text-[9px] font-mono tracking-widest text-brand-parchment/40 uppercase block mb-1">
                GIFT CARDS AVAILABLE AT REGISTER
              </span>
              <p className="text-[11px] text-brand-gold font-light">
                Secure a letterpress-printed cedarwood Gift Card for fellow readers.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
