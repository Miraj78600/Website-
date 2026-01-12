import type { FC } from 'react';
import { useState, useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { Loader2 } from 'lucide-react';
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

  const RATE = 10000; // 1 SOL = 10,000 MEME
  const HARD_CAP = 1000; // SOL
  const RAISED = 450; // Mock raised amount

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

      // ---------------------------------------------------------
      // REAL TRANSACTION LOGIC (Uncomment and set recipient)
      // ---------------------------------------------------------
      // const recipient = new PublicKey("YOUR_PRESALE_WALLET_ADDRESS");
      // const lamports = parseFloat(amount) * LAMPORTS_PER_SOL;
      
      // const transaction = new Transaction().add(
      //   SystemProgram.transfer({
      //     fromPubkey: publicKey,
      //     toPubkey: recipient,
      //     lamports,
      //   })
      // );
      
      // const signature = await sendTransaction(transaction, connection);
      // await connection.confirmTransaction(signature, 'processed');
      
      // Simulate delay for demo
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newTx: StoredTransaction = {
        signature: Math.random().toString(36).substring(7), // Mock signature
        amount: amount,
        timestamp: Date.now(),
        status: 'success'
      };

      const updatedTxs = [newTx, ...transactions];
      setTransactions(updatedTxs);
      localStorage.setItem('presale_transactions', JSON.stringify(updatedTxs));

      setStatus('success');
      setAmount('');
    } catch (error) {
      console.error(error);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const progressPercent = Math.min((RAISED / HARD_CAP) * 100, 100);

  return (
    <div className="w-full max-w-md bg-darker/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden flex flex-col">
      {/* Background decoration */}
      <div className="absolute top-[-50%] left-[-50%] w-full h-full bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="absolute top-4 right-4 z-10">
        <PriceTicker />
      </div>

      <h2 className="text-2xl font-bold text-center mb-2 mt-2">Presale Live 🔥</h2>
      <p className="text-gray-400 text-center text-sm mb-6">Join the revolution before it's too late!</p>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2 font-medium">
          <span className="text-primary">Raised: {RAISED} SOL</span>
          <span className="text-gray-400">Goal: {HARD_CAP} SOL</span>
        </div>
        <div className="relative h-5 bg-black/50 rounded-full overflow-hidden border border-white/5">
          <div 
            className="h-full bg-gradient-to-r from-primary to-secondary relative"
            style={{ width: `${progressPercent}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white drop-shadow-md">
            {progressPercent.toFixed(2)}%
          </div>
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
          <label className="block text-xs font-medium text-gray-400 mb-1 ml-1">You Receive (MEME)</label>
          <div className="w-full bg-black/20 border border-white/5 rounded-xl py-4 px-4 text-xl font-bold text-gray-300">
            {amount ? (parseFloat(amount) * RATE).toLocaleString() : '0'}
          </div>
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
