import { useState } from 'react';
import { CreditCard, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useCardsStore } from '@/store/cardsStore';
import { toast } from 'sonner';

interface GenerateCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const cardColors = [
  { id: 'emerald', name: 'Emerald', class: 'from-emerald-500 to-emerald-700' },
  { id: 'gold', name: 'Gold', class: 'from-amber-400 to-amber-600' },
  { id: 'sapphire', name: 'Sapphire', class: 'from-blue-500 to-blue-700' },
  { id: 'ruby', name: 'Ruby', class: 'from-rose-500 to-rose-700' },
  { id: 'amethyst', name: 'Amethyst', class: 'from-purple-500 to-purple-700' },
  { id: 'midnight', name: 'Midnight', class: 'from-slate-700 to-slate-900' },
];

export function GenerateCardModal({ isOpen, onClose }: GenerateCardModalProps) {
  const [selectedType, setSelectedType] = useState<'visa' | 'mastercard'>('visa');
  const [selectedColor, setSelectedColor] = useState('emerald');
  const { generateCard, isLoading } = useCardsStore();

  const handleGenerate = async () => {
    try {
      await generateCard(selectedType, selectedColor);
      toast.success('Carte virtuelle créée avec succès !');
      onClose();
    } catch (error) {
      toast.error('Erreur lors de la création de la carte');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-slate-900 border-slate-800 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gradient">
            Nouvelle Carte Virtuelle
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Card Type Selection */}
          <div className="space-y-3">
            <Label className="text-slate-300">Type de carte</Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSelectedType('visa')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedType === 'visa'
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <CreditCard className="w-8 h-8" />
                  <span className="font-medium">Visa</span>
                </div>
              </button>
              <button
                onClick={() => setSelectedType('mastercard')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedType === 'mastercard'
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="w-5 h-5 rounded-full bg-red-500/80" />
                    <div className="w-5 h-5 rounded-full bg-yellow-500/80" />
                  </div>
                  <span className="font-medium">Mastercard</span>
                </div>
              </button>
            </div>
          </div>

          {/* Color Selection */}
          <div className="space-y-3">
            <Label className="text-slate-300">Couleur de la carte</Label>
            <div className="grid grid-cols-3 gap-3">
              {cardColors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color.id)}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    selectedColor === color.id
                      ? 'border-white bg-slate-800'
                      : 'border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className={`w-full h-8 rounded-lg bg-gradient-to-r ${color.class} mb-2`} />
                  <span className="text-sm text-slate-300">{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-3">
            <Label className="text-slate-300">Aperçu</Label>
            <div className={`w-full aspect-[1.586] rounded-xl bg-gradient-to-br ${
              cardColors.find(c => c.id === selectedColor)?.class
            } p-4 overflow-hidden relative`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3" />
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex justify-between items-start">
                  <CreditCard className="w-8 h-8 text-white/80" />
                  <span className="text-white/80 font-bold uppercase italic">{selectedType}</span>
                </div>
                <div>
                  <p className="text-white/60 text-xs">•••• •••• •••• ••••</p>
                  <p className="text-white font-mono tracking-widest mt-1">•••• •••• •••• ••••</p>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80 text-sm">VOTRE NOM</span>
                  <span className="text-white/80 text-sm">MM/YY</span>
                </div>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="bg-slate-800/50 rounded-lg p-4 text-sm text-slate-400">
            <p>💡 <span className="text-slate-300">Frais de création :</span> 1 000 XOF</p>
            <p className="mt-1">💳 <span className="text-slate-300">Plafond :</span> 500 000 XOF</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
          >
            Annuler
          </Button>
          <Button
            onClick={handleGenerate}
            disabled={isLoading}
            className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Création...
              </>
            ) : (
              'Créer la carte'
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
