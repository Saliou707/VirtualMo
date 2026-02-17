import { Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const plans = [
  {
    name: 'Starter',
    description: 'Parfait pour débuter',
    price: '0',
    period: '/mois',
    features: [
      { text: '1 carte virtuelle', included: true },
      { text: 'Plafond 200 000 XOF/mois', included: true },
      { text: 'Recharges Mobile Money', included: true },
      { text: 'Notifications en temps réel', included: true },
      { text: 'Support par email', included: true },
      { text: 'Cartes multiples', included: false },
      { text: 'Cashback', included: false },
      { text: 'Support prioritaire', included: false },
    ],
    cta: 'Commencer gratuitement',
    popular: false,
  },
  {
    name: 'Premium',
    description: 'Pour les utilisateurs réguliers',
    price: '5 000',
    period: '/mois',
    features: [
      { text: '5 cartes virtuelles', included: true },
      { text: 'Plafond 1 000 000 XOF/mois', included: true },
      { text: 'Recharges Mobile Money', included: true },
      { text: 'Notifications en temps réel', included: true },
      { text: 'Support par email & chat', included: true },
      { text: 'Cartes multiples', included: true },
      { text: '1% de cashback', included: true },
      { text: 'Support prioritaire', included: false },
    ],
    cta: 'Choisir Premium',
    popular: true,
  },
  {
    name: 'Business',
    description: 'Pour les professionnels',
    price: '15 000',
    period: '/mois',
    features: [
      { text: 'Cartes illimitées', included: true },
      { text: 'Plafond 5 000 000 XOF/mois', included: true },
      { text: 'Recharges Mobile Money', included: true },
      { text: 'Notifications en temps réel', included: true },
      { text: 'Support dédié 24/7', included: true },
      { text: 'Cartes multiples', included: true },
      { text: '2% de cashback', included: true },
      { text: 'API disponible', included: true },
    ],
    cta: 'Contacter les ventes',
    popular: false,
  },
];

export function Pricing() {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Des tarifs <span className="text-gradient">simples et transparents</span>
          </h2>
          <p className="text-lg text-slate-400">
            Choisissez le forfait qui correspond à vos besoins. Pas de frais cachés.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-6 ${
                plan.popular
                  ? 'bg-gradient-to-b from-emerald-500/20 to-slate-800/50 border-2 border-emerald-500/50'
                  : 'bg-slate-800/50 border border-slate-700/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-emerald-500 text-white text-sm font-medium rounded-full">
                    Le plus populaire
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-slate-400">{plan.description}</p>
              </div>

              <div className="text-center mb-6">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-slate-400">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3">
                    {feature.included ? (
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <Check className="w-3 h-3 text-emerald-500" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center">
                        <X className="w-3 h-3 text-slate-500" />
                      </div>
                    )}
                    <span className={feature.included ? 'text-slate-300' : 'text-slate-500'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => navigate('/register')}
                className={`w-full ${
                  plan.popular
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 text-sm">
            Tous les prix sont en XOF (Franc CFA).{' '}
            <a href="#" className="text-emerald-400 hover:underline">
              Voir tous les détails des tarifs
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
