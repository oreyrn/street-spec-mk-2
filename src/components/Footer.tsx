import { ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '../data/content';
import { buildWhatsAppUrl } from '../utils/pricing';

export function Footer() {
  return (
    <footer className="bg-[#050607] pb-20 pt-16 text-[#9AA5B4] md:pb-12 bubble-backdrop">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-[#1E262D] pb-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <img
              src={BRAND.logo}
              alt={BRAND.name}
              width={1516}
              height={581}
              className="h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <p className="mt-4 max-w-[340px] text-[15px] leading-[1.6] text-white/90">
              {BRAND.tagline}
            </p>
            <p className="mt-2 max-w-[360px] text-[14px] leading-[1.6] text-[#9AA5B4]">
              {BRAND.serviceAreaNote} Hours confirmed directly on booking.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a href="#mobile" className="hover:text-[#2EC4F1] transition-colors">
                  How Mobile Works
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#2EC4F1] transition-colors">
                  Services &amp; Pricelist
                </a>
              </li>
              <li>
                <a href="#plans" className="hover:text-[#2EC4F1] transition-colors">
                  Maintenance Plans
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#2EC4F1] transition-colors">
                  Recent Work
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#2EC4F1] transition-colors">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#book" className="hover:text-[#2EC4F1] transition-colors">
                  Book Your Detail
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="md:col-span-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white">
              Contact &amp; Social
            </h3>
            <div className="mt-4 space-y-3 text-[14px]">
              {BRAND.contacts.map((contact) => (
                <div
                  key={contact.tel}
                  className="flex items-center justify-between gap-4 border-b border-[#1E262D] pb-2.5"
                >
                  <span className="font-medium text-white">{contact.name}</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={`tel:${contact.tel}`}
                      className="inline-flex items-center gap-1.5 text-[#9AA5B4] hover:text-white tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#2EC4F1]" aria-hidden="true" />
                      {contact.displayPhone}
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        contact.whatsappNumber,
                        `Hi ${contact.name}, I'd like to ask about mobile detailing with ${BRAND.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2EC4F1] hover:text-[#6BE3EA]"
                      aria-label={`WhatsApp ${contact.name}`}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}

              <div className="space-y-2 pt-2">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-[#2EC4F1] transition-colors"
                >
                  <span>Instagram: {BRAND.instagramHandle}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={BRAND.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-[#2EC4F1] transition-colors"
                >
                  <span>TikTok: {BRAND.tiktokHandle}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={BRAND.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-[#2EC4F1] transition-colors"
                >
                  <span>{BRAND.websiteDisplay}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>{BRAND.area}</p>
        </div>
      </div>
    </footer>
  );
}
