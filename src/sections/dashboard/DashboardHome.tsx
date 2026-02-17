import { useState } from 'react';
import { Plus, ArrowUpRight, ArrowDownLeft, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { VirtualCardComponent } from '@/components/cards/VirtualCardComponent';
import { GenerateCardModal } from '@/components/cards/GenerateCardModal';
import { MobileMoneyRecharge } from '@/components/payments/MobileMoneyRecharge';
import { useCardsStore } from '@/store/cardsStore';
import { useTransactionsStore } from '@/store/transactionsStore';

export function DashboardHome() {
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [isRechargeModalOpen, setIsRechargeModalOpen] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState('');
  
  const { cards } = useCardsStore();
  const { transactions } = useTransactionsStore();

  const handleRecharge = (cardId: string) => {
    setSelectedCardId(cardId);
    setIsRechargeModalOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Tableau de bord</h1>
          <p className="text-slate-400">Bienvenue sur votre espace VirtualCard Africa</p>
        </div>
        <Button
          onClick={() => setIsGenerateModalOpen(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouvelle carte
        </Button>
      </div>

      {/* Stats */}
      <StatsCards />

      {/* Main content grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cards section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Mes cartes</h2>
            <a href="/dashboard/cards" className="text-sm text-emerald-400 hover:text-emerald-300">
              Voir tout →
            </a>
          </div>

          {cards.length === 0 ? (
            <div className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700/50 text-center">
              <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-slate-500" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Aucune carte</h3>
              <p className="text-slate-400 text-sm mb-4">
                Créez votre première carte virtuelle pour commencer à payer en ligne
              </p>
              <Button
                onClick={() => setIsGenerateModalOpen(true)}
                className="bg-emerald-500 hover:bg-emerald-600 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Créer une carte
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {cards.slice(0, 2).map((card) => (
                <div key={card.id} className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="md:w-1/2">
                      <VirtualCardComponent card={card} isMini />
                    </div>
                    <div className="md:w-1/2 flex flex-col justify-center space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-sm">Solde</span>
                        <span className="text-white font-semibold">{card.balance.toLocaleString()} XOF</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-sm">Plafond</span>
                        <span className="text-white font-semibold">{card.limit.toLocaleString()} XOF</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-sm">Statut</span>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          card.status === 'active' 
                            ? 'bg-emerald-500/20 text-emerald-400' 
                            : 'bg-rose-500/20 text-rose-400'
                        }`}>
                          {card.status === 'active' ? 'Active' : 'Gelée'}
                        </span>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRecharge(card.id)}
                          className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-700"
                        >
                          <ArrowDownLeft className="w-4 h-4 mr-1" />
                          Recharger
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-700"
                        >
                          <ArrowUpRight className="w-4 h-4 mr-1" />
                          Détails
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Transactions section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Transactions récentes</h2>
            <a href="/dashboard/transactions" className="text-sm text-emerald-400 hover:text-emerald-300">
              Voir tout →
            </a>
          </div>
          
          <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50">
            <TransactionList transactions={transactions} />
          </div>
        </div>
      </div>

      {/* Modals */}
      <GenerateCardModal 
        isOpen={isGenerateModalOpen} 
        onClose={() => setIsGenerateModalOpen(false)} 
      />
      
      <MobileMoneyRecharge
        isOpen={isRechargeModalOpen}
        onClose={() => setIsRechargeModalOpen(false)}
        cardId={selectedCardId}
      />
    </div>
  );
}
