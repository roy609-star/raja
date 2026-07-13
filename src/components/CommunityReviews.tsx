import { motion } from "motion/react";
import { testimonialsData, Testimonial } from "../types";
import { Star, CheckCircle, ShieldCheck, Instagram, BookOpen, Twitter, MessageSquare, Globe } from "lucide-react";
// @ts-ignore
import cozyCoffeeImg from "../assets/images/cozy_letterpress_coffee_1783970667093.jpg";

export default function CommunityReviews() {
  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "Instagram":
        return <Instagram className="w-4 h-4 text-pink-400" />;
      case "Twitter":
        return <Twitter className="w-4 h-4 text-blue-400" />;
      case "Goodreads":
        return <BookOpen className="w-4 h-4 text-amber-600" />;
      default:
        return <Globe className="w-4 h-4 text-emerald-400" />;
    }
  };

  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800",
      caption: "Quiet Alcove Reading Spaces",
      size: "col-span-1 md:col-span-2 row-span-1"
    },
    {
      url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800",
      caption: "Ancient Oak Library Shelving",
      size: "col-span-1 row-span-2"
    },
    {
      url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800",
      caption: "Intimate Scholar-led Salons",
      size: "col-span-1 row-span-1"
    },
    {
      url: cozyCoffeeImg,
      caption: "Slow Coffee & Open Letterpress",
      size: "col-span-1 row-span-1"
    },
    {
      url: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800",
      caption: "Scholarly Research Archives",
      size: "col-span-1 md:col-span-2 row-span-1"
    }
  ];

  return (
    <section id="reviews" className="py-24 px-4 md:px-8 bg-brand-obsidian relative book-texture border-b border-brand-gold/10">
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-brand-moss/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <p className="mono-text text-xs uppercase tracking-[0.25em] text-brand-neon font-semibold mb-2">
            DELIVERABLE 05 • AUDIENCE RECEPTION & SOCIAL PROOF
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-brand-parchment font-bold tracking-tight">
            Reader Social Proof
          </h2>
          <div className="h-1 w-20 bg-brand-gold mt-4 rounded-full" />
        </div>

        {/* Fictional Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-24">
          {testimonialsData.map((review: Testimonial) => (
            <div
              key={review.id}
              className="glass-panel p-6 md:p-8 rounded-3xl flex flex-col justify-between min-h-[300px] relative group hover:border-brand-neon transition-all duration-300 text-left"
            >
              <div>
                {/* Platform Header */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-1.5 bg-brand-spruce/60 border border-brand-gold/10 px-3 py-1 rounded-full">
                    {getPlatformIcon(review.platform)}
                    <span className="mono-text text-[9px] uppercase tracking-wider text-brand-parchment/70">
                      {review.platform}
                    </span>
                  </div>

                  {review.verified && (
                    <div className="flex items-center gap-1 text-[8px] mono-text uppercase tracking-widest text-brand-gold">
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
                      Verified Reader
                    </div>
                  )}
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4 text-brand-gold">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-brand-gold" />
                  ))}
                </div>

                {/* Review Copy */}
                <p className="text-xs text-brand-parchment-dark/90 leading-relaxed font-light mb-6 italic">
                  "{review.reviewText}"
                </p>
              </div>

              {/* Reader Profile Footer */}
              <div className="flex items-center gap-3 border-t border-brand-gold/10 pt-4">
                <img
                  src={review.avatarUrl}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border border-brand-gold/25"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif text-xs font-bold text-brand-parchment">
                    {review.name}
                  </h4>
                  <span className="mono-text text-[8px] text-brand-gold uppercase tracking-wider block">
                    @{review.handle}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Community Gallery Header */}
        <div className="text-center md:text-left mb-12">
          <p className="mono-text text-xs uppercase tracking-[0.25em] text-brand-neon font-semibold mb-2">
            LITERARY ATMOSPHERE
          </p>
          <h3 className="font-serif text-3xl text-brand-parchment font-bold">
            Community Gallery
          </h3>
          <p className="text-xs text-brand-parchment-dark/70 mt-2">
            Visual coordinates of Nook & Quill spaces, literary deters, and physical reading community.
          </p>
        </div>

        {/* Masonry Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              className={`relative rounded-3xl overflow-hidden border border-brand-gold/15 group shadow-lg ${img.size}`}
            >
              <img
                src={img.url}
                alt={img.caption}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6 z-10 text-left" />
              
              <div className="absolute bottom-6 left-6 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 text-left">
                <span className="bg-brand-neon/20 text-brand-neon text-[8px] mono-text px-2 py-0.5 rounded uppercase border border-brand-neon/30">
                  Visual Coordinate
                </span>
                <h4 className="font-serif text-sm font-bold text-brand-parchment mt-1.5">
                  {img.caption}
                </h4>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
