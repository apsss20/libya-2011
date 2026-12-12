import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';
import { NAV_SECTIONS } from '../data/navigation';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ochre/65 bg-olive-deep text-sand-light shadow-lg shadow-olive-deep/25">
      {/* Верхняя архивная полоса координат и метаданных */}
      <div className="border-b border-sand-light/10 bg-[#1D211A]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-[6px] font-mono text-[10px] leading-[14px] tracking-[0.16em] text-sand-light-muted uppercase sm:px-6 lg:px-8">
          <span>32°53′N 13°11′E · СЕВЕРНАЯ АФРИКА · 2011</span>
          <span className="hidden sm:inline">
            ИСТОРИКО-ПРАВОВОЕ ДОСЬЕ · РЕЗОЛЮЦИЯ СБ ООН 1973
          </span>
        </div>
      </div>

      {/* Основная панель навигации */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-[11px] sm:px-6 lg:gap-10 lg:px-8">
        {/* Название проекта */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-[10px] focus:outline-none"
        >
          <div className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-lg border border-ochre/50 bg-olive-dark text-ochre transition-colors group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-sand-light">
            <Compass className="h-[18px] w-[18px]" />
          </div>
          <div className="font-serif text-[20px] leading-[22px] font-bold tracking-wider whitespace-nowrap text-sand-light">
            ЛИВИЯ · 2011
          </div>
        </Link>

        {/* Десктопная навигация — кнопки строго в одну строку */}
        <nav
          aria-label="Основная навигация"
          className="hidden xl:flex xl:items-center xl:gap-[5px] 2xl:gap-[6px]"
        >
          {NAV_SECTIONS.map((item) => (
            <NavLink
              key={item.num}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `group inline-flex shrink-0 items-baseline gap-[5px] rounded-lg border px-[9px] py-[6px] text-[12.5px] leading-none font-medium whitespace-nowrap transition-all duration-200 2xl:px-[10px] 2xl:text-[13px] ${
                  isActive
                    ? 'border-ochre/75 bg-terracotta text-sand-light shadow-sm shadow-black/25'
                    : 'border-[#B88234]/20 bg-[#32382C] text-[#E8DEC8] hover:-translate-y-[1px] hover:border-[#B88234]/65 hover:bg-[#434B38] hover:text-[#FAF3E6] hover:shadow-sm hover:shadow-black/20'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`font-mono text-[10px] font-semibold transition-colors ${
                      isActive
                        ? 'text-ochre-soft'
                        : 'text-ochre group-hover:text-[#E5B35C]'
                    }`}
                  >
                    {item.num}
                  </span>
                  <span>{item.shortTitle}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Кнопка мобильного меню */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню разделов'}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-ochre/45 bg-olive-dark px-3 py-2 text-[12.5px] font-medium text-sand-light transition-colors hover:border-ochre hover:bg-olive cursor-pointer xl:hidden"
        >
          <span>Разделы</span>
          {mobileMenuOpen ? (
            <X className="h-4 w-4 text-ochre" />
          ) : (
            <Menu className="h-4 w-4 text-ochre" />
          )}
        </button>
      </div>

      {/* Мобильное и планшетное выпадающее меню */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[86px] bottom-0 z-40 overflow-y-auto border-t border-ochre/30 bg-olive-deep/98 px-4 py-6 backdrop-blur-md xl:hidden">
          <div className="mx-auto max-w-2xl">
            <div className="mb-3 flex items-center justify-between px-1 font-mono text-[11px] tracking-[0.16em] text-ochre uppercase">
              <span>Навигация по разделам</span>
              <span>01 — 08</span>
            </div>
            <nav aria-label="Мобильная навигация" className="grid gap-2">
              {NAV_SECTIONS.map((item) => (
                <NavLink
                  key={item.num}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex items-start gap-3.5 rounded-xl border p-3.5 transition-colors ${
                      isActive
                        ? 'border-terracotta bg-terracotta/20 text-sand-light'
                        : 'border-[#B88234]/20 bg-[#32382C]/85 text-sand-light hover:border-[#B88234]/60 hover:bg-[#434B38]'
                    }`
                  }
                >
                  <span className="font-mono text-lg leading-none font-semibold text-ochre">
                    {item.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-sand-light">
                      {item.title}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-sand-light-muted">
                      {item.description}
                    </div>
                  </div>
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}