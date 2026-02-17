import { UserPlus, CreditCard, Smartphone, ShoppingBag } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Créez votre compte',
    description: 'Inscrivez-vous en quelques minutes avec votre téléphone et une pièce d\'identité. Votre compte est vérifié instantanément.',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    number: '02',
    icon: CreditCard,
    title: 'Générez votre carte',
    description: 'Choisissez entre Visa ou Mastercard, personnalisez l\'apparence et votre carte virtuelle est prête immédiatement.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    number: '03',
    icon: Smartphone,
    title: 'Rechargez par Mobile Money',
    description: 'Utilisez Orange Money, MTN Mobile Money, Wave ou M-Pesa pour recharger votre carte en quelques secondes.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    number: '04',
    icon: ShoppingBag,
    title: 'Payez en ligne',
    description: 'Utilisez votre carte sur tous les sites internationaux. Vos paiements sont sécurisés et instantanés.',
    color: 'from-purple-500 to-purple-600',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative bg-slate-900/50">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Comment ça <span className="text-gradient">marche</span> ?
          </h2>
          <p className="text-lg text-slate-400">
            Quatre étapes simples pour commencer à utiliser vos cartes virtuelles
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-emerald-500/50 to-transparent" />
              )}
              
              <div className="relative">
                {/* Number badge */}
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                  <span className="text-xs font-bold text-emerald-500">{step.number}</span>
                </div>
                
                {/* Card */}
                <div className="pt-8 p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-emerald-500/30 transition-all group">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
