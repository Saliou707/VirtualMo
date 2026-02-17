import { 
  CreditCard, 
  Smartphone, 
  Shield, 
  Zap, 
  Globe, 
  Lock,
  Bell,
  Wallet
} from 'lucide-react';

const features = [
  {
    icon: CreditCard,
    title: 'Cartes Virtuelles Instantanées',
    description: 'Créez des cartes Visa et Mastercard en quelques secondes. Utilisez-les immédiatement pour vos achats en ligne.',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: Smartphone,
    title: 'Recharge Mobile Money',
    description: 'Rechargez vos cartes via Orange Money, MTN Mobile Money, Wave, M-Pesa et plus encore.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Shield,
    title: 'Sécurité Maximale',
    description: 'Vos fonds sont protégés par un chiffrement de niveau bancaire et une authentification à deux facteurs.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Zap,
    title: 'Transactions Instantanées',
    description: 'Vos recharges et paiements sont traités en temps réel, 24 heures sur 24, 7 jours sur 7.',
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: Globe,
    title: 'Acceptation Mondiale',
    description: 'Utilisez vos cartes sur tous les sites internationaux : Netflix, Amazon, Google, Facebook, etc.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Lock,
    title: 'Contrôle Total',
    description: 'Gelez, dégelez ou supprimez vos cartes en un clic. Définissez des limites de dépenses personnalisées.',
    color: 'from-rose-500 to-rose-600',
  },
  {
    icon: Bell,
    title: 'Notifications en Temps Réel',
    description: 'Recevez des alertes instantanées pour chaque transaction. Suivez vos dépenses en temps réel.',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: Wallet,
    title: 'Gestion Multi-Cartes',
    description: 'Créez et gérez plusieurs cartes virtuelles pour différents usages et budgets.',
    color: 'from-indigo-500 to-indigo-600',
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Tout ce dont vous avez besoin pour{' '}
            <span className="text-gradient">payer en ligne</span>
          </h2>
          <p className="text-lg text-slate-400">
            Une solution complète qui combine simplicité, sécurité et rapidité 
            pour tous vos paiements internationaux.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-emerald-500/30 hover:bg-slate-800 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
