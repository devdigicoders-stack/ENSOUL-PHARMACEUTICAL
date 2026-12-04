import { PRODUCT_CATEGORIES, PRODUCTS, type ProductCategory } from '../data/products';

interface TherapeuticFilterProps {
  selectedCategory: ProductCategory;
  filteredCount: number;
  hasActiveFilters?: boolean;
  onSelectCategory: (category: ProductCategory) => void;
  onResetFilters?: () => void;
}

function getCategoryCount(cat: ProductCategory) {
  if (cat === 'All') return PRODUCTS.length;
  return PRODUCTS.filter((p) => p.categories.includes(cat)).length;
}

/**
 * Shared sharp zero-radius therapeutic category filter strip used on Home and Products pages.
 */
export function TherapeuticFilter({
  selectedCategory,
  filteredCount,
  hasActiveFilters = false,
  onSelectCategory,
  onResetFilters,
}: TherapeuticFilterProps) {
  return (
    <section className="rounded-none border border-slate-200 border-t-4 border-t-[#034F04] bg-white p-5 shadow-[0_14px_34px_-10px_rgba(3,79,4,0.12)] sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-center">
        <div className="border-l-4 border-[#F70303] pl-4">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#D10202]">
            Therapeutic Filter
          </p>
          <h2 className="mt-0.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
            Browse Formulations by Division
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <p>
            Showing <strong className="text-[#034F04]">{filteredCount}</strong>{' '}
            {filteredCount === 1 ? 'formulation' : 'formulations'}
            {selectedCategory !== 'All' && (
              <>
                {' '}
                in <strong className="text-slate-900">{selectedCategory}</strong>
              </>
            )}
          </p>
          {hasActiveFilters && onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="cursor-pointer rounded-none border border-[#F70303]/30 bg-[#FEF2F2] px-3 py-1 text-xs font-bold text-[#D10202] transition hover:bg-[#F70303] hover:text-white"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5">
        {PRODUCT_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-none border px-4 py-2.5 text-xs font-bold tracking-wide transition sm:text-sm ${
                isActive
                  ? 'border-[#034F04] bg-[#034F04] text-white shadow-sm'
                  : 'border-slate-200 bg-[#F7F8F7] text-slate-700 hover:border-[#034F04]/40 hover:bg-[#E9F5EA] hover:text-[#034F04]'
              }`}
            >
              <span>{category}</span>
              <span
                className={`rounded-none px-2 py-0.5 text-[11px] ${
                  isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                }`}
              >
                {getCategoryCount(category)}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
