import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flower, IdentificationResult } from "./types";
import { FLOWERS } from "./constants";
import { FloatingPetals } from "./components/FloatingPetals";
import { cn } from "./lib/utils";
import { Search, Heart, Sparkles, Calendar, BookOpen, Image as LucideImage, X, Loader2 } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"encyclopedia" | "gallery" | "calendar">("encyclopedia");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [dailyFact, setDailyFact] = useState<string>("");
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiResult, setAiResult] = useState<IdentificationResult | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const spotlightFlower = FLOWERS[0];

  useEffect(() => {
    fetch("/api/gemini/fact")
      .then(res => res.json())
      .then(data => setDailyFact(data.fact))
      .catch(() => setDailyFact("Sunflowers were used by the Incas as a symbol of their Sun God. They are one of the few flowers that display heliotropism."));
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const handleAiIdentify = async () => {
    if (!aiInput.trim()) return;
    setIsAiLoading(true);
    setAiResult(null);
    try {
      const res = await fetch("/api/gemini/identify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: aiInput }),
      });
      const data = await res.json();
      setAiResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAiLoading(false);
    }
  };

  const filteredFlowers = FLOWERS.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    f.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen relative flex flex-col p-6 md:p-12 overflow-x-hidden">
      <FloatingPetals />

      <header className="relative z-10 flex justify-between items-center mb-16 px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#EAC4D5] rounded-full flex items-center justify-center shadow-inner">
            <div className="w-4 h-4 bg-white rounded-full animate-pulse"></div>
          </div>
          <span className="serif text-3xl font-bold tracking-tight text-[#4A3B3B]">BloomVerse</span>
        </div>
        
        <nav className="hidden md:flex gap-10 text-sm font-medium tracking-wide uppercase opacity-80">
          <button 
            onClick={() => setActiveTab("encyclopedia")}
            className={cn("hover:text-[#C97C8F] transition-colors", activeTab === "encyclopedia" && "text-[#C97C8F] border-b border-[#C97C8F]")}
          >
            Encyclopedia
          </button>
          <button 
            onClick={() => setActiveTab("gallery")}
            className={cn("hover:text-[#C97C8F] transition-colors", activeTab === "gallery" && "text-[#C97C8F] border-b border-[#C97C8F]")}
          >
            Gallery
          </button>
          <button 
            onClick={() => setActiveTab("calendar")}
            className={cn("hover:text-[#C97C8F] transition-colors", activeTab === "calendar" && "text-[#C97C8F] border-b border-[#C97C8F]")}
          >
            Calendar
          </button>
          <button 
            onClick={() => setIsAiModalOpen(true)}
            className="px-6 py-2 bg-[#4A3B3B] text-white rounded-full text-xs hover:bg-[#5D4E4E] transition-all shadow-lg flex items-center gap-2"
          >
            <Sparkles size={14} />
            AI Identifier
          </button>
        </nav>
      </header>

      <main className="relative z-10 flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Left Column: Spotlight & Encyclopedia */}
        <div className="col-span-1 md:col-span-7 flex flex-col gap-16">
          <section className="flex flex-col justify-center">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[#C97C8F] font-semibold tracking-[0.4em] uppercase text-xs mb-4"
            >
              Seasonal Spotlight
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="serif text-6xl md:text-8xl leading-[0.9] mb-6 text-[#4A3B3B]"
            >
              Magnolia <br />
              <span className="italic font-normal text-[#C97C8F]">Soulangeana</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg leading-relaxed opacity-70 mb-8 max-w-lg"
            >
              {spotlightFlower.description} Its massive, goblet-shaped petals range from ivory to deep lilac, signaling the true arrival of spring.
            </motion.p>
            <div className="flex gap-4">
              <button className="glass px-8 py-4 rounded-full font-medium hover:bg-white transition-all shadow-sm">
                View Details
              </button>
              <button 
                onClick={() => toggleFavorite(spotlightFlower.id)}
                className={cn(
                  "px-8 py-4 rounded-full font-medium shadow-sm transition-all flex items-center gap-2",
                  favorites.includes(spotlightFlower.id) ? "bg-[#C97C8F] text-white" : "bg-[#EAC4D5] text-[#4A3B3B]"
                )}
              >
                <Heart size={18} fill={favorites.includes(spotlightFlower.id) ? "white" : "none"} />
                {favorites.includes(spotlightFlower.id) ? "Favorited" : "Add to Favorites"}
              </button>
            </div>
          </section>

          {activeTab === "encyclopedia" && (
            <section id="encyclopedia" className="flex flex-col gap-8">
              <div className="flex justify-between items-end border-b border-[#4A3B3B]/10 pb-4">
                <h2 className="serif text-3xl text-[#4A3B3B]">Flower Encyclopedia</h2>
                <div className="relative group w-full max-w-xs">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:opacity-100 transition-opacity" />
                  <input 
                    type="text" 
                    placeholder="Search flowers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-transparent border-none focus:ring-0 text-sm tracking-wide"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredFlowers.map((flower) => (
                  <motion.div 
                    key={flower.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass p-5 rounded-[2.5rem] group hover:bg-white/60 transition-all duration-500 cursor-pointer"
                  >
                    <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-5">
                      <img 
                        src={flower.imageUrl} 
                        alt={flower.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="serif text-2xl text-[#4A3B3B]">{flower.name}</h3>
                        <p className="text-xs italic opacity-50 mb-3">{flower.scientificName}</p>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(flower.id); }}
                        className="text-[#C97C8F]"
                      >
                        <Heart size={20} fill={favorites.includes(flower.id) ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <p className="text-sm opacity-60 line-clamp-2 mb-4 leading-relaxed">{flower.description}</p>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-white/50 rounded-full text-[10px] uppercase font-bold tracking-tighter opacity-60">
                        {flower.season}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {activeTab === "gallery" && (
            <section className="flex flex-col gap-8">
              <h2 className="serif text-3xl text-[#4A3B3B]">Interactive Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {FLOWERS.map((flower) => (
                  <motion.div 
                    key={flower.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="aspect-square rounded-[2rem] overflow-hidden group cursor-zoom-in"
                  >
                    <img 
                      src={flower.imageUrl} 
                      alt={flower.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    />
                  </motion.div>
                ))}
                <div className="aspect-square rounded-[2rem] bg-[#EAC4D5]/20 border-2 border-dashed border-[#EAC4D5] flex items-center justify-center p-8 text-center opacity-40">
                  <span className="text-xs uppercase tracking-widest font-black italic">More Bloom Shots Coming Soon</span>
                </div>
              </div>
            </section>
          )}

          {activeTab === "calendar" && (
            <section className="flex flex-col gap-8">
              <h2 className="serif text-3xl text-[#4A3B3B]">Botanical Timeline</h2>
              <div className="space-y-6">
                {["Spring", "Summer", "Autumn", "Winter"].map((season) => (
                  <div key={season} className="glass p-8 rounded-[2.5rem]">
                    <h3 className="serif text-2xl text-[#C97C8F] mb-4">{season}</h3>
                    <div className="flex flex-wrap gap-3">
                      {FLOWERS.filter(f => f.season === season).length > 0 ? (
                        FLOWERS.filter(f => f.season === season).map(f => (
                          <div key={f.id} className="flex items-center gap-3 bg-white/40 px-4 py-2 rounded-full text-sm">
                            <span className="w-2 h-2 rounded-full bg-[#EAC4D5]"></span>
                            {f.name}
                          </div>
                        ))
                      ) : (
                        <p className="text-xs opacity-40 italic">Quiet season for BloomVerse explorers.</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Widgets */}
        <div className="col-span-1 md:col-span-5 flex flex-col gap-8 justify-start pt-12">
          {/* Bloom Calendar Widget */}
          <div className="glass p-8 rounded-[2.5rem] flex flex-col gap-6 shadow-sm">
            <div className="flex justify-between items-end">
              <span className="serif text-3xl text-[#4A3B3B]">Bloom Calendar</span>
              <span className="text-[10px] font-black opacity-40 tracking-widest uppercase mb-1">MARCH — MAY</span>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {[1,1,1,2,2,3,3].map((v, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "h-1.5 rounded-full",
                    v === 1 ? "bg-[#4A3B3B]" : v === 2 ? "bg-[#EAC4D5]" : "bg-[#FDE2E4]"
                  )}
                />
              ))}
            </div>
            <div className="flex items-center gap-3 text-sm italic opacity-60">
              <Calendar size={16} />
              Peak bloom expected in 12 days.
            </div>
          </div>

          {/* Daily Fact Widget */}
          <div className="glass p-8 rounded-[2.5rem] flex flex-col gap-5 bg-gradient-to-br from-[#FDE2E4]/40 to-transparent shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-soft">
                <Sparkles size={16} className="text-[#C97C8F]" />
              </div>
              <span className="font-semibold text-sm tracking-tight text-[#4A3B3B]">Daily Botanical Fact</span>
            </div>
            <p className="text-md leading-relaxed opacity-80 italic italic-serif">
              "{dailyFact || "Magnolias are one of the oldest flowering plants, existing even before bees appeared on Earth."}"
            </p>
          </div>

          {/* Utility Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div 
              onClick={() => setActiveTab("gallery")}
              className="aspect-square rounded-[3rem] bg-[#E2F0CB] flex items-center justify-center p-6 text-center border-4 border-white shadow-xl overflow-hidden relative group cursor-pointer hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="absolute inset-0 bg-[#D6E5FA] opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative z-10 flex flex-col items-center gap-3">
                <LucideImage size={32} className="text-[#4A3B3B]" />
                <span className="serif text-xl leading-tight text-[#4A3B3B]">Interactive<br />Gallery</span>
              </div>
            </div>
            
            <div 
              onClick={() => setIsAiModalOpen(true)}
              className="aspect-square rounded-[3rem] bg-[#FFEEAD] flex items-center justify-center p-6 text-center border-4 border-white shadow-xl overflow-hidden relative group cursor-pointer hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="absolute inset-0 bg-[#FAD2E1] opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative z-10 flex flex-col items-center gap-3">
                <Sparkles size={32} className="text-[#4A3B3B]" />
                <span className="serif text-xl leading-tight text-[#4A3B3B]">AI Flower<br />Matcher</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 mt-24 py-12 border-t border-[#4A3B3B]/10 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 text-[10px] tracking-[0.3em] uppercase max-w-7xl mx-auto w-full">
        <div className="flex gap-12">
          <span>&copy; 2026 BloomVerse</span>
          <a href="#" className="hover:text-[#C97C8F]">Privacy Policy</a>
        </div>
        <div className="flex gap-12">
          <span>IG: @bloom_verse</span>
          <span className="italic font-serif">Discover the Infinite</span>
        </div>
      </footer>

      {/* AI Identifier Modal */}
      <AnimatePresence>
        {isAiModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAiModalOpen(false)}
              className="absolute inset-0 bg-[#5D4E4E]/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-[#FDF9F6] w-full max-w-2xl rounded-[3rem] p-10 shadow-2xl border border-white/50"
            >
              <button 
                onClick={() => setIsAiModalOpen(false)}
                className="absolute top-8 right-8 text-[#5D4E4E] hover:text-[#C97C8F] transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-[#EAC4D5] rounded-2xl">
                  <Sparkles className="text-[#4A3B3B]" />
                </div>
                <div>
                  <h2 className="serif text-4xl text-[#4A3B3B]">Botanical Vision</h2>
                  <p className="text-sm opacity-50">Describe a flower you've seen and let AI identify it.</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">Description</label>
                  <textarea 
                    className="w-full glass rounded-[1.5rem] p-6 focus:ring-2 focus:ring-[#EAC4D5] border-none text-lg min-h-[120px] placeholder:opacity-30"
                    placeholder="e.g. A small white flower with a yellow center that grows in meadows..."
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                  />
                </div>

                <button 
                  onClick={handleAiIdentify}
                  disabled={isAiLoading || !aiInput.trim()}
                  className="w-full py-5 bg-[#4A3B3B] text-white rounded-[1.5rem] font-bold text-lg hover:bg-[#5D4E4E] transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  {isAiLoading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                  {isAiLoading ? "Processing Bloom..." : "Identify Flower"}
                </button>

                {aiResult && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 p-8 bg-[#EAC4D5]/20 rounded-[2rem] border border-[#EAC4D5]/30"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="serif text-3xl text-[#4A3B3B]">{aiResult.commonName}</h3>
                        <p className="text-sm italic opacity-60">{aiResult.scientificName}</p>
                      </div>
                      <div className="px-3 py-1 bg-white rounded-full text-[10px] font-black text-[#C97C8F]">BOTANICAL MATCH</div>
                    </div>
                    <p className="text-lg leading-relaxed text-[#5D4E4E] opacity-90 italic">
                      "{aiResult.fact}"
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
