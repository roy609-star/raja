import { motion } from "motion/react";
import { ArrowDown, Scroll } from "lucide-react";

interface HeroProps {
  onExplore: () => void;
  heroImage: string;
}

export default function Hero({ onExplore }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-4 md:px-8 overflow-hidden book-texture"
    >
      {/* Decorative blurry backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-moss/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating spinning circular badge */}
      <div className="absolute top-36 right-8 md:right-16 z-20 hidden md:block">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="relative w-28 h-28 flex items-center justify-center"
        >
          <svg className="w-full h-full absolute" viewBox="0 0 100 100">
            <path
              id="circlePath"
              d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
              fill="none"
            />
            <text className="fill-brand-gold font-mono text-[7px] tracking-[0.16em] uppercase">
              <textPath href="#circlePath">
                • MD RAJIBUL ISLAM • BRAND STRATEGIST • ENGLISH HONOURS CAPSTONE
              </textPath>
            </text>
          </svg>
          <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center font-serif text-brand-gold text-lg">
            N&Q
          </div>
        </motion.div>
      </div>

      {/* Big Title Header Block */}
      <div className="max-w-7xl mx-auto w-full flex-grow flex flex-col justify-center">
        <div className="relative">
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center md:text-left"
          >
            <p className="mono-text text-xs uppercase tracking-[0.3em] text-brand-neon mb-4 font-semibold">
              BRANDING & SEO COPYWRITING CASE STUDY
            </p>
            <h1 className="font-serif text-5xl sm:text-7xl md:text-9xl font-bold tracking-tight text-brand-parchment leading-none">
              NOOK <span className="text-brand-gold">&</span> QUILL
            </h1>
            <p className="font-serif italic text-xl md:text-3xl text-brand-parchment-dark/80 mt-4 md:mt-6 tracking-wide">
              "Sustenance for the Slow Reader"
            </p>
          </motion.div>

          {/* Scrolling Marquee Banner */}
          <div className="w-full overflow-hidden py-4 border-y border-brand-gold/10 my-8 bg-brand-obsidian/40 backdrop-blur-sm relative z-10">
            <div className="flex whitespace-nowrap animate-scroll-marquee">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center gap-8 px-4">
                  <span className="mono-text text-xs uppercase tracking-widest text-brand-parchment/60">
                    SENSORY SACRAMENT
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span className="mono-text text-xs uppercase tracking-widest text-brand-neon">
                    TACTILE LITERATURE
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span className="mono-text text-xs uppercase tracking-widest text-brand-parchment/60">
                    SEMANTIC SEO ARCHITECTURE
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span className="mono-text text-xs uppercase tracking-widest text-brand-neon">
                    LITERARY STORYTELLING
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Central Gallery Container */}
        <div className="w-full max-w-[94rem] mx-auto my-6 px-2 md:px-4">
          <div className="border-4 border-double border-brand-gold/25 p-3 md:p-6 rounded-3xl bg-brand-obsidian/45 shadow-2xl relative">
            {/* Subtle corner rivets/brackets */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-brand-gold/40" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-brand-gold/40" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-brand-gold/40" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-brand-gold/40" />
            
            {/* Main Image Container in a single 16:9 composition */}
            <div className="relative w-full aspect-[16/9] max-h-[460px] overflow-hidden rounded-2xl flex items-center justify-center bg-brand-obsidian border border-brand-gold/15">
              <img
                src="https://i.ibb.co/nqZrnCYG/Copilot-20260714-031949.png"
                alt="Nook & Quill Experiential Branding"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Experiential Description & Action Bar */}
        <div className="mt-4 md:mt-5 bg-brand-spruce/40 border border-brand-gold/15 p-5 md:p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 text-left">
          <div className="max-w-2xl flex-grow">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="bg-brand-neon/25 text-brand-neon text-[8px] mono-text tracking-widest uppercase px-2 py-0.5 rounded border border-brand-neon/30 font-bold">
                  Experiential Branding Case Study
                </span>
                <span className="text-[9px] mono-text text-brand-gold/60 uppercase">Nook & Quill Portfolio</span>
              </div>
              <p className="text-xs text-brand-parchment-dark leading-relaxed font-light">
                Discover handcrafted quarterly book boxes, rare classic novel pairings, tactile literature design, and sensory sacraments that celebrate the beauty of slow reading.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <button
              onClick={onExplore}
              className="w-full sm:w-auto bg-brand-neon hover:bg-brand-parchment text-brand-obsidian font-semibold text-xs uppercase tracking-widest px-6 py-3 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5 whitespace-nowrap self-stretch md:self-auto"
            >
              Enter Case Study
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Hero Footer Meta */}
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between border-t border-brand-gold/10 pt-6 text-[10px] mono-text tracking-widest uppercase text-brand-parchment/50">
        <div className="flex gap-6 mb-4 md:mb-0">
          <span>PORTFOLIO VOL. 01</span>
          <span className="text-brand-gold">•</span>
          <span>CURATED BY MD RAJIBUL ISLAM</span>
        </div>
        <div className="flex gap-2 items-center">
          <Scroll className="w-3 h-3 text-brand-neon animate-bounce" />
          <span>SCROLL TO DISCOVER BRAND ALCHEMY</span>
        </div>
      </div>
    </section>
  );
}
