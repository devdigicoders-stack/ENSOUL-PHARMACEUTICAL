import { Link } from 'react-router-dom';
import ensoulLogo from '../assets/ensoul-logo.png';
import { COMPANY_INFO, NAV_ITEMS, THERAPEUTIC_DIVISIONS } from '../data/company';
import type { ProductCategory } from '../data/products';
import { ArrowRightIcon, ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

const DIVISION_CATEGORY_MAP: Record<string, ProductCategory> = {
  'neuro-pain': 'Neurology & Pain',
  'gynae-fertility': 'Gynecology & Fertility',
  gastro: 'Gastroenterology',
  'hematology-bone': 'Bone & Hematology',
};

export function Footer() {
  return (
    <footer className="mt-20 w-full rounded-none border-t-4 border-[#F70303] bg-gradient-to-br from-[#023503] via-[#034F04] to-[#055B07] text-white">
      {/* Main Full-Width Content Container */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 text-center sm:px-6 lg:grid-cols-12 lg:px-8 lg:text-left">
        {/* Brand Column */}
        <div className="flex flex-col items-center space-y-4 lg:col-span-3 lg:items-start">
          <Link
            to="/"
            className="inline-flex items-center rounded-2xl bg-white px-4 py-2.5 transition hover:opacity-95"
          >
            <img
              src={ensoulLogo}
              alt="Ensoul Pharmaceutical Pvt. Ltd."
              className="h-10 w-auto object-contain"
            />
          </Link>

          <div>
            <p className="text-sm font-bold tracking-wide text-white">{COMPANY_INFO.name}</p>
            <p className="mt-1 text-xs font-medium italic text-emerald-200">
              “{COMPANY_INFO.tagline}”
            </p>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-emerald-100/80 lg:max-w-none">
            Delivering high-bioavailability, clinically trusted pharmaceutical formulations across
            Neurology, Gynecology &amp; Fertility, Gastroenterology, and Bone &amp; Hematology care.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="lg:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-300">
            Quick Links
          </h3>
          <ul className="mt-4 flex flex-col items-center space-y-2.5 lg:items-start">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.path}
                  className="group inline-flex items-center gap-2 text-sm text-emerald-50/90 transition hover:text-white"
                >
                  <ArrowRightIcon className="h-3.5 w-3.5 text-[#ff6b6b] transition-transform group-hover:translate-x-1" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Therapeutic Divisions */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-300">
            Therapeutic Focus
          </h3>
          <ul className="mt-4 flex flex-col items-center space-y-2.5 text-sm text-emerald-50/90 lg:items-start">
            {THERAPEUTIC_DIVISIONS.map((div) => {
              const targetCategory = DIVISION_CATEGORY_MAP[div.id] ?? 'All';
              return (
                <li key={div.id}>
                  <Link
                    to={`/products?category=${encodeURIComponent(targetCategory)}`}
                    className="inline-flex items-center justify-center gap-2 transition hover:text-white lg:justify-start"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                    <span>{div.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Office & Contact Info */}
        <div className="space-y-4 lg:col-span-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-300">
            {COMPANY_INFO.officeLabel}
          </h3>
          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-1.5 text-sm text-emerald-50 lg:flex-row lg:items-start lg:gap-3">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7b7b]" />
              <p className="leading-relaxed">
                {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2}
              </p>
            </div>

            <div className="flex flex-col items-center gap-1.5 text-sm text-emerald-50 lg:flex-row lg:items-start lg:gap-3">
              <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 lg:justify-start">
                {COMPANY_INFO.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.href}
                    className="font-medium transition hover:text-white hover:underline"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-2.5 text-sm text-emerald-50 lg:justify-start lg:gap-3">
              <MailIcon className="h-4 w-4 shrink-0 text-emerald-300" />
              <a
                href={COMPANY_INFO.emailHref}
                className="break-all font-medium transition hover:text-white hover:underline"
              >
                {COMPANY_INFO.email}
              </a>
            </div>

            <div className="flex items-center justify-center gap-2.5 border-t border-white/10 pt-2.5 text-xs text-emerald-200/90 lg:justify-start lg:gap-3">
              <ClockIcon className="h-4 w-4 shrink-0 text-emerald-300" />
              <span>{COMPANY_INFO.businessHours}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Bottom Copyright Strip */}
      <div className="w-full border-t border-white/10 bg-[#022A02]/85">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-emerald-100/80 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>
            © {CURRENT_YEAR} {COMPANY_INFO.name} All rights reserved.
          </p>
          <p>
            Crafted by{' '}
            <a
              href="https://digicoders.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-300 underline decoration-emerald-300/60 underline-offset-2 transition hover:text-white"
            >
              digicoders.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
