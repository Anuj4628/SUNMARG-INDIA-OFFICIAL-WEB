import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  ChevronDown,
  Cloud,
  Code2,
  FileCheck2,
  Globe,
  Layers,
  Mail,
  Megaphone,
  Menu,
  Server,
  Share2,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import sunmargLogo from '@/assets/images/brand/sunmarg-india-logo.jpg';
import {
  MAIN_NAV_LINKS,
  NAVBAR_CERTIFICATIONS,
  NAVBAR_SERVICES,
} from '@/data/navigation/navigationData';
import { ROUTE_PATHS } from '@/routes/routePaths';

const SERVICE_ICONS = {
  globe: Globe,
  server: Server,
  mail: Mail,
  award: Award,
  code: Code2,
  trending: TrendingUp,
  share: Share2,
  cloud: Cloud,
  megaphone: Megaphone,
};

const CERT_ICONS = {
  award: Award,
  shield: ShieldCheck,
  badge: BadgeCheck,
  file: FileCheck2,
  building: Building2,
  layers: Layers,
};

export function Navbar() {
  const location = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [certOpen, setCertOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileCertOpen, setMobileCertOpen] = useState(false);

  const dropdownRef = useRef(null);
  const certDropdownRef = useRef(null);
  const closeTimerRef = useRef(null);
  const certCloseTimerRef = useRef(null);

  const isServicesActive = location.pathname.startsWith(ROUTE_PATHS.SERVICES);
  const isCertActive = location.pathname.startsWith(ROUTE_PATHS.CERTIFICATION);

  // Close menus on route change
  useEffect(() => {
    setServicesOpen(false);
    setCertOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setMobileCertOpen(false);
  }, [location.pathname]);

  // Close desktop dropdowns on outside click or Escape key
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
      if (certDropdownRef.current && !certDropdownRef.current.contains(event.target)) {
        setCertOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setCertOpen(false);
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (certCloseTimerRef.current) clearTimeout(certCloseTimerRef.current);
    };
  }, []);

  const handleMouseEnterServices = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setCertOpen(false);
    setServicesOpen(true);
  };

  const handleMouseLeaveServices = () => {
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 140);
  };

  const handleMouseEnterCert = () => {
    if (certCloseTimerRef.current) clearTimeout(certCloseTimerRef.current);
    setServicesOpen(false);
    setCertOpen(true);
  };

  const handleMouseLeaveCert = () => {
    certCloseTimerRef.current = setTimeout(() => {
      setCertOpen(false);
    }, 140);
  };

  const handleServicesKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setServicesOpen((prev) => !prev);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setServicesOpen(true);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full font-sans bg-white/95 backdrop-blur-md border-b-[3px] border-[#0d6e2e] shadow-[0_4px_24px_-8px_rgba(15,23,42,0.08)]">
      {/* Subtle 4-color brand hairline (Blue -> Deep Green -> Orange -> Yellow) */}
      <div
        className="h-[3px] w-full bg-gradient-to-r from-[#0284c7] via-[#0d6e2e] via-45% to-[#ea580c]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-24 lg:h-[104px] items-center justify-between gap-4 lg:gap-6">
          {/* LEFT: Official SUNMARG INDIA Logo */}
          <Link
            to={ROUTE_PATHS.HOME}
            aria-label="SUNMARG INDIA Home"
            className="group relative flex shrink-0 items-center py-2 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d6e2e] focus-visible:ring-offset-4 rounded-lg"
          >
            <img
              src={sunmargLogo}
              alt="SUNMARG INDIA"
              className="h-14 sm:h-16 lg:h-[70px] xl:h-[78px] w-auto max-w-none object-contain transition-transform duration-300 ease-out group-hover:scale-[1.025]"
            />
          </Link>

          {/* CENTER: Desktop Navigation Links (7 items) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center justify-center gap-4 lg:gap-5 xl:gap-7"
          >
            {MAIN_NAV_LINKS.map((item) => {
              if (item.dropdownKey === 'services') {
                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className="relative flex items-center"
                    onMouseEnter={handleMouseEnterServices}
                    onMouseLeave={handleMouseLeaveServices}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="menu"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      onKeyDown={handleServicesKeyDown}
                      className={`group relative inline-flex items-center gap-1.5 py-2.5 text-[17px] xl:text-[18px] leading-[1.3] font-bold tracking-[-0.015em] whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d6e2e] focus-visible:ring-offset-4 rounded-md ${
                        isServicesActive || servicesOpen
                          ? 'text-[#0d6e2e]'
                          : 'text-slate-800 hover:text-[#ea580c]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180 text-[#ea580c]' : 'text-slate-500 group-hover:text-[#ea580c]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`pointer-events-none absolute bottom-0 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#0d6e2e] transition-transform duration-300 ease-out origin-left ${
                          isServicesActive || servicesOpen
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Desktop Services Mega-Dropdown */}
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          role="menu"
                          aria-label="Services Menu"
                          className="absolute left-1/2 top-full mt-3 w-[640px] -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)]"
                        >
                          <div className="h-[3px] w-full bg-gradient-to-r from-[#0284c7] via-[#0d6e2e] to-[#ea580c]" />
                          <div className="p-4">
                            <div className="mb-3 flex items-center justify-between px-2">
                              <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-slate-400">
                                Digital &amp; Business Solutions
                              </span>
                              <Link
                                to={ROUTE_PATHS.SERVICES}
                                onClick={() => setServicesOpen(false)}
                                className="inline-flex items-center gap-1 text-[13px] font-bold tracking-[-0.01em] text-[#0d6e2e] hover:text-[#ea580c] transition-colors"
                              >
                                View All Services
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                              {NAVBAR_SERVICES.map((service) => {
                                const IconComponent = SERVICE_ICONS[service.iconKey] || Globe;
                                return (
                                  <NavLink
                                    key={service.slug}
                                    to={service.path}
                                    role="menuitem"
                                    onClick={() => setServicesOpen(false)}
                                    className={({ isActive }) =>
                                      `group/item flex items-center gap-3 rounded-xl border p-3 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d6e2e] ${
                                        isActive
                                          ? 'border-[#0d6e2e]/30 bg-emerald-50/70 text-[#0d6e2e]'
                                          : 'border-transparent hover:border-orange-200/80 hover:bg-gradient-to-br hover:from-orange-50/70 hover:to-amber-50/40 text-slate-700'
                                      }`
                                    }
                                  >
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0d6e2e] transition-colors duration-200 group-hover/item:bg-[#ea580c] group-hover/item:text-white">
                                      <IconComponent className="h-4.5 w-4.5" aria-hidden="true" />
                                    </span>
                                    <span className="text-[14.5px] font-bold leading-snug tracking-[-0.01em] text-slate-800 group-hover/item:text-[#0d6e2e] transition-colors">
                                      {service.name}
                                    </span>
                                  </NavLink>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              if (item.dropdownKey === 'certification') {
                return (
                  <div
                    key={item.label}
                    ref={certDropdownRef}
                    className="relative flex items-center"
                    onMouseEnter={handleMouseEnterCert}
                    onMouseLeave={handleMouseLeaveCert}
                  >
                    <NavLink
                      to={item.path}
                      aria-expanded={certOpen}
                      aria-haspopup="menu"
                      onClick={() => setCertOpen(false)}
                      className={`group relative inline-flex items-center gap-1.5 py-2.5 text-[17px] xl:text-[18px] leading-[1.3] font-bold tracking-[-0.015em] whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d6e2e] focus-visible:ring-offset-4 rounded-md ${
                        isCertActive || certOpen
                          ? 'text-[#0d6e2e]'
                          : 'text-slate-800 hover:text-[#ea580c]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          certOpen ? 'rotate-180 text-[#ea580c]' : 'text-slate-500 group-hover:text-[#ea580c]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`pointer-events-none absolute bottom-0 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#0d6e2e] transition-transform duration-300 ease-out origin-left ${
                          isCertActive || certOpen
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                        aria-hidden="true"
                      />
                    </NavLink>

                    <AnimatePresence>
                      {certOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          role="menu"
                          aria-label="Certification Menu"
                          className="absolute left-1/2 top-full mt-3 w-[580px] -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)]"
                        >
                          <div className="h-[3px] w-full bg-gradient-to-r from-[#0284c7] via-[#0d6e2e] to-[#ea580c]" />
                          <div className="p-4">
                            <div className="mb-3 flex items-center justify-between px-2">
                              <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-slate-400">
                                Certifications &amp; Registrations
                              </span>
                              <Link
                                to={ROUTE_PATHS.CERTIFICATION}
                                onClick={() => setCertOpen(false)}
                                className="inline-flex items-center gap-1 text-[13px] font-bold tracking-[-0.01em] text-[#0d6e2e] hover:text-[#ea580c] transition-colors"
                              >
                                Overview
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              {NAVBAR_CERTIFICATIONS.map((cert) => {
                                const IconComponent = CERT_ICONS[cert.iconKey] || Award;
                                return (
                                  <NavLink
                                    key={cert.path}
                                    to={cert.path}
                                    end={cert.path === ROUTE_PATHS.CERTIFICATION}
                                    role="menuitem"
                                    onClick={() => setCertOpen(false)}
                                    className={({ isActive }) =>
                                      `group/item flex items-start gap-3 rounded-xl border p-3 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d6e2e] ${
                                        isActive
                                          ? 'border-[#0d6e2e]/30 bg-emerald-50/70 text-[#0d6e2e]'
                                          : 'border-transparent hover:border-orange-200/80 hover:bg-gradient-to-br hover:from-orange-50/70 hover:to-amber-50/40 text-slate-700'
                                      }`
                                    }
                                  >
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0d6e2e] transition-colors duration-200 group-hover/item:bg-[#ea580c] group-hover/item:text-white">
                                      <IconComponent className="h-4.5 w-4.5" aria-hidden="true" />
                                    </span>
                                    <div>
                                      <span className="block text-[14px] font-bold leading-snug tracking-[-0.01em] text-slate-800 group-hover/item:text-[#0d6e2e] transition-colors">
                                        {cert.name}
                                      </span>
                                      <span className="mt-0.5 block text-[11.5px] leading-snug text-slate-500">
                                        {cert.description}
                                      </span>
                                    </div>
                                  </NavLink>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  end={item.path === ROUTE_PATHS.HOME}
                  className={({ isActive }) =>
                    `group relative py-2.5 text-[17px] xl:text-[18px] leading-[1.3] font-bold tracking-[-0.015em] whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d6e2e] focus-visible:ring-offset-4 rounded-md ${
                      isActive ? 'text-[#0d6e2e]' : 'text-slate-800 hover:text-[#ea580c]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        className={`pointer-events-none absolute bottom-0 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#0d6e2e] transition-transform duration-300 ease-out origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* RIGHT: Premium Get Quote CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={ROUTE_PATHS.CONTACT}
              className="group hidden lg:inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#0d6e2e] bg-[length:180%_100%] bg-left hover:bg-right px-6 py-3 xl:px-7 xl:py-3.5 text-[16.5px] xl:text-[17.5px] leading-none font-bold tracking-[0.005em] text-white shadow-[0_8px_22px_-4px_rgba(234,88,12,0.42)] hover:shadow-[0_12px_26px_-4px_rgba(13,110,46,0.48)] transition-all duration-400 ease-out hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <span>Get Quote</span>
              <ArrowRight
                className="h-4.5 w-4.5 xl:h-5 xl:w-5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            {/* Mobile & Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-sm transition-colors hover:border-[#ea580c]/40 hover:bg-orange-50/50 hover:text-[#ea580c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d6e2e]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET NAVIGATION DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-slate-200/80 bg-white shadow-xl"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto max-w-[1320px] px-4 py-5 sm:px-6 space-y-1.5 max-h-[calc(100vh-5.5rem)] overflow-y-auto"
            >
              {MAIN_NAV_LINKS.map((item) => {
                if (item.dropdownKey === 'services') {
                  return (
                    <div key={item.label} className="rounded-xl border border-slate-100 bg-slate-50/50">
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className={`flex w-full items-center justify-between px-4 py-3.5 text-left text-[17px] sm:text-[17.5px] leading-snug font-bold tracking-[-0.01em] transition-colors rounded-xl ${
                          isServicesActive || mobileServicesOpen
                            ? 'text-[#0d6e2e]'
                            : 'text-slate-800'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4.5 w-4.5 transition-transform duration-200 ${
                            mobileServicesOpen ? 'rotate-180 text-[#ea580c]' : 'text-slate-500'
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden px-3 pb-3"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                              {NAVBAR_SERVICES.map((service) => {
                                const IconComponent = SERVICE_ICONS[service.iconKey] || Globe;
                                return (
                                  <NavLink
                                    key={service.slug}
                                    to={service.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) =>
                                      `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] leading-snug tracking-[-0.01em] font-bold transition-colors ${
                                        isActive
                                          ? 'bg-emerald-50 text-[#0d6e2e]'
                                          : 'bg-white text-slate-700 hover:bg-orange-50/70 hover:text-[#ea580c]'
                                      }`
                                    }
                                  >
                                    <IconComponent className="h-4 w-4 shrink-0 text-[#0d6e2e]" aria-hidden="true" />
                                    <span>{service.name}</span>
                                  </NavLink>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                if (item.dropdownKey === 'certification') {
                  return (
                    <div key={item.label} className="rounded-xl border border-slate-100 bg-slate-50/50">
                      <button
                        type="button"
                        aria-expanded={mobileCertOpen}
                        onClick={() => setMobileCertOpen((prev) => !prev)}
                        className={`flex w-full items-center justify-between px-4 py-3.5 text-left text-[17px] sm:text-[17.5px] leading-snug font-bold tracking-[-0.01em] transition-colors rounded-xl ${
                          isCertActive || mobileCertOpen
                            ? 'text-[#0d6e2e]'
                            : 'text-slate-800'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4.5 w-4.5 transition-transform duration-200 ${
                            mobileCertOpen ? 'rotate-180 text-[#ea580c]' : 'text-slate-500'
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence>
                        {mobileCertOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden px-3 pb-3"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                              {NAVBAR_CERTIFICATIONS.map((cert) => {
                                const IconComponent = CERT_ICONS[cert.iconKey] || Award;
                                return (
                                  <NavLink
                                    key={cert.path}
                                    to={cert.path}
                                    end={cert.path === ROUTE_PATHS.CERTIFICATION}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) =>
                                      `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] leading-snug tracking-[-0.01em] font-bold transition-colors ${
                                        isActive
                                          ? 'bg-emerald-50 text-[#0d6e2e]'
                                          : 'bg-white text-slate-700 hover:bg-orange-50/70 hover:text-[#ea580c]'
                                      }`
                                    }
                                  >
                                    <IconComponent className="h-4 w-4 shrink-0 text-[#0d6e2e]" aria-hidden="true" />
                                    <span>{cert.name}</span>
                                  </NavLink>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.label}
                    to={item.path}
                    end={item.path === ROUTE_PATHS.HOME}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3.5 text-[17px] sm:text-[17.5px] leading-snug font-bold tracking-[-0.01em] transition-colors ${
                        isActive
                          ? 'bg-emerald-50/80 text-[#0d6e2e]'
                          : 'text-slate-800 hover:bg-slate-50 hover:text-[#ea580c]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}

              {/* Mobile Get Quote CTA */}
              <div className="pt-4">
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  onClick={() => setMobileMenuOpen(false)}
                  className="group flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#0d6e2e] px-6 py-4 text-[17px] leading-none font-bold tracking-[0.005em] text-white shadow-[0_8px_20px_-4px_rgba(234,88,12,0.35)] transition-all active:scale-[0.99]"
                >
                  <span>Get Quote</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
