import { useEffect, useState } from 'react';
import { ArrowUpIcon } from './Icons';

/** Floating back-to-top button shown in the bottom-right corner once the user scrolls down. */
export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll back to top"
      title="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="ensoul-btn-red fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-none border border-white/30 text-white shadow-lg sm:right-7 sm:bottom-7"
    >
      <ArrowUpIcon className="h-5 w-5" />
    </button>
  );
}
