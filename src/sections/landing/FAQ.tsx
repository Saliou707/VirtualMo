import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Qu\'est-ce qu\'une carte virtuelle ?',
    answer: 'Une carte virtuelle est une carte de paiement numérique qui fonctionne comme une carte physique mais sans support matériel. Elle possède un numéro de carte, une date d\'expiration et un CVV que vous pouvez utiliser pour payer en ligne sur tous les sites acceptant Visa ou Mastercard.',
  },
  {
    question: 'Comment recharger ma carte virtuelle ?',
    answer: 'Vous pouvez recharger votre carte virtuelle via les principaux opérateurs Mobile Money en Afrique : Orange Money, MTN Mobile Money, Wave, M-Pesa et bien d\'autres. La recharge est instantanée et vos fonds sont disponibles immédiatement.',
  },
  {
    question: 'Où puis-je utiliser ma carte virtuelle ?',
    answer: 'Votre carte virtuelle est acceptée partout où Visa et Mastercard le sont. Vous pouvez l\'utiliser pour Netflix, Spotify, Amazon, Google Ads, Facebook Ads, Shopify, AWS et des milliers d\'autres services en ligne.',
  },
  {
    question: 'Est-ce que c\'est sécurisé ?',
    answer: 'Absolument ! Nous utilisons un chiffrement de niveau bancaire (256-bit SSL), l\'authentification à deux facteurs et la conformité PCI DSS. Vous pouvez également geler votre carte instantanément en cas de besoin.',
  },
  {
    question: 'Quels sont les frais ?',
    answer: 'Le compte Starter est gratuit avec 1 carte incluse. Les recharges ont des frais de 1% à 2% selon l\'opérateur. Les forfaits Premium et Business offrent des avantages supplémentaires comme des cartes multiples et du cashback.',
  },
  {
    question: 'Combien de temps pour créer une carte ?',
    answer: 'La création d\'une carte virtuelle est instantanée ! Une fois votre compte vérifié, vous pouvez générer une carte en quelques secondes et l\'utiliser immédiatement.',
  },
  {
    question: 'Puis-je retirer de l\'argent ?',
    answer: 'Actuellement, les retraits vers Mobile Money sont disponibles pour les comptes Premium et Business. Les utilisateurs Starter peuvent utiliser leur solde pour des paiements en ligne.',
  },
  {
    question: 'Dans quels pays êtes-vous disponibles ?',
    answer: 'Nous sommes actuellement disponibles dans 15 pays africains : Côte d\'Ivoire, Sénégal, Mali, Burkina Faso, Bénin, Togo, Ghana, Nigeria, Cameroun, Gabon, RDC, Kenya, Tanzanie, Ouganda et Rwanda.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 relative bg-slate-900/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Questions <span className="text-gradient">fréquentes</span>
          </h2>
          <p className="text-lg text-slate-400">
            Tout ce que vous devez savoir sur VirtualCard Africa
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-slate-700/50 rounded-xl bg-slate-800/30 px-6 data-[state=open]:bg-slate-800/50"
            >
              <AccordionTrigger className="text-left text-white hover:text-emerald-400 py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-400 pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Contact CTA */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20">
          <p className="text-white font-medium mb-2">Vous avez d'autres questions ?</p>
          <p className="text-slate-400 text-sm mb-4">
            Notre équipe de support est disponible 24/7 pour vous aider
          </p>
          <a
            href="mailto:support@virtualcard.africa"
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium"
          >
            Contactez-nous →
          </a>
        </div>
      </div>
    </section>
  );
}
