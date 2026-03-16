import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Copy, Check, ArrowRight, Zap, Palette, Image as ImageIcon, Layout, Loader2, Heart } from 'lucide-react';
import { generateThumbnailIdea } from './services/gemini';
import { ThumbnailIdea } from './types';
import { LegalModal } from './components/LegalModal';
import { LEGAL_CONTENT } from './constants/legal';

const EXAMPLES = [
  { title: "I Built a House in 24 Hours", niche: "Challenge", color: "from-blue-500 to-cyan-500" },
  { title: "Why Bitcoin is Crashing", niche: "Finance", color: "from-orange-500 to-yellow-500" },
  { title: "How to Code a Game in Python", niche: "Education", color: "from-green-500 to-emerald-500" },
  { title: "Beating the Hardest Level", niche: "Gaming", color: "from-red-500 to-pink-500" },
  { title: "iPhone 15 Pro: 6 Months Later", niche: "Tech Reviews", color: "from-purple-500 to-indigo-500" },
  { title: "5 Secret Cooking Hacks", niche: "Cooking Hacks", color: "from-yellow-500 to-orange-500" },
  { title: "Morning Routine for Success", niche: "Fitness Motivation", color: "from-pink-500 to-rose-500" },
  { title: "Travel Guide to Tokyo", niche: "Travel", color: "from-cyan-500 to-blue-500" },
];

