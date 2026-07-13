import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Feather, Cpu, Sparkles, Send, Loader2, HelpCircle, Flame, CheckCircle, Award } from "lucide-react";

interface ComparisonResult {
  slogan: string;
  description: string;
  keywords: string[];
}

export default function WritingEngine() {
  const [topic, setTopic] = useState<string>("Rare First Editions");
  const [customPrompt, setCustomPrompt] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ComparisonResult | null>({
    slogan: "Nook & Quill: Vault of the Venerated Page.",
    description: "Explore our climate-controlled Vault featuring authenticated rare first editions from the 17th to 20th centuries, hand-selected by scholars. Own a physical fragment of human history bound in luxury calf leather.",
    keywords: ["rare book collection", "first editions", "antique literature online"]
  });

  const predefinedThemes = [
    {
      id: "Rare First Editions",
      label: "Rare First Editions",
      prompt: "A climate-controlled Vault housing gilded first editions and antique folios from Shakespearean eras to modernist literary classics.",
      humanCopy: {
        slogan: "Where literature finds its heavy, physical weight.",
        description: "Step inside a physical sanctuary carved from walnut wood, warm coffee steam, and 12,000 volumes of carefully bound ink. Let your fingers trace the hand-stamped gold foil leaf of Shakespearean folios, preserved not as museum pieces, but as living conversation partners.",
        keywords: ["ancient bound folios", "antiquarian literary vault", "gilded edge first editions"],
        critique: "The AI copy achieves high structural precision and excellent indexing parameters, but lacks olfactory sensory triggers (aged parchment, leather oil) and misses the quiet solemnity of physical interaction."
      }
    },
    {
      id: "Cozy Children's Nook",
      label: "Cozy Children's Nook",
      prompt: "A warm storytelling alcove for young minds with organic cotton floor cushions, wooden toys, and a curated library of hand-illustrated fable books.",
      humanCopy: {
        slogan: "Planting seeds of wonder in cotton alcoves.",
        description: "A sunlit canopy where small knees sink into organic cotton floor pillows and fingers unfold heavy, wood-block fables. We resist the screen-saturated noise of modern childhood to protect the quiet, tactile wonder of your child's first physical encounter with a story.",
        keywords: ["tactile childrens fables", "slow childhood reading alcove", "hand illustrated fairy tales"],
        critique: "The AI easily optimizes for standard search queries, but misses the intimate, warm-toned familial cadence that reassures parents seeking a screen-free developmental sanctuary."
      }
    },
    {
      id: "Bespoke Book Box",
      label: "Bespoke Book Box",
      prompt: "A premium quarterly subscription box containing a hand-selected classical novel, single-origin whole-bean coffee, and custom letterpress leather bookmarks.",
      humanCopy: {
        slogan: "Sustenance for the slow reader, delivered.",
        description: "A curated wooden chest arriving at your threshold with the change of seasons. Inside: a custom linen-wrapped classic selected by scholars, a batch of single-origin beans roasted for rainy slicked afternoons, and a letterpress cotton bookmark carrying the indentations of artisanal lead types.",
        keywords: ["luxury book box subscription", "curated classical novel chest", "literary sensory parcel"],
        critique: "While the AI version highlights the transaction's value and ease, the human strategic copywriting shifts the focus to seasonal ritual and physical anticipation, increasing brand premium value."
      }
    }
  ];

  const handleGenerate = async (selectedTopic: string, promptText: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: promptText,
          mode: "compare"
        })
      });

      if (!response.ok) {
        throw new Error("Failed to contact the server copywriting engine");
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setResult(data.result);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Could not generate comparison content.");
    } finally {
      setLoading(false);
    }
  };

  const activeTheme = predefinedThemes.find(t => t.id === topic);

  // Dynamic custom human response for custom entries
  const currentHumanCopy = activeTheme ? activeTheme.humanCopy : {
    slogan: customPrompt ? `The Human Touch: ${customPrompt.substring(0, 30)}...` : "Emotional human copywriting.",
    description: customPrompt 
      ? `A sensory narrative reflecting on the physical and psychological gravity of ${customPrompt.toLowerCase()}. We select words that linger, balancing heavy typographic pauses with the rustic warmth of ink, aged wood, and silent reading gardens.`
      : "A physical sanctuary designed around sensory reading, utilizing rich, poetic, and highly subjective metaphors that search engines can't simulate.",
    keywords: ["sensory reading rituals", "poetic branding", "tactile book crafts"],
    critique: "The AI copywriter creates immediate, highly readable copy optimized for search indexes. The English Honours strategist, however, weaves sensory nouns (cotton, walnut, steam) and emotional metaphors to build brand equity and cultural weight."
  };

  return (
    <section id="writing" className="py-24 px-4 md:px-8 bg-brand-obsidian/95 relative border-b border-brand-gold/10 book-texture">
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-brand-moss/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-brand-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="mono-text text-xs uppercase tracking-[0.25em] text-brand-neon font-semibold mb-2">
              DELIVERABLE 03 • CAPSTONE EXPERIMENT
            </p>
            <h2 className="font-serif text-4xl md:text-6xl text-brand-parchment font-bold tracking-tight">
              AI vs. Human Writing
            </h2>
            <div className="h-1 w-20 bg-brand-gold mt-4 rounded-full" />
          </div>
          <p className="max-w-md text-sm text-brand-parchment-dark/70 leading-relaxed text-left">
            MD Rajibul Islam's thesis explores: Can generative models truly understand the <em>tactility</em> of print? Test the engine below to compare automated speed against emotional human copywriting.
          </p>
        </div>

        {/* Sandbox Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Sandbox Control Console (4 cols) */}
          <div className="lg:col-span-4 glass-panel p-6 rounded-3xl flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest block mb-3 font-semibold">
                  SELECT COMPILATION SUB-BRAND
                </span>
                <div className="flex flex-col gap-2">
                  {predefinedThemes.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => {
                        setTopic(theme.id);
                        setCustomPrompt("");
                        handleGenerate(theme.id, theme.prompt);
                      }}
                      className={`px-4 py-3 rounded-xl text-xs uppercase font-medium text-left transition-all border ${
                        topic === theme.id && !customPrompt
                          ? "bg-brand-neon text-brand-obsidian border-brand-neon font-bold"
                          : "text-brand-parchment-dark bg-brand-spruce/30 border-brand-gold/10 hover:border-brand-neon/40"
                      }`}
                    >
                      {theme.label}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => {
                      setTopic("custom");
                      setCustomPrompt("A cozy rooftop poetry garden with fresh lavender shrubs, lit candles, and acoustic cello strings playing under summer stars.");
                    }}
                    className={`px-4 py-3 rounded-xl text-xs uppercase font-medium text-left transition-all border ${
                      topic === "custom"
                        ? "bg-brand-neon text-brand-obsidian border-brand-neon font-bold"
                        : "text-brand-parchment-dark bg-brand-spruce/30 border-brand-gold/10 hover:border-brand-neon/40"
                    }`}
                  >
                    Custom Sandbox Theme
                  </button>
                </div>
              </div>

              {/* Custom Prompt Box */}
              {topic === "custom" && (
                <div className="space-y-2">
                  <span className="mono-text text-[9px] text-brand-gold uppercase tracking-widest block font-semibold">
                    INPUT EXPERIMENTAL PROMPT
                  </span>
                  <textarea
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="Describe a premium bookstore experience..."
                    className="w-full h-24 bg-brand-obsidian/80 border border-brand-gold/20 rounded-xl p-3 text-xs text-brand-parchment-dark focus:outline-none focus:border-brand-neon leading-relaxed font-sans resize-none"
                  />
                  <button
                    onClick={() => handleGenerate("custom", customPrompt)}
                    disabled={loading || !customPrompt.trim()}
                    className="w-full bg-brand-gold hover:bg-brand-neon text-brand-obsidian font-bold text-[10px] uppercase tracking-wider py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Querying Server...
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Execute Server Analysis
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Scientific Critique Metagrid */}
            <div className="border-t border-brand-gold/10 pt-6 mt-8">
              <span className="mono-text text-[9px] text-brand-parchment/40 uppercase tracking-widest block mb-3">
                CRITIQUE SCORECARD METRICS
              </span>
              <div className="space-y-2.5">
                {[
                  { metric: "Tactile Sensory Details", ai: 45, human: 98 },
                  { metric: "Olfactory & Noun Richness", ai: 50, human: 95 },
                  { metric: "Semantic SEO Execution", ai: 90, human: 88 },
                  { metric: "Generation Latency", ai: 99, human: 15 },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-1">
                    <div className="flex justify-between text-[10px] text-brand-parchment-dark/75">
                      <span>{item.metric}</span>
                      <span className="font-mono text-brand-neon text-[9px]">AI: {item.ai}% vs. Human: {item.human}%</span>
                    </div>
                    <div className="h-1 bg-brand-spruce rounded-full flex overflow-hidden">
                      <div className="bg-brand-neon/40 h-full" style={{ width: `${item.ai}%` }} />
                      <div className="bg-brand-gold h-full" style={{ width: `${item.human}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Comparison Display Viewports (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Server Error Warning */}
            {error && (
              <div className="bg-rose-950/20 border border-rose-500/30 text-rose-300 p-4 rounded-2xl text-xs flex items-center gap-2">
                <span className="font-bold">Server Notice:</span> {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* COLUMN A: AI COPYWRITER VIEWPORT */}
              <div className="glass-panel p-6 rounded-3xl relative overflow-hidden flex flex-col justify-between min-h-[360px] border-l-2 border-brand-neon/40">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-neon/5 rounded-full blur-xl pointer-events-none" />
                <div>
                  <div className="flex items-center gap-2 mb-6 text-brand-neon">
                    <Cpu className="w-5 h-5" />
                    <span className="mono-text text-[10px] uppercase tracking-widest font-bold">
                      AI Output (Raw & Instant)
                    </span>
                  </div>

                  {loading ? (
                    <div className="h-44 flex flex-col items-center justify-center text-center gap-3">
                      <Loader2 className="w-6 h-6 animate-spin text-brand-neon" />
                      <p className="text-xs text-brand-parchment/50 font-mono tracking-widest">
                        GENERATING DATA BLOCK...
                      </p>
                    </div>
                  ) : result ? (
                    <div className="space-y-4 text-left">
                      <div>
                        <span className="mono-text text-[9px] text-brand-parchment/40 uppercase tracking-widest">
                          Algorithmic Campaign Slogan
                        </span>
                        <p className="font-serif italic text-md text-brand-parchment mt-1">
                          "{result.slogan}"
                        </p>
                      </div>

                      <div>
                        <span className="mono-text text-[9px] text-brand-parchment/40 uppercase tracking-widest">
                          Structural Body Description
                        </span>
                        <p className="text-xs text-brand-parchment-dark/90 leading-relaxed font-light mt-1">
                          {result.description}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-brand-parchment/40 italic">No AI response generated yet.</p>
                  )}
                </div>

                {result && !loading && (
                  <div className="border-t border-brand-gold/10 pt-4 mt-6">
                    <span className="mono-text text-[9px] text-brand-parchment/40 uppercase tracking-widest block mb-2">
                      INDEXED SEMANTIC KEYWORDS
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {result.keywords.map((kw, idx) => (
                        <span key={idx} className="bg-brand-neon/10 border border-brand-neon/20 text-brand-neon text-[8px] mono-text px-2 py-1 rounded">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* COLUMN B: HUMAN STORYTELLER VIEWPORT (Rajibul's copy) */}
              <div className="glass-panel p-6 rounded-3xl relative overflow-hidden flex flex-col justify-between min-h-[360px] border-l-2 border-brand-gold/40">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-xl pointer-events-none" />
                <div>
                  <div className="flex items-center gap-2 mb-6 text-brand-gold">
                    <Feather className="w-5 h-5" />
                    <span className="mono-text text-[10px] uppercase tracking-widest font-bold">
                      Humanized Copy (Edited & Crafted)
                    </span>
                  </div>

                  <div className="space-y-4 text-left">
                    <div>
                      <span className="mono-text text-[9px] text-brand-parchment/40 uppercase tracking-widest">
                        Handcrafted Slogan Hook
                      </span>
                      <p className="font-serif italic text-md text-brand-gold mt-1 font-bold">
                        "{currentHumanCopy.slogan}"
                      </p>
                    </div>

                    <div>
                      <span className="mono-text text-[9px] text-brand-parchment/40 uppercase tracking-widest">
                        Tactile Body Narrative
                      </span>
                      <p className="text-xs text-brand-parchment-dark leading-relaxed font-light mt-1">
                        {currentHumanCopy.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-brand-gold/10 pt-4 mt-6">
                  <span className="mono-text text-[9px] text-brand-parchment/40 uppercase tracking-widest block mb-2">
                    ORGANIC LITERARY ACCENTS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentHumanCopy.keywords.map((kw, idx) => (
                      <span key={idx} className="bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-[8px] mono-text px-2 py-1 rounded">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Critique Panel of the comparison */}
            <div className="glass-panel p-6 rounded-3xl border border-brand-gold/10 bg-brand-spruce/20 text-left">
              <div className="flex items-center gap-2 mb-3">
                <Award className="w-4.5 h-4.5 text-brand-gold" />
                <span className="mono-text text-[10px] text-brand-gold uppercase tracking-widest font-bold">
                  STUDENT COGNITIVE ANALYSIS & RESEARCH VERDICT
                </span>
              </div>
              <p className="text-xs text-brand-parchment-dark/90 leading-relaxed italic">
                <strong>University Evaluation Note:</strong> "{currentHumanCopy.critique}"
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
