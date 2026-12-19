import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/content';
import { buildWhatsAppUrl } from '../utils/pricing';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const faeez = BRAND.contacts[0];
  const whatsappUrl = buildWhatsAppUrl(
    faeez.whatsappNumber,
    `Hi ${BRAND.name}, I'd like to book a mobile detail in Alberton.`,
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#1E262D] bg-[#050607] bubble-backdrop"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 px-6 py-8 md:px-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
        {/* Left: Editorial headline & conversion */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="mb-4 h-[2px] w-16 spec-rule" aria-hidden="true" />
          <p className="font-accent text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[0.2em] text-[#2EC4F1]">
            Mobile Car Detailing · Alberton, Gauteng
          </p>

          <h1 className="mt-4 font-display text-[44px] sm:text-[64px] lg:text-[80px] font-extrabold italic uppercase leading-[0.95] tracking-[0.01em] text-white text-balance">
            Showroom finish.{' '}
            <span className="text-[#2EC4F1]">At your driveway.</span>
          </h1>

          <p className="mt-4 md:mt-6 max-w-[560px] text-[16px] md:text-[19px] leading-[1.55] md:leading-[1.6] text-[#9AA5B4]">
            {BRAND.tagline} {BRAND.valueProp}
          </p>

          <div className="mt-6 md:mt-8 flex flex-wrap items-center gap-3 md:gap-4">
            <button type="button" onClick={onBookClick} className="btn-primary !px-5 md:!px-7">
              Book a mobile detail
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !px-5 md:!px-6"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp us
            </a>
          </div>

          {/* Unboxed factual proof line (zero pills) */}
          <dl className="mt-7 md:mt-10 grid w-full max-w-[540px] grid-cols-3 gap-4 sm:gap-6 border-t border-[#1E262D] pt-5 md:pt-6">
            <div>
              <dt className="text-[11px] md:text-[12px] uppercase tracking-[0.08em] text-[#9AA5B4] whitespace-nowrap">
                Call-out
              </dt>
              <dd className="mt-1 font-display text-[20px] sm:text-[26px] md:text-[30px] font-bold uppercase leading-none text-white tabular-nums whitespace-nowrap">
                0–10 km free
              </dd>
            </div>
            <div>
              <dt className="text-[11px] md:text-[12px] uppercase tracking-[0.08em] text-[#9AA5B4] whitespace-nowrap">
                Rating
              </dt>
              <dd className="mt-1 font-display text-[20px] sm:text-[26px] md:text-[30px] font-bold uppercase leading-none text-white tabular-nums whitespace-nowrap">
                5.0 / 5
              </dd>
            </div>
            <div>
              <dt className="text-[11px] md:text-[12px] uppercase tracking-[0.08em] text-[#9AA5B4] whitespace-nowrap">
                Google
              </dt>
              <dd className="mt-1 font-display text-[20px] sm:text-[26px] md:text-[30px] font-bold uppercase leading-none text-white tabular-nums whitespace-nowrap">
                13 reviews
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: Real finished Audi A1 portrait with Street Spec number plate */}
        <div className="lg:col-span-5 flex flex-col">
          <figure className="relative overflow-hidden rounded-[4px] border border-[#1E262D] bg-[#0E1215]">
            <div className="aspect-[3/4] max-h-[580px] w-full overflow-hidden">
              <img
                src="/assets/aistudio/detailed-audi-a1-1_466b1ec4.jpg"
                alt="Detailed grey Audi A1 parked on brick driveway displaying the Street Spec Detailing number plate and crisp bonnet reflections"
                width={1290}
                height={1712}
                className="h-full w-full object-cover object-[center_62%]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050607]/85 via-[#050607]/30 to-transparent"
              aria-hidden="true"
            />
            <figcaption className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[12px] text-white/90">
              <span className="font-medium">Audi A1 · Exterior Detail</span>
              <span className="text-[#9AA5B4]">Alberton, Gauteng</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
