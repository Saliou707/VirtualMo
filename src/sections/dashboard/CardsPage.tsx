import { useState } from 'react';
import { Plus, ArrowDownLeft, Snowflake, Trash2, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VirtualCardComponent } from '@/components/cards/VirtualCardComponent';
import { GenerateCardModal } from '@/components/cards/GenerateCardModal';
import { MobileMoneyRecharge } from '@/components/payments/MobileMoneyRecharge';
import { useCardsStore } from '@/store/cardsStore';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function CardsPage() {
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [isRechargeModalOpen, setIsRechargeModalOpen] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState('');
  const [cardToDelete, setCardToDelete] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState<Record<string, boolean>>({});
  
  const { cards, freezeCard, unfreezeCard, deleteCard } = useCardsStore();

  const handleRecharge = (cardId: string) => {
    setSelectedCardId(cardId);
    setIsRechargeModalOpen(true);
  };

  const handleFreeze = (cardId: string, currentStatus: string) => {
    if (currentStatus === 'active') {
      freezeCard(cardId);
      toast.success('Carte gelée avec succès');
    } else {
      unfreezeCard(cardId);
      toast.success('Carte dégelée avec succès');
    }
  };

  const handleDelete = (cardId: string) => {
    deleteCard(cardId);
    setCardToDelete(null);
    toast.success('Carte supprimée avec succès');
  };

  const toggleShowDetails = (cardId: string) => {
    setShowDetails(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Mes cartes</h1>
          <p className="text-slate-400">Gérez vos cartes virtuelles</p>
        </div>
        <Button
          onClick={() => setIsGenerateModalOpen(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouvelle carte
        </Button>
      </div>

      {/* Cards grid */}
      {cards.length === 0 ? (
        <div className="p-12 rounded-2xl bg-slate-800/50 border border-slate-700/50 text-center">
          <div className="w-20 h-20 rounded-full bg-slate-700 flex items-center justify-center mx-auto mb-6">
            <Plus className="w-10 h-10 text-slate-500" />
          </div>
          <h3 className="text-xl font-medium text-white mb-2">Aucune carte</h3>
          <p className="text-slate-400 mb-6 max-w-md mx-auto">
            Créez votre première carte virtuelle pour commencer à payer en ligne 
            sur tous les sites internationaux
          </p>
          <Button
            onClick={() => setIsGenerateModalOpen(true)}
            className="bg-emerald-500 hover:bg-emerald-600 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Créer ma première carte
          </Button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <div 
              key={card.id} 
              className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 space-y-6"
            >
              {/* Card display */}
              <div className="relative">
                <VirtualCardComponent 
                  card={card} 
                  showDetails={showDetails[card.id]} 
                />
                <button
                  onClick={() => toggleShowDetails(card.id)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-black/30 text-white/80 hover:bg-black/50 transition-colors"
                >
                  {showDetails[card.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Card info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-slate-700/50">
                  <p className="text-xs text-slate-400">Solde actuel</p>
                  <p className="text-lg font-semibold text-white">{card.balance.toLocaleString()} XOF</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-700/50">
                  <p className="text-xs text-slate-400">Plafond</p>
                  <p className="text-lg font-semibold text-white">{card.limit.toLocaleString()} XOF</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  onClick={() => handleRecharge(card.id)}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white"
                >
                  <ArrowDownLeft className="w-4 h-4 mr-1" />
                  Recharger
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleFreeze(card.id, card.status)}
                  className={`border-slate-700 ${
                    card.status === 'active' 
                      ? 'text-amber-400 hover:text-amber-300 hover:bg-amber-500/10' 
                      : 'text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10'
                  }`}
                >
                  <Snowflake className="w-4 h-4 mr-1" />
                  {card.status === 'active' ? 'Geler' : 'Dégeler'}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setCardToDelete(card.id)}
                  className="border-slate-700 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              {/* Status badge */}
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  card.status === 'active' 
                    ? 'bg-emerald-500/20 text-emerald-400' 
                    : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {card.status === 'active' ? '✓ Carte active' : '⏸ Carte gelée'}
                </span>
                <span className="text-xs text-slate-500">
                  Créée le {new Date(card.createdAt).toLocaleDateString('fr-FR')}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Generate Modal */}
      <GenerateCardModal 
        isOpen={isGenerateModalOpen} 
        onClose={() => setIsGenerateModalOpen(false)} 
      />

      {/* Recharge Modal */}
      <MobileMoneyRecharge
        isOpen={isRechargeModalOpen}
        onClose={() => setIsRechargeModalOpen(false)}
        cardId={selectedCardId}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!cardToDelete} onOpenChange={() => setCardToDelete(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl">Supprimer cette carte ?</DialogTitle>
            <DialogDescription className="text-slate-400">
              Cette action est irréversible. Le solde de la carte sera transféré sur votre compte.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-3">
            <Button
              variant="outline"
              onClick={() => setCardToDelete(null)}
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              Annuler
            </Button>
            <Button
              onClick={() => cardToDelete && handleDelete(cardToDelete)}
              className="bg-rose-500 hover:bg-rose-600 text-white"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
