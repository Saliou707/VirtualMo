import { Wallet, CreditCard, TrendingUp, ArrowUpRight } from 'lucide-react';
import { useCardsStore } from '@/store/cardsStore';
import { useTransactionsStore } from '@/store/transactionsStore';

export function StatsCards() {
  const { cards } = useCardsStore();
  const { transactions } = useTransactionsStore();

  const totalBalance = cards.reduce((sum, card) => sum + card.balance, 0);
  const activeCards = cards.filter(card => card.status === 'active').length;
  const totalTransactions = transactions.length;
  
  const monthlySpending = transactions
    .filter(t => t.type === 'payment' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const stats = [
    {
      title: 'Solde total',
      value: `${totalBalance.toLocaleString()} XOF`,
      icon: Wallet,
      color: 'from-emerald-500 to-emerald-600',
      trend: '+12.5%',
    },
    {
      title: 'Cartes actives',
      value: activeCards.toString(),
      icon: CreditCard,
      color: 'from-blue-500 to-blue-600',
      trend: null,
    },
    {
      title: 'Transactions',
      value: totalTransactions.toString(),
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600',
      trend: '+8.2%',
    },
    {
      title: 'Dépenses ce mois',
      value: `${monthlySpending.toLocaleString()} XOF`,
      icon: ArrowUpRight,
      color: 'from-amber-500 to-amber-600',
      trend: '-5.3%',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="relative overflow-hidden rounded-xl bg-slate-800/50 border border-slate-700/50 p-5 hover:border-slate-600 transition-all group"
        >
          {/* Background gradient */}
          <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:opacity-20 transition-opacity`} />
          
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              {stat.trend && (
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  stat.trend.startsWith('+') 
                    ? 'bg-emerald-500/20 text-emerald-400' 
                    : 'bg-rose-500/20 text-rose-400'
                }`}>
                  {stat.trend}
                </span>
              )}
            </div>
            
            <p className="text-slate-400 text-sm">{stat.title}</p>
            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
