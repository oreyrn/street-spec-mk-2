import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCallOutFee,
  calculateQuote,
  isValidSaPhone,
  validateBookingForm,
  buildWhatsAppSummaryMessage,
  buildWhatsAppUrl,
  formatZar,
} from './pricing';

test('call-out fee is free within 0–10 km and clamps negative/invalid values', () => {
  assert.equal(calculateCallOutFee(-5), 0);
  assert.equal(calculateCallOutFee(0), 0);
  assert.equal(calculateCallOutFee(5), 0);
  assert.equal(calculateCallOutFee(10), 0);
  assert.equal(calculateCallOutFee(Number.NaN), 0);
});

test('call-out fee adds R70 per additional 10 km block beyond 10 km', () => {
  assert.equal(calculateCallOutFee(11), 70);
  assert.equal(calculateCallOutFee(20), 70);
  assert.equal(calculateCallOutFee(21), 140);
  assert.equal(calculateCallOutFee(30), 140);
  assert.equal(calculateCallOutFee(35), 210);
});

test('calculateQuote handles one-off package, add-ons, distance, and 50% deposit', () => {
  const quote = calculateQuote({
    packageId: 'full-valet',
    vehicleSize: 'suv_bakkie',
    selectedAddOnIds: ['headlight-restoration', 'engine-bay', 'pet-hair'],
    distanceKm: 24,
  });

  // R2500 + R500 + R350 + R140 (24 km -> 2 extra blocks) = R3490
  assert.equal(quote.packagePrice, 2500);
  assert.equal(quote.addOnsTotal, 850);
  assert.equal(quote.callOutFee, 140);
  assert.equal(quote.estimatedTotal, 3490);
  assert.equal(quote.depositRequired, 1745);
  assert.equal(quote.balanceOnCompletion, 1745);
  assert.equal(quote.hasQuoteOnlyAddOn, true);
  assert.equal(quote.isMonthly, false);
});

test('calculateQuote sets full first-month amount upfront for monthly plans', () => {
  const quote = calculateQuote({
    packageId: 'plan-executive-care',
    vehicleSize: 'hatch_sedan',
    selectedAddOnIds: [],
    distanceKm: 8,
  });

  assert.equal(quote.packagePrice, 850);
  assert.equal(quote.callOutFee, 0);
  assert.equal(quote.estimatedTotal, 850);
  assert.equal(quote.depositRequired, 850);
  assert.equal(quote.balanceOnCompletion, 0);
  assert.equal(quote.isMonthly, true);
});

test('isValidSaPhone accepts standard SA local and +27 formats', () => {
  assert.equal(isValidSaPhone('068 557 0635'), true);
  assert.equal(isValidSaPhone('0722030791'), true);
  assert.equal(isValidSaPhone('+27 68 557 0635'), true);
  assert.equal(isValidSaPhone('27722030791'), true);
  assert.equal(isValidSaPhone('12345'), false);
  assert.equal(isValidSaPhone('abc'), false);
});

test('validateBookingForm catches missing required fields and passes complete input', () => {
  const emptyErrors = validateBookingForm({
    customerName: '',
    phone: '',
    vehicleMakeModel: '',
    address: '',
    preferredDate: '',
    packageId: '',
    vehicleSize: 'hatch_sedan',
    selectedAddOnIds: [],
    distanceKm: 5,
    notes: '',
  });

  assert.ok(emptyErrors.customerName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.vehicleMakeModel);
  assert.ok(emptyErrors.address);
  assert.ok(emptyErrors.preferredDate);
  assert.ok(emptyErrors.packageId);

  const validErrors = validateBookingForm({
    customerName: 'Thabo M.',
    phone: '082 123 4567',
    vehicleMakeModel: 'VW Golf 7 GTI',
    address: 'Meyersdal, Alberton',
    preferredDate: '2026-12-22',
    packageId: 'full-mini-valet',
    vehicleSize: 'hatch_sedan',
    selectedAddOnIds: ['clay-bar'],
    distanceKm: 12,
    notes: 'Shaded driveway available',
  });

  assert.deepEqual(validErrors, {});
});

test('WhatsApp message and URL encode booking details cleanly', () => {
  const msg = buildWhatsAppSummaryMessage(
    {
      customerName: 'Thabo M.',
      phone: '082 123 4567',
      vehicleMakeModel: 'BMW 320d',
      address: 'New Redruth, Alberton',
      preferredDate: '2026-12-22',
      packageId: 'standard-wash-go',
      vehicleSize: 'hatch_sedan',
      selectedAddOnIds: ['engine-bay'],
      distanceKm: 10,
      notes: '',
    },
    2,
  );

  assert.match(msg, /Street Spec Detailing/);
  assert.match(msg, /BMW 320d \(Hatch\/Sedan\)/);
  assert.match(msg, /FREE/);
  assert.match(msg, /2 selected/);
  assert.match(msg, new RegExp(formatZar(750)));

  const url = buildWhatsAppUrl('27685570635', msg);
  assert.ok(url.startsWith('https://wa.me/27685570635?text='));
  assert.ok(!url.includes('\n'));
});
