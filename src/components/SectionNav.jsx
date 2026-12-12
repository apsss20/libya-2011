import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function SectionNav({ prev, next }) {
  return (
    <nav
      aria-label="Переход между разделами"
      className="mt-8 grid gap-4 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          to={prev.path}
          className="editorial-card group flex items-center gap-4 rounded-xl p-5 transition-all hover:border-ochre"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sand-border bg-sand-subtle text-olive-dark transition-colors group-hover:border-ochre group-hover:bg-olive-deep group-hover:text-ochre">
            <ArrowLeft className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
              Предыдущий раздел · {prev.num}
            </div>
            <div className="mt-0.5 font-serif text-lg font-bold text-ink transition-colors group-hover:text-ochre-dark">
              {prev.title}
            </div>
          </div>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}

      {next && (
        <Link
          to={next.path}
          className="editorial-card group flex items-center justify-between gap-4 rounded-xl p-5 text-right transition-all hover:border-ochre"
        >
          <div className="min-w-0 flex-1">
            <div className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
              Следующий раздел · {next.num}
            </div>
            <div className="mt-0.5 font-serif text-lg font-bold text-ink transition-colors group-hover:text-ochre-dark">
              {next.title}
            </div>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sand-border bg-sand-subtle text-olive-dark transition-colors group-hover:border-ochre group-hover:bg-olive-deep group-hover:text-ochre">
            <ArrowRight className="h-4.5 w-4.5" />
          </div>
        </Link>
      )}
    </nav>
  );
}