import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function FaqSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      ref={ref}
      className="border-b border-[#1E262D] bg-[#0E1215] py-[72px] md:py-[120px]"
    >
      <div
        className={`mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 md:px-12 lg:grid-cols-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="lg:col-span-4">
          <div className="mb-4 h-[2px] w-16 spec-rule" aria-hidden="true" />
          <p className="font-accent text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#2EC4F1]">
            Good To Know
          </p>
          <h2 className="mt-4 font-display text-[36px] md:text-[52px] font-bold uppercase leading-[1.0] tracking-[0.01em] text-white text-balance">
            Booking terms &amp; FAQ.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#9AA5B4]">
            Straight answers on travel fees, water and power, deposits, weather rescheduling, and coating care.
          </p>
        </div>

        <div className="lg:col-span-8 border-t border-[#1E262D]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-[#1E262D]">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="text-[17px] font-semibold text-white">
                    {item.question}
                  </span>
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#1E262D] text-[#2EC4F1]"
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-answer-${item.id}`}
                    className="max-w-[680px] pb-6 pr-8 text-[15px] leading-[1.65] text-[#9AA5B4]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
