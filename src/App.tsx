import { WalletContextProvider } from './components/WalletContextProvider';
import { Navbar } from './components/Navbar';
import { PresaleCard } from './components/PresaleCard';
import { FloatingDex } from './components/FloatingDex';
import { motion } from 'framer-motion';

function App() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <WalletContextProvider>
      <div className="min-h-screen bg-darker text-white selection:bg-primary selection:text-black">
        <Navbar />
        
        <main className="container mx-auto px-4 py-12 flex flex-col md:flex-row items-center justify-center gap-12 relative z-10">
          
          {/* Left Text Content */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex-1 text-center md:text-left space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              The Next <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                1000x Gem
              </span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-lg mx-auto md:mx-0">
              Don't miss the presale of the most hyped meme coin on Solana. 
              Secure your bag before we launch on Raydium!
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <button className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors">
                Whitepaper
              </button>
              <a 
                href="https://t.me/solana_bot777" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-3 border border-white/20 hover:bg-white/5 rounded-lg font-bold transition-colors inline-block"
              >
                Join Telegram
              </a>
            </div>
            
            {/* Social Proof / Stats */}
            <div className="pt-8 grid grid-cols-3 gap-4 border-t border-white/10 mt-8">
              <div>
                <div className="text-2xl font-bold">10k+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Community</div>
              </div>
              <div>
                <div className="text-2xl font-bold">$450k</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Raised</div>
              </div>
              <div>
                <div className="text-2xl font-bold">10k+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Holders</div>
              </div>
            </div>
          </motion.div>

          {/* Right Presale Card */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex-1 flex justify-center w-full"
          >
            <PresaleCard />
          </motion.div>

        </main>

        <FloatingDex />

        {/* Footer */}
        <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/5 mt-auto">
          <p>© 2024 MemeCoin Project. To the Moon! 🚀</p>
        </footer>
      </div>
    </WalletContextProvider>
  );
}

export default App;