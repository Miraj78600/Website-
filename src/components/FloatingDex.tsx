import type { FC } from 'react';
import { useState } from 'react';
import { Activity, X, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingDex: FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Example pair address (SOL/USDC) - Replace with your token's pair address once live
  const pairAddress = "C9DEdbXARojRswn1MMfK9Ne2D9KyRw15G7VMSTvZpump"; 

  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="w-[300px] md:w-[400px] h-[500px] bg-dark border border-white/10 rounded-xl overflow-hidden shadow-2xl relative"
          >
            <div className="absolute top-0 left-0 right-0 bg-darker p-2 flex justify-between items-center border-b border-white/10">
              <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                <Activity size={14} /> Live Chart
              </span>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                <Minimize2 size={16} />
              </button>
            </div>
            <div id="dexscreener-embed" className="w-full h-full pt-8">
              <iframe 
                src={`https://dexscreener.com/solana/${pairAddress}?embed=1&theme=dark&trades=0&info=0`}
                className="w-full h-full border-0"
              ></iframe>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-darker border border-primary/50 text-primary p-3 rounded-full shadow-lg shadow-primary/20 flex items-center gap-2 hover:bg-dark transition-colors"
      >
        {isOpen ? <X size={24} /> : <Activity size={24} />}
        {!isOpen && <span className="font-bold text-sm">Watch Live Chat</span>}
      </motion.button>
    </div>
  );
};
