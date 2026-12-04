import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import ensoulLogo from '../assets/ensoul-logo.png';
import { COMPANY_INFO, NAV_ITEMS } from '../data/company';
import { MailIcon, MenuIcon, PhoneIcon, XIcon } from './Icons';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [callMenuOpen, setCallMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const callMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!callMenuOpen && !mobileOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (callMenuOpen && callMenuRef.current && !callMenuRef.current.contains(target)) {
        setCallMenuOpen(false);
      }
      if (mobileOpen && navRef.current && !navRef.current.contains(target)) {
        setMobileOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCallMenuOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [callMenuOpen, mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Full-Width Top Contact Strip */}
      <div className="hidden w-full bg-[#034F04] text-xs font-medium text-white/90 md:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-1.5 sm:px-6 lg:px-10">
          <span className="flex items-center gap-2 tracking-wide">
            <span className="inline-block h-2 w-2 rounded-full bg-[#F70303] shadow-[0_0_8px_#F70303]" />
            {COMPANY_INFO.name} —{' '}
            <em className="not-italic text-emerald-200">{COMPANY_INFO.tagline}</em>
          </span>
          <div className="flex items-center gap-5">
            <a
              href={COMPANY_INFO.phones[0].href}
              className="flex items-center gap-1.5 transition hover:text-white"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-emerald-300" />
              <span>{COMPANY_INFO.phones[0].display}</span>
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              className="flex items-center gap-1.5 transition hover:text-white"
            >
              <MailIcon className="h-3.5 w-3.5 text-emerald-300" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Full-Width Main Navigation Bar */}
      <nav
        ref={navRef}
        aria-label="Primary Navigation"
        className="relative w-full border-b border-[#034F04]/10 bg-white/95 shadow-[0_12px_36px_-10px_rgba(3,79,4,0.14)] backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-10">
          {/* Clean Transparent Brand Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center py-0.5 transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#034F04]"
          >
            <img
              src={ensoulLogo}
              alt="Ensoul Pharmaceutical Pvt. Ltd."
              className="h-8 w-auto object-contain sm:h-11 lg:h-12"
            />
          </Link>

          {/* Desktop Route Links */}
          <ul className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `text-sm font-medium tracking-wide transition-colors duration-200 ${
                      isActive
                        ? 'font-semibold text-[#034F04]'
                        : 'text-slate-700 hover:text-[#034F04]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Primary Call CTA + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <div ref={callMenuRef} className="relative">
              <a
                href={COMPANY_INFO.phones[0].href}
                onClick={() => {
                  setMobileOpen(false);
                  setCallMenuOpen((prev) => !prev);
                }}
                aria-expanded={callMenuOpen}
                aria-haspopup="true"
                className="ensoul-btn-red inline-flex items-center gap-1.5 whitespace-nowrap rounded-none px-3 py-2 text-xs font-semibold text-white sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <PhoneIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span>Get in Touch</span>
              </a>

              {callMenuOpen && (
                <div className="absolute right-0 z-50 mt-2.5 w-64 rounded-none border border-[#034F04]/15 border-t-4 border-t-[#034F04] bg-white p-3 shadow-[0_20px_48px_-12px_rgba(3,79,4,0.28)]">
                  <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-[#034F04]">
                    Call Lucknow Office
                  </p>
                  <div className="space-y-1.5">
                    {COMPANY_INFO.phones.map((phone) => (
                      <a
                        key={phone.raw}
                        href={phone.href}
                        onClick={() => setCallMenuOpen(false)}
                        className="flex items-center justify-between rounded-none border border-slate-200 bg-[#F7F8F7] px-3 py-2.5 text-xs font-bold text-slate-900 transition hover:border-[#034F04]/40 hover:bg-[#E9F5EA] hover:text-[#034F04]"
                      >
                        <span className="flex items-center gap-2">
                          <PhoneIcon className="h-3.5 w-3.5 text-[#F70303]" />
                          {phone.display}
                        </span>
                        <span className="rounded-none border border-[#034F04]/20 bg-white px-2 py-0.5 text-[10px] font-semibold text-[#034F04]">
                          Call
                        </span>
                      </a>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    onClick={() => setCallMenuOpen(false)}
                    className="mt-2 block rounded-none border border-[#034F04]/20 px-3 py-2 text-center text-xs font-semibold text-[#034F04] transition hover:bg-[#E9F5EA]"
                  >
                    Open Contact Form
                  </Link>
                </div>
              )}
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => {
                setCallMenuOpen(false);
                setMobileOpen((prev) => !prev);
              }}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-[#034F04]/15 bg-[#F7F8F7] text-[#034F04] shadow-sm transition hover:bg-[#E9F5EA] sm:h-11 sm:w-11 md:hidden"
            >
              {mobileOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Overlay Drawer (does not push hero/page down) */}
        {mobileOpen && (
          <div className="absolute inset-x-0 top-full z-50 border-t border-b border-slate-200 bg-white px-4 py-4 shadow-[0_24px_48px_-12px_rgba(3,79,4,0.28)] md:hidden">
            <ul className="divide-y divide-slate-100 text-center">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block py-3 text-center text-sm tracking-wide transition-colors ${
                        isActive
                          ? 'font-bold text-[#034F04]'
                          : 'font-medium text-slate-700 hover:text-[#034F04]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-col items-center gap-2 rounded-none border border-slate-200 bg-[#F7F8F7] p-3.5 text-center text-xs text-slate-600">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                {COMPANY_INFO.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.href}
                    className="flex items-center gap-1.5 font-semibold text-[#034F04] hover:underline"
                  >
                    <PhoneIcon className="h-4 w-4 text-[#F70303]" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>
              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-center justify-center gap-2 break-all font-medium text-slate-700"
              >
                <MailIcon className="h-4 w-4 shrink-0 text-[#034F04]" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
