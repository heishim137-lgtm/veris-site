import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, ENQUIRY_ENDPOINT } from '../lib/config';
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from '../data/content';
import { validateEnquiry, type EnquiryErrors, type EnquiryValues } from '../lib/validation';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const EMPTY_VALUES: EnquiryValues = {
  name: '',
  business: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  description: '',
  website: '',
};

const inputClass =
  'w-full rounded-2xl border border-white/10 bg-veris-bg/60 px-5 py-4 text-white placeholder:text-veris-muted/60 transition-colors focus:border-veris-accent focus:outline-none aria-[invalid=true]:border-red-400';

const REQUEST_TIMEOUT_MS = 15000;

export default function Contact() {
  const [values, setValues] = useState<EnquiryValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');
  // Synchronous guard against double-submits, in addition to disabling the button.
  const inFlight = useRef(false);

  const endpointReady = ENQUIRY_ENDPOINT.length > 0;

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current || status === 'submitting') return;

    // Honeypot filled: pretend success so bots get no signal.
    if (values.website) {
      setStatus('success');
      return;
    }

    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (!endpointReady) {
      setStatus('error');
      setServerMessage('The enquiry form is not connected yet. Please use email or WhatsApp instead.');
      return;
    }

    inFlight.current = true;
    setStatus('submitting');
    setServerMessage('');

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(ENQUIRY_ENDPOINT, {
        method: 'POST',
        // text/plain avoids a CORS preflight, which Apps Script cannot answer.
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: values.name,
          business: values.business,
          email: values.email,
          phone: values.phone,
          service: values.service,
          budget: values.budget,
          description: values.description,
          website: values.website,
        }),
        signal: controller.signal,
      });

      const data: { ok: boolean; error?: string } = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? 'Submission failed.');
      }

      setStatus('success');
      setValues(EMPTY_VALUES);
      setErrors({});
    } catch (error) {
      const timedOut = error instanceof DOMException && error.name === 'AbortError';
      setStatus('error');
      setServerMessage(
        timedOut
          ? 'The request took too long. Please check your connection and try again.'
          : error instanceof Error && error.message !== 'Failed to fetch'
            ? error.message
            : 'Your enquiry could not be sent. Please try again, or contact us by email or WhatsApp.'
      );
    } finally {
      window.clearTimeout(timeout);
      inFlight.current = false;
    }
  };

  const errorId = (key: keyof EnquiryValues) => (errors[key] ? `${key}-error` : undefined);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-xs uppercase tracking-[0.35em] text-veris-muted">Contact</p>
          <h2
            id="contact-heading"
            className="mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl"
          >
            HAVE SOMETHING IN MIND?
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-veris-muted">
            Let’s turn your next business idea into something meaningful.
          </p>

          <ul className="mt-12 flex flex-col gap-5 text-sm">
            <li>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="inline-flex items-center gap-3 text-white transition-colors hover:text-veris-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {BUSINESS.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${BUSINESS.phoneIntl}`}
                className="inline-flex items-center gap-3 text-white transition-colors hover:text-veris-accent"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-white transition-colors hover:text-veris-accent"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-7">
          {status === 'success' ? (
            <div
              role="status"
              className="flex flex-col gap-6 rounded-3xl border border-veris-accent/40 bg-veris-surface/60 p-10"
            >
              <CheckCircle2 className="h-10 w-10 text-veris-accent" aria-hidden="true" />
              <h3 className="font-display text-3xl font-semibold">Thank you. Your enquiry has been sent.</h3>
              <p className="text-veris-muted">
                We will review your project and get back to you using the details you provided.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="w-fit text-sm uppercase tracking-wider text-veris-accent underline underline-offset-4"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="relative grid gap-6 sm:grid-cols-2">
              {!endpointReady && (
                <p
                  role="status"
                  className="sm:col-span-2 rounded-2xl border border-white/15 p-4 text-sm text-veris-muted"
                >
                  The enquiry form is not connected yet. Please use email or WhatsApp in the meantime.
                </p>
              )}

              <Field id="name" label="Full name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errorId('name')}
                  className={inputClass}
                />
              </Field>

              <Field id="business" label="Business name" error={errors.business}>
                <input
                  id="business"
                  name="business"
                  autoComplete="organization"
                  value={values.business}
                  onChange={handleChange}
                  className={inputClass}
                />
              </Field>

              <Field id="email" label="Email address" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={!!errors.email}
                  aria-describedby={errorId('email')}
                  className={inputClass}
                />
              </Field>

              <Field id="phone" label="Phone number" error={errors.phone}>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={values.phone}
                  onChange={handleChange}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errorId('phone')}
                  className={inputClass}
                />
              </Field>

              <Field id="service" label="Service required" error={errors.service}>
                <select
                  id="service"
                  name="service"
                  value={values.service}
                  onChange={handleChange}
                  aria-invalid={!!errors.service}
                  aria-describedby={errorId('service')}
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-veris-surface">
                      {option}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="budget" label="Project budget" error={errors.budget}>
                <select
                  id="budget"
                  name="budget"
                  value={values.budget}
                  onChange={handleChange}
                  aria-invalid={!!errors.budget}
                  aria-describedby={errorId('budget')}
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select a range
                  </option>
                  {BUDGET_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-veris-surface">
                      {option}
                    </option>
                  ))}
                </select>
              </Field>

              <div className="sm:col-span-2">
                <Field id="description" label="Project description" error={errors.description}>
                  <textarea
                    id="description"
                    name="description"
                    rows={5}
                    value={values.description}
                    onChange={handleChange}
                    aria-invalid={!!errors.description}
                    aria-describedby={errorId('description')}
                    className={`${inputClass} resize-y`}
                  />
                </Field>
              </div>

              {/* Honeypot: visually and accessibly hidden from people. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Leave this field empty</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={handleChange}
                />
              </div>

              {status === 'error' && serverMessage && (
                <p role="alert" className="sm:col-span-2 text-sm text-red-400">
                  {serverMessage}
                </p>
              )}

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === 'submitting' || !endpointReady}
                  className="inline-flex w-full items-center justify-center rounded-full bg-veris-accent px-8 py-4 font-display text-sm font-semibold uppercase tracking-wider text-veris-bg transition-transform duration-300 hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 sm:w-auto"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs uppercase tracking-[0.2em] text-veris-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
