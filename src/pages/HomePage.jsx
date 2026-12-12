import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  Compass,
  Globe2,
  MapPin,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import DocRef from '../components/DocRef';
import EditorialImage from '../components/EditorialImage';
import { NAV_SECTIONS } from '../data/navigation';

const HOME_SUBNAV_ITEMS = [
  { id: 'home-overview', num: '01', label: 'Обзор' },
  { id: 'home-figures', num: '02', label: 'Цифры' },
  { id: 'home-annotation', num: '03', label: 'Аннотация' },
  { id: 'home-timeline', num: '04', label: 'Хронология' },
  { id: 'home-geography', num: '05', label: 'География' },
  { id: 'home-sections', num: '06', label: 'Разделы' },
];

const KEY_FIGURES = [
  {
    value: '222 дня',
    label: 'Длительность операции',
    note: '19 марта — 31 октября 2011 года',
  },
  {
    value: '~26 500',
    label: 'Вылетов авиации',
    note: 'Из них около 9 700 ударных',
  },
  {
    value: '18 стран',
    label: 'Участниц коалиции',
    note: 'Члены НАТО и арабские партнёры',
  },
  {
    value: '4 резолюции',
    label: 'Решения СБ ООН',
    note: '1970, 1973, 2009 и 2016 (2011 г.)',
  },
];

const TIMELINE_EVENTS = [
  {
    date: '15 февраля 2011',
    phase: 'uprising',
    phaseLabel: 'Восстание',
    title: 'Начало массовых протестов в Бенгази',
    description:
      'Стихийные выступления после ареста правозащитника и адвоката Фатхи Тербиля, представлявшего интересы семей жертв тюрьмы Абу-Слим.',
  },
  {
    date: '17 февраля 2011',
    phase: 'uprising',
    phaseLabel: 'Восстание',
    title: '«День гнева»',
    description:
      'Общенациональные демонстрации и силовое подавление протестов в Триполи, Бенгази, Эль-Байде и других городах страны.',
  },
  {
    date: '26 февраля 2011',
    phase: 'diplomacy',
    phaseLabel: 'Дипломатия и ООН',
    title: 'Принятие Резолюции СБ ООН 1970',
    description:
      'Совет Безопасности ООН единогласно вводит оружейное эмбарго, санкции и впервые передаёт ситуацию в Международный уголовный суд.',
    docId: 'unsc-1970',
  },
  {
    date: '27 февраля 2011',
    phase: 'uprising',
    phaseLabel: 'Восстание',
    title: 'Создание Переходного национального совета (ПНС)',
    description:
      'В Бенгази сформирован политический орган оппозиции под председательством бывшего министра юстиции Мустафы Абдельджалиля.',
  },
  {
    date: '5 марта 2011',
    phase: 'uprising',
    phaseLabel: 'Восстание',
    title: 'Провозглашение ПНС представителем Ливии',
    description:
      'Переходный национальный совет объявляет себя единственным законным представителем всего ливийского народа.',
  },
  {
    date: '12 марта 2011',
    phase: 'diplomacy',
    phaseLabel: 'Дипломатия и ООН',
    title: 'Обращение Лиги арабских государств',
    description:
      'Совет министров ЛАГ в Каире призывает Совет Безопасности ООН ввести бесполётную зону над Ливией.',
    docId: 'arab-league-pact',
  },
  {
    date: '17 марта 2011',
    phase: 'diplomacy',
    phaseLabel: 'Дипломатия и ООН',
    title: 'Принятие Резолюции СБ ООН 1973',
    description:
      '10 голосов «за», 0 «против», 5 воздержались (Бразилия, Германия, Индия, Китай, Россия). Санкционированы бесполётная зона и «все необходимые меры» для защиты гражданских.',
    docId: 'unsc-1973',
  },
  {
    date: '19 марта 2011',
    phase: 'military',
    phaseLabel: 'Военная операция',
    title: 'Старт операции «Odyssey Dawn»',
    description:
      'Первые удары французской авиации под Бенгази и пуск 112 крылатых ракет Tomahawk силами США и Великобритании по объектам ПВО.',
  },
  {
    date: '31 марта 2011',
    phase: 'military',
    phaseLabel: 'Военная операция',
    title: 'Начало операции НАТО «Unified Protector»',
    description:
      'Североатлантический альянс принимает единое командование всеми военными действиями в рамках мандата СБ ООН.',
    docId: 'nato-concept-2010',
  },
  {
    date: '20 августа 2011',
    phase: 'military',
    phaseLabel: 'Военная операция',
    title: 'Начало битвы за Триполи',
    description:
      'Согласованное наступление сил оппозиции на столицу с двух направлений — из Мисураты и горного региона Нафуса.',
  },
  {
    date: '28 августа 2011',
    phase: 'military',
    phaseLabel: 'Военная операция',
    title: 'Падение Триполи',
    description:
      'Переходный национальный совет переносит органы власти в столицу; лоялисты отступают к Сирту, Бани-Валиду и Себхе.',
  },
  {
    date: '16 сентября 2011',
    phase: 'diplomacy',
    phaseLabel: 'Дипломатия и ООН',
    title: 'Принятие Резолюции СБ ООН 2009',
    description:
      'Учреждена политическая Миссия ООН по поддержке в Ливии (МООНПЛ / UNSMIL); ГА ООН передаёт место Ливии представителям ПНС.',
    docId: 'unsc-2009',
  },
  {
    date: '20 октября 2011',
    phase: 'outcome',
    phaseLabel: 'Итоги',
    title: 'Гибель Муаммара Каддафи в Сирте',
    description:
      'После авиаудара коалиции по колонне лоялистов Каддафи захвачен повстанцами в Сирте и погиб при пленении.',
  },
  {
    date: '23 октября 2011',
    phase: 'outcome',
    phaseLabel: 'Итоги',
    title: 'Объявление об «освобождении» Ливии',
    description:
      'На официальной церемонии в Бенгази руководство ПНС провозглашает завершение вооружённой борьбы против прежнего режима.',
  },
  {
    date: '27 октября 2011',
    phase: 'diplomacy',
    phaseLabel: 'Дипломатия и ООН',
    title: 'Принятие Резолюции СБ ООН 2016',
    description:
      'Совет Безопасности постановляет прекратить действие бесполётной зоны и положений о «всех необходимых мерах».',
    docId: 'unsc-2016',
  },
  {
    date: '31 октября 2011',
    phase: 'outcome',
    phaseLabel: 'Итоги',
    title: 'Завершение операции «Unified Protector»',
    description:
      'В 23:59 по ливийскому времени НАТО официально завершает военную операцию в Ливии.',
  },
];

