import type { Product } from '../data/products';
import { ArrowRightIcon, CheckCircleIcon, PillIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  variant?: 'rounded' | 'sharp';
}

export function ProductCard({ product, onSelect, variant = 'rounded' }: ProductCardProps) {
  const isRed = product.accentColor === 'red';
  const isSharp = variant === 'sharp';

  return (
    <article
      className={`group flex h-full flex-col justify-between p-4 sm:p-5 ${
        isSharp
          ? `rounded-none border border-slate-200 border-t-4 bg-white shadow-sm transition hover:shadow-md ${
              isRed ? 'border-t-[#F70303]' : 'border-t-[#034F04]'
            }`
          : 'ensoul-card'
      }`}
    >
      <div>
        {/* Header Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase shadow-sm ${
              isSharp ? 'rounded-none' : 'rounded-full'
            } ${
              isRed
                ? 'bg-[#FEF2F2] text-[#D10202] ring-1 ring-[#F70303]/20'
                : 'bg-[#E9F5EA] text-[#034F04] ring-1 ring-[#034F04]/20'
            }`}
          >
            <PillIcon className="h-3 w-3" />
            {product.code} • {product.dosageForm}
          </span>

          <span
            className={`bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 ${
              isSharp ? 'rounded-none border border-slate-200' : 'rounded-full'
            }`}
          >
            {product.packSize}
          </span>
        </div>

        {/* Product Image / Clean Empty Slot */}
        <div
          className={`mt-3 flex h-36 w-full items-center justify-center overflow-hidden p-2 ${
            product.image
              ? `border border-slate-200/80 bg-[#F7F8F7] ${isSharp ? 'rounded-none' : 'rounded-2xl'}`
              : `border border-dashed border-slate-300 bg-[#F7F8F7]/70 ${
                  isSharp ? 'rounded-none' : 'rounded-2xl'
                }`
          }`}
        >
          {product.image ? (
            <img
              src={encodeURI(product.image)}
              alt={`${product.name} — ${product.dosageForm}`}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex flex-col items-center gap-1.5 text-center text-slate-400">
              <div
                className={`flex h-9 w-9 items-center justify-center border border-slate-200 bg-white ${
                  isSharp ? 'rounded-none' : 'rounded-full'
                }`}
              >
                <PillIcon className={`h-4 w-4 ${isRed ? 'text-[#F70303]/70' : 'text-[#034F04]/70'}`} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {product.code} • Image Coming Soon
              </span>
            </div>
          )}
        </div>

        {/* Product Name & Tagline */}
        <div className="mt-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#034F04]">
              {product.name}
              {product.mark && <sup className="ml-0.5 text-xs font-semibold text-[#F70303]">{product.mark}</sup>}
            </h3>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#034F04]/80">
              {product.primaryCategory}
            </p>
          </div>
          <p className="mt-1 line-clamp-1 text-xs font-medium italic text-slate-600">
            “{product.tagline}”
          </p>
        </div>

        {/* Composition Box */}
        <div
          className={`mt-2.5 border border-slate-200/80 bg-[#F7F8F7] p-2.5 ${
            isSharp ? 'rounded-none' : 'rounded-2xl shadow-inner'
          }`}
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Composition
          </p>
          <p className="mt-0.5 line-clamp-2 text-xs leading-snug font-medium text-slate-800">
            {product.composition}
          </p>
        </div>

        {/* Key Clinical Benefit Preview */}
        <ul className="mt-2.5 space-y-1">
          {product.benefits.slice(0, 2).map((benefit) => (
            <li key={benefit} className="flex items-start gap-1.5 text-xs leading-snug text-slate-600">
              <CheckCircleIcon
                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${isRed ? 'text-[#F70303]' : 'text-[#034F04]'}`}
              />
              <span className="line-clamp-1">{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer Tags + Action */}
      <div className="mt-3.5 border-t border-slate-100 pt-3">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {product.indications.slice(0, 2).map((indication) => (
            <span
              key={indication}
              className={`bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 ${
                isSharp ? 'rounded-none border border-slate-200' : 'rounded-full'
              }`}
            >
              {indication}
            </span>
          ))}
          {product.indications.length > 2 && (
            <span
              className={`bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 ${
                isSharp ? 'rounded-none border border-slate-200' : 'rounded-full'
              }`}
            >
              +{product.indications.length - 2} more
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className={`flex w-full cursor-pointer items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white transition ${
            isSharp ? 'rounded-none' : 'rounded-full'
          } ${isRed ? 'ensoul-btn-red' : 'ensoul-btn-green'}`}
        >
          <span>View Full Profile</span>
          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}
