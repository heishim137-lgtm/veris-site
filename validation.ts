import { BUDGET_OPTIONS, SERVICE_OPTIONS } from '../data/content';

export interface EnquiryValues {
  name: string;
  business: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  /** Honeypot field. Hidden from people; bots tend to fill it in. */
  website: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+0-9\s()-]{7,20}$/;
const MAX_FIELD_LENGTH = 2000;

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!(SERVICE_OPTIONS as readonly string[]).includes(values.service)) {
    errors.service = 'Please choose a service.';
  }
  if (!(BUDGET_OPTIONS as readonly string[]).includes(values.budget)) {
    errors.budget = 'Please choose a budget range.';
  }
  if (values.description.trim().length < 20) {
    errors.description = 'Please describe your project in at least 20 characters.';
  }

  (Object.keys(values) as (keyof EnquiryValues)[]).forEach((key) => {
    if (values[key].length > MAX_FIELD_LENGTH) {
      errors[key] = 'This field is too long.';
    }
  });

  return errors;
}
