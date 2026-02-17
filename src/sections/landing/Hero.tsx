import { useNavigate } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Globe, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VirtualCardComponent } from '@/components/cards/VirtualCardComponent';
import type { VirtualCard } from '@/types';

const demoCard: VirtualCard = {
  id: 'demo',
  userId: 'demo',
  cardNumber: '4532 1234 5678 9012',
  cvv: '123',
  expiryMonth: '12',
  expiryYear: '27',
  cardholderName: 'DEMO USER',
  status: 'active',
  balance: 500000,
  limit: 1000000,
  type: 'visa',
  color: 'emerald',
  createdAt: new Date().toISOString(),
};

export function Hero() {
  const navigate = useNavigate();

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-fintech" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm text-emerald-400 font-medium">Nouveau : Cartes Mastercard disponibles</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Votre carte bancaire{' '}
              <span className="text-gradient">virtuelle</span>{' '}
              en quelques clics
            </h1>
            
            <p className="text-lg text-slate-400 max-w-xl">
              Créez des cartes Visa et Mastercard instantanément. Rechargez par Mobile Money 
              et payez en ligne partout dans le monde. Simple, rapide et sécurisé.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => navigate('/register')}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8"
              >
                Créer ma carte
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/login')}
                className="border-slate-700 text-slate-300 hover:bg-slate-800"
              >
                J'ai déjà un compte
              </Button>
            </div>
            
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-slate-400">
                <Shield className="w-5 h-5 text-emerald-500" />
                <span className="text-sm">100% Sécurisé</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Zap className="w-5 h-5 text-amber-500" />
                <span className="text-sm">Instantané</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Globe className="w-5 h-5 text-blue-500" />
                <span className="text-sm">International</span>
              </div>
            </div>
          </div>
          
          {/* Right content - Card demo */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-emerald-500/30 rounded-full blur-3xl scale-150" />
              
              {/* Card */}
              <div className="relative animate-float">
                <VirtualCardComponent card={demoCard} />
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 px-4 py-2 rounded-lg bg-slate-800/90 backdrop-blur border border-slate-700 shadow-xl">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-500" />
                  <span className="text-sm text-white font-medium">Visa & Mastercard</span>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 px-4 py-2 rounded-lg bg-slate-800/90 backdrop-blur border border-slate-700 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1">
                    <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-xs text-white font-bold">O</div>
                    <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center text-xs text-white font-bold">M</div>
                    <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-xs text-white font-bold">W</div>
                  </div>
                  <span className="text-sm text-white font-medium">Mobile Money</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-10 border-t border-slate-800">
          {[
            { value: '50K+', label: 'Cartes créées' },
            { value: '10M+', label: 'XOF transactionnés' },
            { value: '15+', label: 'Pays africains' },
            { value: '99.9%', label: 'Uptime' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
