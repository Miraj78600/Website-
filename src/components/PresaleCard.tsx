import type { FC } from 'react';
import { useState, useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { Loader2, TrendingUp } from 'lucide-react';
import { TransactionHistory } from './TransactionHistory';
import { PriceTicker } from './PriceTicker';

interface StoredTransaction {
  signature: string;
  amount: string;
  timestamp: number;
  status: 'success' | 'error';
}

export const PresaleCard: FC = () => {
  const { publicKey } = useWallet();
  const [amount, setAmount] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [transactions, setTransactions] = useState<StoredTransaction[]>([]);

  // Bonding Curve Config
  const TARGET_PRICE_USD = 0.005;
  const START_PRICE_USD = 0.001;
  const SOL_PRICE_USD = 150; // Mock fixed SOL price for calculation

  // State for dynamic values
  const [raisedSol, setRaisedSol] = useState(450); // Initial mock raised
  const [currentPrice, setCurrentPrice] = useState(START_PRICE_USD);

  // Update price based on raised amount (Simulated Bonding Curve)
  useEffect(() => {
    // Simple linear curve: Price increases as raised amount increases
    const price = START_PRICE_USD + (raisedSol * 0.000005);
    setCurrentPrice(Math.min(price, TARGET_PRICE_USD));
  }, [raisedSol]);

  useEffect(() => {
    const stored = localStorage.getItem('presale_transactions');
    if (stored) {
      setTransactions(JSON.parse(stored));
    }
  }, []);

  const handleBuy = async () => {
    if (!publicKey || !amount) return;

    try {
      setLoading(true);
      setStatus('idle');
      
      // Simulate delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newTx: StoredTransaction = {
        signature: Math.random().toString(36).substring(7),
        amount: amount,
        timestamp: Date.now(),
        status: 'success'
      };

      const updatedTxs = [newTx, ...transactions];
      setTransactions(updatedTxs);
      localStorage.setItem('presale_transactions', JSON.stringify(updatedTxs));

      // Simulate bonding curve movement
      setRaisedSol(prev => prev + parseFloat(amount));

      setStatus('success');
      setAmount('');
    } catch (error) {
      console.error(error);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const progressPercent = Math.min((currentPrice / TARGET_PRICE_USD) * 100, 100);
  const tokensPerSol = SOL_PRICE_USD / currentPrice;

  return (
    <div className="w-full max-w-md bg-darker/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden flex flex-col">
      {/* Background decoration */}
      <div className="absolute top-[-50%] left-[-50%] w-full h-full bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="absolute top-4 right-4 z-10">
        <PriceTicker />
      </div>

      <h2 className="text-2xl font-bold text-center mb-2 mt-2">Presale Live 🔥</h2>
      <p className="text-gray-400 text-center text-sm mb-6">Bonding Curve Progress</p>

      {/* Bonding Curve Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2 font-medium">
          <span className="text-primary flex items-center gap-1">
             <TrendingUp size={14} /> Current: ${currentPrice.toFixed(4)}
          </span>
          <span className="text-gray-400">Target: ${TARGET_PRICE_USD}</span>
        </div>
        <div className="relative h-6 bg-black/50 rounded-full overflow-hidden border border-white/5">
          <div 
            className="h-full bg-gradient-to-r from-primary to-secondary relative transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white drop-shadow-md z-10">
            {progressPercent.toFixed(2)}% to Launch
          </div>
        </div>
        <div className="text-center mt-2 text-xs text-gray-500">
          Total Raised: {raisedSol.toFixed(2)} SOL
        </div>
      </div>

      {/* Input */}
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1 ml-1">Amount (SOL)</label>
          <div className="relative">
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.0" 
              className="w-full bg-black/40 border border-white/10 rounded-xl py-4 px-4 text-xl font-bold focus:outline-none focus:border-primary/50 transition-colors"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <img src="https://cryptologos.cc/logos/solana-sol-logo.png" alt="SOL" className="w-6 h-6" />
              <span className="font-bold">SOL</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
            <span className="text-gray-500">⬇️</span>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1 ml-1">You Receive (MEME) ~</label>
          <div className="w-full bg-black/20 border border-white/5 rounded-xl py-4 px-4 text-xl font-bold text-gray-300">
            {amount ? (parseFloat(amount) * tokensPerSol).toLocaleString(undefined, { maximumFractionDigits: 0 }) : '0'}
          </div>
          <div className="text-[10px] text-gray-500 text-right mt-1">1 SOL ≈ {tokensPerSol.toFixed(0)} MEME</div>
        </div>

        {publicKey ? (
          <button 
            onClick={handleBuy}
            disabled={loading || !amount}
            className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : 'BUY TOKENS'}
          </button>
        ) : (
          <div className="text-center p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-500 text-sm font-medium">
            Please connect your wallet to buy
          </div>
        )}

        {status === 'success' && (
          <div className="text-green-400 text-center text-sm font-bold animate-bounce">
            🎉 Purchase Successful! Welcome to the moon!
          </div>
        )}
        {status === 'error' && (
          <div className="text-red-400 text-center text-sm font-bold">
            Transaction Failed. Please try again.
          </div>
        )}
      </div>

      <TransactionHistory transactions={transactions} />
    </div>
  );
};
