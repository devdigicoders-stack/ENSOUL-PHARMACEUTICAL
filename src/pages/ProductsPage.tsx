import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRightIcon, PillIcon, SearchIcon, SparklesIcon, XIcon } from '../components/Icons';
import { ProductCard } from '../components/ProductCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { TherapeuticFilter } from '../components/TherapeuticFilter';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '../data/products';

interface ProductsPageProps {
  onSelectProduct: (product: Product) => void;
}

const QUICK_SEARCH_TERMS = ['Pregabalin', 'PCOS', 'Vitamin-D3', 'Rabeprazole', 'Iron'];

function isValidCategory(value: string | null): value is ProductCategory {
  return value !== null && (PRODUCT_CATEGORIES as string[]).includes(value);
}

export function ProductsPage({ onSelectProduct }: ProductsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');

  const paramCategory = searchParams.get('category');
  const selectedCategory: ProductCategory = isValidCategory(paramCategory) ? paramCategory : 'All';
  const featuredCount = PRODUCTS.filter((p) => p.featured).length;

  const handleCategoryChange = (category: ProductCategory) => {
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.categories.includes(selectedCategory);
      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        product.name.toLowerCase().includes(q) ||
        product.code.toLowerCase().includes(q) ||
        product.composition.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.dosageForm.toLowerCase().includes(q) ||
        product.indications.some((ind) => ind.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div>
      {/* Full-Width Hero & Quick Catalog Finder (Aligned to Navbar, No Outer Card) */}
      <section className="relative w-full overflow-hidden border-b-4 border-[#F70303] bg-gradient-to-br from-[#023503] via-[#034F04] to-[#076609] text-white">
        {/* Decorative ambient glow accents */}
        <div className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#F70303]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />

        <div className="relative mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Hero Copy, Actions & Metrics */}
            <ScrollReveal direction="left" className="lg:col-span-7">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl xl:text-[46px] xl:leading-[1.15]">
                    Our Pharmaceutical <span className="text-emerald-300">Formulations</span> &amp;{' '}
                    <span className="underline decoration-[#F70303] decoration-4 underline-offset-4">
                      Brands
                    </span>
                  </h1>
                  <p className="text-sm leading-relaxed text-emerald-50/90 sm:text-base">
                    Explore all {PRODUCTS.length} specialized formulations from Ensoul Pharmaceutical
                    Pvt. Ltd. Filter by therapeutic division or search instantly by brand name, active
                    composition, or clinical indication.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#catalog-grid"
                    className="ensoul-btn-red inline-flex items-center gap-2 rounded-none px-6 py-3.5 text-sm font-bold text-white"
                  >
                    <PillIcon className="h-4 w-4" />
                    <span>Browse All {PRODUCTS.length} Products</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-none border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#034F04]"
                  >
                    <span>Trade &amp; Sample Enquiry</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>

                {/* Catalog Stats */}
                <div className="grid grid-cols-3 gap-2 border-t border-white/15 pt-5 sm:gap-3">
                  <div className="rounded-none border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-sm sm:px-3.5 sm:py-3">
                    <p className="text-lg font-extrabold text-white sm:text-xl">
                      {PRODUCTS.length}
                    </p>
                    <p className="text-[10px] font-semibold text-emerald-200 sm:text-[11px]">
                      Total Formulations
                    </p>
                  </div>
                  <div className="rounded-none border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-sm sm:px-3.5 sm:py-3">
                    <p className="text-lg font-extrabold text-[#ff8a8a] sm:text-xl">
                      {featuredCount}
                    </p>
                    <p className="text-[10px] font-semibold text-emerald-200 sm:text-[11px]">
                      Flagship Brands
                    </p>
                  </div>
                  <div className="rounded-none border border-white/15 bg-white/10 px-2.5 py-2.5 backdrop-blur-sm sm:px-3.5 sm:py-3">
                    <p className="text-lg font-extrabold text-emerald-300 sm:text-xl">
                      {PRODUCT_CATEGORIES.length - 1}
                    </p>
                    <p className="text-[10px] font-semibold text-emerald-200 sm:text-[11px]">
                      Therapy Segments
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Quick Catalog Finder Box — Sharp Zero-Radius Matching Contact Desk */}
            <ScrollReveal direction="right" delay={100} className="lg:col-span-5">
              <div className="rounded-none border-t-4 border-[#F70303] bg-white p-5 text-slate-900 shadow-[0_28px_64px_-14px_rgba(0,0,0,0.45)] sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#034F04]">
                      <SparklesIcon className="h-4 w-4 text-[#F70303]" />
                      <span>Quick Catalog Finder</span>
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      Visual Aid Portfolio 2026
                    </p>
                  </div>
                  <span className="rounded-none border border-[#034F04]/20 bg-[#E9F5EA] px-3 py-1 text-[11px] font-bold text-[#034F04]">
                    {filteredProducts.length} Found
                  </span>
                </div>

                <label htmlFor="product-search" className="mt-4 block text-xs text-slate-600">
                  Search by brand name, salt composition, dosage form, or indication
                </label>

                <div className="relative mt-2.5 flex items-center">
                  <SearchIcon className="pointer-events-none absolute left-3.5 h-5 w-5 text-[#034F04]" />
                  <input
                    id="product-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search brand, salt, or indication..."
                    className="w-full rounded-none border border-slate-300 bg-[#F7F8F7] py-3 pr-11 pl-11 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-[#034F04] focus:bg-white focus:ring-2 focus:ring-[#034F04]/20 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-none bg-slate-200/80 text-slate-600 transition hover:bg-[#FEF2F2] hover:text-[#F70303]"
                    >
                      <XIcon className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Popular Quick Search Chips */}
                <div className="mt-4 border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Popular Searches
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {QUICK_SEARCH_TERMS.map((term) => {
                      const isSelectedTerm = searchQuery.toLowerCase() === term.toLowerCase();
                      return (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSearchQuery(isSelectedTerm ? '' : term)}
                          className={`cursor-pointer rounded-none border px-3 py-1.5 text-xs font-semibold transition ${
                            isSelectedTerm
                              ? 'border-[#F70303] bg-[#F70303] text-white'
                              : 'border-slate-200 bg-[#F7F8F7] text-slate-700 hover:border-[#034F04]/40 hover:bg-[#E9F5EA] hover:text-[#034F04]'
                          }`}
                        >
                          {term}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Catalog Body — Aligned to Navbar (max-w-[1440px]) & Sharp Zero-Radius */}
      <div
        id="catalog-grid"
        className="mx-auto max-w-[1440px] scroll-mt-28 space-y-8 px-4 pt-12 sm:px-6 lg:px-10"
      >
        {/* Sharp Category Filter & Results Strip */}
        <ScrollReveal direction="left">
          <TherapeuticFilter
            selectedCategory={selectedCategory}
            filteredCount={filteredProducts.length}
            hasActiveFilters={selectedCategory !== 'All' || Boolean(searchQuery)}
            onSelectCategory={handleCategoryChange}
            onResetFilters={() => {
              handleCategoryChange('All');
              setSearchQuery('');
            }}
          />
        </ScrollReveal>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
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
        ) : (
          <ScrollReveal direction="right">
            <div className="rounded-none border border-slate-200 border-t-4 border-t-[#F70303] bg-white p-12 text-center shadow-sm">
              <p className="text-lg font-bold text-slate-900">No matching formulations found</p>
              <p className="mt-1 text-sm text-slate-500">
                Try searching another active ingredient, indication, or clear your filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange('All');
                  setSearchQuery('');
                }}
                className="ensoul-btn-green mt-5 inline-flex cursor-pointer items-center rounded-none px-6 py-2.5 text-sm font-bold text-white"
              >
                Show All {PRODUCTS.length} Products
              </button>
            </div>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
