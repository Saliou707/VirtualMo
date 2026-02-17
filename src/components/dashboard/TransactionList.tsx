import { ArrowDownLeft, ArrowUpRight, ShoppingCart, RefreshCw, Wallet } from 'lucide-react';
import type { Transaction } from '@/types';

interface TransactionListProps {
  transactions: Transaction[];
  showAll?: boolean;
}

const getTransactionIcon = (type: Transaction['type']) => {
  const iconClass = "w-5 h-5";
  
  switch (type) {
    case 'deposit':
      return <ArrowDownLeft className={`${iconClass} text-emerald-500`} />;
    case 'withdrawal':
      return <ArrowUpRight className={`${iconClass} text-rose-500`} />;
    case 'payment':
      return <ShoppingCart className={`${iconClass} text-amber-500`} />;
    case 'refund':
      return <RefreshCw className={`${iconClass} text-blue-500`} />;
    default:
      return <Wallet className={`${iconClass} text-slate-500`} />;
  }
};

const getTransactionColor = (type: Transaction['type']) => {
  switch (type) {
    case 'deposit':
    case 'refund':
      return 'text-emerald-400';
    case 'withdrawal':
    case 'payment':
      return 'text-rose-400';
    default:
      return 'text-slate-400';
  }
};

const getTransactionSign = (type: Transaction['type']) => {
  switch (type) {
    case 'deposit':
    case 'refund':
      return '+';
    case 'withdrawal':
    case 'payment':
      return '-';
    default:
      return '';
  }
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
  
  if (diffInHours < 24) {
    if (diffInHours < 1) {
      return 'Il y a quelques minutes';
    }
    return `Il y a ${Math.floor(diffInHours)}h`;
  }
  
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
  });
};

const getPaymentMethodLabel = (method?: string) => {
  const methods: Record<string, string> = {
    orange_money: 'Orange Money',
    mtn_money: 'MTN Mobile Money',
    wave: 'Wave',
    mpesa: 'M-Pesa',
    card: 'Carte',
  };
  return method ? methods[method] || method : '';
};

export function TransactionList({ transactions, showAll = false }: TransactionListProps) {
  const displayTransactions = showAll ? transactions : transactions.slice(0, 5);

  if (transactions.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4">
          <Wallet className="w-8 h-8 text-slate-500" />
        </div>
        <p className="text-slate-400">Aucune transaction</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {displayTransactions.map((transaction) => (
        <div
          key={transaction.id}
          className="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors group"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              {getTransactionIcon(transaction.type)}
            </div>
            <div>
              <p className="font-medium text-white">{transaction.description}</p>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <span>{formatDate(transaction.createdAt)}</span>
                {transaction.paymentMethod && (
                  <>
                    <span>•</span>
                    <span>{getPaymentMethodLabel(transaction.paymentMethod)}</span>
                  </>
                )}
                {transaction.merchant && (
                  <>
                    <span>•</span>
                    <span>{transaction.merchant}</span>
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className={`font-semibold ${getTransactionColor(transaction.type)}`}>
              {getTransactionSign(transaction.type)}{transaction.amount.toLocaleString()} {transaction.currency}
            </p>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              transaction.status === 'completed' 
                ? 'bg-emerald-500/20 text-emerald-400' 
                : transaction.status === 'pending'
                ? 'bg-amber-500/20 text-amber-400'
                : 'bg-rose-500/20 text-rose-400'
            }`}>
              {transaction.status === 'completed' ? 'Complété' : 
               transaction.status === 'pending' ? 'En cours' : 'Échoué'}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
