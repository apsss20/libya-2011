import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY >= 400);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Вернуться в начало страницы"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed right-4 bottom-5 z-30 inline-flex items-center justify-center gap-2 rounded-full border-2 border-ochre/85 bg-olive-deep/95 p-3.5 text-sand-light shadow-xl shadow-olive-deep/35 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-ochre hover:bg-olive-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-ochre sm:right-7 sm:bottom-7 sm:px-5 sm:py-3.5 cursor-pointer ${
        isVisible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5 text-ochre" strokeWidth={2.25} />
      <span className="hidden font-mono text-xs font-semibold tracking-wider uppercase sm:inline">
        Наверх
      </span>
    </button>
  );
}