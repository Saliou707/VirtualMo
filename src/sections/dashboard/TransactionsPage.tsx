import { useState } from 'react';
import { Download, Search, ArrowDownLeft, ArrowUpRight, ShoppingCart, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTransactionsStore } from '@/store/transactionsStore';
import type { Transaction } from '@/types';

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
      return <ArrowDownLeft className={`${iconClass} text-slate-500`} />;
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
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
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

const getTypeLabel = (type: Transaction['type']) => {
  const types: Record<string, string> = {
    deposit: 'Recharge',
    withdrawal: 'Retrait',
    payment: 'Paiement',
    refund: 'Remboursement',
  };
  return types[type] || type;
};

export function TransactionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const { transactions } = useTransactionsStore();

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = 
      transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.merchant?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = filterType === 'all' || transaction.type === filterType;
    
    return matchesSearch && matchesType;
  });

  const totalIn = transactions
    .filter(t => (t.type === 'deposit' || t.type === 'refund') && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalOut = transactions
    .filter(t => (t.type === 'payment' || t.type === 'withdrawal') && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Transactions</h1>
        <p className="text-slate-400">Historique de toutes vos transactions</p>
      </div>

      {/* Summary cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <p className="text-sm text-slate-400">Entrées</p>
          <p className="text-2xl font-bold text-emerald-400">+{totalIn.toLocaleString()} XOF</p>
        </div>
        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <p className="text-sm text-slate-400">Sorties</p>
          <p className="text-2xl font-bold text-rose-400">-{totalOut.toLocaleString()} XOF</p>
        </div>
        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <p className="text-sm text-slate-400">Solde</p>
          <p className="text-2xl font-bold text-white">{(totalIn - totalOut).toLocaleString()} XOF</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <Input
            type="text"
            placeholder="Rechercher une transaction..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Tous les types</option>
            <option value="deposit">Recharges</option>
            <option value="payment">Paiements</option>
            <option value="withdrawal">Retraits</option>
            <option value="refund">Remboursements</option>
          </select>
          <Button
            variant="outline"
            className="border-slate-700 text-slate-300 hover:bg-slate-800"
          >
            <Download className="w-4 h-4 mr-2" />
            Exporter
          </Button>
        </div>
      </div>

      {/* Transactions list */}
      <div className="space-y-3">
        {filteredTransactions.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-slate-800/50 border border-slate-700/50">
            <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-500" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Aucune transaction trouvée</h3>
            <p className="text-slate-400">Modifiez vos filtres ou effectuez une nouvelle recherche</p>
          </div>
        ) : (
          filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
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
                <div className="flex items-center gap-2 justify-end mt-1">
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
                  <span className="text-xs text-slate-500">
                    {getTypeLabel(transaction.type)}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
