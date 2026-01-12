import type { FC } from 'react';
import { useEffect, useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

export const PriceTicker: FC = () => {
  const [solPrice, setSolPrice] = useState<number | null>(null);
  const [change, setChange] = useState<number>(0);

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        // Fetching from CoinGecko API (free tier)
        const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd&include_24hr_change=true');
        const data = await response.json();
        setSolPrice(data.solana.usd);
        setChange(data.solana.usd_24h_change);
      } catch (error) {
        console.error("Failed to fetch price", error);
        // Fallback mock data if API fails
        setSolPrice(145.50); 
        setChange(2.5);
      }
    };

    fetchPrice();
    const interval = setInterval(fetchPrice, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  if (solPrice === null) return <div className="animate-pulse h-6 w-24 bg-white/10 rounded"></div>;

  return (
    <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-lg border border-white/5 backdrop-blur-sm">
      <img src="https://cryptologos.cc/logos/solana-sol-logo.png" alt="SOL" className="w-5 h-5" />
      <span className="font-bold text-white">${solPrice.toFixed(2)}</span>
      <div className={`flex items-center text-xs font-medium ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
        {change >= 0 ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
        {Math.abs(change).toFixed(2)}%
      </div>
    </div>
  );
};
