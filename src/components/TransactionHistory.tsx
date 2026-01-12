import type { FC } from 'react';
import { ExternalLink } from 'lucide-react';

interface Transaction {
  signature: string;
  amount: string;
  timestamp: number;
  status: 'success' | 'error';
}

interface TransactionHistoryProps {
  transactions: Transaction[];
}

export const TransactionHistory: FC<TransactionHistoryProps> = ({ transactions }) => {
  if (transactions.length === 0) return null;

  return (
    <div className="mt-6 border-t border-white/10 pt-4 w-full">
      <h3 className="text-sm font-bold text-gray-300 mb-3 uppercase tracking-wider">Your Recent Transactions</h3>
      <div className="space-y-2 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
        {transactions.map((tx) => (
          <div key={tx.signature} className="flex items-center justify-between p-2.5 bg-black/20 rounded-lg border border-white/5 hover:bg-black/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${tx.status === 'success' ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <div className="flex flex-col">
                <span className="text-xs font-medium text-white">Buy {tx.amount} SOL</span>
                <span className="text-[10px] text-gray-500">{new Date(tx.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>
            <a 
              href={`https://explorer.solana.com/tx/${tx.signature}?cluster=devnet`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:text-white transition-colors"
            >
              <ExternalLink size={14} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
