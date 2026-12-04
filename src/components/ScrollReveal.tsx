import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: 'left' | 'right';
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  direction = 'left',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.06,
        rootMargin: '20px 0px 20px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const directionClass = direction === 'right' ? 'reveal-right' : 'reveal-left';
  const style: CSSProperties | undefined =
    isVisible && delay > 0 ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <div
      ref={ref}
      style={style}
      className={`reveal-base ${directionClass} ${isVisible ? 'reveal-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
