import { CreditCard, Mail, Phone, MapPin, Twitter, Linkedin, Instagram, Facebook } from 'lucide-react';

const footerLinks = {
  product: [
    { label: 'Fonctionnalités', href: '#features' },
    { label: 'Tarifs', href: '#pricing' },
    { label: 'API', href: '#' },
    { label: 'Sécurité', href: '#' },
  ],
  company: [
    { label: 'À propos', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Carrières', href: '#' },
    { label: 'Presse', href: '#' },
  ],
  support: [
    { label: 'Centre d\'aide', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Statut', href: '#' },
    { label: 'Communauté', href: '#' },
  ],
  legal: [
    { label: 'CGU', href: '#' },
    { label: 'Confidentialité', href: '#' },
    { label: 'Cookies', href: '#' },
    { label: 'Licences', href: '#' },
  ],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-white shadow-sm ring-1 ring-slate-800">
                <img src="/logo.png" alt="VirtualMo Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-xl font-bold text-white">
                Virtual<span className="text-emerald-400">Mo</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm mb-6 max-w-xs">
              La solution simple et sécurisée pour créer des cartes bancaires virtuelles
              et payer en ligne depuis l'Afrique.
            </p>
            <div className="space-y-2">
              <a href="mailto:hello@virtualmo.africa" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                hello@virtualmo.africa
              </a>
              <a href="tel:+2252720304050" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                +225 27 20 30 40 50
              </a>
              <p className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4" />
                Abidjan, Côte d'Ivoire
              </p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Produit</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Entreprise</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Légal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © 2024 VirtualMo Africa. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-emerald-500 hover:text-white transition-all"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Payment methods */}
        <div className="mt-8 pt-8 border-t border-slate-800">
          <p className="text-center text-sm text-slate-500 mb-4">
            Opérateurs Mobile Money partenaires
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6">
            <div className="px-4 py-2 rounded-lg bg-slate-800 text-orange-400 font-bold text-sm">
              Orange Money
            </div>
            <div className="px-4 py-2 rounded-lg bg-slate-800 text-yellow-400 font-bold text-sm">
              MTN Mobile Money
            </div>
            <div className="px-4 py-2 rounded-lg bg-slate-800 text-blue-400 font-bold text-sm">
              Wave
            </div>
            <div className="px-4 py-2 rounded-lg bg-slate-800 text-green-400 font-bold text-sm">
              M-Pesa
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
