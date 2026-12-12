import { Link } from 'react-router-dom';
import { NAV_SECTIONS } from '../data/navigation';

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t-2 border-ochre/65 bg-olive-deep text-sand-light">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Описание проекта и принадлежность к вузу */}
          <div className="md:col-span-6 lg:col-span-5">
            <div className="font-mono text-[10px] tracking-[0.18em] text-ochre uppercase">
              32°53′N 13°11′E · АРХИВНЫЙ СПЕЦПРОЕКТ
            </div>
            <div className="mt-1.5 font-serif text-3xl font-bold tracking-wider text-sand-light">
              ЛИВИЯ · 2011
            </div>
            <p className="mt-3 text-sm leading-relaxed text-sand-light-muted">
              Цифровой историко-аналитический ресурс, систематизирующий
              политические, военные и международно-правовые аспекты вмешательства
              международной коалиции в гражданскую войну в Ливии 2011 года и его
              долгосрочные последствия.
            </p>
            <div className="mt-5 rounded-r-lg border-l-2 border-terracotta bg-olive-dark/65 py-2.5 pr-3.5 pl-4 text-xs leading-relaxed text-sand-light/90">
              ФГБОУ ВО «Кубанский государственный университет», факультет
              истории, социологии и международных отношений, кафедра всеобщей
              истории и международных отношений, Краснодар, 2026.
            </div>
          </div>

          {/* Быстрая навигация */}
          <div className="md:col-span-6 lg:col-span-7">
            <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ochre uppercase">
              Содержание ресурса (01–08)
            </div>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {NAV_SECTIONS.map((item) => (
                <li key={item.num}>
                  <Link
                    to={item.path}
                    className="group inline-flex items-baseline gap-2.5 text-sm text-sand-light-muted transition-colors hover:text-sand-light"
                  >
                    <span className="font-mono text-xs font-semibold text-ochre transition-colors group-hover:text-terracotta">
                      {item.num}
                    </span>
                    <span className="group-hover:underline group-hover:decoration-ochre/70 group-hover:underline-offset-4">
                      {item.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-sand-light/12 pt-6 font-mono text-[11px] tracking-wider text-sand-light-muted sm:flex-row sm:items-center sm:justify-between">
          <span>НАПРАВЛЕНИЕ 41.03.05 — МЕЖДУНАРОДНЫЕ ОТНОШЕНИЯ</span>
          <span>КРАСНОДАР · 2026</span>
        </div>
      </div>
    </footer>
  );
}