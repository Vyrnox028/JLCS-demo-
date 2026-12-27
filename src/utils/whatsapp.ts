export interface EnquiryFormValues {
  name: string;
  phone: string;
  location: string;
  requirement: string;
  preferredDate: string;
  details: string;
}

export interface EnquiryFormErrors {
  name?: string;
  phone?: string;
  location?: string;
}

export const INITIAL_ENQUIRY_VALUES: EnquiryFormValues = {
  name: '',
  phone: '',
  location: '',
  requirement: '',
  preferredDate: '',
  details: '',
};

const DEFAULT_WHATSAPP_DIGITS = '919334913509';

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const trimmedPhone = values.phone.trim();
  if (trimmedPhone) {
    const digits = sanitizePhoneDigits(trimmedPhone);
    if (digits.length < 10 || digits.length > 13) {
      errors.phone = 'Enter a valid 10-digit phone number or leave blank.';
    }
  }

  if (!values.location.trim()) {
    errors.location = 'Please enter the work location or site area.';
  }

  return errors;
}

export function formatEnquiryMessage(
  values: EnquiryFormValues,
  businessName = 'Jay Laxmi Crane Service'
): string {
  const lines: string[] = [
    `Hello ${businessName},`,
    'I would like to enquire about crane service (from demo website).',
    '',
    `Name: ${values.name.trim()}`,
  ];

  if (values.phone.trim()) {
    lines.push(`Phone: ${values.phone.trim()}`);
  }

  lines.push(`Work Location: ${values.location.trim()}`);

  if (values.requirement.trim()) {
    lines.push(`Requirement: ${values.requirement.trim()}`);
  }

  if (values.preferredDate.trim()) {
    lines.push(`Preferred Date: ${values.preferredDate.trim()}`);
  }

  if (values.details.trim()) {
    lines.push(`Details: ${values.details.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message?: string,
  whatsappDigits = DEFAULT_WHATSAPP_DIGITS
): string {
  const cleanDigits = sanitizePhoneDigits(whatsappDigits) || DEFAULT_WHATSAPP_DIGITS;
  const base = `https://wa.me/${cleanDigits}`;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export function buildWhatsAppEnquiryUrl(
  values: EnquiryFormValues,
  whatsappDigits = DEFAULT_WHATSAPP_DIGITS,
  businessName = 'Jay Laxmi Crane Service'
): string {
  const message = formatEnquiryMessage(values, businessName);
  return buildWhatsAppUrl(message, whatsappDigits);
}

export function buildGoogleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query.trim())}`;
}
