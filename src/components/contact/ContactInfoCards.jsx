import {
  Briefcase,
  Clock,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { contactDetails } from '@/data/contact/contactData';

export function ContactInfoCards() {
  const cards = [
    {
      title: 'Sales Inquiry',
      subtitle: 'Project & Service Enquiries',
      value: contactDetails.phones[0].display,
      href: contactDetails.phones[0].href,
      Icon: Briefcase,
    },
    {
      title: 'Technical Support',
      subtitle: 'Hosting, Email & Assistance',
      value: contactDetails.phones[1].display,
      href: contactDetails.phones[1].href,
      Icon: Headphones,
    },
    {
      title: 'Email Us',
      subtitle: 'Direct Business Correspondence',
      value: contactDetails.email,
      href: `mailto:${contactDetails.email}`,
      Icon: Mail,
    },
    {
      title: 'WhatsApp Desk',
      subtitle: 'Quick Consultation & Chat',
      value: 'Chat on WhatsApp',
      href: contactDetails.whatsapp,
      external: true,
      Icon: MessageCircle,
    },
    {
      title: 'Registered Office',
      subtitle: 'Khetwadi, Girgaon, South Mumbai',
      value: 'Get Directions',
      href: contactDetails.directionsUrl,
      external: true,
      Icon: MapPin,
    },
    {
      title: 'Business Hours',
      subtitle: 'Scheduled Consultations',
      value:
        contactDetails.businessHours.length > 0
          ? contactDetails.businessHours.map((r) => `${r.day}: ${r.time}`).join(' | ')
          : 'Book an Enquiry',
      href: '#enquiry-section',
      Icon: Clock,
    },
  ];

  return (
    <section
      aria-labelledby="contact-info-heading"
      className="bg-[#FAF9F5] py-14 sm:py-18 lg:py-20 text-[#062E14]"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px]">
        <div className="mb-10 text-center max-w-2xl mx-auto space-y-2.5">
          <h2
            id="contact-info-heading"
            className="font-heading text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#062E14]"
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map(({ title, subtitle, value, href, external, Icon }) => (
            <a
              key={title}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="group flex flex-col items-center justify-center rounded-xl border border-[#0A5424]/10 bg-white p-8 text-center shadow-[0_10px_35px_-12px_rgba(6,46,20,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0A5424]/30 hover:shadow-[0_18px_45px_-12px_rgba(6,46,20,0.18)]"
            >
              <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0A5424] text-white transition-colors duration-300 group-hover:bg-[#EA580C]">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>

              <h3 className="font-heading text-[18px] sm:text-[19px] font-extrabold text-[#062E14]">
                {title}
              </h3>

              <p
                style={{ fontFamily: 'var(--font-body)' }}
                className="mt-1.5 text-[14px] font-medium text-[#1D3B28]/75"
              >
                {subtitle}
              </p>

              <span className="mt-2 font-heading text-[15px] font-extrabold text-[#062E14] transition-colors group-hover:text-[#0A5424]">
                {value}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
