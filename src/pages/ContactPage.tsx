import { useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
} from '../components/Icons';
import { ScrollReveal } from '../components/ScrollReveal';
import { COMPANY_INFO } from '../data/company';
import { PRODUCTS } from '../data/products';

interface ContactLocationState {
  productInterest?: string;
}

export function ContactPage() {
  const location = useLocation();
  const state = (location.state as ContactLocationState | null) ?? null;

  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [productInterest, setProductInterest] = useState(state?.productInterest ?? '');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(
    `Website Enquiry${productInterest ? ` - ${productInterest}` : ''} | ${name || 'Visitor'}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${name}\nClinic / Organization: ${organization || 'N/A'}\nPhone: ${phone}\nEmail: ${email}\nProduct Interest: ${productInterest || 'General Enquiry'}\n\nMessage:\n${message}`
  );
  const mailtoLink = `mailto:${COMPANY_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const officeCoords = '26.8556,81.0453';
  const mapMarkerLabel = encodeURIComponent(
    `${officeCoords} (Ensoul Pharmaceutical Pvt. Ltd. — Malhour, Chinhat, Lucknow)`
  );
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${officeCoords}`;
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${mapMarkerLabel}&t=&z=15&ie=UTF8&iwloc=A&output=embed`;

  return (
    <div>
      {/* Full-Width Hero Section (No Card, Zero Top Gap) */}
      <section className="relative w-full overflow-hidden border-b-4 border-[#F70303] bg-gradient-to-br from-[#023503] via-[#034F04] to-[#076609] text-white">
        {/* Decorative ambient glow accents */}
        <div className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#F70303]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />

        <div className="relative mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Hero Copy & Quick Actions */}
            <ScrollReveal direction="left" className="lg:col-span-7">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-none border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-100 backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-[#F70303] shadow-[0_0_8px_#F70303]" />
                  <span>Connect With Lucknow HQ</span>
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl xl:text-[46px] xl:leading-[1.15]">
                    Contact <span className="text-emerald-300">Ensoul</span>{' '}
                    <span className="underline decoration-[#F70303] decoration-4 underline-offset-4">
                      Pharmaceutical
                    </span>
                  </h1>
                  <p className="text-sm leading-relaxed text-emerald-50/90 sm:text-base">
                    Reach out to our Lucknow office for visual-aid product literature, medical
                    representative support, PCD &amp; stockist partnerships, or prescribing
                    enquiries.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#enquiry-form"
                    className="ensoul-btn-red inline-flex items-center gap-2 rounded-none px-6 py-3.5 text-sm font-bold text-white"
                  >
                    <SendIcon className="h-4 w-4" />
                    <span>Send Enquiry</span>
                  </a>
                  <a
                    href={COMPANY_INFO.phones[0].href}
                    className="inline-flex items-center gap-2 rounded-none border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#034F04]"
                  >
                    <PhoneIcon className="h-4 w-4 text-[#ff7b7b]" />
                    <span>Call {COMPANY_INFO.phones[0].display}</span>
                  </a>
                </div>

                {/* Quick Support Info Strip */}
                <div className="grid grid-cols-1 gap-2.5 border-t border-white/15 pt-5 sm:grid-cols-3 sm:gap-3">
                  <div className="rounded-none border border-white/15 bg-white/10 px-3.5 py-3 backdrop-blur-sm">
                    <p className="text-sm font-extrabold text-white sm:text-base">Mon – Sat</p>
                    <p className="text-[11px] font-semibold text-emerald-200">9:30 AM – 6:30 PM</p>
                  </div>
                  <div className="rounded-none border border-white/15 bg-white/10 px-3.5 py-3 backdrop-blur-sm">
                    <p className="text-sm font-extrabold text-[#ff8a8a] sm:text-base">Lucknow</p>
                    <p className="text-[11px] font-semibold text-emerald-200">
                      Chinhat Regd. Office
                    </p>
                  </div>
                  <div className="rounded-none border border-white/15 bg-white/10 px-3.5 py-3 backdrop-blur-sm">
                    <p className="text-sm font-extrabold text-emerald-300 sm:text-base">
                      Direct Desk
                    </p>
                    <p className="text-[11px] font-semibold text-emerald-200">Trade &amp; Medical</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Direct Desk Card */}
            <ScrollReveal direction="right" delay={100} className="lg:col-span-5">
              <div className="rounded-none border-t-4 border-[#F70303] bg-white p-5 text-slate-900 shadow-[0_28px_64px_-14px_rgba(0,0,0,0.45)] sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#034F04]">
                      Direct Communication Desk
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      {COMPANY_INFO.shortName}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-none border border-[#034F04]/20 bg-[#E9F5EA] px-3 py-1 text-[11px] font-bold text-[#034F04]">
                    <span className="h-2 w-2 rounded-full bg-[#034F04]" />
                    Active Desk
                  </span>
                </div>

                {productInterest && (
                  <div className="mt-4 rounded-none border border-[#034F04]/20 bg-[#E9F5EA]/70 px-4 py-3 text-xs text-[#034F04]">
                    <p className="text-[10px] font-bold uppercase tracking-wider">
                      Selected Product Enquiry
                    </p>
                    <p className="mt-0.5 line-clamp-2 font-semibold text-slate-900">
                      {productInterest}
                    </p>
                  </div>
                )}

                <div className="mt-4 space-y-2.5">
                  {COMPANY_INFO.phones.map((item) => (
                    <a
                      key={item.raw}
                      href={item.href}
                      className="flex items-center justify-between rounded-none border border-slate-200 bg-[#F7F8F7] px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-[#034F04]/40 hover:bg-[#E9F5EA] hover:text-[#034F04]"
                    >
                      <span className="flex items-center gap-2">
                        <PhoneIcon className="h-4 w-4 text-[#F70303]" />
                        {item.display}
                      </span>
                      <span className="text-[11px] font-semibold text-[#034F04]">Tap to Call</span>
                    </a>
                  ))}

                  <a
                    href={COMPANY_INFO.emailHref}
                    className="flex items-center gap-2.5 rounded-none border border-slate-200 bg-[#F7F8F7] px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-[#034F04]/40 hover:bg-[#E9F5EA] hover:text-[#034F04]"
                  >
                    <MailIcon className="h-4 w-4 shrink-0 text-[#034F04]" />
                    <span className="truncate">{COMPANY_INFO.email}</span>
                  </a>

                  <div className="flex items-start gap-2.5 rounded-none border border-slate-200 bg-[#F7F8F7] px-4 py-3 text-xs text-slate-600">
                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#F70303]" />
                    <span>{COMPANY_INFO.fullAddress}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Main Grid: Contact Info Cards + Form + Google Map */}
      <div className="mx-auto max-w-[1440px] space-y-12 px-4 pt-12 sm:px-6 lg:px-10">
        <section className="grid gap-8 lg:grid-cols-12">
          {/* Left Contact Cards */}
          <div className="space-y-6 lg:col-span-5">
            {/* Office Address Card */}
            <ScrollReveal direction="left">
              <div className="rounded-none border border-slate-200 border-t-4 border-t-[#034F04] bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-none bg-[#034F04] text-white shadow-sm">
                    <MapPinIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#034F04]">
                      {COMPANY_INFO.officeLabel}
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-slate-900">{COMPANY_INFO.name}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {COMPANY_INFO.addressLine1}
                      <br />
                      {COMPANY_INFO.addressLine2}
                      <br />
                      {COMPANY_INFO.stateCountry}
                    </p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-none border border-[#034F04]/25 bg-[#E9F5EA] px-4 py-1.5 text-xs font-bold text-[#034F04] transition hover:bg-[#034F04] hover:text-white"
                    >
                      <span>Open Location in Maps</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Phone Numbers Card */}
            <ScrollReveal direction="left" delay={80}>
              <div className="rounded-none border border-slate-200 border-t-4 border-t-[#F70303] bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-none bg-[#F70303] text-white shadow-sm">
                    <PhoneIcon className="h-6 w-6" />
                  </div>
                  <div className="w-full">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#D10202]">
                      Local Office Mobile Numbers
                    </p>
                    <div className="mt-3 space-y-2.5">
                      {COMPANY_INFO.phones.map((item) => (
                        <a
                          key={item.raw}
                          href={item.href}
                          className="flex items-center justify-between rounded-none border border-slate-200 bg-[#F7F8F7] px-4 py-3 text-sm font-bold text-slate-900 transition hover:border-[#034F04]/40 hover:bg-[#E9F5EA] hover:text-[#034F04]"
                        >
                          <span>{item.display}</span>
                          <span className="rounded-none border border-[#034F04]/20 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#034F04]">
                            Call Now
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Email & Hours Card */}
            <ScrollReveal direction="left" delay={140}>
              <div className="space-y-5 rounded-none border border-slate-200 border-t-4 border-t-slate-900 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-none bg-slate-900 text-white shadow-sm">
                    <MailIcon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Official Email
                    </p>
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="mt-1 block truncate text-base font-bold text-[#034F04] hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <p className="mt-1 text-xs text-slate-500">
                      Click to compose an email directly to our team.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-none border border-slate-200 bg-[#F7F8F7] p-4 text-sm text-slate-700">
                  <ClockIcon className="h-5 w-5 shrink-0 text-[#034F04]" />
                  <span>
                    <strong>Office Hours:</strong> {COMPANY_INFO.businessHours}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Interactive Enquiry Form */}
          <ScrollReveal direction="right" delay={80} className="lg:col-span-7">
            <div id="enquiry-form" className="h-full scroll-mt-28">
            <div className="h-full rounded-none border border-slate-200 border-t-4 border-t-[#034F04] bg-white p-7 shadow-sm sm:p-9">
              <h2 className="text-2xl font-bold text-slate-900">Send an Enquiry</h2>
              <p className="mt-1 text-sm text-slate-600">
                Fill out the form below for product queries, visual aid requests, or trade
                inquiries.
              </p>

              {submitted ? (
                <div className="mt-7 rounded-none border border-[#034F04]/25 bg-[#E9F5EA]/60 p-7 text-center">
                  <CheckCircleIcon className="mx-auto h-12 w-12 text-[#034F04]" />
                  <h3 className="mt-3 text-xl font-bold text-slate-900">
                    Thank You, {name || 'Partner'}!
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    Your enquiry details have been prepared. Click below to send them directly via
                    your email client to <strong>{COMPANY_INFO.email}</strong>, or call us at{' '}
                    <strong>{COMPANY_INFO.phones[0].display}</strong>.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoLink}
                      className="ensoul-btn-red inline-flex items-center gap-2 rounded-none px-6 py-3 text-sm font-bold text-white"
                    >
                      <SendIcon className="h-4 w-4" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setOrganization('');
                        setPhone('');
                        setEmail('');
                        setProductInterest('');
                        setMessage('');
                      }}
                      className="cursor-pointer rounded-none border border-[#034F04]/25 bg-white px-6 py-3 text-sm font-bold text-[#034F04] shadow-sm hover:bg-slate-50"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Dr. / Mr. / Ms. Name"
                        className="mt-2 w-full rounded-none border border-slate-300 bg-[#F7F8F7] px-4 py-3 text-sm text-slate-900 transition focus:border-[#034F04] focus:bg-white focus:ring-2 focus:ring-[#034F04]/20 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Clinic / Hospital / Firm
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Organization name"
                        className="mt-2 w-full rounded-none border border-slate-300 bg-[#F7F8F7] px-4 py-3 text-sm text-slate-900 transition focus:border-[#034F04] focus:bg-white focus:ring-2 focus:ring-[#034F04]/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 9XXXXXXXXX"
                        className="mt-2 w-full rounded-none border border-slate-300 bg-[#F7F8F7] px-4 py-3 text-sm text-slate-900 transition focus:border-[#034F04] focus:bg-white focus:ring-2 focus:ring-[#034F04]/20 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-none border border-slate-300 bg-[#F7F8F7] px-4 py-3 text-sm text-slate-900 transition focus:border-[#034F04] focus:bg-white focus:ring-2 focus:ring-[#034F04]/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-product"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Product / Division Interest
                    </label>
                    <select
                      id="contact-product"
                      value={productInterest}
                      onChange={(e) => setProductInterest(e.target.value)}
                      className="mt-2 w-full rounded-none border border-slate-300 bg-[#F7F8F7] px-4 py-3 text-sm text-slate-900 transition focus:border-[#034F04] focus:bg-white focus:ring-2 focus:ring-[#034F04]/20 focus:outline-none"
                    >
                      <option value="">General Enquiry / All Formulations</option>
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={`${p.name} (${p.composition})`}>
                          {p.name} — {p.dosageForm}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your enquiry details, city, or requirement..."
                      className="mt-2 w-full rounded-none border border-slate-300 bg-[#F7F8F7] px-4 py-3 text-sm text-slate-900 transition focus:border-[#034F04] focus:bg-white focus:ring-2 focus:ring-[#034F04]/20 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="ensoul-btn-red inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-none px-7 py-3.5 text-sm font-bold text-white sm:w-auto"
                  >
                    <SendIcon className="h-4 w-4" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              )}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Full-Container Embedded Google Map Section */}
        <ScrollReveal direction="left">
          <section className="rounded-none border border-slate-200 border-t-4 border-t-[#F70303] bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="border-l-4 border-[#034F04] pl-4">
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#034F04]">
                  Google Maps Location
                </p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
                  Visit Our Lucknow Office
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {COMPANY_INFO.fullAddress}, {COMPANY_INFO.stateCountry}
                </p>
              </div>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ensoul-btn-green inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-none px-6 py-3 text-sm font-bold text-white sm:self-auto"
              >
                <MapPinIcon className="h-4 w-4" />
                <span>Open in Google Maps</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>

            <div className="w-full bg-slate-100">
              <iframe
                title="Ensoul Pharmaceutical Pvt. Ltd. Lucknow Office Map"
                src={mapsEmbedUrl}
                className="block h-[360px] w-full border-0 sm:h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
