import { useState } from 'react';
import { Check, ChevronDown, Plus } from 'lucide-react';
import {
  ADD_ONS,
  ONE_OFF_PACKAGES,
  PRODUCT_KIT_PHOTO,
  SERVICE_REFERENCE_SHOTS,
  VEHICLE_SIZE_LABELS,
  type VehicleSize,
} from '../data/content';
import { formatZar } from '../utils/pricing';
import { useReveal } from '../hooks/useReveal';

interface ServicesSpecSectionProps {
  vehicleSize: VehicleSize;
  onVehicleSizeChange: (size: VehicleSize) => void;
  selectedPackageId: string;
  selectedAddOnIds: string[];
  onSelectPackageForBooking: (packageId: string) => void;
  onToggleAddOn: (addOnId: string) => void;
}

export function ServicesSpecSection({
  vehicleSize,
  onVehicleSizeChange,
  selectedPackageId,
  selectedAddOnIds,
  onSelectPackageForBooking,
  onToggleAddOn,
}: ServicesSpecSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [expandedId, setExpandedId] = useState<string>('full-mini-valet');

  return (
    <section
      id="services"
      ref={ref}
      className="border-b border-[#1E262D] bg-[#050607] py-[72px] md:py-[120px]"
    >
      <div
        className={`mx-auto max-w-[1200px] px-6 md:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header row with global vehicle size toggle */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 h-[2px] w-16 spec-rule" aria-hidden="true" />
            <p className="font-accent text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#2EC4F1]">
              Official Pricelist 2026
            </p>
            <h2 className="mt-4 font-display text-[36px] md:text-[52px] font-bold uppercase leading-[1.0] tracking-[0.01em] text-white text-balance">
              Packages &amp; spec sheet.
            </h2>
            <p className="mt-4 max-w-[600px] text-[17px] leading-[1.6] text-[#9AA5B4]">
              Toggle your vehicle size to switch every rate on this page. Select any row to inspect the full interior and exterior checklist.
            </p>
          </div>

          <div
            role="group"
            aria-label="Vehicle size pricing toggle"
            className="inline-flex w-full sm:w-auto self-start lg:self-auto rounded-[4px] border border-[#1E262D] bg-[#0E1215] p-1"
          >
            {(['hatch_sedan', 'suv_bakkie'] as VehicleSize[]).map((size) => {
              const active = vehicleSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => onVehicleSizeChange(size)}
                  aria-pressed={active}
                  className={`flex-1 sm:flex-initial min-h-[44px] px-5 rounded-[2px] text-[13px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#2EC4F1] text-[#050607]'
                      : 'text-[#9AA5B4] hover:text-white'
                  }`}
                >
                  {VEHICLE_SIZE_LABELS[size]}
                </button>
              );
            })}
          </div>
        </div>

        {/* White Spec Sheet Panel (signature Instagram-slide aesthetic) */}
        <div className="mt-10 overflow-hidden rounded-[8px] bg-white text-[#0A0A0A]">
          <div className="h-[4px] w-full spec-rule" aria-hidden="true" />

          {/* Desktop Table Header */}
          <div className="hidden md:grid grid-cols-12 items-center border-b border-[#D9DEE4] px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#52606D]">
            <div className="col-span-4">Package</div>
            <div className="col-span-4">Ideal for</div>
            <div className="col-span-2 text-right">
              {VEHICLE_SIZE_LABELS[vehicleSize]}
            </div>
            <div className="col-span-2 text-right">Details</div>
          </div>

          <div className="divide-y divide-[#D9DEE4]">
            {ONE_OFF_PACKAGES.map((pkg) => {
              const isOpen = expandedId === pkg.id;
              const isSelected = selectedPackageId === pkg.id;
              const price = pkg.prices[vehicleSize];
              const otherSize: VehicleSize =
                vehicleSize === 'hatch_sedan' ? 'suv_bakkie' : 'hatch_sedan';

              return (
                <div
                  key={pkg.id}
                  className={`transition-colors ${
                    isOpen ? 'bg-[#F8FAFC]' : 'bg-white hover:bg-[#F8FAFC]/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : pkg.id)}
                    aria-expanded={isOpen}
                    aria-controls={`spec-panel-${pkg.id}`}
                    className="grid w-full grid-cols-1 items-center gap-3 px-6 py-6 text-left md:grid-cols-12 md:gap-4 md:px-8"
                  >
                    <div className="md:col-span-4">
                      <h3 className="font-display text-[26px] md:text-[28px] font-bold uppercase leading-[1.05] text-[#0A0A0A]">
                        {pkg.name}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#52606D] md:hidden">
                        {pkg.idealFor}
                      </p>
                    </div>

                    <div className="hidden md:block md:col-span-4 pr-4 text-[14px] leading-[1.5] text-[#3E4C59]">
                      {pkg.idealFor}
                    </div>

                    <div className="flex items-baseline justify-between md:col-span-2 md:flex-col md:items-end md:justify-center">
                      <span className="font-display text-[36px] md:text-[40px] font-extrabold leading-none text-[#0A0A0A] tabular-nums">
                        {formatZar(price)}
                      </span>
                      <span className="text-[12px] text-[#52606D] tabular-nums">
                        {VEHICLE_SIZE_LABELS[otherSize]} {formatZar(pkg.prices[otherSize])}
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-2 md:col-span-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#1F5FD6]">
                      <span>{isOpen ? 'Hide' : 'Checklist'}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      id={`spec-panel-${pkg.id}`}
                      className="border-t border-[#D9DEE4] bg-[#F8FAFC] px-6 pb-7 pt-6 md:px-8"
                    >
                      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        {pkg.groups.map((group) => (
                          <div key={group.label}>
                            <h4 className="border-b border-[#D9DEE4] pb-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A]">
                              {group.label}
                            </h4>
                            <ul className="mt-3 space-y-2.5">
                              {group.items.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#1F2933]"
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

                      {(pkg.notes || pkg.highlightedNote) && (
                        <div className="mt-6 space-y-1.5 border-t border-[#D9DEE4] pt-4 text-[13px] text-[#52606D]">
                          {pkg.notes?.map((note) => (
                            <p key={note}>{note}</p>
                          ))}
                          {pkg.highlightedNote && (
                            <p className="font-medium text-[#0A0A0A]">
                              {pkg.highlightedNote}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D9DEE4] pt-5">
                        <span className="text-[13px] text-[#52606D]">
                          Selected size: <strong className="text-[#0A0A0A]">{VEHICLE_SIZE_LABELS[vehicleSize]}</strong> · Base rate{' '}
                          <strong className="text-[#0A0A0A] tabular-nums">{formatZar(price)}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectPackageForBooking(pkg.id)}
                          className="btn-primary !min-h-[44px]"
                        >
                          {isSelected ? 'Selected — Go to booking' : 'Select & book'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-[13px] leading-[1.5] text-[#9AA5B4]">
          Prices are standard base rates in ZAR for average condition. Heavily soiled vehicles, excessive pet hair, severe staining, or specialised paint correction may require an additional charge, always discussed before work begins.
        </p>

        {/* Add-Ons Section */}
        <div className="mt-16 border-t border-[#1E262D] pt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-[32px] font-bold uppercase leading-[1.05] text-white">
                Add-ons
              </h3>
              <p className="mt-2 max-w-[540px] text-[15px] text-[#9AA5B4]">
                Tap any add-on to include it in your booking estimate below.
              </p>
            </div>
            {selectedAddOnIds.length > 0 && (
              <span className="text-[13px] font-medium text-[#2EC4F1] tabular-nums">
                {selectedAddOnIds.length} add-on{selectedAddOnIds.length === 1 ? '' : 's'} selected
              </span>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-0 border-t border-[#1E262D] md:grid-cols-2">
            {ADD_ONS.map((addon) => {
              const checked = selectedAddOnIds.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => onToggleAddOn(addon.id)}
                  aria-pressed={checked}
                  className="group flex items-start justify-between gap-4 border-b border-[#1E262D] py-5 text-left transition-colors hover:border-[#2EC4F1]"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border transition-colors ${
                        checked
                          ? 'border-[#2EC4F1] bg-[#2EC4F1] text-[#050607]'
                          : 'border-[#3E4C59] text-transparent group-hover:border-[#2EC4F1]'
                      }`}
                      aria-hidden="true"
                    >
                      {checked ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3 w-3 text-[#9AA5B4]" />}
                    </span>
                    <div>
                      <div className="text-[16px] font-semibold text-white">
                        {addon.name}
                      </div>
                      <p className="mt-1 max-w-[420px] text-[14px] leading-[1.5] text-[#9AA5B4]">
                        {addon.description}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-display text-[22px] font-bold text-[#2EC4F1] tabular-nums text-right">
                    {addon.priceLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Products on the van + Small specialist service references (never hero/gallery) */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#1E262D] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col sm:flex-row gap-5 items-start">
            <div className="w-28 sm:w-32 shrink-0 overflow-hidden rounded-[4px] border border-[#1E262D] bg-[#0E1215]">
              <img
                src={PRODUCT_KIT_PHOTO.src}
                alt={PRODUCT_KIT_PHOTO.alt}
                width={3024}
                height={4032}
                loading="lazy"
                className="aspect-[3/4] w-full object-contain bg-[#050607]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#2EC4F1]">
                On The Van
              </p>
              <h3 className="mt-2 font-display text-[26px] font-bold uppercase leading-[1.1] text-white">
                Products we bring.
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#9AA5B4]">
                {PRODUCT_KIT_PHOTO.caption} Clean buckets, dedicated brushes, and microfibre mitts for every vehicle.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4]">
              Specialist Process Reference
            </p>
            <div className="mt-3 grid grid-cols-3 gap-4">
              {SERVICE_REFERENCE_SHOTS.map((shot) => (
                <figure key={shot.id} className="overflow-hidden rounded-[4px] bg-[#0E1215]">
                  <div className="aspect-[4/3] w-full overflow-hidden border border-[#1E262D] rounded-[4px]">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <figcaption className="mt-2">
                    <div className="text-[13px] font-medium text-white">
                      {shot.label}
                    </div>
                    <div className="text-[12px] text-[#9AA5B4]">{shot.note}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
