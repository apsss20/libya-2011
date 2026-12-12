import { Image as ImageIcon } from 'lucide-react';
import { MEDIA_SLOTS } from '../data/media';

export default function EditorialImage({ id, className = '' }) {
  const media = MEDIA_SLOTS[id];

  if (!media) return null;

  return (
    <figure className={`my-8 ${className}`}>
      <div className="overflow-hidden rounded-xl border border-sand-border bg-sand-card shadow-md shadow-olive-deep/10">
        {/* Верхняя архивная плашка */}
        <div className="flex items-center justify-between border-b border-sand-border bg-olive-deep px-4 py-1.5 font-mono text-[10px] tracking-[0.14em] text-sand-light-muted uppercase">
          <span>АРХИВНЫЙ МАТЕРИАЛ · {media.id}</span>
          <span className="text-ochre">{media.src ? 'ФОТО ПОДКЛЮЧЕНО' : 'МЕСТО ПОД ФОТО'}</span>
        </div>

        {media.src ? (
          <div className={`overflow-hidden bg-olive-deep/10 ${media.aspect || 'aspect-[16/9]'}`}>
            <img
              src={media.src}
              alt={media.caption}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div
            className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-sand-subtle via-sand-card to-sand-bg p-6 text-center ${media.aspect || 'aspect-[16/9]'}`}
          >
            {/* Архивные уголки */}
            <span className="pointer-events-none absolute top-3.5 left-3.5 h-5 w-5 border-t-2 border-l-2 border-olive/50" />
            <span className="pointer-events-none absolute top-3.5 right-3.5 h-5 w-5 border-t-2 border-r-2 border-olive/50" />
            <span className="pointer-events-none absolute bottom-3.5 left-3.5 h-5 w-5 border-b-2 border-l-2 border-olive/50" />
            <span className="pointer-events-none absolute bottom-3.5 right-3.5 h-5 w-5 border-b-2 border-r-2 border-olive/50" />

            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-ochre/50 bg-olive-deep text-ochre shadow-sm">
              <ImageIcon className="h-5 w-5" />
            </div>

            <p className="font-serif text-xl font-bold text-ink">
              Иллюстрация: <span className="text-terracotta">{media.id}</span>
            </p>

            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-ink-muted">
              Укажите путь к файлу или URL Wikimedia Commons в{' '}
              <code className="rounded border border-sand-border bg-sand-bg/80 px-1.5 py-0.5 font-mono text-[11px] text-ink">
                src/data/media.js
              </code>
            </p>

            {media.suggestedQuery && (
              <p className="mt-3 max-w-lg rounded-md border border-olive/30 bg-olive-deep/5 px-3 py-1.5 font-mono text-[11px] text-ink-muted">
                <span className="font-semibold text-olive-dark">Wikimedia:</span>{' '}
                {media.suggestedQuery}
              </p>
            )}
          </div>
        )}

        {/* Нижняя подпись */}
        <figcaption className="flex flex-col gap-1.5 border-t border-sand-border bg-sand-subtle/75 px-4 py-3 text-xs leading-relaxed text-ink-muted sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <span className="border-l-2 border-terracotta pl-2.5 text-ink/90">
            {media.caption}
          </span>
          {media.credit && (
            <span className="shrink-0 font-mono text-[10px] tracking-wider text-olive-dark uppercase">
              {media.credit}
            </span>
          )}
        </figcaption>
      </div>
    </figure>
  );
}