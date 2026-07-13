import { motion } from "motion/react";
import { BookOpen, Search, Feather, TrendingUp, Sparkles, Mail, Linkedin, Github, Award, Quote } from "lucide-react";
import { profileData } from "../types";

export default function ProfileSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "BookOpen": return <BookOpen className="w-4 h-4" />;
      case "Search": return <Search className="w-4 h-4" />;
      case "Feather": return <Feather className="w-4 h-4" />;
      case "TrendingUp": return <TrendingUp className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case "Linkedin": return <Linkedin className="w-4 h-4" />;
      case "Github": return <Github className="w-4 h-4" />;
      case "BookOpen": return <BookOpen className="w-4 h-4" />;
      default: return <Mail className="w-4 h-4" />;
    }
  };

  return (
    <section id="profile" className="py-24 px-4 md:px-8 book-texture relative overflow-hidden bg-brand-obsidian">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-moss/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center md:text-left mb-16">
          <p className="mono-text text-xs uppercase tracking-[0.25em] text-brand-neon font-semibold mb-2">
            THE INTELLECT BEHIND THE BRAND
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-brand-parchment font-bold tracking-tight">
            The Content Strategist
          </h2>
          <div className="h-1 w-20 bg-brand-gold mt-4 rounded-full" />
        </div>

        {/* Bento-grid Layout for Creative Portfolio feel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Profile Photo Card & Brand Slogan (4 Cols) */}
          <div className="lg:col-span-4 rounded-3xl relative overflow-hidden min-h-[450px] border border-brand-gold/10 group shadow-2xl">
            <img
              src="https://i.ibb.co/bf3scb7/Whats-App-Image-2026-07-13-at-11-39-18.jpg"
              alt="MD Rajibul Islam"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Elegant overlay to match the high-contrast dark theme */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian/40 via-transparent to-brand-obsidian/20 pointer-events-none" />
          </div>

          {/* Column 2: Narrative Biography & Philosophy (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-panel p-8 md:p-10 rounded-3xl">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Award className="w-5 h-5 text-brand-gold animate-pulse" />
                <span className="mono-text text-[11px] text-brand-gold uppercase tracking-widest">
                  PROFESSIONAL DOSSIER
                </span>
              </div>

              <h3 className="font-serif text-2xl md:text-3xl text-brand-parchment font-bold mb-4">
                MD Rajibul Islam
              </h3>
              <p className="text-sm text-brand-parchment-dark/90 leading-relaxed mb-6 font-light">
                {profileData.biography}
              </p>

              <div className="border-t border-brand-gold/10 pt-6 mt-6">
                <h4 className="mono-text text-xs uppercase tracking-wider text-brand-neon font-semibold mb-3">
                  CREATIVE PHILOSOPHY
                </h4>
                <p className="text-xs text-brand-parchment-dark/70 leading-relaxed italic">
                  "In an epoch of automated convenience, true brand distinction resides in sensory authenticity. SEO is not about gameing the system; it is about establishing logical semantic maps that lead humans to genuine experiences."
                </p>
              </div>
            </div>

            {/* Custom styled quote citation */}
            <div className="border-l-2 border-brand-gold pl-4 mt-8 py-1 bg-brand-spruce/20 rounded-r-xl">
              <Quote className="w-6 h-6 text-brand-gold/30 mb-1" />
              <p className="font-serif italic text-sm text-brand-gold leading-relaxed">
                "{profileData.quote}"
              </p>
            </div>
          </div>

          {/* Column 3: Custom Strategist Skills (3 Cols) */}
          <div className="lg:col-span-3 flex flex-col justify-between glass-panel p-8 rounded-3xl relative">
            <div>
              <h3 className="mono-text text-xs uppercase tracking-widest text-brand-gold mb-8 font-semibold">
                CORE CAPABILITIES
              </h3>

              <div className="space-y-6">
                {profileData.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-brand-neon bg-brand-moss/60 p-1.5 rounded-md">
                          {getIcon(skill.icon)}
                        </span>
                        <span className="text-xs text-brand-parchment-dark font-medium uppercase tracking-wide">
                          {skill.name}
                        </span>
                      </div>
                      <span className="mono-text text-[10px] text-brand-neon">
                        {skill.percentage}%
                      </span>
                    </div>
                    {/* Visual custom progress meter */}
                    <div className="h-1.5 w-full bg-brand-spruce rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.1 }}
                        className="h-full bg-brand-neon rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>


          </div>

        </div>
      </div>
    </section>
  );
}
