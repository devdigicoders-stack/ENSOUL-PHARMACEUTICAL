import { Link } from 'react-router-dom';
import ensoulLogo from '../assets/ensoul-logo.png';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  HeartPulseIcon,
  MailIcon,
  MapPinIcon,
  MicroscopeIcon,
  PhoneIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from '../components/Icons';
import { ScrollReveal } from '../components/ScrollReveal';
import { COMPANY_INFO, QUALITY_PILLARS, THERAPEUTIC_DIVISIONS } from '../data/company';
import { PRODUCTS, type ProductCategory } from '../data/products';

const DIVISION_CATEGORY_MAP: Record<string, ProductCategory> = {
  'neuro-pain': 'Neurology & Pain',
  'gynae-fertility': 'Gynecology & Fertility',
  gastro: 'Gastroenterology',
  'hematology-bone': 'Bone & Hematology',
};

export function AboutPage() {
  return (
    <div>
      {/* Full-Width Hero Section (No Card, Zero Top Gap, No Pill Badge) */}
      <section className="relative w-full overflow-hidden border-b-4 border-[#F70303] bg-gradient-to-br from-[#023503] via-[#034F04] to-[#076609] text-white">
        {/* Decorative ambient glow accents */}
        <div className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#F70303]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />

        <div className="relative mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Metrics */}
            <ScrollReveal direction="left" className="lg:col-span-7">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl xl:text-[46px] xl:leading-[1.15]">
                    About <span className="text-emerald-300">Ensoul</span>{' '}
                    <span className="underline decoration-[#F70303] decoration-4 underline-offset-4">
                      Pharmaceutical
                    </span>{' '}
                    Pvt. Ltd.
                  </h1>
                  <p className="text-sm leading-relaxed text-emerald-50/90 sm:text-base">
                    Guided by our core philosophy —{' '}
                    <strong className="text-white">“{COMPANY_INFO.tagline}”</strong> —{' '}
                    {COMPANY_INFO.name} is a dedicated healthcare organization headquartered in
                    Lucknow, delivering high-bioavailability, clinician-trusted formulations across
                    India.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to="/products"
                    className="ensoul-btn-red inline-flex items-center gap-2 rounded-none px-6 py-3.5 text-sm font-bold text-white"
                  >
                    <span>Explore {PRODUCTS.length} Products</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-none border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#034F04]"
                  >
                    <span>Partner With Us</span>
                  </Link>
                </div>

                {/* Key Company Metrics */}
                <div className="grid grid-cols-3 gap-2 border-t border-white/15 pt-5 sm:gap-3">
                  <div className="rounded-none border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-sm sm:px-3.5 sm:py-3">
                    <p className="text-lg font-extrabold text-white sm:text-xl">
                      {PRODUCTS.length}
                    </p>
                    <p className="text-[10px] font-semibold text-emerald-200 sm:text-[11px]">
                      Visual Aid Brands
                    </p>
                  </div>
                  <div className="rounded-none border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-sm sm:px-3.5 sm:py-3">
                    <p className="text-lg font-extrabold text-[#ff8a8a] sm:text-xl">
                      {THERAPEUTIC_DIVISIONS.length}
                    </p>
                    <p className="text-[10px] font-semibold text-emerald-200 sm:text-[11px]">
                      Specialty Divisions
                    </p>
                  </div>
                  <div className="rounded-none border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-sm sm:px-3.5 sm:py-3">
                    <p className="text-lg font-extrabold text-emerald-300 sm:text-xl">
                      {QUALITY_PILLARS.length}
                    </p>
                    <p className="text-[10px] font-semibold text-emerald-200 sm:text-[11px]">
                      Quality Standards
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Brand Showcase Card */}
            <ScrollReveal direction="right" delay={100} className="lg:col-span-5">
              <div className="rounded-none border-t-4 border-[#F70303] bg-white p-6 text-slate-900 shadow-[0_28px_64px_-14px_rgba(0,0,0,0.45)] ring-1 ring-white/25">
                <div className="rounded-none border border-[#034F04]/10 bg-[#F7F9F7] p-6 text-center shadow-inner">
                  <img
                    src={ensoulLogo}
                    alt="Ensoul Pharmaceutical Pvt. Ltd."
                    className="mx-auto h-16 w-auto object-contain sm:h-20"
                  />
                  <p className="mt-3 text-sm font-bold tracking-wide text-[#034F04]">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="mt-1 text-xs font-medium italic text-slate-500">
                    “{COMPANY_INFO.tagline}”
                  </p>
                </div>

                <div className="mt-5 space-y-2.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <SparklesIcon className="h-3.5 w-3.5 text-[#F70303]" />
                    <span>Specialist Clinical Focus</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {THERAPEUTIC_DIVISIONS.map((div) => (
                      <span
                        key={div.id}
                        className={`rounded-none px-3 py-1 text-xs font-semibold ${
                          div.accent === 'red'
                            ? 'bg-[#FEF2F2] text-[#D10202]'
                            : 'bg-[#E9F5EA] text-[#034F04]'
                        }`}
                      >
                        {div.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2.5 rounded-none border border-slate-200 bg-[#F7F8F7] px-4 py-3 text-xs font-medium text-slate-700">
                  <MapPinIcon className="h-4 w-4 shrink-0 text-[#F70303]" />
                  <span>
                    {COMPANY_INFO.addressLine2}, {COMPANY_INFO.stateCountry}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Page Body Content */}
      <div className="mx-auto max-w-[1440px] space-y-16 px-4 pt-14 sm:px-6 lg:px-10">
        {/* Mission & Vision — Sharp Zero-Radius Equal-Height Redesign */}
        <section className="grid items-stretch gap-6 md:grid-cols-2">
          <ScrollReveal direction="left" className="h-full">
            <article className="flex h-full flex-col justify-between rounded-none border border-[#034F04]/20 border-t-4 border-t-[#034F04] bg-white p-8 shadow-sm transition-shadow duration-200 hover:shadow-lg">
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-none bg-[#034F04] text-white shadow-sm">
                    <HeartPulseIcon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#034F04]">
                    01 / Purpose
                  </span>
                </div>
                <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-900">
                  Our Mission
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  To empower clinicians with rational, well-tolerated, and scientifically validated
                  pharmaceutical formulations that meaningfully improve patient recovery—from
                  neuropathic pain relief and healthy pregnancy outcomes to digestive comfort and
                  bone strength.
                </p>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4 text-xs font-bold uppercase tracking-wider text-[#034F04]">
                Patient Recovery &amp; Clinical Trust
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={90} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-none border border-[#F70303]/20 border-t-4 border-t-[#F70303] bg-white p-8 shadow-sm transition-shadow duration-200 hover:shadow-lg">
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-none bg-[#F70303] text-white shadow-sm">
                    <MicroscopeIcon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#D10202]">
                    02 / Direction
                  </span>
                </div>
                <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-900">
                  Our Vision
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  To stand as a trusted specialty pharmaceutical partner recognized for innovation in
                  active nutrient bioavailability, patient-friendly dosage formats (sustained release
                  tablets, veg capsules, sugar-free nano shots &amp; granules), and ethical medical
                  engagement.
                </p>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4 text-xs font-bold uppercase tracking-wider text-[#D10202]">
                Bioavailability &amp; Ethical Healthcare
              </div>
            </article>
          </ScrollReveal>
        </section>

        {/* Portfolio Architecture — Sharp Zero-Radius Redesign */}
        <section className="rounded-none border border-slate-200 border-t-4 border-t-[#034F04] bg-white p-7 shadow-sm sm:p-10">
          <ScrollReveal direction="left">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
              <div className="max-w-2xl border-l-4 border-[#F70303] pl-4">
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#D10202]">
                  Portfolio Architecture
                </p>
                <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900">
                  Four Integrated Therapeutic Pillars
                </h2>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  Our 2026 Visual Aid spans specialty and everyday clinical care across four core
                  areas.
                </p>
              </div>

              <Link
                to="/products"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-none border border-[#034F04] bg-[#034F04] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#086B0A] md:self-auto"
              >
                <span>Full Catalog ({PRODUCTS.length})</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {THERAPEUTIC_DIVISIONS.map((div, idx) => {
              const isRed = div.accent === 'red';
              const targetCategory = DIVISION_CATEGORY_MAP[div.id] ?? 'All';

              return (
                <ScrollReveal
                  key={div.id}
                  direction={idx % 2 === 0 ? 'left' : 'right'}
                  delay={(idx % 2) * 80}
                  className="h-full"
                >
                  <article
                    className={`flex h-full flex-col justify-between rounded-none border border-slate-200 border-l-4 bg-[#F7F8F7] p-6 transition hover:bg-white hover:shadow-md ${
                      isRed ? 'border-l-[#F70303]' : 'border-l-[#034F04]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <ShieldCheckIcon
                            className={`h-5 w-5 shrink-0 ${
                              isRed ? 'text-[#F70303]' : 'text-[#034F04]'
                            }`}
                          />
                          <span
                            className={`text-[11px] font-extrabold uppercase tracking-wider ${
                              isRed ? 'text-[#D10202]' : 'text-[#034F04]'
                            }`}
                          >
                            {div.subtitle}
                          </span>
                        </div>
                        <span className="text-xs font-extrabold text-slate-400">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-extrabold text-slate-900">{div.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {div.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-200/80 pt-4">
                      <div className="flex flex-wrap gap-2">
                        {div.highlights.map((item) => (
                          <span
                            key={item}
                            className="rounded-none border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-[#034F04]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <Link
                        to={`/products?category=${encodeURIComponent(targetCategory)}`}
                        className={`mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider transition ${
                          isRed
                            ? 'text-[#D10202] hover:text-[#F70303]'
                            : 'text-[#034F04] hover:text-[#086B0A]'
                        }`}
                      >
                        <span>View {targetCategory}</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* Formulation Standards — Sharp Zero-Radius 4-Pillar Grid */}
        <section className="space-y-6">
          <ScrollReveal direction="left">
            <div className="border-l-4 border-[#034F04] pl-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#034F04]">
                Formulation Standards
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Science-Led Quality Pillars
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_PILLARS.map((pillar, idx) => {
              const isRed = idx % 2 === 1;

              return (
                <ScrollReveal
                  key={pillar.title}
                  direction={idx % 2 === 0 ? 'left' : 'right'}
                  delay={idx * 70}
                  className="h-full"
                >
                  <article
                    className={`flex h-full flex-col justify-between rounded-none border border-slate-200 border-t-4 bg-white p-6 shadow-sm transition hover:shadow-md ${
                      isRed ? 'border-t-[#F70303]' : 'border-t-[#034F04]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <CheckCircleIcon
                          className={`h-6 w-6 ${isRed ? 'text-[#F70303]' : 'text-[#034F04]'}`}
                        />
                        <span
                          className={`text-xs font-extrabold tracking-widest ${
                            isRed ? 'text-[#D10202]' : 'text-[#034F04]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-extrabold text-slate-900">{pillar.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* Office & Quick Link — Sharp Zero-Radius Banner */}
        <ScrollReveal direction="right">
          <section className="rounded-none border-t-4 border-[#F70303] bg-gradient-to-r from-[#023503] via-[#034F04] to-[#08690A] p-8 text-white shadow-lg sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-8">
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-200">
                  {COMPANY_INFO.officeLabel}
                </p>
                <h2 className="text-2xl font-bold sm:text-3xl">{COMPANY_INFO.name}</h2>
                <div className="space-y-2 pt-1 text-sm text-emerald-50">
                  <p className="flex items-start gap-2.5">
                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7b7b]" />
                    <span>
                      {COMPANY_INFO.fullAddress} ({COMPANY_INFO.stateCountry})
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <PhoneIcon className="h-4 w-4 shrink-0 text-emerald-300" />
                    <span>
                      {COMPANY_INFO.phones[0].display} | {COMPANY_INFO.phones[1].display}
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <MailIcon className="h-4 w-4 shrink-0 text-emerald-300" />
                    <span>{COMPANY_INFO.email}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-none bg-white px-6 py-3 text-sm font-bold text-[#034F04] shadow-lg transition hover:bg-emerald-50"
                >
                  <span>View Products</span>
                </Link>
                <Link
                  to="/contact"
                  className="ensoul-btn-red inline-flex items-center gap-2 rounded-none px-6 py-3 text-sm font-bold text-white"
                >
                  <span>Contact Us</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