const PHASE_FILTERS = [
  { id: 'all', label: 'Все события (16)' },
  { id: 'uprising', label: 'Восстание' },
  { id: 'diplomacy', label: 'Дипломатия и ООН' },
  { id: 'military', label: 'Военная операция' },
  { id: 'outcome', label: 'Итоги' },
];

const PHASE_BADGE_STYLES = {
  uprising: 'bg-terracotta/15 text-terracotta-dark border-terracotta/35',
  diplomacy: 'bg-olive-soft/90 text-olive-dark border-olive/35',
  military: 'bg-ochre-soft/90 text-ochre-deep border-ochre/45',
  outcome: 'bg-olive-deep text-ochre-soft border-olive-deep',
};

export default function HomePage() {
  const [activePhase, setActivePhase] = useState('all');
  const [activeSection, setActiveSection] = useState(HOME_SUBNAV_ITEMS[0].id);
  const [headerHeight, setHeaderHeight] = useState(89);

  const subNavRef = useRef(null);
  const pillsContainerRef = useRef(null);
  const pillRefs = useRef({});

  // Точное измерение высоты шапки (Math.floor исключает 1px щель при дробном масштабе экрана)
  useEffect(() => {
    const headerEl = document.querySelector('header');
    if (!headerEl) return;

    const updateHeaderHeight = () => {
      const exactHeight = Math.floor(headerEl.getBoundingClientRect().height);
      if (exactHeight > 0) {
        setHeaderHeight(exactHeight);
      }
    };

    updateHeaderHeight();

    const resizeObserver = new ResizeObserver(updateHeaderHeight);
    resizeObserver.observe(headerEl);
    window.addEventListener('resize', updateHeaderHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateHeaderHeight);
    };
  }, []);

  // ScrollSpy для автоматической подсветки текущего блока при прокрутке
  useEffect(() => {
    let frameId = null;

    const updateOnScroll = () => {
      frameId = null;

      const subNavHeight = subNavRef.current
        ? subNavRef.current.getBoundingClientRect().height
        : 50;

      // Если пользователь докрутил до самого низа страницы — подсвечиваем последний пункт
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection(HOME_SUBNAV_ITEMS[HOME_SUBNAV_ITEMS.length - 1].id);
        return;
      }

      const threshold = headerHeight + subNavHeight + 48;
      let currentId = HOME_SUBNAV_ITEMS[0].id;

      for (const item of HOME_SUBNAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          currentId = item.id;
        }
      }

      setActiveSection(currentId);
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [headerHeight]);

  // Автоматическая горизонтальная подкрутка активной капсулы в видимую зону на мобильных
  useEffect(() => {
    const container = pillsContainerRef.current;
    const activePill = pillRefs.current[activeSection];
    if (!container || !activePill) return;

    const pillLeft = activePill.offsetLeft;
    const pillWidth = activePill.offsetWidth;
    const containerWidth = container.clientWidth;

    const targetScrollLeft = pillLeft - containerWidth / 2 + pillWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetScrollLeft),
      behavior: 'smooth',
    });
  }, [activeSection]);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);

    if (sectionId === 'home-overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetEl = document.getElementById(sectionId);
    if (!targetEl) return;

    const subNavHeight = subNavRef.current
      ? subNavRef.current.getBoundingClientRect().height
      : 50;
    const offset = headerHeight + subNavHeight + 20;
    const targetY =
      targetEl.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: 'smooth',
    });
  };

  const filteredEvents =
    activePhase === 'all'
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((event) => event.phase === activePhase);

  const contentSections = NAV_SECTIONS.filter((item) => item.num !== '01');

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Липкая оливковая панель навигации — первый элемент вплотную под основной шапкой */}
      <nav
        ref={subNavRef}
        aria-label="Навигация по разделам главной страницы"
        style={{ top: `${headerHeight}px` }}
        className="sticky top-[89px] z-30 -mx-4 -mt-8 border-b border-[#B88234]/45 bg-[#38422F]/95 shadow-md shadow-olive-deep/20 backdrop-blur-md sm:mx-0 sm:-mt-10 sm:rounded-b-xl sm:border-x sm:border-[#B88234]/30"
      >
        <div className="flex items-center justify-between gap-4 px-3 py-2 sm:px-5">
          <span className="hidden shrink-0 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#C9B99B] uppercase lg:inline">
            На странице:
          </span>

          <div
            ref={pillsContainerRef}
            className="no-scrollbar flex flex-1 flex-nowrap items-center gap-1.5 overflow-x-auto py-0.5 lg:justify-end"
          >
            {HOME_SUBNAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    pillRefs.current[item.id] = node;
                  }}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`inline-flex shrink-0 items-baseline gap-1.5 rounded-full px-3 py-1.5 text-xs whitespace-nowrap transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B88234] cursor-pointer ${
                    isActive
                      ? 'bg-[#B88234] font-semibold text-[#1E1B17] shadow-xs'
                      : 'bg-transparent font-medium text-[#E8DEC8] hover:bg-[#EFE5D4]/12 hover:text-[#FAF3E6]'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-semibold transition-colors ${
                      isActive ? 'text-[#1E1B17]/80' : 'text-[#C9B99B]'
                    }`}
                  >
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Блок 01: Обложка спецпроекта */}
      <section
        id="home-overview"
        className="editorial-card relative scroll-mt-44 overflow-hidden rounded-xl"
      >
        <div className="flex h-1.5 w-full">
          <div className="w-1/2 bg-olive-dark" />
          <div className="w-1/4 bg-terracotta" />
          <div className="w-1/4 bg-ochre" />
        </div>

        <div className="p-6 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded bg-olive-dark px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-ochre-soft">
                РАЗДЕЛ 01 · ОБЗОР
              </span>
              <span className="inline-flex items-center rounded border border-ochre/45 bg-ochre-soft/65 px-2.5 py-1 font-mono text-[11px] font-medium text-ochre-deep">
                ИСТОРИКО-ПРАВОВОЙ АНАЛИЗ
              </span>
            </div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              32°53′N 13°11′E · ЛИВИЯ · 2011
            </span>
          </div>

          <h1 className="mt-6 max-w-4xl font-serif text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            Военное вмешательство международной коалиции в гражданскую войну в Ливии (2011)
          </h1>

          <p className="mt-5 max-w-4xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Операция, начатая на основании <DocRef id="unsc-1973" /> под лозунгом
            защиты мирного населения, привела к свержению режима Муаммара Каддафи,
            но обернулась затяжным кризисом государственности, региональной
            дестабилизацией и глубоким расколом в международном сообществе по
            вопросу о пределах гуманитарных интервенций.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/prerequisites"
              className="inline-flex items-center gap-2 rounded-lg bg-terracotta px-5 py-2.5 text-sm font-medium text-sand-light shadow-sm transition-colors hover:bg-terracotta-dark"
            >
              <span>Начать чтение с раздела 02</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/intervention?tab=legal"
              className="inline-flex items-center gap-2 rounded-lg border border-olive/45 bg-sand-subtle px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-olive-dark hover:bg-olive-dark hover:text-sand-light"
            >
              <Scale className="h-4 w-4 text-ochre-dark" />
              <span>Международно-правовая база</span>
            </Link>
          </div>

          <EditorialImage id="hero-desert" className="mt-8 mb-0" />
        </div>
      </section>

      {/* Блок 02: Ключевые цифры */}
      <section
        id="home-figures"
        className="editorial-card scroll-mt-44 rounded-xl p-6 sm:p-10"
      >
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-olive-dark uppercase">
          <BarChart3 className="h-4 w-4 text-ochre-dark" />
          <span>02 · Ключевые показатели</span>
        </div>

        <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
          Масштаб операции в цифрах
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_FIGURES.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-sand-border bg-sand-subtle/75 p-4"
            >
              <div className="font-serif text-3xl font-bold text-terracotta">
                {item.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-ink">
                {item.label}
              </div>
              <div className="mt-1 font-mono text-[11px] text-ink-muted">
                {item.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Блок 03: Краткая аннотация и предмет исследования */}
      <section
        id="home-annotation"
        className="editorial-card scroll-mt-44 rounded-xl p-6 sm:p-10"
      >
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-olive-dark uppercase">
          <Compass className="h-4 w-4 text-ochre-dark" />
          <span>03 · Аннотация проекта</span>
        </div>

        <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
          Цель и структура цифрового ресурса
        </h2>

        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 text-sm leading-relaxed text-ink sm:text-base lg:col-span-8">
            <p>
              Настоящий цифровой ресурс систематизирует исторические, политические,
              военные и международно-правовые аспекты ливийского кризиса 2011 года.
              Несмотря на декларируемые гуманитарные цели, операции коалиции
              продемонстрировали неспособность международного сообщества обеспечить
              устойчивое постконфликтное урегулирование и государственное
              строительство.
            </p>
            <p>
              Особое внимание уделено детальному разбору правовой основы
              вмешательства: <DocRef id="unsc-1970" />, <DocRef id="unsc-1973" />,{' '}
              <DocRef id="unsc-2009" /> и <DocRef id="unsc-2016" />, главы VII{' '}
              <DocRef id="un-charter" />, <DocRef id="geneva-conventions" />,{' '}
              <DocRef id="icrc-statutes" />, <DocRef id="arab-league-pact" />,{' '}
              <DocRef id="nato-treaty" /> и <DocRef id="nato-concept-2010" />, а
              также идеологического первоисточника режима — <DocRef id="green-book" />.
            </p>
          </div>

          <div className="rounded-lg border border-sand-border bg-sand-subtle/80 p-5 lg:col-span-4">
            <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              Целевая аудитория
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-muted">
              <li>• Преподаватели, студенты и исследователи международных отношений, политологии, конфликтологии и международного права.</li>
              <li>• Эксперты аналитических центров и специалисты гуманитарных организаций.</li>
              <li>• Журналисты-международники и читатели, изучающие новейшую историю Ближнего Востока и Северной Африки.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Блок 04: Интерактивный таймлайн событий 2011 года */}
      <section
        id="home-timeline"
        className="editorial-card scroll-mt-44 rounded-xl p-6 sm:p-10"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-olive-dark uppercase">
              <Calendar className="h-4 w-4 text-ochre-dark" />
              <span>04 · Хронология конфликта (Таблица 1)</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
              Ключевые даты ливийского кризиса 2011 года
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-ink-muted">
              Менее девяти месяцев от первых выступлений в Бенгази до гибели
              Муаммара Каддафи и официального завершения операции НАТО. Отфильтруйте
              события по этапам, чтобы проследить логику эскалации.
            </p>
          </div>
        </div>

        {/* Фильтры этапов */}
        <div className="mt-6 flex flex-wrap gap-2">
          {PHASE_FILTERS.map((filter) => {
            const isActive = activePhase === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActivePhase(filter.id)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'border-olive-deep bg-olive-deep text-ochre-soft shadow-xs'
                    : 'border-sand-border bg-sand-subtle/75 text-ink-muted hover:border-ochre hover:text-ink'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Лента событий */}
        <div className="relative mt-8 pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-0.5 bg-sand-border sm:left-3.5"
          />

          <div className="space-y-4">
            {filteredEvents.map((event) => (
              <div
                key={`${event.date}-${event.title}`}
                className="relative rounded-xl border border-sand-border bg-sand-subtle/65 p-4 transition-colors hover:border-ochre/70 hover:bg-sand-subtle sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-5 -left-[22px] h-3 w-3 rounded-full border-2 border-sand-card bg-terracotta sm:-left-[26px]"
                />

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-olive-dark">
                    {event.date}
                  </span>
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] font-medium uppercase ${
                      PHASE_BADGE_STYLES[event.phase]
                    }`}
                  >
                    {event.phaseLabel}
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-xl font-bold text-ink sm:text-2xl">
                  {event.title}
                </h3>

                <p className="mt-1.5 max-w-4xl text-sm leading-relaxed text-ink-muted">
                  {event.description}
                  {event.docId && (
                    <>
                      {' '}
                      <DocRef id={event.docId} />
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Блок 05: География и субъекты проекта */}
      <section
        id="home-geography"
        className="editorial-card scroll-mt-44 rounded-xl p-6 sm:p-10"
      >
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-olive-dark uppercase">
          <Globe2 className="h-4 w-4 text-ochre-dark" />
          <span>05 · География и субъекты</span>
        </div>

        <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
          Территориальный охват исследования
        </h2>

        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Ливия граничит с шестью государствами и имеет протяжённый выход к
          Средиземному морю, что определяет её стратегическое значение для
          европейской безопасности и мировых энергетических рынков.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5">
            <div className="flex items-center gap-2 text-terracotta">
              <MapPin className="h-4.5 w-4.5" />
              <h3 className="font-serif text-xl font-bold text-ink">
                Ключевые города Ливии
              </h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              Триполи (столица), Бенгази (центр восстания и ПНС), Сирт (оплот
              лоялистов), Мисурата, Эль-Байда, Адждабия, Дерна и Бани-Валид.
            </p>
          </div>

          <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5">
            <div className="flex items-center gap-2 text-olive-dark">
              <ShieldAlert className="h-4.5 w-4.5" />
              <h3 className="font-serif text-xl font-bold text-ink">
                Государства коалиции
              </h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              США, Великобритания, Франция, Италия, Канада, Бельгия, Дания,
              Норвегия, Нидерланды, Испания, Швеция, а также арабские партнёры —
              Катар, ОАЭ и Иордания.
            </p>
          </div>

          <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5">
            <div className="flex items-center gap-2 text-ochre-dark">
              <Globe2 className="h-4.5 w-4.5" />
              <h3 className="font-serif text-xl font-bold text-ink">
                Затронутые соседи
              </h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              Египет, Тунис, Алжир, Чад, Нигер и Мали — государства Северной
              Африки и Сахеля, испытавшие приток беженцев, оружия и рост
              нестабильности.
            </p>
          </div>
        </div>
      </section>

      {/* Блок 06: Визуальные карточки-кнопки для перехода в разделы 02–08 */}
      <section
        id="home-sections"
        className="editorial-card scroll-mt-44 rounded-xl p-6 sm:p-10"
      >
        <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-olive-dark uppercase">
          06 · Навигация по разделам
        </div>
        <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
          Разделы исследования (02–08)
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {contentSections.map((section) => (
            <Link
              key={section.num}
              to={section.path}
              className="group flex flex-col justify-between rounded-xl border border-sand-border bg-sand-subtle/70 p-5 transition-all hover:border-ochre hover:bg-sand-card hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center rounded bg-olive-deep px-2.5 py-0.5 font-mono text-xs font-semibold text-ochre-soft">
                    {section.num}
                  </span>
                  <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-terracotta" />
                </div>
                <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-ink transition-colors group-hover:text-ochre-dark">
                  {section.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {section.description}
                </p>
              </div>
              <div className="mt-4 border-t border-sand-border/70 pt-3 font-mono text-[11px] font-medium text-ochre-dark">
                Перейти к разделу →
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}