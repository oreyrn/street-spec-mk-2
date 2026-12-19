import {
  ADD_ONS,
  BRAND,
  MONTHLY_PLANS,
  ONE_OFF_PACKAGES,
  VEHICLE_SIZE_LABELS,
  type ServicePackage,
  type VehicleSize,
} from '../data/content';

export const FREE_RADIUS_KM = 10;
export const EXTRA_KM_STEP = 10;
export const FEE_PER_STEP_ZAR = 70;

export function getAllPackages(): ServicePackage[] {
  return [...ONE_OFF_PACKAGES, ...MONTHLY_PLANS];
}

export function getPackageById(id: string): ServicePackage | undefined {
  return getAllPackages().find((pkg) => pkg.id === id);
}

/**
 * Computes mobile call-out fee in ZAR:
 * 0–10 km: R0 (free)
 * Beyond 10 km: R70 per additional 10 km block (rounded up).
 */
export function calculateCallOutFee(distanceKm: number): number {
  if (!Number.isFinite(distanceKm) || distanceKm <= FREE_RADIUS_KM) {
    return 0;
  }
  const extraKm = distanceKm - FREE_RADIUS_KM;
  const blocks = Math.ceil(extraKm / EXTRA_KM_STEP);
  return blocks * FEE_PER_STEP_ZAR;
}

export function formatZar(amount: number): string {
  return `R${amount.toLocaleString('en-ZA')}`;
}

export interface QuoteBreakdown {
  packagePrice: number;
  addOnsTotal: number;
  callOutFee: number;
  estimatedTotal: number;
  depositRequired: number;
  balanceOnCompletion: number;
  hasQuoteOnlyAddOn: boolean;
  isMonthly: boolean;
}

export function calculateQuote(params: {
  packageId: string;
  vehicleSize: VehicleSize;
  selectedAddOnIds: string[];
  distanceKm: number;
}): QuoteBreakdown {
  const pkg = getPackageById(params.packageId);
  const packagePrice = pkg ? pkg.prices[params.vehicleSize] : 0;
  const isMonthly = pkg?.category === 'monthly';

  const selectedAddOns = ADD_ONS.filter((addon) =>
    params.selectedAddOnIds.includes(addon.id),
  );

  let addOnsTotal = 0;
  let hasQuoteOnlyAddOn = false;

  for (const addon of selectedAddOns) {
    if (addon.price === null) {
      hasQuoteOnlyAddOn = true;
    } else {
      addOnsTotal += addon.price;
    }
  }

  const callOutFee = calculateCallOutFee(params.distanceKm);
  const estimatedTotal = packagePrice + addOnsTotal + callOutFee;

  // Monthly plans require first month upfront; one-off jobs require 50% deposit.
  const depositRequired = isMonthly ? estimatedTotal : Math.round(estimatedTotal * 0.5);
  const balanceOnCompletion = estimatedTotal - depositRequired;

  return {
    packagePrice,
    addOnsTotal,
    callOutFee,
    estimatedTotal,
    depositRequired,
    balanceOnCompletion,
    hasQuoteOnlyAddOn,
    isMonthly,
  };
}

export interface BookingFormInput {
  customerName: string;
  phone: string;
  vehicleMakeModel: string;
  address: string;
  preferredDate: string;
  packageId: string;
  vehicleSize: VehicleSize;
  selectedAddOnIds: string[];
  distanceKm: number;
  notes: string;
}

export type BookingFormErrors = Partial<Record<keyof BookingFormInput, string>>;

/**
 * Validates South African mobile/landline phone numbers (digits/spaces/+/-).
 * Accepts 10 digits starting with 0, or +27 / 27 followed by 9 digits.
 */
export function isValidSaPhone(raw: string): boolean {
  const digits = raw.replace(/[^\d+]/g, '');
  if (/^0\d{9}$/.test(digits)) return true;
  if (/^(\+?27)\d{9}$/.test(digits)) return true;
  return false;
}

export function validateBookingForm(input: BookingFormInput): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (input.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your name.';
  }

  if (!input.phone.trim()) {
    errors.phone = 'Please enter a phone or WhatsApp number.';
  } else if (!isValidSaPhone(input.phone.trim())) {
    errors.phone = 'Enter a valid South African number (e.g. 068 557 0635).';
  }

  if (!getPackageById(input.packageId)) {
    errors.packageId = 'Please select a package or plan.';
  }

  if (input.vehicleMakeModel.trim().length < 2) {
    errors.vehicleMakeModel = 'Please enter your vehicle make and model.';
  }

  if (input.address.trim().length < 4) {
    errors.address = 'Please enter your suburb or street address.';
  }

  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please select a preferred date.';
  }

  return errors;
}

export function buildWhatsAppSummaryMessage(
  input: BookingFormInput,
  photoCount: number,
): string {
  const pkg = getPackageById(input.packageId);
  const quote = calculateQuote({
    packageId: input.packageId,
    vehicleSize: input.vehicleSize,
    selectedAddOnIds: input.selectedAddOnIds,
    distanceKm: input.distanceKm,
  });

  const addOnNames = ADD_ONS.filter((a) => input.selectedAddOnIds.includes(a.id)).map(
    (a) => `${a.name} (${a.priceLabel})`,
  );

  const lines = [
    `Hi ${BRAND.name}, I'd like to book a mobile detail.`,
    '',
    `Name: ${input.customerName.trim()}`,
    `Phone: ${input.phone.trim()}`,
    `Vehicle: ${input.vehicleMakeModel.trim()} (${VEHICLE_SIZE_LABELS[input.vehicleSize]})`,
    `Service: ${pkg ? pkg.name : input.packageId}${pkg?.billingSuffix ? ` (${formatZar(quote.packagePrice)} ${pkg.billingSuffix})` : ` (${formatZar(quote.packagePrice)})`}`,
  ];

  if (addOnNames.length > 0) {
    lines.push(`Add-ons: ${addOnNames.join(', ')}`);
  }

  lines.push(`Location: ${input.address.trim()}`);
  lines.push(
    `Estimated distance: ${input.distanceKm} km (Call-out: ${quote.callOutFee === 0 ? 'FREE' : formatZar(quote.callOutFee)})`,
  );
  lines.push(`Preferred date: ${input.preferredDate}`);
  lines.push(
    `Estimated total: ${formatZar(quote.estimatedTotal)}${quote.hasQuoteOnlyAddOn ? ' + quote-on-assessment items' : ''}`,
  );
  lines.push(
    quote.isMonthly
      ? `First month upfront: ${formatZar(quote.depositRequired)}`
      : `50% deposit to confirm: ${formatZar(quote.depositRequired)}`,
  );
  lines.push(
    photoCount > 0
      ? `Photos ready to attach here: ${photoCount} selected`
      : 'Photos: I will attach vehicle photos in this chat for assessment.',
  );

  if (input.notes.trim()) {
    lines.push(`Notes: ${input.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
