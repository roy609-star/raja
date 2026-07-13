import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { brandIdentityData, swotData, customerPersonaData, SwotItem } from "../types";
import { Check, ShieldCheck, Heart, Radio, Palette, Type, Compass, Target, HelpCircle, Activity } from "lucide-react";

interface BrandStrategyProps {
  brandMockupImage: string;
}

export default function BrandStrategy({ brandMockupImage }: BrandStrategyProps) {
  const [activeTab, setActiveTab] = useState<"essence" | "visuals" | "strategy" | "persona">("essence");

  const getSwotIcon = (category: string) => {
    switch (category) {
      case "Strengths": return "★";
      case "Weaknesses": return "⚠";
      case "Opportunities": return "↗";
      default: return "⌁";
    }
  };

  return (
    <section id="brand" className="py-24 px-4 md:px-8 book-texture bg-brand-obsidian/95 relative border-y border-brand-gold/10">
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-brand-moss/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-brand-gold/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Heading */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="mono-text text-xs uppercase tracking-[0.25em] text-brand-neon font-semibold mb-2">
              DELIVERABLE 01 • BRAND ARCHITECTURE
            </p>
            <h2 className="font-serif text-4xl md:text-6xl text-brand-parchment font-bold tracking-tight">
              Brand Showcase
            </h2>
            <div className="h-1 w-20 bg-brand-gold mt-4 rounded-full" />
          </div>
          <p className="max-w-md text-sm text-brand-parchment-dark/70 leading-relaxed text-left">
            Every bookstore has an inventory. "Nook & Quill" has an ethos. This section dissects the strategic foundation that elevates the brand from a standard retailer into a luxury cultural sanctuary.
          </p>
        </div>

        {/* Agency-style Tab Selection Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-brand-gold/10 pb-4">
          {[
            { id: "essence", label: "Brand Essence", icon: Compass },
            { id: "visuals", label: "Visual System & Mood", icon: Palette },
            { id: "strategy", label: "Strategic Core (SWOT)", icon: Target },
            { id: "persona", label: "Target Customer", icon: Heart },
          ].map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs uppercase tracking-wider font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-brand-neon text-brand-obsidian shadow-lg"
                    : "text-brand-parchment-dark bg-brand-spruce/40 border border-brand-gold/10 hover:border-brand-neon/30"
                }`}
              >
                <IconComponent className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Contents with animations */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: BRAND ESSENCE */}
            {activeTab === "essence" && (
              <motion.div
                key="essence"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                {/* Brand Slogan & Logo Concept (5 cols) */}
                <div className="lg:col-span-5 glass-panel p-8 md:p-10 rounded-3xl flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-2xl pointer-events-none" />
                  <div>
                    <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest block mb-4">
                      VERBAL MARK & BRAND VOICE
                    </span>
                    <h3 className="font-serif text-3xl md:text-5xl font-bold text-brand-parchment mb-4 leading-none">
                      Nook & Quill
                    </h3>
                    <p className="font-serif italic text-lg text-brand-neon tracking-wide mb-6">
                      "{brandIdentityData.slogan}"
                    </p>
                    <div className="text-sm text-brand-parchment-dark/80 leading-relaxed font-light space-y-4">
                      <p>
                        <strong>Brand Logo Concept:</strong> The logo is a minimalist monogram pairing a structured book serif 'N' with a fine, handcrafted calligraphy quill stroke. It represents the perfect equilibrium between rigorous literature and sensory craft.
                      </p>
                      <p>
                        <strong>USP (Unique Selling Proposition):</strong> {brandIdentityData.usp}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-brand-gold/10 pt-6 mt-8">
                    <span className="mono-text text-[9px] text-brand-parchment/40 uppercase tracking-widest block mb-2">
                      PROPOSED VENUE LOCATIONS
                    </span>
                    <p className="text-xs text-brand-parchment-dark/70 font-medium uppercase tracking-wider">
                      London Mayfair • Boston Beacon Hill • Kyoto Gion
                    </p>
                  </div>
                </div>

                {/* Mission, Vision, and Voice (7 cols) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  {/* Mission */}
                  <div className="glass-panel p-8 rounded-3xl relative">
                    <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest block mb-2">
                      MISSION STATEMENT
                    </span>
                    <h4 className="font-serif text-xl text-brand-parchment font-bold mb-3">
                      The Sensory Sacrament
                    </h4>
                    <p className="text-sm text-brand-parchment-dark/80 leading-relaxed font-light">
                      {brandIdentityData.mission}
                    </p>
                  </div>

                  {/* Vision */}
                  <div className="glass-panel p-8 rounded-3xl relative">
                    <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest block mb-2">
                      VISION PROJECTION
                    </span>
                    <h4 className="font-serif text-xl text-brand-parchment font-bold mb-3">
                      Sanctuary of Human Curiosity
                    </h4>
                    <p className="text-sm text-brand-parchment-dark/80 leading-relaxed font-light">
                      {brandIdentityData.vision}
                    </p>
                  </div>

                  {/* Tone of Communication Table */}
                  <div className="glass-panel p-8 rounded-3xl">
                    <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest block mb-4">
                      TONE OF COMMUNICATION
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {brandIdentityData.voiceAndTone.map((voice, idx) => (
                        <div key={idx} className="bg-brand-spruce/30 border border-brand-gold/10 p-4 rounded-2xl">
                          <span className="text-xs text-brand-neon font-semibold tracking-wider uppercase block mb-1">
                            {voice.aspect}
                          </span>
                          <p className="text-xs text-brand-parchment-dark/70 leading-relaxed">
                            {voice.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: VISUAL SYSTEM */}
            {activeTab === "visuals" && (
              <motion.div
                key="visuals"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                {/* Moodboard Frame using generated stationery mockup (5 cols) */}
                <div className="lg:col-span-5 glass-panel p-8 rounded-3xl flex flex-col justify-between">
                  <div>
                    <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest block mb-4">
                      BRAND STATIONERY & PACKAGING
                    </span>
                    <h3 className="font-serif text-2xl text-brand-parchment font-bold mb-4">
                      Tactile Artifact Mockup
                    </h3>
                    <p className="text-xs text-brand-parchment-dark/80 leading-relaxed mb-6 font-light">
                      We propose custom linen-wrapped book covers, letterpress thick cotton card business stationery, and organic pine-bark scents infused within local wrapping papers.
                    </p>
                  </div>

                  {/* Mockup Frame with referrer policy */}
                  <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-brand-gold/20 shadow-lg relative group">
                    <img
                      src={brandMockupImage}
                      alt="Brand stationery and wrapping mockup"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 right-3 bg-brand-obsidian/80 px-2 py-1 rounded text-[8px] mono-text text-brand-neon">
                      Physical Collateral Mockup
                    </div>
                  </div>
                </div>

                {/* Colors and Typography (7 cols) */}
                <div className="lg:col-span-7 flex flex-col gap-6 justify-between">
                  {/* Palette Spec */}
                  <div className="glass-panel p-8 rounded-3xl">
                    <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest block mb-4">
                      HEX CHROMATIC SCALE
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                      {brandIdentityData.colors.map((color, idx) => (
                        <div key={idx} className="bg-brand-spruce/20 border border-brand-gold/15 rounded-2xl overflow-hidden text-center p-3 flex flex-col justify-between min-h-[140px] hover:border-brand-neon transition-colors duration-300">
                          <div
                            className="w-full h-10 rounded-xl mb-3 shadow-inner"
                            style={{ backgroundColor: color.hex }}
                          />
                          <div>
                            <span className="text-[10px] text-brand-parchment font-bold tracking-tight block truncate">
                              {color.name}
                            </span>
                            <span className="mono-text text-[8px] text-brand-gold select-all font-semibold uppercase">
                              {color.hex}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Typography Guide */}
                  <div className="glass-panel p-8 rounded-3xl">
                    <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest block mb-4">
                      EDITORIAL TYPOGRAPHIC SYSTEM
                    </span>
                    <div className="space-y-4">
                      {brandIdentityData.typography.map((type, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-brand-gold/5 pb-4 last:border-0 last:pb-0 gap-2">
                          <div className="max-w-xs">
                            <span className="mono-text text-[10px] text-brand-neon uppercase tracking-wide">
                              {type.role}
                            </span>
                            <h4 className="font-serif text-sm text-brand-parchment font-bold mt-0.5">
                              {type.family}
                            </h4>
                          </div>
                          <p className="text-xs text-brand-parchment-dark/70 italic text-left md:text-right max-w-sm">
                            {type.usage}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: SWOT ANALYSIS */}
            {activeTab === "strategy" && (
              <motion.div
                key="strategy"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                {/* USP banner */}
                <div className="glass-panel p-8 rounded-3xl border border-brand-neon/20 relative overflow-hidden bg-brand-spruce/40">
                  <span className="mono-text text-[9px] text-brand-neon uppercase tracking-widest bg-brand-neon/15 px-2.5 py-1 rounded-full inline-block mb-3 border border-brand-neon/30">
                    CORE UNIQUE SELLING PROPOSITION
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl text-brand-parchment font-bold mb-4">
                    Why Nook & Quill Defies the Marketplace
                  </h3>
                  <p className="text-sm text-brand-parchment-dark leading-relaxed font-light">
                    {brandIdentityData.usp}
                  </p>
                </div>

                {/* SWOT Matrix Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {swotData.map((swot: SwotItem, idx: number) => {
                    const colorsMap = {
                      emerald: "border-emerald-500/30 bg-emerald-950/20 text-emerald-300",
                      amber: "border-amber-500/30 bg-amber-950/20 text-amber-300",
                      blue: "border-blue-500/30 bg-blue-950/20 text-blue-300",
                      rose: "border-rose-500/30 bg-rose-950/20 text-rose-300",
                    };
                    const badgeColor = colorsMap[swot.color as keyof typeof colorsMap] || "border-brand-gold/30 bg-brand-spruce/20 text-brand-gold";

                    return (
                      <div
                        key={idx}
                        className={`border p-6 rounded-3xl flex flex-col justify-between min-h-[250px] relative transition-transform hover:translate-y-[-4px] duration-300 ${badgeColor}`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <span className="font-serif font-bold text-xl uppercase tracking-wider text-brand-parchment">
                              {swot.category}
                            </span>
                            <span className="mono-text text-lg font-bold text-brand-neon bg-brand-obsidian/60 w-8 h-8 rounded-full flex items-center justify-center border border-brand-gold/20">
                              {getSwotIcon(swot.category)}
                            </span>
                          </div>
                          
                          <ul className="space-y-3">
                            {swot.items.map((item, itemIdx) => (
                              <li key={itemIdx} className="text-xs text-brand-parchment-dark/90 leading-relaxed font-light text-left list-none relative pl-3.5">
                                <span className="absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-brand-gold/60" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* TAB 4: CUSTOMER PERSONA */}
            {activeTab === "persona" && (
              <motion.div
                key="persona"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                {/* Column 1: Graphic and Bio (5 cols) */}
                <div className="lg:col-span-5 glass-panel p-8 md:p-10 rounded-3xl flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-2xl pointer-events-none" />
                  
                  <div>
                    <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest block mb-4">
                      PRIMARY CUSTOMER PERSONA ARCHETYPE
                    </span>
                    
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-brand-gold/30">
                        <img
                          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300"
                          alt={customerPersonaData.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <h4 className="font-serif text-xl text-brand-parchment font-bold">
                          {customerPersonaData.name}
                        </h4>
                        <span className="mono-text text-[9px] text-brand-gold uppercase tracking-wider block">
                          Age: {customerPersonaData.age} • {customerPersonaData.archetype}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-brand-parchment-dark/95 leading-relaxed font-light mb-6 text-left italic">
                      " {customerPersonaData.bio} "
                    </p>
                  </div>

                  {/* Preferred Channels */}
                  <div className="border-t border-brand-gold/10 pt-6 mt-6">
                    <span className="mono-text text-[9px] text-brand-parchment/40 uppercase tracking-widest block mb-2">
                      PREFERRED CHANNELS OF INTERACTION
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {customerPersonaData.preferredChannels.map((channel, idx) => (
                        <span key={idx} className="bg-brand-spruce/60 border border-brand-gold/15 text-brand-gold text-[9px] mono-text px-3 py-1.5 rounded-full uppercase">
                          {channel}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Column 2: Goals & Frustrations (7 cols) */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                  {/* Goals */}
                  <div className="glass-panel p-8 rounded-3xl flex-1">
                    <span className="mono-text text-[10px] text-emerald-400 uppercase tracking-widest block mb-3 font-semibold">
                      KEY CORE USER GOALS
                    </span>
                    <ul className="space-y-4">
                      {customerPersonaData.goals.map((goal, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-brand-parchment-dark font-light text-left">
                          <span className="bg-emerald-500/10 text-emerald-400 p-1 rounded-full mt-0.5 border border-emerald-500/25">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Frustrations */}
                  <div className="glass-panel p-8 rounded-3xl flex-1">
                    <span className="mono-text text-[10px] text-rose-400 uppercase tracking-widest block mb-3 font-semibold">
                      MARKETPLACE FRUSTRATIONS
                    </span>
                    <ul className="space-y-4">
                      {customerPersonaData.frustrations.map((frust, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-brand-parchment-dark font-light text-left">
                          <span className="bg-rose-500/10 text-rose-400 p-1 rounded-full mt-0.5 border border-rose-500/25">
                            <span className="w-3.5 h-3.5 flex items-center justify-center font-bold text-xs">!</span>
                          </span>
                          <span>{frust}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Quote Banner */}
                  <div className="bg-brand-gold/10 p-6 rounded-3xl border border-brand-gold/20 flex items-center gap-4">
                    <span className="text-3xl text-brand-gold font-serif">“</span>
                    <p className="font-serif italic text-sm text-brand-gold leading-relaxed">
                      {customerPersonaData.quote}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
