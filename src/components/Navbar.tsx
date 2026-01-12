import type { FC } from 'react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

const XIcon: FC<{ className?: string }> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const Navbar: FC = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-darker/80 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center font-bold text-xl">
          🚀
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          MemeCoin
        </span>
      </div>
      
      <div className="hidden md:flex items-center gap-6 text-gray-300 font-medium">
        <a href="#" className="hover:text-primary transition-colors">Home</a>
        <a href="#about" className="hover:text-primary transition-colors">About</a>
        <a href="#tokenomics" className="hover:text-primary transition-colors">Tokenomics</a>
        <a href="#roadmap" className="hover:text-primary transition-colors">Roadmap</a>
      </div>

      <div className="flex items-center gap-3">
        <a 
          href="https://x.com/MirajAli40348" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/5"
        >
          <XIcon className="w-5 h-5 text-white" />
        </a>
        <WalletMultiButton className="!bg-secondary hover:!bg-secondary/80 transition-colors !rounded-lg" />
      </div>
    </nav>
  );
};
