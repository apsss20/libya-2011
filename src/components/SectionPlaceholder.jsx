import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import DocRef from './DocRef';
import EditorialImage from './EditorialImage';

export default function SectionPlaceholder({
  num,
  title,
  description,
  stage,
  showDemo = false,
}) {
  return (
    <article className="editorial-card relative overflow-hidden rounded-xl">
      {/* Верхняя трёхцветная редакционная полоса */}
      <div className="flex h-1.5 w-full">
        <div className="w-1/2 bg-olive-dark" />
        <div className="w-1/4 bg-terracotta" />
        <div className="w-1/4 bg-ochre" />
      </div>

      <div className="p-6 sm:p-10">
        {/* Строка архивных метаданных */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded bg-olive-dark px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-ochre-soft">
              РАЗДЕЛ {num}
            </span>
            <span className="inline-flex items-center rounded border border-ochre/50 bg-ochre-soft/60 px-2.5 py-1 font-mono text-[11px] font-medium text-ink">
              {stage}
            </span>
          </div>

          <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
            32°53′N 13°11′E · ЛИВИЯ · 2011
          </span>
        </div>

        <h1 className="mt-5 max-w-4xl font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
          {title}
        </h1>

        <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink-muted">
          {description}
        </p>

        <div className="editorial-divider my-7" />

        {showDemo ? (
          <div className="space-y-6">
            <div className="rounded-lg border border-sand-border bg-sand-subtle/75 p-5">
              <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                Проверка обновлённой дизайн-системы
              </div>
              <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-ink">
                Кликните по любой интерактивной ссылке, чтобы проверить новый
                оттенок охры и карточку документа: операция началась на
                основании <DocRef id="unsc-1973" />, опиралась на главу VII{' '}
                <DocRef id="un-charter" /> и стала первой проверкой{' '}
                <DocRef id="nato-concept-2010" />. Идеологической основой
                Джамахирии выступала <DocRef id="green-book" />.
              </p>
            </div>

            <EditorialImage id="hero-desert" />

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/intervention"
                className="inline-flex items-center gap-2 rounded-lg bg-terracotta px-5 py-2.5 text-sm font-medium text-sand-light shadow-sm transition-colors hover:bg-terracotta-dark"
              >
                <span>Проверить переход в раздел 04</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="inline-flex items-center rounded-lg border border-olive/35 bg-olive-soft/75 px-3.5 py-2 text-xs font-medium text-olive-dark">
                Оливковый акцент · #4E5D3E
              </span>
              <span className="inline-flex items-center rounded-lg border border-ochre/50 bg-ochre-soft/70 px-3.5 py-2 text-xs font-medium text-ochre-deep">
                Глубокая охра · #8A5E1B
              </span>
            </div>
          </div>
        ) : (
          <p className="max-w-4xl text-sm text-ink-muted">
            Каркас раздела готов к наполнению контентом на соответствующем
            этапе.
          </p>
        )}
      </div>
    </article>
  );
}