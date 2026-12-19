import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Check, Copy, ImagePlus, MessageCircle, Trash2 } from 'lucide-react';
import {
  ADD_ONS,
  BOOKING_STEPS,
  BRAND,
  MONTHLY_PLANS,
  ONE_OFF_PACKAGES,
  VEHICLE_SIZE_LABELS,
  type VehicleSize,
} from '../data/content';
import {
  buildWhatsAppSummaryMessage,
  buildWhatsAppUrl,
  calculateQuote,
  formatZar,
  getPackageById,
  validateBookingForm,
  type BookingFormErrors,
} from '../utils/pricing';
import { useReveal } from '../hooks/useReveal';

interface BookingSectionProps {
  vehicleSize: VehicleSize;
  onVehicleSizeChange: (size: VehicleSize) => void;
  selectedPackageId: string;
  onPackageChange: (id: string) => void;
  selectedAddOnIds: string[];
  onToggleAddOn: (id: string) => void;
  distanceKm: number;
  onDistanceChange: (km: number) => void;
}

interface PhotoPreview {
  name: string;
  url: string;
}

export function BookingSection({
  vehicleSize,
  onVehicleSizeChange,
  selectedPackageId,
  onPackageChange,
  selectedAddOnIds,
  onToggleAddOn,
  distanceKm,
  onDistanceChange,
}: BookingSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleMakeModel, setVehicleMakeModel] = useState('');
  const [address, setAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [photos, setPhotos] = useState<PhotoPreview[]>([]);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [photos]);

  const quote = calculateQuote({
    packageId: selectedPackageId,
    vehicleSize,
    selectedAddOnIds,
    distanceKm,
  });

  const selectedPkg = getPackageById(selectedPackageId);

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList) return;
    const incoming: PhotoPreview[] = [];
    Array.from(fileList)
      .slice(0, Math.max(0, 6 - photos.length))
      .forEach((file) => {
        incoming.push({ name: file.name, url: URL.createObjectURL(file) });
      });
    setPhotos((prev) => [...prev, ...incoming]);
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const formInput = {
      customerName,
      phone,
      vehicleMakeModel,
      address,
      preferredDate,
      packageId: selectedPackageId,
      vehicleSize,
      selectedAddOnIds,
      distanceKm,
      notes,
    };

    const validationErrors = validateBookingForm(formInput);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedMessage(null);
      return;
    }

    const message = buildWhatsAppSummaryMessage(formInput, photos.length);
    setSubmittedMessage(message);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputClass = (hasError?: string) =>
    `h-[52px] w-full rounded-[4px] border bg-[#0E1215] px-4 text-[16px] text-white placeholder-[#9AA5B4]/70 transition-colors focus:border-[#2EC4F1] focus:outline-none focus:ring-3 focus:ring-[#2EC4F1]/25 ${
      hasError ? 'border-[#FF5C5C]' : 'border-[#1E262D]'
    }`;

  const labelClass =
    'mb-2 block text-[13px] font-medium uppercase tracking-[0.08em] text-[#9AA5B4]';

  return (
    <section
      id="book"
      ref={ref}
      className="border-b border-[#1E262D] bg-[#050607] py-[72px] md:py-[120px]"
    >
      <div
        className={`mx-auto max-w-[1200px] px-6 md:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mb-4 h-[2px] w-16 spec-rule" aria-hidden="true" />
        <p className="font-accent text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#2EC4F1]">
          Booking &amp; Estimate
        </p>
        <h2 className="mt-4 font-display text-[36px] md:text-[52px] font-bold uppercase leading-[1.0] tracking-[0.01em] text-white text-balance">
          Book your detail.
        </h2>

        {/* 5-Step Process Strip */}
        <ol className="mt-10 grid grid-cols-1 gap-6 border-t border-b border-[#1E262D] py-8 sm:grid-cols-2 lg:grid-cols-5">
          {BOOKING_STEPS.map((item) => (
            <li key={item.step} className="flex flex-col">
              <span className="font-display text-[28px] font-extrabold leading-none text-[#2EC4F1] tabular-nums">
                {item.step}
              </span>
              <h3 className="mt-2 text-[15px] font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-[13px] leading-[1.5] text-[#9AA5B4]">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Form or Confirmed Summary */}
          <div className="lg:col-span-7">
            {submittedMessage ? (
              <div
                className="rounded-[8px] border border-[#2EC4F1] bg-[#0E1215] p-7 md:p-9"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-center gap-3 text-[#2EC4F1]">
                  <Check className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-[30px] font-bold uppercase leading-none text-white">
                    Booking summary ready
                  </h3>
                </div>

                <p className="mt-3 text-[15px] leading-[1.6] text-[#9AA5B4]">
                  No online payment is taken here. Send this pre-filled summary straight to Faeez or Tianna on WhatsApp and attach your vehicle photos in the chat for final confirmation.
                </p>

                <pre className="mt-6 max-h-[300px] overflow-auto whitespace-pre-wrap rounded-[4px] border border-[#1E262D] bg-[#050607] p-4 font-sans text-[14px] leading-[1.55] text-white/95">
                  {submittedMessage}
                </pre>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {BRAND.contacts.map((contact) => (
                    <a
                      key={contact.tel}
                      href={buildWhatsAppUrl(
                        contact.whatsappNumber,
                        submittedMessage,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp {contact.name}
                    </a>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="btn-secondary !min-h-[44px] !text-[13px]"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    {copied ? 'Summary copied' : 'Copy summary'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="text-[14px] font-medium text-[#2EC4F1] underline underline-offset-4 hover:text-[#6BE3EA]"
                  >
                    Edit booking details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="booking-name" className={labelClass}>
                      Your name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (errors.customerName) {
                          setErrors((prev) => ({ ...prev, customerName: undefined }));
                        }
                      }}
                      placeholder="e.g. Johan"
                      className={inputClass(errors.customerName)}
                      autoComplete="name"
                    />
                    {errors.customerName && (
                      <p className="mt-1.5 text-[13px] text-[#FF5C5C]" role="alert">
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-phone" className={labelClass}>
                      Phone / WhatsApp
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="e.g. 082 123 4567"
                      className={inputClass(errors.phone)}
                      autoComplete="tel"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[13px] text-[#FF5C5C]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Vehicle size selector */}
                <div>
                  <span className={labelClass}>Vehicle size</span>
                  <div className="grid grid-cols-2 gap-3">
                    {(['hatch_sedan', 'suv_bakkie'] as VehicleSize[]).map((size) => {
                      const active = vehicleSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => onVehicleSizeChange(size)}
                          aria-pressed={active}
                          className={`h-[52px] rounded-[4px] border text-[14px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                            active
                              ? 'border-[#2EC4F1] bg-[#2EC4F1] text-[#050607]'
                              : 'border-[#1E262D] bg-[#0E1215] text-[#9AA5B4] hover:border-[#3E4C59] hover:text-white'
                          }`}
                        >
                          {VEHICLE_SIZE_LABELS[size]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Service / Plan selector */}
                <div>
                  <label htmlFor="booking-service" className={labelClass}>
                    Service or monthly plan
                  </label>
                  <select
                    id="booking-service"
                    value={selectedPackageId}
                    onChange={(e) => {
                      onPackageChange(e.target.value);
                      if (errors.packageId) {
                        setErrors((prev) => ({ ...prev, packageId: undefined }));
                      }
                    }}
                    className={inputClass(errors.packageId)}
                  >
                    <optgroup label="One-Off Services">
                      {ONE_OFF_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} — {formatZar(pkg.prices[vehicleSize])}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Monthly Maintenance Plans">
                      {MONTHLY_PLANS.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name} — {formatZar(plan.prices[vehicleSize])} / month
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {errors.packageId && (
                    <p className="mt-1.5 text-[13px] text-[#FF5C5C]" role="alert">
                      {errors.packageId}
                    </p>
                  )}
                </div>

                {/* Compact Add-ons checkboxes */}
                <div>
                  <span className={labelClass}>Optional add-ons</span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {ADD_ONS.map((addon) => {
                      const active = selectedAddOnIds.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => onToggleAddOn(addon.id)}
                          aria-pressed={active}
                          className={`flex min-h-[44px] items-center justify-between gap-2 rounded-[4px] border px-3 py-2 text-left text-[13px] transition-colors ${
                            active
                              ? 'border-[#2EC4F1] bg-[#2EC4F1]/12 text-white'
                              : 'border-[#1E262D] bg-[#0E1215] text-[#9AA5B4] hover:border-[#3E4C59] hover:text-white'
                          }`}
                        >
                          <span className="truncate">{addon.name}</span>
                          <span className="shrink-0 font-semibold text-[#2EC4F1] tabular-nums">
                            {addon.price === null ? 'Quote' : formatZar(addon.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="booking-vehicle" className={labelClass}>
                      Vehicle make &amp; model
                    </label>
                    <input
                      id="booking-vehicle"
                      type="text"
                      value={vehicleMakeModel}
                      onChange={(e) => {
                        setVehicleMakeModel(e.target.value);
                        if (errors.vehicleMakeModel) {
                          setErrors((prev) => ({
                            ...prev,
                            vehicleMakeModel: undefined,
                          }));
                        }
                      }}
                      placeholder="e.g. VW Golf 7 GTI"
                      className={inputClass(errors.vehicleMakeModel)}
                    />
                    {errors.vehicleMakeModel && (
                      <p className="mt-1.5 text-[13px] text-[#FF5C5C]" role="alert">
                        {errors.vehicleMakeModel}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-date" className={labelClass}>
                      Preferred date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        if (errors.preferredDate) {
                          setErrors((prev) => ({
                            ...prev,
                            preferredDate: undefined,
                          }));
                        }
                      }}
                      className={inputClass(errors.preferredDate)}
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 text-[13px] text-[#FF5C5C]" role="alert">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label htmlFor="booking-address" className={labelClass}>
                      Suburb / street address
                    </label>
                    <input
                      id="booking-address"
                      type="text"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errors.address) {
                          setErrors((prev) => ({ ...prev, address: undefined }));
                        }
                      }}
                      placeholder="e.g. Meyersdal, Alberton"
                      className={inputClass(errors.address)}
                      autoComplete="street-address"
                    />
                    {errors.address && (
                      <p className="mt-1.5 text-[13px] text-[#FF5C5C]" role="alert">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-distance" className={labelClass}>
                      Distance (km)
                    </label>
                    <input
                      id="booking-distance"
                      type="number"
                      min={0}
                      max={100}
                      value={distanceKm}
                      onChange={(e) =>
                        onDistanceChange(Math.max(0, Number(e.target.value) || 0))
                      }
                      className={`${inputClass()} tabular-nums`}
                    />
                  </div>
                </div>

                {/* Vehicle Photos Preview (required by business for quoting via WhatsApp) */}
                <div>
                  <span className={labelClass}>
                    Vehicle photos (for your quote)
                  </span>
                  <label className="flex min-h-[76px] cursor-pointer items-center justify-center gap-3 rounded-[4px] border border-dashed border-[#3E4C59] bg-[#0E1215] px-4 py-4 text-[14px] text-[#9AA5B4] transition-colors hover:border-[#2EC4F1] hover:text-white">
                    <ImagePlus className="h-5 w-5 text-[#2EC4F1]" aria-hidden="true" />
                    <span>
                      {photos.length === 0
                        ? 'Preview vehicle photos locally (attach them in WhatsApp when sending)'
                        : `${photos.length} photo${photos.length === 1 ? '' : 's'} selected — add more (max 6)`}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>
                  {photos.length > 0 && (
                    <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
                      {photos.map((photo, idx) => (
                        <div
                          key={photo.url}
                          className="relative aspect-square overflow-hidden rounded-[4px] border border-[#1E262D]"
                        >
                          <img
                            src={photo.url}
                            alt={`Vehicle photo preview ${idx + 1}: ${photo.name}`}
                            className="h-full w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(idx)}
                            className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-[2px] bg-[#050607]/85 text-white hover:text-[#FF5C5C]"
                            aria-label={`Remove ${photo.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="booking-notes" className={labelClass}>
                    Notes (condition, pet hair, delicate trim)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention water/electricity access, shade, stains, or resprayed panels."
                    className="w-full rounded-[4px] border border-[#1E262D] bg-[#0E1215] px-4 py-3 text-[16px] text-white placeholder-[#9AA5B4]/70 focus:border-[#2EC4F1] focus:outline-none focus:ring-3 focus:ring-[#2EC4F1]/25"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" className="btn-primary">
                    Build WhatsApp booking
                  </button>
                  <p className="text-[13px] text-[#9AA5B4]">
                    {quote.isMonthly
                      ? 'First month payable upfront once approved.'
                      : '50% deposit confirms your booking.'}
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right: Live Quote Summary Panel */}
          <aside className="lg:col-span-5">
            <div className="sticky top-[96px] overflow-hidden rounded-[8px] bg-white text-[#0A0A0A]">
              <div className="h-[4px] w-full spec-rule" aria-hidden="true" />
              <div className="p-7 md:p-8">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1F5FD6]">
                  Live Estimate
                </p>
                <h3 className="mt-2 font-display text-[30px] font-bold uppercase leading-[1.05] text-[#0A0A0A]">
                  {selectedPkg?.name ?? 'Select a service'}
                </h3>
                <p className="mt-1 text-[14px] text-[#52606D]">
                  {VEHICLE_SIZE_LABELS[vehicleSize]}
                  {quote.isMonthly ? ' · Monthly Plan' : ' · One-Off Detail'}
                </p>

                <dl className="mt-6 space-y-3 border-t border-b border-[#D9DEE4] py-5 text-[15px]">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#3E4C59]">Base service</dt>
                    <dd className="font-semibold text-[#0A0A0A] tabular-nums">
                      {formatZar(quote.packagePrice)}
                    </dd>
                  </div>

                  {selectedAddOnIds.length > 0 && (
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#3E4C59]">
                        Add-ons ({selectedAddOnIds.length})
                      </dt>
                      <dd className="font-semibold text-[#0A0A0A] tabular-nums">
                        {formatZar(quote.addOnsTotal)}
                        {quote.hasQuoteOnlyAddOn ? ' + quote' : ''}
                      </dd>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#3E4C59]">
                      Call-out ({distanceKm} km)
                    </dt>
                    <dd className="font-semibold text-[#0A0A0A] tabular-nums">
                      {quote.callOutFee === 0 ? 'FREE' : formatZar(quote.callOutFee)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <span className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#0A0A0A]">
                    Estimated total
                  </span>
                  <span className="font-display text-[44px] font-extrabold leading-none text-[#0A0A0A] tabular-nums">
                    {formatZar(quote.estimatedTotal)}
                  </span>
                </div>

                {quote.hasQuoteOnlyAddOn && (
                  <p className="mt-2 text-[13px] font-medium text-[#1F5FD6]">
                    Excludes quote-on-assessment add-ons (confirmed after reviewing photos).
                  </p>
                )}

                <div className="mt-5 rounded-[4px] bg-[#F8FAFC] border border-[#D9DEE4] p-4 text-[14px] text-[#1F2933] space-y-1.5">
                  <div className="flex justify-between tabular-nums">
                    <span>
                      {quote.isMonthly ? 'First month upfront' : '50% deposit to book'}
                    </span>
                    <strong>{formatZar(quote.depositRequired)}</strong>
                  </div>
                  {!quote.isMonthly && (
                    <div className="flex justify-between text-[#52606D] tabular-nums">
                      <span>50% on completion</span>
                      <span>{formatZar(quote.balanceOnCompletion)}</span>
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-[#D9DEE4] pt-5 text-[13px] leading-[1.55] text-[#52606D] space-y-1.5">
                  <p>
                    <strong className="text-[#0A0A0A]">Direct WhatsApp / Call:</strong>
                  </p>
                  {BRAND.contacts.map((contact) => (
                    <div key={contact.tel} className="flex items-center justify-between">
                      <span>{contact.name}</span>
                      <a
                        href={`tel:${contact.tel}`}
                        className="font-semibold text-[#1F5FD6] underline underline-offset-4 tabular-nums"
                      >
                        {contact.displayPhone}
                      </a>
                    </div>
                  ))}
                  <p className="pt-2 text-[12px]">
                    Appointment is approved only once the required deposit is received.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
