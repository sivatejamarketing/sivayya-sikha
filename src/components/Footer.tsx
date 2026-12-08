import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/media';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Artist' },
  { to: '/sculptures', label: 'Sculptures' },
  { to: '/3d-gallery', label: '3D Gallery' },
  { to: '/videos', label: 'Videos' },
  { to: '/works', label: 'Our Works' },
  { to: '/contact', label: 'Contact' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
  { label: 'Pinterest', href: 'https://pinterest.com' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#171717] text-[#F2EEE5] border-t border-[#B69A70]/25">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-flex items-center gap-3 font-serif text-3xl tracking-[0.28em] font-medium text-[#F2EEE5] hover:text-[#B69A70] transition-colors"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[#B69A70]"
              >
                <path
                  d="M12 2L20 20H16.6L12 9.4L7.4 20H4L12 2Z"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <line x1="7.5" y1="15.5" x2="16.5" y2="15.5" stroke="currentColor" strokeWidth="1.25" />
              </svg>
              <span>{BRAND.name}</span>
            </Link>

            <p className="font-serif italic text-lg text-[#B69A70] leading-relaxed max-w-sm">
              “{BRAND.tagline}”
            </p>
            <p className="text-sm text-[#F2EEE5]/70 leading-relaxed max-w-sm">
              Fine stone, marble, and cast bronze sculpture studio dedicated to museum-grade
              craftsmanship and architectural commissions.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs tracking-[0.2em] uppercase text-[#B69A70]">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-6">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#F2EEE5]/80 hover:text-[#B69A70] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs tracking-[0.2em] uppercase text-[#B69A70]">
              Studio Contact
            </h2>
            <div className="space-y-3 text-sm text-[#F2EEE5]/80">
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-2.5 text-[#FFFFFF] hover:text-[#B69A70] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#B69A70] shrink-0" />
                <span>{BRAND.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppUrl('Hello ALA Studio, I would like to enquire about your sculpture collection.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[#F2EEE5]/85 hover:text-[#B69A70] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B69A70] shrink-0" />
                <span>WhatsApp Studio Desk</span>
              </a>

              <p className="text-xs text-[#F2EEE5]/60 leading-relaxed pt-1">
                {BRAND.hoursPlaceholder}
              </p>
            </div>
          </div>

          {/* Social Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-sans text-xs tracking-[0.2em] uppercase text-[#B69A70]">
              Follow ALA
            </h2>
            <ul className="space-y-2.5">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#F2EEE5]/80 hover:text-[#B69A70] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]/80" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#F2EEE5]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F2EEE5]/55">
          <p>© {year} {BRAND.fullTitle}. All rights reserved.</p>
          <p>Crafted in Marble, Bronze & Natural Stone</p>
        </div>
      </div>
    </footer>
  );
}
