import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { contactDetails } from '@/data/contact/contactData';

export function ContactInfoCards() {
  return (
    <section
      aria-labelledby="contact-info-heading"
      className="bg-[#E6F1EA] py-14 sm:py-18 lg:py-20 text-[#062E14]"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="mb-10 max-w-2xl space-y-2.5">
          <h2
            id="contact-info-heading"
            className="font-heading text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#062E14]"
          >
            {contactDetails.heading}
          </h2>
          <p
            style={{ fontFamily: 'var(--font-body)' }}
            className="text-[15.5px] sm:text-[17px] leading-[1.6] text-[#1D3B28]/85 font-medium"
          >
            {contactDetails.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1 – Visit Our Office */}
          <div className="flex flex-col justify-between rounded-xl border border-[#0A5424]/15 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0A5424]/40">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#E6F1EA] text-[#0A5424] mb-4">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-extrabold text-[#062E14]">
                Visit Our Office
              </h3>
              <p
                style={{ fontFamily: 'var(--font-body)' }}
                className="mt-2.5 text-[14px] leading-[1.6] text-[#1D3B28]/85 font-medium"
              >
                {contactDetails.address}
              </p>
            </div>
            <a
              href={contactDetails.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-[#0A5424] hover:text-[#EA580C]"
            >
              <span>Get Directions</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Card 2 – Call Us */}
          <div className="flex flex-col justify-between rounded-xl border border-[#0A5424]/15 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0A5424]/40">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#E6F1EA] text-[#0A5424] mb-4">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-extrabold text-[#062E14]">
                Call Us
              </h3>
              <div className="mt-3 space-y-2.5">
                {contactDetails.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="block font-heading text-[15.5px] font-bold text-[#062E14] transition-colors hover:text-[#EA580C]"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
            <span className="mt-5 font-heading text-xs font-bold uppercase tracking-[0.12em] text-[#0A5424]/70">
              Tap number to call directly
            </span>
          </div>

          {/* Card 3 – Email Us */}
          <div className="flex flex-col justify-between rounded-xl border border-[#0A5424]/15 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0A5424]/40">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#E6F1EA] text-[#0A5424] mb-4">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-extrabold text-[#062E14]">
                Email Us
              </h3>
              <a
                href={`mailto:${contactDetails.email}`}
                className="mt-3 block break-all font-heading text-[15.5px] font-bold text-[#062E14] transition-colors hover:text-[#EA580C]"
              >
                {contactDetails.email}
              </a>
            </div>
            <a
              href={`mailto:${contactDetails.email}`}
              className="mt-5 inline-flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-[#0A5424] hover:text-[#EA580C]"
            >
              <span>Send an Email</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Card 4 – Business Hours (Configurable) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#0A5424]/15 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0A5424]/40">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#E6F1EA] text-[#0A5424] mb-4">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-extrabold text-[#062E14]">
                Business Hours
              </h3>
              {contactDetails.businessHours.length > 0 ? (
                <ul className="mt-3 space-y-1.5 text-[14px] font-medium text-[#1D3B28]/85">
                  {contactDetails.businessHours.map((row) => (
                    <li key={row.day} className="flex justify-between gap-2">
                      <span>{row.day}</span>
                      <span className="font-bold text-[#062E14]">{row.time}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p
                  style={{ fontFamily: 'var(--font-body)' }}
                  className="mt-2.5 text-[14px] leading-[1.6] text-[#1D3B28]/85 font-medium"
                >
                  Available for scheduled consultations and enquiries by phone,
                  email, or office appointment.
                </p>
              )}
            </div>
            <a
              href="#enquiry-section"
              className="mt-5 inline-flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-[#0A5424] hover:text-[#EA580C]"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
