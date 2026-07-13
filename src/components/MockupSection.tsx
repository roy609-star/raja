import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { campaignAssetsData, CampaignAsset } from "../types";
import { Monitor, Smartphone, Share2, BookMarked, Search, Globe, Mail, Heart, MessageCircle, Send, Bookmark, Star } from "lucide-react";

export default function MockupSection() {
  const [selectedAsset, setSelectedAsset] = useState<string>("landing_home");

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "Desktop Landing": return <Monitor className="w-4 h-4" />;
      case "Mobile Newsletter": return <Smartphone className="w-4 h-4" />;
      case "Social Feed": return <Share2 className="w-4 h-4" />;
      default: return <BookMarked className="w-4 h-4" />;
    }
  };

  const activeAsset = campaignAssetsData.find(a => a.id === selectedAsset) || campaignAssetsData[0];

  return (
    <section id="campaign" className="py-24 px-4 md:px-8 bg-brand-obsidian relative border-b border-brand-gold/10">
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-brand-moss/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-brand-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <p className="mono-text text-xs uppercase tracking-[0.25em] text-brand-neon font-semibold mb-2">
            DELIVERABLE 02 • NARRATIVE & CAMPAIGN COPY
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-brand-parchment font-bold tracking-tight">
            Creative Portfolio Mockups
          </h2>
          <div className="h-1 w-20 bg-brand-gold mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: Nav selection & strategy definitions (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest block mb-2">
                SELECT CAMPAIGN DELIVERABLE
              </span>
              
              {campaignAssetsData.map((asset) => (
                <button
                  key={asset.id}
                  onClick={() => setSelectedAsset(asset.id)}
                  className={`w-full flex items-center justify-between p-5 rounded-2xl border text-left transition-all ${
                    selectedAsset === asset.id
                      ? "bg-brand-spruce border-brand-neon shadow-lg text-brand-parchment"
                      : "bg-brand-spruce/20 border-brand-gold/10 text-brand-parchment-dark/70 hover:border-brand-gold/30 hover:text-brand-parchment"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`p-2.5 rounded-xl ${selectedAsset === asset.id ? "bg-brand-neon text-brand-obsidian" : "bg-brand-spruce text-brand-gold"}`}>
                      {getPlatformIcon(asset.platform)}
                    </span>
                    <div>
                      <h4 className="font-serif font-bold text-sm tracking-wide">
                        {asset.title}
                      </h4>
                      <span className="mono-text text-[9px] uppercase text-brand-gold/70 mt-0.5 block">
                        {asset.platform}
                      </span>
                    </div>
                  </div>
                  <span className="mono-text text-[10px] text-brand-neon font-semibold">
                    [Preview]
                  </span>
                </button>
              ))}
            </div>

            {/* Strategic Metadata / SEO Box */}
            <div className="glass-panel p-6 rounded-3xl border border-brand-gold/15 bg-brand-spruce/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-gold/10 px-2.5 py-1 text-[8px] mono-text text-brand-gold rounded-bl-xl uppercase tracking-wider">
                SEO Mapping & Strategy
              </div>
              <h4 className="mono-text text-[10px] text-brand-neon uppercase tracking-wider mb-2 font-semibold">
                Copywriter Strategic Directives
              </h4>
              <p className="text-xs text-brand-parchment-dark/80 leading-relaxed mb-4">
                <strong>Target Keyword Intent:</strong> Integrated natural semantic syntax avoiding robotic word-stuffing. Optimizes search crawler indexation while maintaining artistic sentence metrics.
              </p>
              <div className="bg-brand-obsidian/60 border border-brand-gold/5 p-3 rounded-xl">
                <span className="mono-text text-[9px] text-brand-gold uppercase tracking-wider block mb-1">
                  SEO TARGETED METRICS
                </span>
                <p className="text-[11px] text-brand-parchment-dark/70 italic leading-relaxed">
                  {activeAsset.seoTarget}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Visual CSS Mockups (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center glass-panel p-6 md:p-8 rounded-3xl min-h-[500px] relative overflow-hidden bg-brand-spruce/10">
            <div className="absolute top-0 left-0 w-full h-1 bg-brand-neon/30" />
            <span className="absolute top-4 right-6 mono-text text-[9px] text-brand-parchment/30 uppercase tracking-widest">
              Live Mockup Preview • {activeAsset.mockupLabel}
            </span>

            <div className="w-full mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeAsset.id}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="w-full flex items-center justify-center"
                >
                  
                  {/* CASE 1: DESKTOP WEBPAGE MOCKUP */}
                  {activeAsset.platform === "Desktop Landing" && (
                    <div className="w-full max-w-2xl bg-brand-obsidian rounded-2xl border border-brand-gold/25 shadow-2xl overflow-hidden flex flex-col">
                      {/* Browser Top Bar */}
                      <div className="bg-brand-spruce/60 border-b border-brand-gold/15 px-4 py-3 flex items-center justify-between">
                        <div className="flex gap-1.5">
                          <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                          <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                          <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                        </div>
                        <div className="bg-brand-obsidian/80 border border-brand-gold/10 px-4 py-1.5 rounded-lg text-[9px] mono-text text-brand-parchment/50 flex items-center gap-1.5 w-1/2 max-w-xs justify-center select-all">
                          <Globe className="w-3 h-3 text-brand-gold" />
                          <span>https://nookandquill.com</span>
                        </div>
                        <div className="w-10" />
                      </div>
                      
                      {/* Web Content Render */}
                      <div className="p-8 md:p-10 text-left bg-brand-parchment text-brand-obsidian min-h-[280px] flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center border-b border-brand-obsidian/10 pb-4 mb-6">
                            <span className="font-serif font-bold text-lg tracking-tight">Nook & Quill</span>
                            <div className="flex gap-4 text-[9px] font-semibold uppercase tracking-wider text-brand-obsidian/75">
                              <span>SANCUTARY</span>
                              <span>THE VAULT</span>
                              <span>SALONS</span>
                            </div>
                          </div>
                          
                          <p className="mono-text text-[9px] text-brand-gold uppercase tracking-widest font-semibold mb-2">
                            INTRODUCING THE NARRATIVE
                          </p>
                          <h3 className="font-serif text-2xl md:text-3xl font-bold leading-tight text-brand-obsidian mb-4">
                            {activeAsset.copywritingHook}
                          </h3>
                          <p className="text-sm text-brand-obsidian/85 leading-relaxed font-light font-sans max-w-xl">
                            {activeAsset.bodyCopy}
                          </p>
                        </div>
                        
                        <div className="flex gap-3 mt-8 border-t border-brand-obsidian/10 pt-4 items-center justify-between">
                          <span className="text-[9px] font-mono tracking-widest text-brand-obsidian/50 uppercase">
                            © NOOK & QUILL LTD.
                          </span>
                          <button className="bg-brand-obsidian text-brand-parchment px-4 py-1.5 rounded text-[10px] uppercase tracking-wider font-semibold">
                            Request Invitation
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CASE 2: MOBILE SMARTPHONE NEWSLETTER MOCKUP */}
                  {activeAsset.platform === "Mobile Newsletter" && (
                    <div className="w-full max-w-[310px] bg-[#1a1f1b] rounded-[40px] border-4 border-brand-gold/40 shadow-2xl p-3 relative flex flex-col overflow-hidden">
                      {/* Notch Screen Details */}
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-[#1a1f1b] w-28 h-6 rounded-b-2xl z-30 flex justify-center items-center">
                        <span className="w-8 h-1 rounded-full bg-brand-gold/15" />
                      </div>

                      {/* Screen Content */}
                      <div className="bg-[#FAF7F2] text-brand-obsidian rounded-[32px] overflow-hidden min-h-[380px] flex flex-col text-left">
                        {/* Status Bar */}
                        <div className="px-5 pt-8 pb-3 flex justify-between items-center text-[9px] font-mono font-bold text-brand-obsidian/40 border-b border-brand-obsidian/5">
                          <span>09:41 AM</span>
                          <div className="flex items-center gap-1">
                            <span>5G</span>
                            <span>100%</span>
                          </div>
                        </div>

                        {/* Email Client Header */}
                        <div className="p-4 bg-brand-parchment-dark border-b border-brand-obsidian/10 flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-brand-spruce text-brand-neon flex items-center justify-center font-serif text-xs font-bold shadow-sm">
                            N&Q
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-bold block truncate">Nook & Quill • Digest</span>
                            <span className="text-[8px] text-brand-obsidian/60 block truncate">curator@nookandquill.com</span>
                          </div>
                          <div className="bg-brand-neon/15 text-brand-obsidian px-2 py-0.5 rounded text-[7px] font-mono uppercase font-semibold border border-brand-neon/20">
                            VIP List
                          </div>
                        </div>

                        {/* Mail Body */}
                        <div className="p-5 flex-grow flex flex-col justify-between min-h-[220px]">
                          <div>
                            <span className="text-[8px] font-mono tracking-widest text-brand-gold uppercase block mb-1 font-bold">
                              {activeAsset.copywritingHook}
                            </span>
                            <h3 className="font-serif text-md font-bold text-brand-obsidian leading-tight mb-2">
                              Tactile Digest Issue #43
                            </h3>
                            <p className="text-[11px] text-brand-obsidian/85 leading-relaxed font-light">
                              {activeAsset.bodyCopy}
                            </p>
                          </div>
                          
                          <div className="text-center mt-6">
                            <a href="#vault" className="inline-block bg-brand-obsidian text-brand-parchment text-[9px] font-semibold uppercase tracking-widest px-4 py-2 rounded-full shadow">
                              Unlock The Vault
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CASE 3: INSTAGRAM GRID EDITORIAL FEED */}
                  {activeAsset.platform === "Social Feed" && (
                    <div className="w-full max-w-md bg-brand-obsidian rounded-2xl border border-brand-gold/15 shadow-2xl overflow-hidden text-left flex flex-col">
                      {/* Post Header */}
                      <div className="px-4 py-3 flex items-center justify-between border-b border-brand-gold/5 bg-brand-spruce/10">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center font-serif text-xs text-brand-gold">
                            N&Q
                          </div>
                          <div>
                            <span className="text-xs font-bold text-brand-parchment block">nook_and_quill</span>
                            <span className="text-[9px] text-brand-parchment/50 block">Mayfair Literary Sanctuary</span>
                          </div>
                        </div>
                        <span className="text-[10px] text-brand-neon font-bold">• Follow</span>
                      </div>

                      {/* Post Core Visual Text (Since it is copy, we style it like an editorial typography post) */}
                      <div className="bg-brand-spruce p-10 flex flex-col justify-center items-center text-center aspect-square relative overflow-hidden border-y border-brand-gold/5">
                        {/* Background watermark */}
                        <div className="absolute inset-0 opacity-[0.03] font-serif text-[12rem] flex items-center justify-center pointer-events-none select-none">
                          &
                        </div>
                        
                        <div className="max-w-xs z-10">
                          <span className="text-[9px] mono-text text-brand-gold uppercase tracking-widest block mb-4">
                            BRAND MANIFESTO DIGEST
                          </span>
                          <h3 className="font-serif text-xl md:text-2xl font-semibold leading-relaxed text-brand-parchment mb-4">
                            "{activeAsset.copywritingHook}"
                          </h3>
                          <div className="w-12 h-[1px] bg-brand-gold/30 mx-auto" />
                          <span className="text-[9px] text-brand-parchment-dark/50 uppercase tracking-widest block mt-4">
                            NOOK & QUILL • LONDON
                          </span>
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="p-4 bg-brand-spruce/10">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-4 text-brand-parchment">
                            <Heart className="w-5 h-5 text-brand-neon fill-brand-neon/20 cursor-pointer" />
                            <MessageCircle className="w-5 h-5 cursor-pointer" />
                            <Send className="w-5 h-5 cursor-pointer" />
                          </div>
                          <Bookmark className="w-5 h-5 text-brand-gold cursor-pointer" />
                        </div>

                        {/* Caption */}
                        <div className="space-y-1">
                          <p className="text-xs">
                            <span className="font-bold mr-2 text-brand-parchment">nook_and_quill</span>
                            <span className="text-brand-parchment-dark/90 font-light">{activeAsset.bodyCopy}</span>
                          </p>
                          <p className="text-[9px] mono-text text-brand-gold uppercase tracking-wider pt-2">
                            #SlowReading #TactileLiterature #AntiAlgorithm #LuxuryBookstore
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CASE 4: ARTISANAL LINEN PRINTED BOOKMARK */}
                  {activeAsset.platform === "Printed Artifact" && (
                    <div className="w-full max-w-[200px] bg-brand-parchment text-brand-obsidian rounded-md shadow-2xl p-6 relative flex flex-col items-center border border-brand-gold/30 min-h-[420px] select-none">
                      {/* Top ribbon loop */}
                      <div className="absolute top-[-24px] w-6 h-12 bg-brand-moss border border-brand-gold/25 rounded-t-lg z-0 flex items-center justify-center">
                        <span className="w-1 h-8 bg-brand-gold/40" />
                      </div>
                      
                      {/* Deckled margin lines */}
                      <div className="absolute top-0 left-3 bottom-0 w-[1px] border-l border-dashed border-brand-obsidian/10" />
                      <div className="absolute top-0 right-3 bottom-0 w-[1px] border-r border-dashed border-brand-obsidian/10" />

                      {/* Core Bookmark Copy */}
                      <div className="w-full flex-grow flex flex-col justify-between text-center mt-6 z-10 px-2">
                        <div>
                          <div className="flex flex-col items-center gap-1 mb-8">
                            <div className="w-7 h-7 rounded-full bg-brand-obsidian flex items-center justify-center font-serif text-[10px] text-brand-parchment border border-brand-gold">
                              &
                            </div>
                            <span className="font-serif text-[10px] tracking-widest uppercase font-bold text-brand-obsidian/80 block mt-1">
                              NOOK & QUILL
                            </span>
                          </div>

                          <span className="mono-text text-[8px] text-brand-gold uppercase tracking-widest block mb-4">
                            LITERARY COLLATERAL
                          </span>
                          
                          <p className="font-serif italic text-xs leading-relaxed text-brand-obsidian font-semibold mb-6">
                            "{activeAsset.copywritingHook}"
                          </p>

                          <p className="text-[10px] font-sans leading-relaxed text-brand-obsidian/85 font-light">
                            {activeAsset.bodyCopy}
                          </p>
                        </div>

                        <div className="flex flex-col items-center gap-1 border-t border-brand-obsidian/10 pt-6 mt-8">
                          <div className="flex gap-1 text-brand-gold">
                            <Star className="w-2.5 h-2.5 fill-brand-gold" />
                            <Star className="w-2.5 h-2.5 fill-brand-gold" />
                            <Star className="w-2.5 h-2.5 fill-brand-gold" />
                          </div>
                          <span className="font-mono text-[7px] text-brand-obsidian/40 uppercase tracking-widest block">
                            EST. 2026 • LONDON
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
