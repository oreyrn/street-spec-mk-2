import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BRAND } from '../data/content';
import { buildWhatsAppUrl } from '../utils/pricing';

interface NavbarProps {
  activeSection: string;
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#mobile', label: 'Mobile' },
  { href: '#services', label: 'Services' },
  { href: '#plans', label: 'Plans' },
  { href: '#work', label: 'Work' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar({ activeSection, onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const faeez = BRAND.contacts[0];
  const quickWhatsApp = buildWhatsAppUrl(
    faeez.whatsappNumber,
    `Hi ${BRAND.name}, I'd like to enquire about booking a mobile detail.`,
  );

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-[60px] md:h-[72px] w-full border-b border-[#1E262D] bg-[#050607]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-6 md:px-12">
          {/* Zone 1: Brand Logo */}
          <a
            href="#top"
            className="flex items-center shrink-0 focus-visible:outline-[#6BE3EA]"
            aria-label={`${BRAND.name} — Home`}
          >
            <img
              src={BRAND.logo}
              alt={BRAND.name}
              width={1516}
              height={581}
              className="h-9 md:h-11 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-[14px] font-medium uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-white' : 'text-[#9AA5B4] hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2EC4F1]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (desktop) + menu button (mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className="hidden md:inline-flex btn-primary !min-h-[44px] !px-6"
            >
              Book now
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-[4px] border border-[#1E262D] text-white hover:border-[#2EC4F1] hover:text-[#2EC4F1] transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-height Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#050607] md:hidden"
        >
          <div className="flex h-[60px] items-center justify-between border-b border-[#1E262D] px-6">
            <img
              src={BRAND.logo}
              alt={BRAND.name}
              className="h-9 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#1E262D] text-white"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-2 px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#1E262D] py-4 font-display text-[36px] font-bold uppercase tracking-[0.02em] text-white hover:text-[#2EC4F1] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reviews"
              onClick={() => setMobileOpen(false)}
              className="border-b border-[#1E262D] py-4 font-display text-[36px] font-bold uppercase tracking-[0.02em] text-white hover:text-[#2EC4F1] transition-colors"
            >
              Reviews
            </a>
          </nav>

          <div className="border-t border-[#1E262D] bg-[#0E1215] p-6 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="btn-primary w-full"
            >
              Book a mobile detail
            </button>
            <div className="grid grid-cols-2 gap-3">
              {BRAND.contacts.map((contact) => (
                <a
                  key={contact.tel}
                  href={`tel:${contact.tel}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] border border-[#1E262D] px-3 text-[13px] font-medium text-white hover:border-[#2EC4F1] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#2EC4F1]" aria-hidden="true" />
                  <span>{contact.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Persistent Mobile Bottom Action Bar (<= 15% viewport cap: 60px top + 54px bottom = 114px of 844px) */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 grid h-[54px] grid-cols-3 border-t border-[#1E262D] bg-[#050607]/95 backdrop-blur-md md:hidden"
        aria-label="Quick actions"
      >
        <button
          type="button"
          onClick={onBookClick}
          className="flex h-full items-center justify-center bg-[#2EC4F1] text-[13px] font-semibold uppercase tracking-[0.06em] text-[#050607]"
        >
          Book now
        </button>
        <a
          href={quickWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-full items-center justify-center gap-1.5 border-r border-[#1E262D] text-[13px] font-medium text-white"
        >
          <MessageCircle className="h-4 w-4 text-[#2EC4F1]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={`tel:${faeez.tel}`}
          className="flex h-full items-center justify-center gap-1.5 text-[13px] font-medium text-white"
        >
          <Phone className="h-4 w-4 text-[#2EC4F1]" aria-hidden="true" />
          <span>Call</span>
        </a>
      </div>
    </>
  );
}
