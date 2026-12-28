import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { contactDetails, enquiryServices } from '@/data/contact/contactData';
import { phpCmsApi } from '@/services/phpCmsApi';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  service: enquiryServices[0],
  message: '',
  companyWebsite: '',
};

export function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'handoff' | 'error'
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief summary of your requirements (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    try {
      await phpCmsApi.submitEnquiry({
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        service: formData.service,
        message: formData.message,
        companyWebsite: formData.companyWebsite,
        sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/contact',
      });

      setStatus('success');
      setFormData(INITIAL_FORM);
    } catch (err) {
      // If server returned a validation or rate-limit message, show it directly; otherwise provide email/WhatsApp handoff
      if (err?.status === 400 || err?.status === 429) {
        setStatus('error');
        setServerError(err.message || 'Please check your enquiry details and try again.');
      } else {
        setStatus('handoff');
      }
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Enquiry: ${formData.service} - ${formData.fullName}`,
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${formData.fullName}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\n\nMessage:\n${formData.message}`,
  );
  const whatsappText = encodeURIComponent(
    `Hello Sunmarg India, I am ${formData.fullName} (${formData.phone}, ${formData.email}). I am interested in ${formData.service}. ${formData.message}`,
  );

  return (
    <div className="rounded-2xl border border-[#0A5424]/15 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
      <div className="mb-6">
        <h2 className="font-heading text-[26px] sm:text-[32px] font-extrabold tracking-[-0.02em] text-[#062E14]">
          Tell Us About Your Requirements
        </h2>
        <p
          style={{ fontFamily: 'var(--font-body)' }}
          className="mt-2 text-[15px] leading-[1.6] text-[#1D3B28]/85 font-medium"
        >
          Share a few details about your project, and our team will get in touch
          with you.
        </p>
      </div>

      {status === 'success' && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl border border-[#0A5424]/30 bg-[#E6F1EA] p-4 text-[#062E14]"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0A5424] mt-0.5" aria-hidden="true" />
          <div className="text-sm font-medium">
            Thank you for reaching out. Your enquiry has been submitted and our
            team will contact you shortly.
          </div>
        </div>
      )}

      {status === 'handoff' && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-[#0A5424]/25 bg-[#FAF9F5] p-5 text-[#062E14] space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0A5424] mt-0.5" aria-hidden="true" />
            <p className="text-sm font-semibold">
              Your details are validated and ready. Choose how you would like to
              send this enquiry directly to our team:
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${contactDetails.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0A5424] px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-[#EA580C]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Send via Email App</span>
            </a>
            <a
              href={`${contactDetails.whatsapp}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#0A5424]/25 bg-white px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.1em] text-[#062E14] hover:border-[#0A5424]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#0A5424]" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-900"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
          <div className="text-sm font-medium">{serverError}</div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="companyWebsite">Company Website</label>
          <input
            id="companyWebsite"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.companyWebsite}
            onChange={handleChange}
          />
        </div>
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block font-heading text-xs font-extrabold uppercase tracking-[0.1em] text-[#062E14]"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-[#0A5424] focus:outline-none focus:ring-2 focus:ring-[#0A5424]/20"
            required
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-semibold text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block font-heading text-xs font-extrabold uppercase tracking-[0.1em] text-[#062E14]"
            >
              Phone Number *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your mobile number"
              className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-[#0A5424] focus:outline-none focus:ring-2 focus:ring-[#0A5424]/20"
              required
            />
            {errors.phone && (
              <p className="mt-1 text-xs font-semibold text-red-600">{errors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block font-heading text-xs font-extrabold uppercase tracking-[0.1em] text-[#062E14]"
            >
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-[#0A5424] focus:outline-none focus:ring-2 focus:ring-[#0A5424]/20"
              required
            />
            {errors.email && (
              <p className="mt-1 text-xs font-semibold text-red-600">{errors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="service"
            className="mb-1.5 block font-heading text-xs font-extrabold uppercase tracking-[0.1em] text-[#062E14]"
          >
            Service Interested In
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-[15px] font-medium text-slate-900 focus:border-[#0A5424] focus:outline-none focus:ring-2 focus:ring-[#0A5424]/20"
          >
            {enquiryServices.map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block font-heading text-xs font-extrabold uppercase tracking-[0.1em] text-[#062E14]"
          >
            Your Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us briefly about your requirements..."
            className="w-full rounded-lg border border-slate-300 bg-white p-4 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-[#0A5424] focus:outline-none focus:ring-2 focus:ring-[#0A5424]/20"
            required
          />
          {errors.message && (
            <p className="mt-1 text-xs font-semibold text-red-600">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0A5424] px-7 py-4 font-heading text-[14px] font-extrabold uppercase tracking-[0.12em] text-white shadow-md transition-colors hover:bg-[#EA580C] disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424] focus-visible:ring-offset-2"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
