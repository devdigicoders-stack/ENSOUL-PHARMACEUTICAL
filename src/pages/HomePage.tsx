import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PillIcon,
} from '../components/Icons';
import { ProductCard } from '../components/ProductCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { TherapeuticFilter } from '../components/TherapeuticFilter';
import { COMPANY_INFO, QUALITY_PILLARS, THERAPEUTIC_DIVISIONS } from '../data/company';
import { PRODUCTS, type Product, type ProductCategory } from '../data/products';

interface HomePageProps {
  onSelectProduct: (product: Product) => void;
}

const DIVISION_CATEGORY_MAP: Record<string, ProductCategory> = {
  'neuro-pain': 'Neurology & Pain',
  'gynae-fertility': 'Gynecology & Fertility',
  gastro: 'Gastroenterology',
  'hematology-bone': 'Bone & Hematology',
};

export function HomePage({ onSelectProduct }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((product) => product.categories.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <div className="space-y-16 pb-8">
      {/* Hero Section — Full-Width Edge-to-Edge Banner (No Card, Zero Top Gap) */}
      <section className="w-full">
        <img
          src="/image.png"
          alt="Ensoul Pharmaceutical Pvt. Ltd. — A moments of caring health"
          className="block h-auto w-full"
        />
      </section>

      {/* Therapeutic Filter + Live Filtered Product Grid (Same as Products Page) */}
      <section className="mx-auto max-w-[1440px] space-y-8 px-4 sm:px-6 lg:px-10">
        <ScrollReveal direction="left">
          <TherapeuticFilter
            selectedCategory={selectedCategory}
            filteredCount={filteredProducts.length}
            hasActiveFilters={selectedCategory !== 'All'}
            onSelectCategory={setSelectedCategory}
            onResetFilters={() => setSelectedCategory('All')}
          />
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, idx) => (
            <ScrollReveal
              key={product.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={(idx % 3) * 65}
              className="h-full"
            >
              <ProductCard product={product} onSelect={onSelectProduct} variant="sharp" />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Therapeutic Divisions — Modern Clean Zero-Radius Design with Shadows */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ScrollReveal direction="left">
          <div className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
            <div className="border-l-4 border-[#F70303] pl-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#034F04]">
                Therapeutic Segments
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Focused Divisions for Complete Care
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Targeted specialty formulations engineered for clinical efficacy across four core
                therapeutic areas.
              </p>
            </div>

            <Link
              to="/products"
              className="ensoul-btn-green inline-flex shrink-0 items-center gap-2 self-start rounded-none px-6 py-3 text-sm font-bold text-white shadow-md sm:self-auto"
            >
              <span>Explore All {PRODUCTS.length} Products</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {THERAPEUTIC_DIVISIONS.map((div, idx) => {
            const isRed = div.accent === 'red';
            const targetCat = DIVISION_CATEGORY_MAP[div.id] ?? 'All';

            return (
              <ScrollReveal
                key={div.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={(idx % 2) * 80}
                className="h-full"
              >
                <article
                  className={`group flex h-full flex-col justify-between rounded-none border border-slate-200 border-t-4 bg-white p-7 shadow-[0_14px_34px_-10px_rgba(3,79,4,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-12px_rgba(3,79,4,0.2)] sm:p-8 ${
                    isRed ? 'border-t-[#F70303]' : 'border-t-[#034F04]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-none text-white shadow-md ${
                            isRed ? 'bg-[#F70303]' : 'bg-[#034F04]'
                          }`}
                        >
                          <PillIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <span
                            className={`block text-[11px] font-extrabold uppercase tracking-widest ${
                              isRed ? 'text-[#D10202]' : 'text-[#034F04]'
                            }`}
                          >
                            {div.subtitle}
                          </span>
                          <h3 className="mt-0.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
                            {div.name}
                          </h3>
                        </div>
                      </div>

                      <span className="text-sm font-extrabold tracking-widest text-slate-300">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {div.description}
                    </p>

                    <div className="mt-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Key Brands
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {div.highlights.map((brand) => (
                          <span
                            key={brand}
                            className="rounded-none border border-slate-200 bg-[#F7F8F7] px-3 py-1 text-xs font-bold text-slate-800 shadow-xs"
                          >
                            {brand}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link
                      to={`/products?category=${encodeURIComponent(targetCat)}`}
                      className={`inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider transition ${
                        isRed
                          ? 'text-[#D10202] hover:text-[#F70303]'
                          : 'text-[#034F04] hover:text-[#09730b]'
                      }`}
                    >
                      <span>Explore {targetCat} Range</span>
                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Quality Pillars — Sharp Zero-Radius with Shadows */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="rounded-none border border-slate-200 border-t-4 border-t-[#034F04] bg-white p-7 shadow-[0_18px_48px_-12px_rgba(3,79,4,0.14)] sm:p-10 lg:p-12">
          <ScrollReveal direction="left">
            <div className="max-w-2xl border-l-4 border-[#F70303] pl-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#034F04]">
                Why Ensoul Pharmaceutical
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900">
                Science-Led Quality in Every Dose
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                    className={`flex h-full flex-col justify-between rounded-none border border-slate-200 border-t-4 bg-[#F7F8F7] p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl ${
                      isRed ? 'border-t-[#F70303]' : 'border-t-[#034F04]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-none font-bold text-white shadow-md ${
                            isRed ? 'bg-[#F70303]' : 'bg-[#034F04]'
                          }`}
                        >
                          <CheckCircleIcon className="h-5 w-5" />
                        </div>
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
        </div>
      </section>

      {/* Bottom Contact Banner — Sharp Zero-Radius with Deep Shadow */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ScrollReveal direction="right">
          <div className="flex flex-col justify-between gap-6 rounded-none border-t-4 border-[#F70303] bg-gradient-to-r from-[#023503] via-[#034F04] to-[#0A780D] p-8 text-white shadow-[0_24px_56px_-14px_rgba(3,79,4,0.42)] sm:p-10 lg:flex-row lg:items-center">
            <div className="space-y-3">
              <span className="inline-block rounded-none border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-100">
                Partner With Us
              </span>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Need Product Literature, Trade Distribution, or Medical Enquiries?
              </h2>
              <div className="flex flex-wrap gap-4 pt-1 text-sm text-emerald-100">
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-4 w-4 text-[#ff7b7b]" />
                  {COMPANY_INFO.addressLine2}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PhoneIcon className="h-4 w-4 text-emerald-300" />
                  {COMPANY_INFO.phones[0].display}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MailIcon className="h-4 w-4 text-emerald-300" />
                  {COMPANY_INFO.email}
                </span>
              </div>
            </div>

            <Link
              to="/contact"
              className="ensoul-btn-red inline-flex shrink-0 items-center justify-center gap-2 rounded-none px-7 py-4 text-sm font-bold text-white shadow-lg"
            >
              <span>Contact Lucknow Office</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
