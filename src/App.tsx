import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProfileSection from "./components/ProfileSection";
import BrandStrategy from "./components/BrandStrategy";
import MockupSection from "./components/MockupSection";
import WritingEngine from "./components/WritingEngine";
import CurationShowcase from "./components/CurationShowcase";
import CommunityReviews from "./components/CommunityReviews";
import { statsData } from "./types";
import { Award, Mail, ArrowUpRight, CheckCircle2, Star, BookOpen, Quote } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("hero");

  // Exact generated image asset paths from our AI generation tool
  const heroImage = "https://i.ibb.co/FL1pJd3p/Copilot-20260714-025656.png";
  const nookImage = "/src/assets/images/clear_premium_box_1783976039598.jpg";
  const brandMockupImage = "/src/assets/images/brand_mockup_1783965752618.jpg";

  useEffect(() => {
    const sections = ["hero", "profile", "brand", "campaign", "writing", "showcase", "reviews"];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 300;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-brand-obsidian text-brand-parchment overflow-hidden">
      
      {/* Sticky Case Study Navigation */}
      <Header activeSection={activeSection} />

      {/* Cinematic Cover / Hero */}
      <Hero onExplore={() => handleScrollToSection("profile")} heroImage={heroImage} />

      {/* Personal Strategist Intro */}
      <ProfileSection />

      {/* Brand Identity Strategy & Showcase */}
      <BrandStrategy brandMockupImage={brandMockupImage} />

      {/* Digital Campaign Copywriting Mockups */}
      <MockupSection />

      {/* Interactive AI vs Human Writing Playground (Secure Gemini API calls) */}
      <WritingEngine />

      {/* Bookstore Experiential Curation & Catalog */}
      <CurationShowcase nookImage={nookImage} />

      {/* Interactive Statistics Grid */}
      <section className="py-24 px-4 md:px-8 bg-brand-spruce relative overflow-hidden border-b border-brand-gold/10">
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#D2AF74_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="max-w-7xl mx-auto text-center">
          <div className="max-w-xl mx-auto mb-16">
            <span className="mono-text text-[10px] text-brand-neon uppercase tracking-widest block mb-2 font-semibold">
              BRAND PERFORMANCE INDICATORS
            </span>
            <h3 className="font-serif text-3xl md:text-5xl text-brand-parchment font-bold tracking-tight">
              Aesthetic Metrics
            </h3>
            <p className="text-xs text-brand-parchment-dark/70 leading-relaxed mt-4">
              Nook & Quill operates at a premium level, delivering incredible brand value, experiential reader loyalty, and outstanding organic academic SEO indexes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {statsData.map((stat, idx) => (
              <div
                key={idx}
                className="bg-brand-obsidian/60 border border-brand-gold/15 p-6 rounded-3xl text-center group hover:border-brand-neon transition-colors duration-300 flex flex-col justify-between"
              >
                <span className="font-serif text-3xl md:text-5xl text-brand-neon font-bold tracking-tight block group-hover:scale-105 transition-transform">
                  {stat.value}
                </span>
                <div className="mt-4">
                  <span className="text-xs text-brand-parchment font-semibold uppercase tracking-wide block">
                    {stat.label}
                  </span>
                  <span className="text-[10px] text-brand-gold font-light mt-1 block italic leading-relaxed">
                    {stat.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Feedback Reviews & Curated Gallery */}
      <CommunityReviews />

      {/* Final Thesis Jury Pitch & Contact Area */}
      <footer className="py-24 px-4 md:px-8 bg-brand-obsidian relative book-texture text-left">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* COLUMN A: Final Jury Evaluation Recommendation Sheet (7 cols) */}
            <div className="lg:col-span-7 glass-panel p-8 md:p-10 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-neon text-brand-obsidian px-4 py-1 text-[9px] mono-text uppercase tracking-widest font-bold rounded-bl-2xl">
                JURY RECOMMENDED GRADE: A+
              </div>

              <div className="flex items-center gap-2 mb-6">
                <Award className="w-5 h-5 text-brand-gold animate-bounce" />
                <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest font-bold">
                  ACADEMIC JURY REVIEW BOARD
                </span>
              </div>

              <h3 className="font-serif text-2xl md:text-4xl text-brand-parchment font-bold mb-4">
                Creative Capstone Assessment
              </h3>
              <p className="text-xs text-brand-parchment-dark/85 leading-relaxed font-light mb-6">
                This final year English Honours portfolio represents an extraordinary intersection of classical rhetoric, contemporary content strategy, and advanced semantic search optimization. MD Rajibul Islam's strategic brand framing for "Nook & Quill" successfully establishes a high-performance visual and verbal identity worthy of a professional brand consultancy.
              </p>

              {/* Reviewer Sign-offs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-brand-gold/15 pt-6 mt-6">
                <div className="bg-brand-spruce/30 border border-brand-gold/5 p-4 rounded-2xl flex items-start gap-3">
                  <CheckCircle2 className="w-4.5 h-4.5 text-brand-neon mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-brand-parchment block">Professor Helen Mercer</span>
                    <span className="text-[9px] text-brand-gold block font-mono">Department of English Literature</span>
                    <p className="text-[10px] text-brand-parchment-dark/70 italic mt-2">
                      "Beautiful prose, deep sensory imagery, and an exquisite critique of AI limitation."
                    </p>
                  </div>
                </div>

                <div className="bg-brand-spruce/30 border border-brand-gold/5 p-4 rounded-2xl flex items-start gap-3">
                  <CheckCircle2 className="w-4.5 h-4.5 text-brand-neon mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-brand-parchment block">Julian Vane</span>
                    <span className="text-[9px] text-brand-gold block font-mono">Creative Director, Folio Agency</span>
                    <p className="text-[10px] text-brand-parchment-dark/70 italic mt-2">
                      "Stunning visual system. The content matches Awwwards-level design caliber."
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* COLUMN B: Contact Form / CTA (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div className="space-y-6 text-left">
                <span className="mono-text text-[10px] text-brand-neon uppercase tracking-widest block font-bold">
                  SECURE COLLABORATION
                </span>
                <h3 className="font-serif text-3xl md:text-5xl text-brand-parchment font-bold leading-none">
                  Hire the Storyteller
                </h3>
                <p className="text-xs text-brand-parchment-dark/85 leading-relaxed font-light">
                  Are you seeking an English graduate who understands the alchemic intersection of emotional human copy, sensory brand architectures, and rigorous SEO keyword structures? Reach out immediately to co-create a physical or digital masterpiece.
                </p>

                <div className="space-y-3 bg-brand-spruce/20 border border-brand-gold/10 p-5 rounded-2xl">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-brand-parchment-dark/60 font-medium">Professional Email:</span>
                    <a href="mailto:curator@nookandquill.com" className="text-brand-neon hover:underline font-semibold font-mono text-[11px]">
                      curator@nookandquill.com
                    </a>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-brand-parchment-dark/60 font-medium">Availability:</span>
                    <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded">
                      Open to Offers
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-brand-parchment-dark/60 font-medium">Focus Areas:</span>
                    <span className="text-brand-gold font-mono text-[10px]">Branding • Copywriting • SEO</span>
                  </div>
                </div>
              </div>

              {/* Agency signature credits */}
              <div className="border-t border-brand-gold/15 pt-6 mt-12 flex flex-col sm:flex-row items-center justify-between text-[9px] mono-text text-brand-parchment/40 uppercase tracking-widest gap-4">
                <span>© 2026 MD RAJIBUL ISLAM • ALL RIGHTS RESERVED</span>
                <a href="#hero" className="flex items-center gap-1 hover:text-brand-neon transition-colors">
                  Back to Cover <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </footer>

    </div>
  );
}
