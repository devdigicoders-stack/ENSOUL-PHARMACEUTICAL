import { useEffect } from 'react';
import type { Product } from '../data/products';
import { ArrowRightIcon, CheckCircleIcon, PillIcon, ShieldCheckIcon, XIcon } from './Icons';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onEnquire: (product: Product) => void;
}

export function ProductModal({ product, onClose, onEnquire }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const isRed = product.accentColor === 'red';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`no-scrollbar relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-none border border-slate-200 border-t-4 bg-white p-6 shadow-[0_32px_80px_-16px_rgba(3,79,4,0.35)] sm:p-8 ${
          isRed ? 'border-t-[#F70303]' : 'border-t-[#034F04]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          aria-label="Close product details"
          onClick={onClose}
          className="absolute top-5 right-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-none border border-slate-200 bg-slate-100 text-slate-600 transition hover:border-[#F70303]/30 hover:bg-[#FEF2F2] hover:text-[#F70303]"
        >
          <XIcon className="h-5 w-5" />
        </button>

        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2 pr-12">
          <span
            className={`inline-flex items-center gap-1.5 rounded-none px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
              isRed ? 'bg-[#FEF2F2] text-[#D10202]' : 'bg-[#E9F5EA] text-[#034F04]'
            }`}
          >
            <PillIcon className="h-3.5 w-3.5" />
            {product.code} • {product.dosageForm}
          </span>
          <span className="rounded-none border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            Pack: {product.packSize}
          </span>
          {product.dosage && (
            <span className="rounded-none bg-[#034F04] px-3 py-1 text-xs font-semibold text-white">
              Dosage: {product.dosage}
            </span>
          )}
        </div>

        {/* Title & Tagline */}
        <h2 id="product-modal-title" className="mt-4 text-3xl font-bold text-slate-900">
          {product.name}
          {product.mark && <sup className="ml-0.5 text-base text-[#F70303]">{product.mark}</sup>}
        </h2>
        <p className="mt-1 text-base font-medium italic text-slate-600">“{product.tagline}”</p>

        {/* Product Image Preview */}
        {product.image && (
          <div className="mt-5 flex h-56 w-full items-center justify-center overflow-hidden rounded-none border border-[#034F04]/15 bg-[#F7F8F7] p-4 shadow-inner">
            <img
              src={encodeURI(product.image)}
              alt={`${product.name} — ${product.dosageForm}`}
              className="h-full w-full object-contain"
            />
          </div>
        )}

        {/* Composition */}
        <div className="mt-5 rounded-none border border-[#034F04]/15 bg-[#F7F8F7] p-4 shadow-inner">
          <p className="text-xs font-bold uppercase tracking-wider text-[#034F04]">
            Active Composition
          </p>
          <p className="mt-1.5 text-sm font-semibold leading-relaxed text-slate-900">
            {product.composition}
          </p>
        </div>

        {/* Highlights / Badges */}
        {product.badges && product.badges.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {product.badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-none bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#034F04] ring-1 ring-[#034F04]/15"
              >
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                {badge}
              </span>
            ))}
          </div>
        )}

        {/* Key Benefits */}
        <div className="mt-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Clinical Highlights & Benefits
          </h3>
          <ul className="mt-3 space-y-2.5">
            {product.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                <CheckCircleIcon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${isRed ? 'text-[#F70303]' : 'text-[#034F04]'}`}
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Indications */}
        <div className="mt-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Indicated In
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.indications.map((indication) => (
              <span
                key={indication}
                className="rounded-none border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-xs"
              >
                {indication}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Footer */}
        <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            For prescribing details, stockists, or trade enquiries, reach out to our Lucknow office.
          </p>
          <button
            type="button"
            onClick={() => onEnquire(product)}
            className="ensoul-btn-red inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-none px-6 py-3 text-sm font-semibold text-white"
          >
            <span>Enquire About {product.name}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
