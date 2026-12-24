import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUp,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import sunmargLogo from '@/assets/images/brand/sunmarg-india-logo.jpg';
import { siteConfig } from '@/config/site.config';
import { ROUTE_PATHS } from '@/routes/routePaths';

gsap.registerPlugin(ScrollTrigger);

const QUICK_LINKS = [
  { label: 'Home', to: ROUTE_PATHS.HOME },
  { label: 'About Us', to: ROUTE_PATHS.ABOUT },
  { label: 'Services', to: ROUTE_PATHS.SERVICES },
  { label: 'Our Work', to: ROUTE_PATHS.PORTFOLIO },
  { label: 'Contact Us', to: ROUTE_PATHS.CONTACT },
  { label: 'FAQs', to: '/#faq' },
];

const SERVICE_LINKS = [
  { label: 'Website Development', to: '/services/website-development' },
  { label: 'SEO Services', to: '/services/seo-services' },
  { label: 'Digital Marketing', to: '/services/social-media-marketing' },
  { label: 'Domain Registration', to: '/services/domain-registration' },
  { label: 'Web Hosting', to: '/services/web-hosting' },
  { label: 'Business Email', to: '/services/email-hosting' },
  { label: 'Google Workspace', to: '/services/google-workspace' },
  { label: 'Branding', to: '/services/website-development' },
];

export function Footer() {
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.footer-col', {
        y: 20,
        duration: 0.55,
        stagger: 0.08,
        clearProps: 'transform',
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { email, phone, supportPhone, whatsapp } = siteConfig.contact;
  const { linkedin, instagram } = siteConfig.socialLinks;

  const emailHref = email ? `mailto:${email}` : ROUTE_PATHS.CONTACT;
  const phoneHref = phone ? `tel:${phone.replace(/\s+/g, '')}` : ROUTE_PATHS.CONTACT;
  const supportPhoneHref = supportPhone
    ? `tel:${supportPhone.replace(/\s+/g, '')}`
    : ROUTE_PATHS.CONTACT;

  return (
    <footer
      ref={footerRef}
      className="bg-[#063A18] text-white border-t border-white/15"
    >
      <div className="mx-auto w-[93%] sm:w-[94%] max-w-[1720px] py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1 – Company Introduction */}
          <div className="footer-col lg:col-span-4 space-y-5">
            <Link
              to={ROUTE_PATHS.HOME}
              aria-label="SUNMARG INDIA Home"
              className="inline-block bg-white px-3.5 py-2 shadow-sm"
            >
              <img
                src={sunmargLogo}
                alt="SUNMARG INDIA"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>

            <p
              style={{ fontFamily: 'var(--font-body)' }}
              className="max-w-sm text-[14.5px] leading-[1.65] text-emerald-50/80 font-medium"
            >
              Sunmarg India is a digital solutions company helping businesses
              build credible websites, establish reliable domains and hosting,
              and grow their online presence.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {linkedin ? (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-[#86EFAC] hover:bg-[#86EFAC] hover:text-[#063A18]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  aria-label="Connect with Sunmarg India"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-[#86EFAC] hover:bg-[#86EFAC] hover:text-[#063A18]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}

              {instagram ? (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-[#86EFAC] hover:bg-[#86EFAC] hover:text-[#063A18]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  aria-label="Follow Sunmarg India"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-[#86EFAC] hover:bg-[#86EFAC] hover:text-[#063A18]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}

              <Link
                to={ROUTE_PATHS.CONTACT}
                aria-label="Share or Contact"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-[#86EFAC] hover:bg-[#86EFAC] hover:text-[#063A18]"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Column 2 – Quick Links */}
          <div className="footer-col lg:col-span-2 space-y-4">
            <h3 className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-[#86EFAC]">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  {item.to.startsWith('/#') ? (
                    <a
                      href={item.to}
                      className="font-body text-[14.5px] font-medium text-emerald-50/80 transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="font-body text-[14.5px] font-medium text-emerald-50/80 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Our Services */}
          <div className="footer-col lg:col-span-3 space-y-4">
            <h3 className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-[#86EFAC]">
              Our Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {SERVICE_LINKS.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.to}
                    className="font-body text-[14.5px] font-medium text-emerald-50/80 transition-colors hover:text-white"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Contact Information */}
          <div className="footer-col lg:col-span-3 space-y-4">
            <h3 className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-[#86EFAC]">
              Contact Information
            </h3>

            <ul className="space-y-3 text-[14px] text-emerald-50/85">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-[#86EFAC]" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-white/55">
                    Email
                  </span>
                  <a href={emailHref} className="hover:text-white transition-colors">
                    {email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[#86EFAC]" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-white/55">
                    Sales Inquiry
                  </span>
                  <a href={phoneHref} className="hover:text-white transition-colors">
                    {phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[#86EFAC]" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-white/55">
                    Technical Support
                  </span>
                  <a href={supportPhoneHref} className="hover:text-white transition-colors">
                    {supportPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="h-4 w-4 mt-0.5 shrink-0 text-[#86EFAC]" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-white/55">
                    WhatsApp
                  </span>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/30 underline-offset-4 hover:text-white"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </li>
            </ul>

            {/* Call Now & Email Us Buttons */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {phone ? (
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-2 bg-white px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-[#063A18] transition-colors hover:bg-[#86EFAC]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              ) : (
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  className="inline-flex items-center gap-2 bg-white px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-[#063A18] transition-colors hover:bg-[#86EFAC]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Now</span>
                </Link>
              )}

              {email ? (
                <a
                  href={emailHref}
                  className="inline-flex items-center gap-2 border border-white/30 bg-white/10 px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#063A18]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email Us</span>
                </a>
              ) : (
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  className="inline-flex items-center gap-2 border border-white/30 bg-white/10 px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#063A18]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email Us</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/15 pt-6">
          <p className="font-body text-[13px] font-medium text-emerald-50/70">
            &copy; 2026 Sunmarg India. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-4 py-2 font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#86EFAC] hover:bg-[#86EFAC] hover:text-[#063A18] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
