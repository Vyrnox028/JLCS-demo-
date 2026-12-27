import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsUrl,
  buildWhatsAppEnquiryUrl,
  buildWhatsAppUrl,
  formatEnquiryMessage,
  sanitizePhoneDigits,
  validateEnquiryForm,
} from './whatsapp';

test('sanitizePhoneDigits strips spaces, plus signs, and dashes', () => {
  assert.equal(sanitizePhoneDigits('+91 93349 13509'), '919334913509');
  assert.equal(sanitizePhoneDigits('(933) 491-3509'), '9334913509');
});

test('validateEnquiryForm flags missing required fields', () => {
  const errors = validateEnquiryForm({
    name: '   ',
    phone: '',
    location: '',
    requirement: '',
    preferredDate: '',
    details: '',
  });
  assert.equal(errors.name, 'Please enter your name.');
  assert.equal(errors.location, 'Please enter the work location or site area.');
  assert.equal(errors.phone, undefined);
});

test('validateEnquiryForm checks phone length only when provided', () => {
  const invalid = validateEnquiryForm({
    name: 'Amit',
    phone: '12345',
    location: 'Zero Mile, Purnea',
    requirement: '',
    preferredDate: '',
    details: '',
  });
  assert.ok(invalid.phone);

  const valid = validateEnquiryForm({
    name: 'Amit Kumar',
    phone: '+91 98765 43210',
    location: 'Zero Mile, Purnea',
    requirement: 'Crane hire (Sample)',
    preferredDate: '2027-01-10',
    details: 'Confirm timing on call',
  });
  assert.deepEqual(valid, {});
});

test('formatEnquiryMessage includes submitted details without fabricating capacity or rates', () => {
  const message = formatEnquiryMessage({
    name: 'Rakesh',
    phone: '9876543210',
    location: 'LakhanjhariDamka Road',
    requirement: 'Crane hire (Sample)',
    preferredDate: '2027-02-05',
    details: 'Steel beam unloading',
  });
  assert.ok(message.includes('Hello Jay Laxmi Crane Service,'));
  assert.ok(message.includes('Name: Rakesh'));
  assert.ok(message.includes('Phone: 9876543210'));
  assert.ok(message.includes('Work Location: LakhanjhariDamka Road'));
  assert.ok(message.includes('Requirement: Crane hire (Sample)'));
  assert.ok(message.includes('Preferred Date: 2027-02-05'));
  assert.ok(message.includes('Details: Steel beam unloading'));
  assert.equal(/\bton\b|24\/7|₹/i.test(message), false);
});

test('buildWhatsAppEnquiryUrl encodes message onto wa.me link', () => {
  const url = buildWhatsAppEnquiryUrl(
    {
      name: 'Suresh',
      phone: '',
      location: 'Purnea',
      requirement: '',
      preferredDate: '',
      details: '',
    },
    '+91 93349 13509'
  );
  assert.ok(url.startsWith('https://wa.me/919334913509?text='));
  assert.ok(url.includes(encodeURIComponent('Name: Suresh')));
  assert.ok(url.includes(encodeURIComponent('Work Location: Purnea')));
});

test('buildWhatsAppUrl returns clean base url without message', () => {
  assert.equal(buildWhatsAppUrl('', '919334913509'), 'https://wa.me/919334913509');
});

test('buildGoogleMapsUrl builds an external Google Maps search URL', () => {
  const url = buildGoogleMapsUrl('Zero Mile, LakhanjhariDamka Road, Purnea, Bihar');
  assert.equal(
    url,
    'https://www.google.com/maps/search/?api=1&query=Zero%20Mile%2C%20LakhanjhariDamka%20Road%2C%20Purnea%2C%20Bihar'
  );
});
