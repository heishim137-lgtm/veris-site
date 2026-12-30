export const BUSINESS = {
  name: 'VERIS',
  email: 'heishim137@gmail.com',
  phoneDisplay: '08164455601',
  phoneIntl: '+2348164455601',
  whatsappUrl: 'https://wa.me/2348164455601',
  slogan: 'BUILD BEYOND ORDINARY',
} as const;

/**
 * Apps Script web app URL, supplied at build time through VITE_ENQUIRY_ENDPOINT.
 * Empty means the form stays disabled with a clear notice.
 */
export const ENQUIRY_ENDPOINT: string = import.meta.env.VITE_ENQUIRY_ENDPOINT ?? '';
