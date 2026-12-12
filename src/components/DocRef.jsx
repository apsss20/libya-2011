import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ExternalLink, FileText, X } from 'lucide-react';
import { DOCUMENTS } from '../data/documents';

export default function DocRef({ id, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const doc = DOCUMENTS[id];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!doc) {
    return <span>{children || id}</span>;
  }

  const handleGoToAnalysis = () => {
    setIsOpen(false);
    navigate(`/intervention?tab=legal&doc=${encodeURIComponent(doc.anchorId)}`);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="group inline-flex items-baseline gap-1 rounded-sm bg-ochre/10 px-1 py-0.5 font-medium text-ochre-dark underline decoration-ochre decoration-dashed underline-offset-4 transition-colors hover:bg-ochre/22 hover:text-ochre-deep hover:decoration-ochre-dark hover:decoration-solid focus:outline-none focus-visible:ring-2 focus-visible:ring-ochre/45 cursor-pointer"
      >
        <FileText className="relative top-[2px] h-3.5 w-3.5 shrink-0 text-ochre transition-colors group-hover:text-ochre-deep" />
        <span>{children || doc.shortTitle}</span>
      </button>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-olive-deep/65 p-3 backdrop-blur-[3px] sm:items-center sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`docref-title-${doc.id}`}
            onClick={() => setIsOpen(false)}
          >
            <div
              className="relative w-full max-w-lg overflow-hidden rounded-xl border border-sand-border bg-sand-card shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Верхняя декоративная полоса документа */}
              <div className="flex items-center justify-between border-b border-ochre/40 bg-olive-deep px-5 py-2.5 text-sand-light">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                  <span className="rounded bg-olive-dark px-2 py-0.5 text-ochre-soft ring-1 ring-ochre/40">
                    {doc.category}
                  </span>
                  <span className="text-sand-light-muted">{doc.date}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Закрыть карточку документа"
                  className="rounded-md p-1 text-sand-light-muted transition-colors hover:bg-olive-dark hover:text-sand-light cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Тело карточки */}
              <div className="p-6">
                <h3
                  id={`docref-title-${doc.id}`}
                  className="font-serif text-2xl font-bold leading-snug text-ink"
                >
                  {doc.fullTitle}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {doc.summary}
                </p>

                <div className="editorial-divider my-5" />

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={handleGoToAnalysis}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-ochre-dark px-4 py-2.5 text-sm font-medium text-sand-light shadow-sm transition-colors hover:bg-ochre-deep cursor-pointer"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" />
                    <span>К разбору на сайте</span>
                  </button>

                  {doc.officialUrl ? (
                    <a
                      href={doc.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-olive/45 bg-sand-subtle px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-olive-dark hover:bg-olive-dark hover:text-sand-light"
                    >
                      <span>Открыть оригинал</span>
                      <ExternalLink className="h-4 w-4 shrink-0" />
                    </a>
                  ) : (
                    <div className="flex-1 rounded-lg border border-sand-border bg-sand-subtle/75 px-3 py-2 text-center text-xs text-ink-muted">
                      {doc.officialSourceLabel}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}