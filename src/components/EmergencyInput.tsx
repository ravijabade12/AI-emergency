import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface EmergencyInputProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

export default function EmergencyInput({ onAnalyze, isLoading }: EmergencyInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onAnalyze(text);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-3xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="relative group">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Describe the emergency... (e.g., 'There's a bike accident, he's bleeding')"
          className="w-full min-h-[120px] p-6 pr-16 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all resize-none text-lg shadow-2xl backdrop-blur-sm"
          disabled={isLoading}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />
        <button
          type="submit"
          disabled={isLoading || !text.trim()}
          className="absolute right-4 bottom-4 p-3 bg-red-600 hover:bg-red-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white rounded-xl transition-all shadow-lg hover:scale-105 active:scale-95"
        >
          {isLoading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <Send className="w-6 h-6" />
          )}
        </button>
      </form>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['Bike accident', 'Chest pain', 'Kitchen fire', 'Fainting'].map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => setText(suggestion)}
            className="whitespace-now-nowrap px-3 py-1 text-xs font-medium bg-zinc-800/50 text-zinc-400 border border-zinc-700/50 rounded-full hover:bg-zinc-700 hover:text-zinc-200 transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