export default function App() {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ThumbnailIdea | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [upiCopied, setUpiCopied] = useState(false);
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | 'cookies' | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'support'>('home');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      const data = await generateThumbnailIdea(title);
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to generate ideas. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-dark selection:bg-accent selection:text-dark">
      {/* Header */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg overflow-hidden neon-glow">
            <img 
              src="https://ufvsgqkqlojmcwsvwvwa.supabase.co/storage/v1/object/sign/jp/Pictures/WhatsApp%20Image%202026-03-16%20at%204.14.50%20PM.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNzgyYjhjMS1mODhlLTQ0YzAtOTRkZS1jYjQyMWYxMzE1NjEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJqcC9QaWN0dXJlcy9XaGF0c0FwcCBJbWFnZSAyMDI2LTAzLTE2IGF0IDQuMTQuNTAgUE0uanBlZyIsImlhdCI6MTc3MzY2MzQ2MiwiZXhwIjo1NjcyNzM4NjU5Nzg2Mn0.c6Gc6kPQdcOxX9CpQrhSxxgj8hv2wifC1Sfqfz2K1Yg" 
              alt="ThumbForge AI Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">ThumbForge AI</span>
        </div>
        <div className="hidden md:flex flex-1" />
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setCurrentView('home')}
            className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${currentView === 'home' ? 'text-accent' : 'text-white/40 hover:text-white'}`}
          >
            Generator
          </button>
          <button 
            onClick={() => setCurrentView('support')}
            className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${currentView === 'support' ? 'text-accent' : 'text-white/40 hover:text-white'}`}
          >
            Support
          </button>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent neon-glow hidden sm:inline">Forge Your Future</span>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 pt-12 pb-24">
        <AnimatePresence mode="wait">
          {currentView === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero Section */}
        <section className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.9] mb-6 uppercase italic">
              Turn Any Title Into a <span className="text-accent">Click-Magnet</span>
            </h1>
            <p className="text-lg md:text-xl opacity-60 max-w-2xl mx-auto mb-10">
              Stop guessing. Use AI to generate high-CTR thumbnail text, visual concepts, and color palettes in seconds.
            </p>
          </motion.div>

          {/* Example Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {EXAMPLES.map((ex, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="p-4 rounded-2xl glass border border-white/10 text-left group hover:neon-border transition-all cursor-pointer"
                onClick={() => setTitle(ex.title)}
              >
                <div className={`w-full h-1 bg-gradient-to-r ${ex.color} rounded-full mb-3 opacity-50 group-hover:opacity-100 transition-opacity`} />
                <p className="text-[10px] font-black text-accent uppercase tracking-widest mb-1">{ex.niche}</p>
                <p className="text-xs font-bold line-clamp-2 opacity-70 group-hover:opacity-100 transition-opacity">{ex.title}</p>
              </motion.div>
            ))}
          </div>

          {/* Generator Input */}
          <form onSubmit={handleGenerate} className="relative max-w-2xl mx-auto z-10">
            <div className="moving-neon-bg opacity-20 scale-75" />
            <div className="relative group">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your video title..."
                className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 py-5 text-lg focus:outline-none focus:border-accent transition-all placeholder:opacity-30 pr-32"
              />
              <button
                type="submit"
                disabled={loading || !title.trim()}
                className="absolute right-2 top-2 bottom-2 px-6 bg-accent text-dark font-black rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 flex items-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                {loading ? 'FORGING...' : 'GENERATE'}
              </button>
            </div>
          </form>
        </section>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              className="relative"
            >
              {/* Moving Neon Light Background */}
              <div className="moving-neon-bg opacity-50" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                {/* Text Options Card */}
              <div className="glass rounded-3xl p-8 neon-border">
                <div className="flex items-center gap-3 mb-6">
                  <Layout className="text-accent" size={24} />
                  <h3 className="text-xl font-black uppercase italic">Thumbnail Text</h3>
                </div>
                <div className="space-y-3">
                  {result.textOptions.map((text, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl group hover:bg-white/10 transition-all">
                      <span className="font-bold text-lg tracking-tight">{text}</span>
                      <button
                        onClick={() => copyToClipboard(text, i)}
                        className="flex items-center gap-2 p-2 hover:text-accent transition-all"
                      >
                        {copiedIndex === i ? (
                          <motion.span 
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-[10px] font-black uppercase tracking-widest text-accent"
                          >
                            Copied!
                          </motion.span>
                        ) : (
                          <Copy size={18} />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visual Concept Card */}
              <div className="glass rounded-3xl p-8 neon-border">
                <div className="flex items-center gap-3 mb-6">
                  <ImageIcon className="text-accent" size={24} />
                  <h3 className="text-xl font-black uppercase italic">Visual Concept</h3>
                </div>
                <p className="text-white/80 leading-relaxed mb-6">
                  {result.visualConcept}
                </p>
                <div className="p-4 bg-accent/10 rounded-xl border border-accent/20">
                  <p className="text-xs font-bold text-accent uppercase tracking-widest mb-1">Expert Pro Tip</p>
                  <p className="text-sm opacity-80 italic">{result.proTip}</p>
                </div>
              </div>

              {/* Color Palette Card */}
              <div className="glass rounded-3xl p-8 neon-border md:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <Palette className="text-accent" size={24} />
                  <h3 className="text-xl font-black uppercase italic">Recommended Palette</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                  <div className="flex gap-4">
                    {[
                      { label: 'Primary', value: result.colorPalette.primary },
                      { label: 'Secondary', value: result.colorPalette.secondary },
                      { label: 'Accent', value: result.colorPalette.accent }
                    ].map((color, i) => (
                      <div key={i} className="flex-1 relative">
                        {i === 2 && (
                          <div className="absolute -top-2 -right-2 z-10 bg-accent text-dark text-[8px] font-black px-2 py-0.5 rounded-full shadow-lg animate-pulse">
                            ACCENT
                          </div>
                        )}
                        <div 
                          className={`h-24 rounded-2xl mb-2 shadow-lg transition-all ${i === 2 ? 'ring-2 ring-accent ring-offset-2 ring-offset-dark' : ''}`} 
                          style={{ backgroundColor: color.value }}
                        />
                        <p className="text-[10px] font-black uppercase tracking-tighter opacity-40 text-center mb-1">{color.label}</p>
                        <p className="text-[10px] font-mono opacity-30 text-center">{color.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-white/80 leading-relaxed italic">
                      "{result.colorPalette.description}"
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

              {/* Empty State / Placeholder */}
              {!result && !loading && (
                <div className="text-center py-20 opacity-20">
                  <Zap size={48} className="mx-auto mb-4" />
                  <p className="font-bold uppercase tracking-widest">Waiting for your title...</p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="support"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              <div className="text-center space-y-4 max-w-2xl mx-auto">
                <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">
                  Support <span className="text-accent">ThumbForge AI</span>
                </h2>
                <div className="space-y-4 text-white/60 leading-relaxed">
                  <p className="text-lg text-white/80 font-medium">
                    ThumbForge AI is a small independent tool built to help creators quickly generate better thumbnail ideas.
                  </p>
                  <p>
                    If the tool helped you or saved you time, you can support its development. Your support helps cover AI costs and allows the project to keep improving.
                  </p>
                </div>
              </div>

              {/* Support Section Card */}
              <div className="max-w-2xl mx-auto">
                <div className="glass rounded-3xl p-8 neon-border relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                    <div className="w-full md:w-1/3">
                      <img 
                        src="https://ufvsgqkqlojmcwsvwvwa.supabase.co/storage/v1/object/sign/jp/WhatsApp%20Image%202026-03-16%20at%206.27.37%20PM.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNzgyYjhjMS1mODhlLTQ0YzAtOTRkZS1jYjQyMWYxMzE1NjEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJqcC9XaGF0c0FwcCBJbWFnZSAyMDI2LTAzLTE2IGF0IDYuMjcuMzcgUE0uanBlZyIsImlhdCI6MTc3MzY2NTk0NCwiZXhwIjo0NzAzMDU5MTg3MTA4OTk0NH0.J7h6X-uwJFSXYq5upgJbFNUDGuMxOxogy4IcxVefxSY" 
                        alt="Support QR" 
                        className="w-full rounded-2xl shadow-2xl border border-white/10 hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 space-y-4 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-2 text-accent">
                        <Heart size={20} fill="currentColor" className="animate-pulse" />
                        <h3 className="text-xl font-black uppercase italic tracking-tight">Support the Project</h3>
                      </div>
                      <div className="space-y-3">
                        <p className="text-white/80 leading-relaxed italic">
                          "If this tool helped you create better thumbnails, you can support its development."
                        </p>
                        <div className="flex flex-col gap-3 pt-4">
                          <div className="bg-white/5 rounded-xl p-3 border border-white/10 flex items-center justify-between group/upi">
                            <div className="flex flex-col">
                              <span className="text-[8px] font-black text-white/40 uppercase tracking-tighter">UPI Support</span>
                              <code className="text-xs text-accent font-mono">bipulkumarsiwan6262@okaxis</code>
                            </div>
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText('bipulkumarsiwan6262@okaxis');
                                setUpiCopied(true);
                                setTimeout(() => setUpiCopied(false), 2000);
                              }}
                              className="px-4 py-2 bg-accent/10 hover:bg-accent hover:text-dark text-accent text-xs font-black uppercase tracking-widest rounded-lg transition-all flex items-center gap-2"
                            >
                              {upiCopied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy UPI ID</>}
                            </button>
                          </div>
                          <p className="text-[10px] opacity-40 uppercase tracking-widest text-center md:text-left leading-relaxed">
                            Even a small contribution helps maintain the tool and add new features. Thank you for supporting the project.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-16 px-6 bg-black/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img 
                src="https://ufvsgqkqlojmcwsvwvwa.supabase.co/storage/v1/object/sign/jp/Pictures/WhatsApp%20Image%202026-03-16%20at%204.14.50%20PM.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNzgyYjhjMS1mODhlLTQ0YzAtOTRkZS1jYjQyMWYxMzE1NjEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJqcC9QaWN0dXJlcy9XaGF0c0FwcCBJbWFnZSAyMDI2LTAzLTE2IGF0IDQuMTQuNTAgUE0uanBlZyIsImlhdCI6MTc3MzY2MzQ2MiwiZXhwIjo1NjcyNzM4NjU5Nzg2Mn0.c6Gc6kPQdcOxX9CpQrhSxxgj8hv2wifC1Sfqfz2K1Yg" 
                alt="ThumbForge AI Logo" 
                className="w-8 h-8 object-cover rounded-lg neon-glow"
                referrerPolicy="no-referrer"
              />
              <span className="text-lg font-black uppercase tracking-tighter">ThumbForge AI</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-md">
              ThumbForge AI is a specialized creative intelligence platform designed for digital creators. 
              We leverage advanced neural models to transform raw video concepts into high-conversion 
              thumbnail strategies, optimizing for visual psychology and audience engagement metrics.
            </p>
          </div>
          <div className="flex flex-col md:items-end justify-between h-full gap-8">
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
              <button onClick={() => setActiveModal('privacy')} className="hover:text-accent transition-colors">Privacy Policy</button>
              <button onClick={() => setActiveModal('terms')} className="hover:text-accent transition-colors">Terms of Service</button>
              <button onClick={() => setActiveModal('cookies')} className="hover:text-accent transition-colors">Cookie Policy</button>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/20">
              © 2026 ThumbForge AI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      <LegalModal 
        isOpen={activeModal !== null}
        onClose={() => setActiveModal(null)}
        title={activeModal ? LEGAL_CONTENT[activeModal].title : ''}
        content={activeModal ? LEGAL_CONTENT[activeModal].content : ''}
      />
    </div>
  );
}
