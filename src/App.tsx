import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Info, AlertTriangle } from 'lucide-react';
import EmergencyInput from './components/EmergencyInput';
import EmergencyResult from './components/EmergencyResult';
import { analyzeEmergency, EmergencyAnalysis } from './services/geminiService';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<EmergencyAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = async (text: string) => {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeEmergency(text);
      setAnalysis(result);
      // Small delay to allow animation to start before scrolling
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-red-500/30">
      {/* Background Accents */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-red-900/20 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-zinc-900/40 blur-[100px] rounded-full" />
      </div>

      <main className="relative z-10 container mx-auto px-4 pt-12 md:pt-20">
        {/* Hero Section */}
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-full text-red-500 text-sm font-bold mb-6"
          >
            <Shield className="w-4 h-4" />
            AI EMERGENCY COPILOT
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent"
          >
            Chaos to Clarity. <br />
            <span className="text-red-600">Action in Seconds.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Describe any emergency situation. Our AI instantly provides structured guidance, 
            life-saving steps, and emergency contacts.
          </motion.p>
        </div>

        {/* Input Section */}
        <div className="mb-12">
          <EmergencyInput onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-xl mx-auto mb-20 p-4 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl flex gap-3 items-start text-xs text-zinc-500"
        >
          <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <p>
            This AI assistant provides guidance based on general emergency protocols. 
            Always prioritize calling local emergency services (e.g., 911, 112, 108) 
            immediately in life-threatening situations.
          </p>
        </motion.div>

        {/* Results Section */}
        <div ref={resultRef} className="scroll-mt-8">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="max-w-3xl mx-auto p-6 bg-red-950/30 border border-red-900/50 rounded-3xl flex gap-4 items-center text-red-400"
              >
                <AlertTriangle className="w-6 h-6 flex-shrink-0" />
                <p className="font-medium">{error}</p>
              </motion.div>
            )}

            {analysis && (
              <EmergencyResult analysis={analysis} />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-zinc-900 text-center text-zinc-600 text-sm">
        <p>© 2026 Emergency Copilot • Built for Speed & Safety</p>
      </footer>
    </div>
  );
}
