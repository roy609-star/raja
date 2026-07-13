import { motion } from "motion/react";
import { BookOpen, Feather, Award } from "lucide-react";

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const navItems = [
    { id: "hero", label: "Overview" },
    { id: "profile", label: "The Strategist" },
    { id: "brand", label: "Brand Identity" },
    { id: "campaign", label: "Creative Deliverables" },
    { id: "writing", label: "AI vs Human" },
    { id: "showcase", label: "Curation" },
    { id: "reviews", label: "Reviews & Gallery" },
  ];

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 py-4"
    >
      <div className="max-w-7xl mx-auto glass-panel rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScroll("hero")}>
          <div className="bg-brand-neon p-2 rounded-full text-brand-obsidian flex items-center justify-center">
            <Feather className="w-4 h-4" />
          </div>
          <span className="font-serif font-semibold tracking-tight text-brand-parchment text-lg hidden sm:inline">
            Nook & Quill <span className="font-sans font-normal text-xs text-brand-gold ml-1">Case Study</span>
          </span>
          <span className="font-serif font-semibold tracking-tight text-brand-parchment text-lg sm:hidden">
            N&Q
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all uppercase ${
                activeSection === item.id
                  ? "bg-brand-neon text-brand-obsidian font-semibold"
                  : "text-brand-parchment-dark hover:text-brand-neon"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Action Badge */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1.5 bg-brand-moss/50 border border-brand-gold/20 px-3.5 py-1.5 rounded-full text-[10px] tracking-widest uppercase text-brand-gold">
            <Award className="w-3.5 h-3.5 animate-pulse text-brand-neon" />
            University Capstone: A+
          </div>
          <button
            onClick={() => handleScroll("profile")}
            className="bg-brand-gold/20 hover:bg-brand-gold text-brand-parchment hover:text-brand-obsidian border border-brand-gold/40 px-4 py-1.5 rounded-full text-xs font-medium transition-all"
          >
            Contact Writer
          </button>
        </div>
      </div>
    </motion.header>
  );
}
