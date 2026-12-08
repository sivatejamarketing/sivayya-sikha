import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, MapPin, Clock, CheckCircle2, AlertCircle, Send, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/media';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import WhatsAppButton from '../components/WhatsAppButton';

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

interface SubmissionSuccess {
  referenceId: string;
  receivedAt: string;
  message: string;
}

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
  { label: 'Pinterest', href: 'https://pinterest.com' },
];

export default function Contact() {
  useDocumentTitle(
    'Contact | ALA – Sculpture Artist',
    'Contact ALA – Sculpture Artist at +91 79890 57006 for sculpture acquisitions, private commissions, and WhatsApp studio enquiries.'
  );

  const [searchParams] = useSearchParams();
  const prefilledSubject = searchParams.get('subject') || '';

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    subject: prefilledSubject,
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setForm((prev) => ({ ...prev, subject: prefilledSubject }));
    }
  }, [prefilledSubject]);

  const validateClient = (data: FormState): FieldErrors => {
    const errors: FieldErrors = {};
    if (data.name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const phoneRegex = /^[0-9+\-()\s]{6,25}$/;
    if (!phoneRegex.test(data.phone.trim())) {
      errors.phone = 'Please provide a valid phone number.';
    }
    if (data.subject.trim().length < 2) {
      errors.subject = 'Please specify a subject for your enquiry.';
    }
    if (data.message.trim().length < 10) {
      errors.message = 'Please share a brief message (at least 10 characters).';
    }
    return errors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSuccess(null);

    const errors = validateClient(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        referenceId?: string;
        receivedAt?: string;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (!response.ok || !payload?.ok || !payload.referenceId) {
        if (payload?.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setServerError(
          payload?.error ||
            'Unable to submit your enquiry right now. Please try again or reach us directly via WhatsApp.'
        );
        return;
      }

      setSuccess({
        referenceId: payload.referenceId,
        receivedAt: payload.receivedAt || new Date().toISOString(),
        message: payload.message || 'Your enquiry has been received by the ALA studio.',
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setFieldErrors({});
    } catch {
      setServerError(
        'A network error occurred while sending your enquiry. Please check your connection or contact us on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappMessage = form.subject
    ? `Hello ALA Studio, I would like to enquire regarding: ${form.subject}${form.name ? ` (Name: ${form.name})` : ''}.`
    : 'Hello ALA Studio, I would like to enquire about your sculpture collection and bespoke commissions.';

  return (
    <div className="bg-[#171717] text-[#F2EEE5] pt-20 min-h-screen">
      {/* Page Header */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 border-b border-[#B69A70]/20">
        <div className="max-w-[1360px] mx-auto">
          <p className="text-xs tracking-[0.24em] uppercase text-[#B69A70]">
            Private Studio Desk
          </p>
          <h1 className="mt-3 font-serif text-5xl sm:text-6xl font-medium text-[#FFFFFF]">
            Contact ALA
          </h1>
          <p className="mt-4 text-base text-[#F2EEE5]/75 max-w-2xl leading-relaxed">
            Reach out for private acquisitions, architectural commissions, exhibition loans, or
            studio visits.
          </p>
        </div>
      </section>

      {/* Main Split: Studio Information & Contact Form */}
      <section className="py-16 lg:py-24 px-6 lg:px-10">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details & WhatsApp */}
          <div className="lg:col-span-5 space-y-10">
            <div className="border border-[#B69A70]/30 bg-[#201E1C] p-8 space-y-6">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#B69A70]">Studio Brand</p>
                <h2 className="mt-2 font-serif text-3xl text-[#FFFFFF]">{BRAND.fullTitle}</h2>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#F2EEE5]/10">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#B69A70] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs tracking-[0.14em] uppercase text-[#F2EEE5]/55">Phone</p>
                    <a
                      href={BRAND.phoneHref}
                      className="mt-1 inline-block text-lg text-[#FFFFFF] hover:text-[#B69A70] transition-colors tabular-nums"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#B69A70] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs tracking-[0.14em] uppercase text-[#F2EEE5]/55">
                      Studio Address
                    </p>
                    <p className="mt-1 text-sm text-[#F2EEE5]/80 leading-relaxed">
                      {BRAND.addressPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#B69A70] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs tracking-[0.14em] uppercase text-[#F2EEE5]/55">
                      Studio Visits
                    </p>
                    <p className="mt-1 text-sm text-[#F2EEE5]/80 leading-relaxed">
                      {BRAND.hoursPlaceholder}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F2EEE5]/10">
                <WhatsAppButton
                  variant="gold"
                  label="WhatsApp Enquiry"
                  message={whatsappMessage}
                  className="w-full py-3.5"
                />
                <p className="mt-2.5 text-xs text-[#F2EEE5]/55 text-center">
                  Opens WhatsApp with a prefilled enquiry message to {BRAND.phoneDisplay}.
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="border border-[#B69A70]/20 bg-[#1B1917] p-7">
              <h3 className="text-xs tracking-[0.2em] uppercase text-[#B69A70]">
                Social & Studio Channels
              </h3>
              <div className="mt-4 flex flex-wrap gap-6">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#F2EEE5]/85 hover:text-[#B69A70] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A70]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Backend Contact Form */}
          <div className="lg:col-span-7 bg-[#F2EEE5] text-[#171717] p-8 sm:p-10 lg:p-12 border border-[#B69A70]/40">
            <p className="text-xs tracking-[0.22em] uppercase text-[#654B3B]">
              Direct Studio Enquiry
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
              Send a Message to ALA
            </h2>
            <p className="mt-2 text-sm text-[#171717]/70">
              Complete the form below and our studio desk will respond directly.
            </p>

            {success && (
              <div
                role="status"
                className="mt-6 p-5 bg-[#FFFFFF] border border-[#654B3B]/35 flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#654B3B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-serif text-xl font-medium text-[#171717]">
                    Enquiry Received
                  </p>
                  <p className="mt-1 text-sm text-[#171717]/80">{success.message}</p>
                  <p className="mt-2 text-xs text-[#654B3B] tabular-nums">
                    Reference ID: {success.referenceId}
                  </p>
                </div>
              </div>
            )}

            {serverError && (
              <div
                role="alert"
                className="mt-6 p-4 bg-[#FFFFFF] border border-[#9A3412] flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-[#9A3412] shrink-0 mt-0.5" />
                <p className="text-sm text-[#9A3412]">{serverError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs tracking-[0.14em] uppercase text-[#654B3B] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#654B3B]/25 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#654B3B] focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-[#9A3412]">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs tracking-[0.14em] uppercase text-[#654B3B] mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#654B3B]/25 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#654B3B] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-[#9A3412]">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs tracking-[0.14em] uppercase text-[#654B3B] mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+91 00000 00000"
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#654B3B]/25 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#654B3B] focus:outline-none"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-[#9A3412]">{fieldErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs tracking-[0.14em] uppercase text-[#654B3B] mb-2"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Sculpture acquisition or commission"
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#654B3B]/25 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#654B3B] focus:outline-none"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1.5 text-xs text-[#9A3412]">{fieldErrors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs tracking-[0.14em] uppercase text-[#654B3B] mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Share details of the sculpture, preferred material, architectural setting, or timeline..."
                  className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#654B3B]/25 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#654B3B] focus:outline-none resize-y"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-[#9A3412]">{fieldErrors.message}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 bg-[#171717] text-[#F2EEE5] text-xs tracking-[0.2em] uppercase font-semibold hover:bg-[#654B3B] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Studio Location / Google Maps Placeholder */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 border-t border-[#B69A70]/20 bg-[#1B1917]">
        <div className="max-w-[1360px] mx-auto">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
                Studio Location
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#FFFFFF]">
                Visiting the ALA Atelier
              </h2>
            </div>
            <p className="text-xs text-[#F2EEE5]/60">
              Google Maps Embed Placeholder — Replace with finalized studio coordinates
            </p>
          </div>

          {/* Architectural Stylized Map Placeholder */}
          <div className="relative w-full h-[340px] sm:h-[400px] bg-[#171717] border border-[#B69A70]/30 overflow-hidden flex items-center justify-center p-6">
            {/* Subtle architectural contour grid SVG */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="studio-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#B69A70" strokeWidth="0.6" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#studio-grid)" />
              <path
                d="M0 240 Q 320 170 680 230 T 1400 180"
                fill="none"
                stroke="#B69A70"
                strokeWidth="1.4"
              />
              <path
                d="M280 0 Q 340 200 420 420"
                fill="none"
                stroke="#654B3B"
                strokeWidth="1.2"
              />
            </svg>

            <div className="relative z-10 bg-[#201E1C]/95 border border-[#B69A70]/45 px-8 py-7 text-center max-w-md">
              <div className="w-11 h-11 mx-auto border border-[#B69A70] flex items-center justify-center text-[#B69A70]">
                <MapPin className="w-5 h-5" />
              </div>
              <p className="mt-4 font-serif text-2xl text-[#FFFFFF]">{BRAND.fullTitle}</p>
              <p className="mt-2 text-sm text-[#F2EEE5]/75 leading-relaxed">
                {BRAND.addressPlaceholder}
              </p>
              <p className="mt-3 text-xs tracking-[0.14em] uppercase text-[#B69A70]">
                Google Maps Embed Slot · Private Viewing by Appointment
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
