import { useState } from 'react';
import { Loader2, Smartphone } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCardsStore } from '@/store/cardsStore';
import { useTransactionsStore } from '@/store/transactionsStore';
import { toast } from 'sonner';

interface MobileMoneyRechargeProps {
  isOpen: boolean;
  onClose: () => void;
  cardId: string;
}

const providers = [
  { 
    id: 'orange_money', 
    name: 'Orange Money', 
    color: 'from-orange-500 to-orange-600',
    logo: 'OM',
    textColor: 'text-orange-500'
  },
  { 
    id: 'mtn_money', 
    name: 'MTN Mobile Money', 
    color: 'from-yellow-500 to-yellow-600',
    logo: 'MTN',
    textColor: 'text-yellow-500'
  },
  { 
    id: 'wave', 
    name: 'Wave', 
    color: 'from-blue-500 to-cyan-500',
    logo: 'W',
    textColor: 'text-blue-500'
  },
  { 
    id: 'mpesa', 
    name: 'M-Pesa', 
    color: 'from-green-500 to-emerald-600',
    logo: 'M',
    textColor: 'text-green-500'
  },
];

export function MobileMoneyRecharge({ isOpen, onClose, cardId }: MobileMoneyRechargeProps) {
  const [selectedProvider, setSelectedProvider] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState<'provider' | 'details' | 'confirm'>('provider');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const { rechargeCard } = useCardsStore();
  const { addTransaction } = useTransactionsStore();

  const handleProviderSelect = (providerId: string) => {
    setSelectedProvider(providerId);
    setStep('details');
  };

  const handleSubmit = async () => {
    if (!amount || parseInt(amount) < 1000) {
      toast.error('Le montant minimum est de 1 000 XOF');
      return;
    }

    setIsProcessing(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000));
    
    const provider = providers.find(p => p.id === selectedProvider);
    
    rechargeCard(cardId, parseInt(amount));
    addTransaction({
      userId: '1',
      cardId,
      type: 'deposit',
      amount: parseInt(amount),
      currency: 'XOF',
      status: 'completed',
      description: `Recharge via ${provider?.name}`,
      paymentMethod: selectedProvider as any,
    });
    
    toast.success(`Recharge de ${amount} XOF effectuée avec succès !`);
    setIsProcessing(false);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setSelectedProvider('');
    setPhoneNumber('');
    setAmount('');
    setStep('provider');
  };

  const provider = providers.find(p => p.id === selectedProvider);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-slate-900 border-slate-800 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gradient">
            Recharger ma carte
          </DialogTitle>
        </DialogHeader>

        {step === 'provider' && (
          <div className="space-y-4 py-4">
            <p className="text-slate-400 text-sm">Choisissez votre opérateur Mobile Money</p>
            <div className="grid grid-cols-2 gap-3">
              {providers.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleProviderSelect(p.id)}
                  className="p-4 rounded-xl border-2 border-slate-700 bg-slate-800/50 hover:border-emerald-500/50 hover:bg-slate-800 transition-all group"
                >
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${p.color} flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform`}>
                    <span className="text-white font-bold text-lg">{p.logo}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-300">{p.name}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'details' && provider && (
          <div className="space-y-6 py-4">
            <button
              onClick={() => setStep('provider')}
              className="text-sm text-slate-400 hover:text-white flex items-center gap-2"
            >
              ← Retour
            </button>

            <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg">
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${provider.color} flex items-center justify-center`}>
                <span className="text-white font-bold">{provider.logo}</span>
              </div>
              <span className="font-medium">{provider.name}</span>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-slate-300">Numéro de téléphone</Label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <Input
                    type="tel"
                    placeholder="07 XX XX XX XX"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">Montant (XOF)</Label>
                <Input
                  type="number"
                  placeholder="10 000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="1000"
                  className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                />
                <p className="text-xs text-slate-500">Minimum : 1 000 XOF • Maximum : 500 000 XOF</p>
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={!phoneNumber || !amount || isProcessing}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Traitement...
                </>
              ) : (
                'Continuer'
              )}
            </Button>
          </div>
        )}

        {isProcessing && (
          <div className="py-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
              <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Validation en cours</h3>
            <p className="text-slate-400 text-sm">
              Veuillez valider la transaction sur votre téléphone {provider?.name}
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
