import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  ShieldCheck, 
  ShieldAlert, 
  ShieldQuestion, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  ExternalLink,
  ChevronRight,
  TrendingDown,
  Loader2,
  Trash2
} from 'lucide-react';
import { analyzeArticle, type AnalysisResult } from './services/geminiService';

export default function App() {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!content.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeArticle(content);
      setResult(analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An obscure error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setContent('');
    setResult(null);
    setError(null);
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'Trusted': return 'text-emerald-500';
      case 'Questionable': return 'text-amber-500';
      case 'Unreliable': return 'text-rose-500';
      default: return 'text-gray-500';
    }
  };

  const getVerdictIcon = (verdict: string) => {
    switch (verdict) {
      case 'Trusted': return <ShieldCheck className="w-8 h-8 text-emerald-500" />;
      case 'Questionable': return <ShieldQuestion className="w-8 h-8 text-amber-500" />;
      case 'Unreliable': return <ShieldAlert className="w-8 h-8 text-rose-500" />;
      default: return <Info className="w-8 h-8 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen mesh-gradient text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-white relative overflow-hidden">
      {/* Background decoration elements if desired, but mesh-gradient is fixed inset in CSS */}
      <div className="fixed inset-0 mesh-gradient -z-10" />

      {/* Header */}
      <header className="sticky top-0 z-50 px-6 py-6 border-b border-white/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 glass rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight leading-none">VerityAI</h1>
              <p className="text-[10px] text-indigo-300 uppercase tracking-[0.2em] mt-1 font-bold">Truth Detection Protocol</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="text-white border-b-2 border-indigo-500 pb-1">Detector</a>
            <a href="#" className="hover:text-white transition-colors">Database</a>
            <a href="#" className="hover:text-white transition-colors">API Docs</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Input */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <section className="mb-4">
              <h1 className="text-5xl font-extrabold tracking-tight mb-6 leading-tight text-white drop-shadow-sm">
                Analyze Truth. <br />
                <span className="text-indigo-400">Neutralize Bias.</span>
              </h1>
              <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
                Enter article text or social media transcripts below. Our neural engine evaluates patterns of deception, linguistic bias, and factual consistency in real-time.
              </p>
            </section>

            <div className="glass rounded-3xl p-6 flex flex-col gap-6 shadow-2xl relative">
              <div className="flex justify-between items-center px-2">
                <h2 className="text-lg text-slate-200 font-medium tracking-wide">Input Analysis Area</h2>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{content.length} characters</span>
              </div>
              
              <div className="relative group">
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Paste news article content, headlines, or transcripts here for deep linguistic analysis..."
                  className="w-full h-80 glass-dark rounded-2xl p-6 text-slate-300 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all resize-none leading-relaxed text-base"
                />
                <AnimatePresence>
                  {content && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={clear}
                      disabled={loading}
                      className="absolute bottom-4 right-4 p-2 text-slate-500 hover:text-rose-400 transition-colors bg-black/20 rounded-lg backdrop-blur-sm"
                      title="Clear content"
                    >
                      <Trash2 className="w-5 h-5" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleAnalyze}
                  disabled={loading || !content.trim()}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-indigo-900/40 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span className="uppercase tracking-widest text-sm">Processing Neural Nodes...</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="uppercase tracking-widest text-sm">Verify Authenticity</span>
                    </>
                  )}
                </button>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-start gap-3 text-rose-300 text-sm backdrop-blur-sm"
                >
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <p>{error}</p>
                </motion.div>
              )}
            </div>
          </div>

          {/* Right Column: Results */}
          <aside className="lg:col-span-4 flex flex-col gap-8">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  {/* Analysis Dashboard */}
                  <div className="glass rounded-3xl p-8 shadow-xl">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-slate-200 font-bold uppercase tracking-widest text-xs">Analysis Dashboard</h3>
                      <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter bg-white/5 border border-white/10 ${getVerdictColor(result.verdict)}`}>
                        {result.verdict}
                      </div>
                    </div>

                    <div className="flex items-center justify-center py-6 mb-8">
                      <div className="h-44 w-44 rounded-full accent-ring flex flex-col items-center justify-center text-white bg-white/5 backdrop-blur-lg">
                        <motion.span 
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="text-5xl font-black tracking-tighter"
                        >
                          {result.score}
                        </motion.span>
                        <span className="text-[9px] uppercase font-bold text-slate-400 tracking-[0.2em] mt-1">Confidence Score</span>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-500">
                          <span>Bias Assessment</span>
                          <span className="text-slate-300">{result.bias}</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-indigo-500" 
                            initial={{ width: 0 }}
                            animate={{ width: `${result.score}%` }} // Simplified visual representation
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-500">
                          <span>Clickbait Detection</span>
                          <span className={result.clickbait ? 'text-amber-400' : 'text-emerald-400'}>
                            {result.clickbait ? 'FLAGGED' : 'NEUTRAL'}
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className={`h-full ${result.clickbait ? 'bg-amber-400 w-full' : 'bg-emerald-400 w-0'}`} />
                        </div>
                      </div>

                      <div className="pt-6 border-t border-white/5">
                        <p className="text-sm italic leading-relaxed text-slate-300">
                          "{result.reasoning}"
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Fact Check Points */}
                  <div className="glass rounded-3xl p-8 shadow-xl">
                    <h3 className="text-slate-200 font-bold uppercase tracking-widest text-xs mb-6 underline decoration-indigo-500 underline-offset-8">Critical Citations</h3>
                    <div className="space-y-4">
                      {result.factCheckPoints.map((point, i) => (
                        <div key={i} className="p-3 glass-dark rounded-xl flex items-start gap-3 group hover:border-white/20 transition-all">
                          <div className="h-6 w-6 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-[10px] font-bold shrink-0">
                            {i + 1}
                          </div>
                          <span className="text-xs font-medium text-slate-300 leading-normal">{point}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 pt-6 border-t border-white/5">
                      <a 
                        href={`https://www.google.com/search?q=${encodeURIComponent(result.factCheckPoints[0] || 'fact check')}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-[10px] font-black uppercase tracking-widest text-indigo-400 flex items-center justify-center gap-2 hover:text-indigo-300 transition-colors"
                      >
                        Initiate External Validation
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass rounded-3xl p-12 text-center h-[500px] flex flex-col items-center justify-center relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-indigo-500/5 -z-0" />
                  <ShieldQuestion className="w-20 h-20 text-slate-700 mb-6 stroke-[1px] relative z-10" />
                  <h3 className="font-bold text-xl text-slate-300 mb-2 relative z-10">Awaiting Evidence</h3>
                  <p className="text-xs text-slate-500 uppercase tracking-widest max-w-[200px] leading-relaxed relative z-10">
                    Neural nodes are idle. Submit text to activate detector.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </aside>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center border-t border-white/5 gap-6">
        <div className="flex gap-8 text-[10px] text-slate-500 uppercase tracking-widest font-bold">
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-emerald-500 animate-pulse" />
            API Status: Online
          </span>
          <span>Model: Veritas-Flash v3.0</span>
        </div>
        <div className="text-[10px] text-slate-600 uppercase tracking-widest font-medium">
          &copy; 2026 VerityAI Neural Systems - For research purposes only
        </div>
      </footer>
    </div>
  );
}
