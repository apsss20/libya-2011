// ============================================================================
// НАСТРОЙКА ПРОЗРАЧНОСТИ ФОНОВОГО ФОТО ПУСТЫНИ
// Меняйте значение от 0.10 (едва заметно) до 0.35 (более выраженно).
// Рекомендуемый диапазон: 0.15 — 0.30.
// ============================================================================
const DESERT_PHOTO_OPACITY = 0.22;

export default function DesertBackdrop() {
  const desertBgUrl = `${import.meta.env.BASE_URL}images/desert-bg.jpg`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Фоновая фотография ливийской пустыни (public/images/desert-bg.jpg) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat sepia-[0.2] saturate-[0.75]"
        style={{
          backgroundImage: `url("${desertBgUrl}")`,
          opacity: DESERT_PHOTO_OPACITY,
        }}
      />

      {/* Мягкая песочная вуаль поверх фотографии для единства с палитрой и читаемости */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(217, 201, 174, 0.52) 0%, rgba(217, 201, 174, 0.28) 45%, rgba(217, 201, 174, 0.58) 100%)',
        }}
      />

      {/* Картографическая сетка координат по всему экрану */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.09]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="cartographic-grid"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 96 0 L 0 0 0 96"
              fill="none"
              stroke="#37432C"
              strokeWidth="0.75"
            />
            <path
              d="M 48 0 L 48 6 M 0 48 L 6 48"
              fill="none"
              stroke="#A94828"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cartographic-grid)" />
      </svg>

      {/* Топографические изолинии пустынного рельефа (левый нижний край) */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -bottom-24 -left-24 h-[520px] w-[520px] opacity-[0.11] md:h-[680px] md:w-[680px]"
      >
        <path
          d="M40 540 C120 460, 170 390, 260 365 C350 340, 420 410, 520 350"
          stroke="#4E5D3E"
          strokeWidth="1.2"
        />
        <path
          d="M20 495 C105 420, 165 345, 270 320 C365 298, 445 365, 555 295"
          stroke="#4E5D3E"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <path
          d="M0 445 C95 375, 175 295, 285 270 C385 248, 470 310, 585 240"
          stroke="#A94828"
          strokeWidth="0.9"
        />
        <path
          d="M80 580 C175 510, 235 455, 325 430 C410 405, 475 460, 560 410"
          stroke="#37432C"
          strokeWidth="1"
        />
        <ellipse
          cx="235"
          cy="440"
          rx="115"
          ry="58"
          transform="rotate(-18 235 440)"
          stroke="#B88234"
          strokeWidth="1"
        />
        <ellipse
          cx="235"
          cy="440"
          rx="74"
          ry="34"
          transform="rotate(-18 235 440)"
          stroke="#B88234"
          strokeWidth="0.9"
        />
        <ellipse
          cx="235"
          cy="440"
          rx="36"
          ry="16"
          transform="rotate(-18 235 440)"
          stroke="#A94828"
          strokeWidth="0.9"
        />
      </svg>

      {/* Стилизованный контур карты Ливии и опорные географические точки (правый план) */}
      <svg
        viewBox="0 0 700 620"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-16 -right-28 h-[560px] w-[620px] opacity-[0.11] sm:-right-16 md:top-20 md:right-0 md:h-[680px] md:w-[760px]"
      >
        <path
          d="M70 14 Q165 6 245 34 Q320 98 402 114 Q465 36 555 20 Q610 38 662 66"
          stroke="#4E5D3E"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <text
          x="335"
          y="38"
          fill="#37432C"
          fontSize="10"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="3"
        >
          СРЕДИЗЕМНОЕ МОРЕ
        </text>

        <path
          d="M112 30
             L172 38
             L248 56
             L276 80
             L310 106
             L364 134
             L408 136
             L432 108
             L448 68
             L496 46
             L548 40
             L604 68
             L646 86
             L642 462
             L602 462
             L602 544
             L420 486
             L244 428
             L122 406
             L46 346
             L26 286
             L30 146
             L68 74
             Z"
          fill="#B88234"
          fillOpacity="0.14"
          stroke="#252A21"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        <path
          d="M368 136 L362 466"
          stroke="#4E5D3E"
          strokeWidth="1"
          strokeDasharray="5 5"
        />
        <path
          d="M42 238 Q195 212 365 244"
          stroke="#4E5D3E"
          strokeWidth="1"
          strokeDasharray="5 5"
        />

        <line x1="172" y1="10" x2="172" y2="570" stroke="#37432C" strokeWidth="0.6" strokeDasharray="2 6" />
        <line x1="448" y1="10" x2="448" y2="570" stroke="#37432C" strokeWidth="0.6" strokeDasharray="2 6" />
        <line x1="10" y1="136" x2="680" y2="136" stroke="#37432C" strokeWidth="0.6" strokeDasharray="2 6" />
        <line x1="10" y1="320" x2="680" y2="320" stroke="#37432C" strokeWidth="0.6" strokeDasharray="2 6" />

        <g transform="translate(172, 38)">
          <circle r="7" stroke="#A94828" strokeWidth="1.2" />
          <circle r="3" fill="#A94828" />
          <text x="-66" y="-8" fill="#1E1B17" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            ТРИПОЛИ
          </text>
        </g>

        <g transform="translate(248, 56)">
          <circle r="4.5" stroke="#252A21" strokeWidth="1.1" />
          <circle r="2" fill="#252A21" />
          <text x="10" y="-4" fill="#1E1B17" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            МИСУРАТА
          </text>
        </g>

        <g transform="translate(310, 106)">
          <circle r="5" stroke="#A94828" strokeWidth="1.1" />
          <circle r="2.2" fill="#A94828" />
          <text x="-42" y="16" fill="#1E1B17" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            СИРТ
          </text>
        </g>

        <g transform="translate(448, 68)">
          <circle r="7" stroke="#A94828" strokeWidth="1.2" />
          <circle r="3" fill="#A94828" />
          <text x="12" y="4" fill="#1E1B17" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            БЕНГАЗИ
          </text>
        </g>

        <g transform="translate(218, 298)">
          <circle r="5" stroke="#37432C" strokeWidth="1" strokeDasharray="2 2" />
          <circle r="2" fill="#37432C" />
          <text x="-30" y="18" fill="#37432C" fontSize="10.5" letterSpacing="2.5" fontFamily="IBM Plex Mono, monospace">
            ФЕЦЦАН
          </text>
        </g>

        <text x="95" y="156" fill="#37432C" fontSize="9.5" letterSpacing="2" fontFamily="IBM Plex Mono, monospace">
          ТРИПОЛИТАНИЯ
        </text>
        <text x="455" y="218" fill="#37432C" fontSize="9.5" letterSpacing="2" fontFamily="IBM Plex Mono, monospace">
          КИРЕНАИКА
        </text>
      </svg>

      {/* Компасная метка в правом нижнем углу */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute right-6 bottom-6 hidden h-28 w-28 opacity-[0.14] lg:block"
      >
        <circle cx="60" cy="60" r="46" stroke="#252A21" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx="60" cy="60" r="34" stroke="#4E5D3E" strokeWidth="0.9" />
        <path d="M60 8 L66 54 L60 60 L54 54 Z" fill="#A94828" />
        <path d="M60 112 L66 66 L60 60 L54 66 Z" stroke="#252A21" strokeWidth="1" />
        <path d="M8 60 L54 54 L60 60 L54 66 Z" stroke="#252A21" strokeWidth="1" />
        <path d="M112 60 L66 54 L60 60 L66 66 Z" stroke="#252A21" strokeWidth="1" />
        <text x="56.5" y="6" fill="#252A21" fontSize="8" fontFamily="IBM Plex Mono, monospace">N</text>
      </svg>

      {/* Угловая координата в левом верхнем краю под шапкой */}
      <div className="absolute top-28 left-4 hidden font-mono text-[10px] tracking-[0.22em] text-olive-deep/25 uppercase 2xl:block">
        27°00′N · 17°00′E · LIBYA ARCHIVE
      </div>
    </div>
  );
}