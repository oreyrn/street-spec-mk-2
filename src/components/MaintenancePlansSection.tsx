import { Check } from 'lucide-react';
import { MONTHLY_PLANS, VEHICLE_SIZE_LABELS, type VehicleSize } from '../data/content';
import { formatZar } from '../utils/pricing';
import { useReveal } from '../hooks/useReveal';

interface MaintenancePlansSectionProps {
  vehicleSize: VehicleSize;
  selectedPackageId: string;
  onSelectPlan: (planId: string) => void;
}

export function MaintenancePlansSection({
  vehicleSize,
  selectedPackageId,
  onSelectPlan,
}: MaintenancePlansSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="plans"
      ref={ref}
      className="border-b border-[#1E262D] bg-[#0E1215] py-[72px] md:py-[120px]"
    >
      <div
        className={`mx-auto max-w-[1200px] px-6 md:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 h-[2px] w-16 spec-rule" aria-hidden="true" />
            <p className="font-accent text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#2EC4F1]">
              Monthly Care
            </p>
            <h2 className="mt-4 font-display text-[36px] md:text-[52px] font-bold uppercase leading-[1.0] tracking-[0.01em] text-white text-balance">
              Maintenance plans.
            </h2>
          </div>
          <p className="max-w-[420px] text-[15px] leading-[1.6] text-[#9AA5B4]">
            Showing <strong className="text-white">{VEHICLE_SIZE_LABELS[vehicleSize]}</strong> rates. First month payable upfront; 30 days&apos; notice required to cancel.
          </p>
        </div>

        {/* Single 3-column plan layout on the entire site */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MONTHLY_PLANS.map((plan) => {
            const isSelected = selectedPackageId === plan.id;
            const otherSize: VehicleSize =
              vehicleSize === 'hatch_sedan' ? 'suv_bakkie' : 'hatch_sedan';

            return (
              <div
                key={plan.id}
                className="flex flex-col overflow-hidden rounded-[8px] bg-white text-[#0A0A0A]"
              >
                <div className="h-[4px] w-full spec-rule" aria-hidden="true" />
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[28px] font-bold uppercase leading-[1.05] text-[#0A0A0A]">
                      {plan.name}
                    </h3>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#1F5FD6]">
                      Monthly
                    </span>
                  </div>

                  <div className="mt-5 border-b border-[#D9DEE4] pb-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-[44px] font-extrabold leading-none text-[#0A0A0A] tabular-nums">
                        {formatZar(plan.prices[vehicleSize])}
                      </span>
                      <span className="text-[14px] text-[#52606D]">/ month</span>
                    </div>
                    <p className="mt-1.5 text-[13px] text-[#52606D] tabular-nums">
                      {VEHICLE_SIZE_LABELS[otherSize]}: {formatZar(plan.prices[otherSize])} / month
                    </p>
                  </div>

                  <p className="mt-5 text-[14px] leading-[1.55] text-[#3E4C59]">
                    {plan.idealFor}
                  </p>

                  <div className="mt-5 flex-1 space-y-4">
                    {plan.groups.map((group) => (
                      <div key={group.label}>
                        <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#52606D]">
                          {group.label}
                        </div>
                        <ul className="mt-2 space-y-2">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-[14px] leading-[1.45] text-[#1F2933]"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5FD6]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    className={`mt-7 w-full ${
                      isSelected ? 'btn-primary' : 'inline-flex min-h-[48px] items-center justify-center rounded-[4px] border-[1.5px] border-[#0A0A0A] px-6 text-[14px] font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] hover:border-[#1F5FD6] hover:text-[#1F5FD6] transition-colors'
                    }`}
                  >
                    {isSelected ? 'Selected — Go to booking' : `Choose ${plan.shortName}`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
