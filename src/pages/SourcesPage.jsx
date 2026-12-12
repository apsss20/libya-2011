import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ExternalLink,
  FileSearch,
  Scale,
  Search,
  X,
} from 'lucide-react';
import SectionNav from '../components/SectionNav';
import { NAV_SECTIONS } from '../data/navigation';
import { SOURCE_CATEGORIES, SOURCES_LIST } from '../data/sources';

const CATEGORY_MAP = Object.fromEntries(
  SOURCE_CATEGORIES.map((cat) => [cat.id, cat])
);

export default function SourcesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [methodologyOpen, setMethodologyOpen] = useState(true);

  const categoryCounts = useMemo(() => {
    const counts = { all: SOURCES_LIST.length };
    for (const src of SOURCES_LIST) {
      counts[src.category] = (counts[src.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredSources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return SOURCES_LIST.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;

      if (!query) return true;

      return (
        item.title.toLowerCase().includes(query) ||
        item.details.toLowerCase().includes(query) ||
        item.year.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-8">
      <article className="editorial-card relative overflow-hidden rounded-xl">
        {/* Верхняя трёхцветная полоса */}
        <div className="flex h-1.5 w-full">
          <div className="w-1/2 bg-olive-dark" />
          <div className="w-1/4 bg-terracotta" />
          <div className="w-1/4 bg-ochre" />
        </div>

        <div className="p-6 sm:p-10 lg:p-12">
          {/* Заголовок и метаданные */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded bg-olive-dark px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-ochre-soft">
                РАЗДЕЛ 08
              </span>
              <span className="inline-flex items-center rounded border border-ochre/45 bg-ochre-soft/65 px-2.5 py-1 font-mono text-[11px] font-medium text-ochre-deep">
                БИБЛИОГРАФИЯ И АРХИВЫ · {SOURCES_LIST.length} ПОЗИЦИЙ
              </span>
            </div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              ПЕРВОИСТОЧНИКИ · ИССЛЕДОВАНИЯ · ДОКЛАДЫ
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            Источники и литература
          </h1>

          <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink-muted">
            Систематизированный каталог первичных международно-правовых актов,
            докладов международных комиссий, рецензируемых академических работ,
            аналитических центров, парламентских архивов и официальных порталов.
          </p>

          {/* Верхняя плашка-связка с Вкладкой 2 раздела 04 */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-ochre/55 bg-[#38422F] p-5 text-sand-light sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ochre/50 bg-olive-deep text-ochre">
                <Scale className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-ochre uppercase">
                  Связка с аналитическим разделом 04
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#E8DEC8]">
                  Нужен постатейный разбор Устава ООН, резолюций 1970, 1973,
                  2009, 2016, Женевских конвенций, Пакта ЛАГ и документов НАТО?
                </p>
              </div>
            </div>

            <Link
              to="/intervention?tab=legal"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#B88234] px-4 py-2.5 text-xs font-semibold text-[#1E1B17] shadow-sm transition-colors hover:bg-[#C99242]"
            >
              <span>Перейти к подробному разбору правовых документов</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="editorial-divider my-8" />

          {/* Панель фильтров по категориям и живой поиск */}
          <section className="space-y-4">
            {/* Вкладки категорий с горизонтальной прокруткой на мобильных */}
            <div className="no-scrollbar -mx-2 flex flex-nowrap items-center gap-2 overflow-x-auto px-2 pb-1">
              {SOURCE_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'border-olive-deep bg-olive-deep text-ochre-soft shadow-xs'
                        : 'border-sand-border bg-sand-subtle/75 text-ink-muted hover:border-ochre hover:text-ink'
                    }`}
                  >
                    {cat.code && (
                      <span
                        className={`font-mono text-[10px] font-semibold ${
                          isActive ? 'text-ochre' : 'text-ochre-dark'
                        }`}
                      >
                        {cat.code}
                      </span>
                    )}
                    <span>{cat.label}</span>
                    <span
                      className={`ml-0.5 rounded px-1.5 py-0.5 font-mono text-[10px] ${
                        isActive
                          ? 'bg-olive-dark text-sand-light'
                          : 'bg-sand-card text-ink-muted'
                      }`}
                    >
                      {categoryCounts[cat.id] || 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Поле быстрого текстового поиска */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-md">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск по названию, автору, организации или году..."
                  aria-label="Поиск по каталогу источников"
                  className="w-full rounded-lg border border-sand-border bg-sand-card py-2.5 pr-9 pl-10 text-sm text-ink placeholder:text-ink-muted/75 focus:border-ochre focus:ring-2 focus:ring-ochre/30 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Очистить поиск"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-ink-muted hover:bg-sand-subtle hover:text-ink cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="font-mono text-xs text-ink-muted">
                Показано:{' '}
                <strong className="text-ink">{filteredSources.length}</strong> из{' '}
                {SOURCES_LIST.length}
              </div>
            </div>
          </section>

          {/* Список отфильтрованных источников */}
          <section className="mt-6">
            {filteredSources.length === 0 ? (
              <div className="rounded-xl border border-dashed border-sand-border bg-sand-subtle/60 p-8 text-center">
                <FileSearch className="mx-auto h-8 w-8 text-ochre-dark" />
                <p className="mt-3 font-serif text-xl font-bold text-ink">
                  По вашему запросу ничего не найдено
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  Попробуйте изменить ключевые слова или переключить категорию на
                  «Все источники».
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-olive-deep px-4 py-2 text-xs font-medium text-ochre-soft hover:bg-olive-dark cursor-pointer"
                >
                  Сбросить фильтры
                </button>
              </div>
            ) : (
              <div className="grid gap-3.5 md:grid-cols-2">
                {filteredSources.map((item) => {
                  const catInfo = CATEGORY_MAP[item.category];
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-xl border border-sand-border bg-sand-subtle/70 p-4 transition-colors hover:border-ochre/70 hover:bg-sand-card sm:p-5"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded border border-olive/30 bg-olive-soft/75 px-2 py-0.5 font-mono text-[10px] font-semibold text-olive-dark uppercase">
                            <span>{catInfo?.code}</span>
                            <span>·</span>
                            <span>{catInfo?.label}</span>
                          </span>
                          <span className="font-mono text-[11px] font-medium text-ink-muted">
                            {item.year}
                          </span>
                        </div>

                        <h2 className="mt-2.5 font-serif text-xl font-bold leading-snug text-ink">
                          {item.title}
                        </h2>

                        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                          {item.details}
                        </p>
                      </div>

                      {(item.url || item.docRefId) && (
                        <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-sand-border/75 pt-3">
                          {item.url && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-md border border-ochre/65 bg-ochre/12 px-3 py-1.5 text-xs font-semibold text-ochre-deep transition-colors hover:bg-ochre hover:text-[#1E1B17]"
                            >
                              <span>Открыть источник</span>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                            </a>
                          )}

                          {item.docRefId && (
                            <Link
                              to={`/intervention?tab=legal&doc=${encodeURIComponent(
                                item.docRefId === 'nato-concept-2010'
                                  ? 'nato-concepts'
                                  : item.docRefId === 'r2p-2005'
                                  ? 'un-charter'
                                  : item.docRefId === 'rome-statute'
                                  ? 'unsc-1970'
                                  : item.docRefId
                              )}`}
                              className="inline-flex items-center gap-1.5 rounded-md border border-olive/35 bg-sand-card px-3 py-1.5 text-xs font-medium text-olive-dark transition-colors hover:border-olive-dark hover:bg-olive-deep hover:text-ochre-soft"
                            >
                              <BookOpen className="h-3.5 w-3.5 shrink-0" />
                              <span>Разбор в разделе 04</span>
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <div className="editorial-divider my-9" />

          {/* 10.7 Примечание о методологии (сворачиваемый блок) */}
          <section className="overflow-hidden rounded-xl border border-sand-border bg-sand-subtle/75">
            <button
              type="button"
              onClick={() => setMethodologyOpen((prev) => !prev)}
              aria-expanded={methodologyOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-sand-card/60 sm:px-6 cursor-pointer"
            >
              <div>
                <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                  10.7 · Методологический комментарий
                </div>
                <h2 className="mt-0.5 font-serif text-2xl font-bold text-ink">
                  Примечание о методологии отбора источников
                </h2>
              </div>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sand-border bg-sand-card text-olive-dark">
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    methodologyOpen ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </button>

            {methodologyOpen && (
              <div className="border-t border-sand-border/80 bg-sand-card/75 px-5 py-5 text-sm leading-relaxed text-ink-muted sm:px-6">
                <p className="max-w-4xl">
                  При составлении перечня источников соблюдались принципы
                  репрезентативности, первичности и достоверности. Предпочтение
                  отдавалось оригинальным текстам документов на официальных
                  сайтах международных организаций (ООН, МККК, НАТО, ЛАГ, МУС) и
                  публикациям в рецензируемых научных журналах (
                  <em>Perspectives on Politics</em>,{' '}
                  <em>International Security</em>, <em>МЭиМО</em>,{' '}
                  <em>Вестник МГИМО</em>).
                </p>
                <p className="mt-3 max-w-4xl">
                  Количественные данные о жертвах, перемещённых лицах, добыче
                  нефти и макроэкономических показателях опираются на официальные
                  доклады ООН, МККК, Всемирного банка, МВФ, Frontex, МОМ и
                  Transparency International; оценки эффективности операции — на
                  аналитические доклады International Crisis Group, Chatham
                  House, RUSI, Carnegie Endowment и ИВ РАН. Все хронологические
                  даты сверены с официальными отчётами Совета Безопасности ООН и
                  штаб-квартиры НАТО.
                </p>
              </div>
            )}
          </section>
        </div>
      </article>

      <SectionNav prev={NAV_SECTIONS[6]} next={null} />
    </div>
  );
}