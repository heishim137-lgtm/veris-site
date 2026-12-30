import { Mail, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../lib/config';

const footerLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 px-6 py-16 md:px-12">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-semibold tracking-[0.25em] text-white">
            {BUSINESS.name}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-veris-muted">
            Digital experiences. Intelligent systems. Business progress.
          </p>
        </div>

        <div className="flex flex-col gap-4 text-sm">
          <a
            href={`mailto:${BUSINESS.email}`}
            className="inline-flex items-center gap-3 text-white transition-colors hover:text-veris-accent"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {BUSINESS.email}
          </a>
          <a
            href={`tel:${BUSINESS.phoneIntl}`}
            className="inline-flex items-center gap-3 text-white transition-colors hover:text-veris-accent"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {BUSINESS.phoneDisplay}
          </a>
          <a
            href={BUSINESS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-white transition-colors hover:text-veris-accent"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="w-fit text-veris-muted transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-2 border-t border-white/10 pt-8 text-xs text-veris-muted md:flex-row md:justify-between">
        <p>© {year} {BUSINESS.name}. All rights reserved.</p>
        <p className="tracking-[0.2em]">{BUSINESS.slogan}</p>
      </div>
    </footer>
  );
}
