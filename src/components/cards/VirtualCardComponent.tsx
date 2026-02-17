import { useState } from 'react';
import { Eye, EyeOff, Copy, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { VirtualCard } from '@/types';

interface VirtualCardProps {
  card: VirtualCard;
  showDetails?: boolean;
  isMini?: boolean;
}

export function VirtualCardComponent({ card, showDetails = false, isMini = false }: VirtualCardProps) {
  const [showCardDetails, setShowCardDetails] = useState(showDetails);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text.replace(/\s/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const cardColors: Record<string, string> = {
    emerald: 'from-emerald-500 to-emerald-700',
    gold: 'from-amber-400 to-amber-600',
    sapphire: 'from-blue-500 to-blue-700',
    ruby: 'from-rose-500 to-rose-700',
    amethyst: 'from-purple-500 to-purple-700',
    midnight: 'from-slate-700 to-slate-900',
  };

  const gradientClass = cardColors[card.color] || cardColors.emerald;

  if (isMini) {
    return (
      <div className={`relative w-full h-32 rounded-xl bg-gradient-to-br ${gradientClass} p-4 overflow-hidden shadow-lg`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <CreditCard className="w-6 h-6 text-white/80" />
            <span className="text-white/80 text-xs font-medium uppercase">{card.type}</span>
          </div>
          <div>
            <p className="text-white/60 text-xs">Balance</p>
            <p className="text-white font-bold text-lg">
              {card.balance.toLocaleString()} <span className="text-sm">XOF</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flip-card w-full max-w-md mx-auto" style={{ perspective: '1000px' }}>
      <div 
        className={`flip-card-inner relative w-full aspect-[1.586] transition-transform duration-600 ${showCardDetails ? '' : ''}`}
        style={{ 
          transformStyle: 'preserve-3d',
          transform: showCardDetails ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* Front of card */}
        <div 
          className={`absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br ${gradientClass} p-6 overflow-hidden shadow-2xl`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full translate-y-1/3 -translate-x-1/4" />
          
          {/* Card content */}
          <div className="relative z-10 flex flex-col justify-between h-full">
            {/* Header */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <div className="w-10 h-7 bg-yellow-400/90 rounded-md flex items-center justify-center">
                  <div className="w-6 h-4 border-2 border-yellow-600/50 rounded-sm" />
                </div>
              </div>
              <span className="text-white/90 font-bold text-lg tracking-wider uppercase italic">
                {card.type}
              </span>
            </div>

            {/* Card number */}
            <div className="space-y-1">
              <p className="text-white/60 text-xs uppercase tracking-wider">Card Number</p>
              <div className="flex items-center gap-3">
                <p className="text-white text-xl font-mono tracking-widest">
                  {showCardDetails ? card.cardNumber : '•••• •••• •••• ' + card.cardNumber.slice(-4)}
                </p>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-white/60 hover:text-white hover:bg-white/10"
                  onClick={() => setShowCardDetails(!showCardDetails)}
                >
                  {showCardDetails ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-end">
              <div>
                <p className="text-white/60 text-xs uppercase tracking-wider">Card Holder</p>
                <p className="text-white font-medium tracking-wider">{card.cardholderName}</p>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-xs uppercase tracking-wider">Expires</p>
                <p className="text-white font-medium">{card.expiryMonth}/{card.expiryYear}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div 
          className={`absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br ${gradientClass} overflow-hidden shadow-2xl`}
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full translate-y-1/3 -translate-x-1/4" />

          {/* Magnetic strip */}
          <div className="w-full h-12 bg-black/80 mt-6" />

          {/* Signature panel */}
          <div className="px-6 mt-4">
            <div className="bg-white/90 rounded-sm p-3 flex justify-between items-center">
              <div className="flex-1">
                <p className="text-gray-800 font-cursive text-lg italic">{card.cardholderName}</p>
              </div>
              <div className="bg-white px-2 py-1 rounded">
                <p className="text-gray-900 font-bold text-sm">CVV: {card.cvv}</p>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="px-6 mt-4">
            <p className="text-white/70 text-xs text-center">
              This card is property of VirtualCard Africa. If found, please return to nearest branch.
            </p>
          </div>

          {/* Copy button */}
          <div className="absolute bottom-4 right-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-white/80 hover:text-white hover:bg-white/10"
              onClick={() => handleCopy(card.cardNumber)}
            >
              <Copy className="w-4 h-4 mr-2" />
              {copied ? 'Copied!' : 'Copy Number'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
