import {
  AlertOctagon,
  BarChart3,
  Globe2,
  HeartCrack,
  Landmark,
  Scale,
  TrendingDown,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import DocRef from '../components/DocRef';
import EditorialImage from '../components/EditorialImage';
import SectionNav from '../components/SectionNav';
import { NAV_SECTIONS } from '../data/navigation';

const CONSEQUENCES_JUMP_ITEMS = [
  { id: 'cons-political', num: '7.1', label: 'Политика и Бенгази-2012' },
  { id: 'cons-economic', num: '7.2', label: 'Экономика и графики' },
  { id: 'cons-social', num: '7.3', label: 'Гуманитарный кризис' },
  { id: 'cons-regional', num: '7.4', label: 'Сахель и миграция' },
  { id: 'cons-matrix', num: '7.5', label: 'Сравнение итогов' },
];

// Таблица 17: Макроэкономические индикаторы Ливии 2010–2020
const MACRO_GDP_DATA = [
  {
    year: '2010',
    gdp: 62.0,
    gdpPerCapita: 14000,
    gdpLabel: '62,0 млрд $',
    gdpPcLabel: '~14 000 $ (ППС)',
  },
  {
    year: '2011',
    gdp: 34.7,
    gdpPerCapita: 5600,
    gdpLabel: '34,7 млрд $',
    gdpPcLabel: '~5 600 $ (ППС)',
  },
  {
    year: '2014',
    gdp: 41.1,
    gdpPerCapita: 7700,
    gdpLabel: '41,1 млрд $',
    gdpPcLabel: '~7 700 $ (ППС)',
  },
  {
    year: '2020',
    gdp: 21.1,
    gdpPerCapita: 7200,
    gdpLabel: '21,1 млрд $',
    gdpPcLabel: '~7 200 $ (ППС)',
  },
];

// Для диапазонных значений из Таблицы 17 использованы опорные числа на графике,
// а точный диапазон из источника отображается во всплывающем Tooltip.
const MACRO_OIL_INFLATION_DATA = [
  {
    year: '2010',
    oilPlot: 1.65,
    oilExact: '1,65 млн барр./сут.',
    inflationPlot: 2.5,
    inflationExact: '2,5%',
    cpi: 21,
  },
  {
    year: '2011',
    oilPlot: 0.35,
    oilExact: '< 0,4 млн барр./сут.',
    inflationPlot: 15.9,
    inflationExact: '15,9%',
    cpi: 20,
  },
  {
    year: '2014',
    oilPlot: 0.5,
    oilExact: '0,4–0,6 млн барр./сут.',
    inflationPlot: 57.0,
    inflationExact: 'до 57%',
    cpi: 30,
  },
  {
    year: '2020',
    oilPlot: 0.65,
    oilExact: '0,1–1,2 млн барр./сут. (колеблется)',
    inflationPlot: 0.5,
    inflationExact: '0,5%',
    cpi: 20,
  },
];

// Данные Frontex по центральному средиземноморскому маршруту (тыс. чел.)
const FRONTEX_MIGRATION_DATA = [
  { year: '2014', arrivals: 170, note: '170 000 человек' },
  { year: '2015', arrivals: 153, note: '153 000 человек (апрель 2015: ~1 200 погибших)' },
  { year: '2016', arrivals: 181, note: '181 000 человек (пик маршрута)' },
  { year: '2017', arrivals: 119, note: '119 000 человек (соглашение ЕС — Ливия)' },
];

// Таблица 18: Сравнение положительных и отрицательных последствий
const COMPARISON_TABLE = [
  {
    level: 'Политический',
    positive:
      'Свержение 42-летней диктатуры; первые свободные выборы (июль 2012 г.); формирование переходных институтов.',
    negative:
      'Раскол страны на два правительства; провал государственного строительства; гражданская война 2014–2020 гг.; внешнее военное вмешательство (Турция, ОАЭ, Россия).',
  },
  {
    level: 'Экономический',
    positive:
      'Попытки реформирования распределения нефтяных доходов и открытие новых возможностей для частного сектора.',
    negative:
      'Падение добычи нефти в 4–8 раз; обвал ВВП с 62 до 21,1 млрд $; инфляция до 57%; хищения и споры вокруг замороженных активов; системная коррупция.',
  },
  {
    level: 'Социальный и гуманитарный',
    positive:
      'Легализация политических партий и общественных объединений; свобода слова и либерализация культурной жизни.',
    negative:
      'Массовые произвольные задержания, пытки и убийства; системное рабство и торговля мигрантами; рост исламистского радикализма.',
  },
  {
    level: 'Региональный',
    positive:
      'Ликвидация прежней непредсказуемой внешней политики режима Каддафи в отношении соседей.',
    negative:
      'Бесконтрольное распространение оружия в Сахель; кризис в Мали и череда переворотов; миграционный кризис в Европе; усиление «Аль-Каиды» и ИГ в Магрибе.',
  },
];

function GdpTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const row = payload[0]?.payload;
  return (
    <div className="rounded-lg border border-ochre/60 bg-olive-deep px-3.5 py-2.5 text-xs text-sand-light shadow-lg">
      <div className="font-mono text-[11px] font-semibold text-ochre">
        {label} год
      </div>
      <div className="mt-1.5 space-y-1">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sand-light-muted">ВВП Ливии:</span>
          <span className="font-semibold text-sand-light">{row.gdpLabel}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-sand-light-muted">ВВП на душу:</span>
          <span className="font-semibold text-ochre-soft">{row.gdpPcLabel}</span>
        </div>
      </div>
    </div>
  );
}

function OilInflationTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const row = payload[0]?.payload;
  return (
    <div className="rounded-lg border border-ochre/60 bg-olive-deep px-3.5 py-2.5 text-xs text-sand-light shadow-lg">
      <div className="font-mono text-[11px] font-semibold text-ochre">
        {label} год · Данные Таблицы 17
      </div>
      <div className="mt-1.5 space-y-1">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sand-light-muted">Добыча нефти:</span>
          <span className="font-semibold text-ochre-soft">{row.oilExact}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-sand-light-muted">Инфляция:</span>
          <span className="font-semibold text-[#F2A78F]">{row.inflationExact}</span>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-sand-light/15 pt-1">
          <span className="text-sand-light-muted">Индекс коррупции (TI):</span>
          <span className="font-mono font-semibold text-sand-light">{row.cpi} / 100</span>
        </div>
      </div>
    </div>
  );
}

function FrontexTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const row = payload[0]?.payload;
  return (
    <div className="rounded-lg border border-ochre/60 bg-olive-deep px-3.5 py-2.5 text-xs text-sand-light shadow-lg">
      <div className="font-mono text-[11px] font-semibold text-ochre">
        {label} год · Frontex
      </div>
      <div className="mt-1 text-sand-light">{row.note}</div>
    </div>
  );
}

export default function ConsequencesPage() {
  const scrollToBlock = (blockId) => {
    const targetEl = document.getElementById(blockId);
    if (!targetEl) return;
    const headerEl = document.querySelector('header');
    const headerHeight = headerEl
      ? Math.ceil(headerEl.getBoundingClientRect().height)
      : 92;
    const targetY =
      targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: 'smooth',
    });
  };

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
          {/* Шапка раздела */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded bg-olive-dark px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-ochre-soft">
                РАЗДЕЛ 06
              </span>
              <span className="inline-flex items-center rounded border border-ochre/45 bg-ochre-soft/65 px-2.5 py-1 font-mono text-[11px] font-medium text-ochre-deep">
                ПОСТКОНФЛИКТНЫЙ КРИЗИС · 2011–2023
              </span>
            </div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              ЛИВИЯ · САХЕЛЬ · СРЕДИЗЕМНОМОРЬЕ
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            Последствия вмешательства
          </h1>

          <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink-muted">
            Итоги операции 2011 года вышли далеко за рамки свержения режима М.
            Каддафи и определили траекторию развития Ливии, Сахеля и
            Средиземноморья на десятилетие вперёд. Последствия раскрываются в
            четырёх взаимосвязанных измерениях: политическом, экономическом,
            гуманитарном и региональном.
          </p>

          {/* Быстрая навигация по блокам раздела (кнопки без #) */}
          <div className="mt-6 rounded-xl border border-sand-border bg-sand-subtle/75 p-3.5">
            <div className="mb-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              Навигация по направлениям:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CONSEQUENCES_JUMP_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToBlock(item.id)}
                  className="inline-flex items-baseline gap-1.5 rounded-md border border-sand-border bg-sand-card/85 px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-ochre hover:bg-ochre-soft/75 hover:text-ochre-deep cursor-pointer"
                >
                  <span className="font-mono text-[10px] font-semibold text-ochre-dark">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="editorial-divider my-8" />

          {/* ============================================================== */}
          {/* 7.1 ПОЛИТИЧЕСКИЕ ПОСЛЕДСТВИЯ                                    */}
          {/* ============================================================== */}
          <section id="cons-political" className="scroll-mt-32 space-y-6">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <Landmark className="h-4 w-4 text-ochre-dark" />
              <span>7.1 · Политические последствия</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-ink">
              Распад государства, двоевластие и внешняя интервенция
            </h2>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5">
                <div className="font-mono text-[11px] font-semibold text-ochre-dark">
                  7.1.1 · Распад инфраструктуры
                </div>
                <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                  Вооружённые бригады и правовой вакуум
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  Регулярная армия, полиция и спецслужбы распались; власть на
                  местах перешла к сотням вооружённых бригад (катиб) — от
                  региональных (Зинтан, Мисурата) до исламистских («Ансар
                  аш-Шариа»). После отмены системы <DocRef id="green-book" />{' '}
                  конституционный вакуум пытались закрыть временной
                  Конституционной декларацией от 3 августа 2011 года.
                </p>
              </div>

              <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5">
                <div className="font-mono text-[11px] font-semibold text-ochre-dark">
                  7.1.2 · Параллельные правительства
                </div>
                <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                  Раскол Тобрука и Триполи
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  После выборов во Всеобщий национальный конгресс (июль 2012) и
                  Палату представителей (2014) страна раскололась на восточный
                  центр в Тобруке и западный в Триполи. Схиратские соглашения
                  2015 года (при посредничестве <DocRef id="unsc-2009">МООНПЛ</DocRef>)
                  создали Правительство национального согласия Файеза
                  аль-Сарраджа, но восток и ЛНА Халифы Хафтара его не признали;
                  в 2022 году возник новый раскол (Ф. Башага против А. Х.
                  Дбейбе).
                </p>
              </div>

              <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5">
                <div className="font-mono text-[11px] font-semibold text-ochre-dark">
                  7.1.3 · Исламисты и внешние игроки
                </div>
                <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                  ИГ в Сирте и прокси-конфликт
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  В 2014 году «Ансар аш-Шариа» провозгласила «Исламский эмират»
                  в Бенгази, а в 2015–2016 гг. в Сирте закрепилось «Исламское
                  государство» (освобождение города при поддержке США заняло
                  семь месяцев). Ливия стала ареной внешнего противостояния:
                  ЛНА Х. Хафтара поддерживали ОАЭ, Египет и Россия (операция
                  «Достоинство Ливии», 2014–2017; Дерна, 2018), а правительство
                  в Триполи получило прямую военную поддержку Турции (2019–2020).
                </p>
              </div>
            </div>

            {/* 7.1.4 Выделенный кейс: Бенгази-2012 */}
            <div className="rounded-xl border-2 border-terracotta/45 bg-terracotta/8 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-terracotta-dark uppercase">
                  <AlertOctagon className="h-4.5 w-4.5" />
                  <span>7.1.4 · Выделенный кейс: Нападение на консульство США в Бенгази</span>
                </div>
                <span className="rounded bg-terracotta px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sand-light uppercase">
                  11 сентября 2012 г.
                </span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Инверсия логики гуманитарной интервенции
              </h3>

              <div className="mt-3 grid gap-5 lg:grid-cols-12">
                <div className="space-y-3 text-sm leading-relaxed text-ink lg:col-span-8">
                  <p>
                    В ночь на 12 сентября 2012 года (11 сентября по ливийскому
                    времени) группа из 50–125 боевиков атаковала дипломатическую
                    миссию США и расположенный рядом объект ЦРУ в Бенгази.
                    Погибли посол США <strong>Джон Кристофер Стивенс</strong>{' '}
                    (первый американский посол, погибший при исполнении
                    обязанностей с 1979 года), специалист Шон Смит и два
                    контрактника ЦРУ — Тайрон Вудс и Глен Дохерти.
                  </p>
                  <p className="text-ink-muted">
                    Ответственность была возложена на «Ансар аш-Шариа» и
                    связанную с «Аль-Каидой в странах исламского Магриба» (АКИМ)
                    сеть. В 2014 году спецназ США задержал командира Ахмеда Абу
                    Хаталу (осуждён в США в 2018 году вместе с Мустафой
                    аль-Имамом). Расследования Конгресса США (2014–2016)
                    выявили сбои в координации Госдепартамента и ЦРУ и провалы
                    защиты миссии.
                  </p>
                </div>

                <div className="rounded-lg border border-terracotta/30 bg-sand-card/85 p-4 lg:col-span-4">
                  <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-terracotta-dark uppercase">
                    Символический парадокс
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    Операция, начатая в марте 2011 года ради спасения жителей
                    именно Бенгази, спустя восемнадцать месяцев привела к
                    гибели посла державы-инициатора от рук группировки,
                    вышедшей из повстанческой среды.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="editorial-divider my-10" />

          {/* ============================================================== */}
          {/* 7.2 ЭКОНОМИЧЕСКИЕ ПОСЛЕДСТВИЯ + ГРАФИКИ RECHARTS (ТАБЛИЦА 17)   */}
          {/* ============================================================== */}
          <section id="cons-economic" className="scroll-mt-32 space-y-6">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <TrendingDown className="h-4 w-4 text-ochre-dark" />
              <span>7.2 · Экономические последствия и макродинамика (Таблица 17)</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-ink">
              Обвал нефтяной экономики и проблема замороженных активов
            </h2>

            <div className="max-w-4xl space-y-3.5 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                Экономика Ливии, почти полностью зависевшая от экспорта нефти,
                пережила глубокий шок. Добыча нефти, достигавшая в 2010 году{' '}
                <strong>1,65 млн баррелей в сутки</strong>, в 2011 году упала
                почти до нуля, ненадолго восстановилась в 2012 году до 1,4 млн,
                а затем вновь обвалилась в 2013–2014 годах из-за блокады
                нефтяных терминалов. ВВП сократился с{' '}
                <strong>62,0 млрд долл.</strong> в 2010 году до{' '}
                <strong>21,1 млрд долл.</strong> к 2020 году, а инфляция в
                кризисные 2014–2016 годы превышала 30% (доходя до 57%).
              </p>
              <p className="text-ink-muted">
                Отдельной проблемой стали около <strong>170 млрд долларов</strong>{' '}
                суверенных активов, замороженных за рубежом по{' '}
                <DocRef id="unsc-1970" /> и <DocRef id="unsc-1973" />. В
                2011–2012 годах было возвращено около 70 млрд долларов, однако
                значительная часть средств осталась в юридически подвешенном
                состоянии на фоне злоупотреблений и расследований.
              </p>
            </div>

            {/* Два интерактивных графика Recharts по Таблице 17 */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* График 1: ВВП и ВВП на душу населения */}
              <div className="min-w-0 rounded-xl border border-sand-border bg-sand-subtle/80 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                      График 1 · Таблица 17
                    </div>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                      ВВП и ВВП на душу населения (2010–2020)
                    </h3>
                  </div>
                  <BarChart3 className="h-5 w-5 shrink-0 text-ochre-dark" />
                </div>
                <p className="mt-1 text-xs text-ink-muted">
                  Столбцы — номинальный ВВП (млрд $ США); линия — ВВП на душу
                  населения по ППС ($ США). Наведите курсор или нажмите на
                  столбец.
                </p>

                <div className="mt-4 h-[290px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                      data={MACRO_GDP_DATA}
                      margin={{ top: 12, right: 8, left: -10, bottom: 4 }}
                    >
                      <CartesianGrid strokeDasharray="3 4" stroke="#BFA988" opacity={0.55} />
                      <XAxis
                        dataKey="year"
                        tick={{ fill: '#4E463B', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                        axisLine={{ stroke: '#BFA988' }}
                        tickLine={false}
                      />
                      <YAxis
                        yAxisId="left"
                        tick={{ fill: '#37432C', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        unit=" млрд"
                      />
                      <YAxis
                        yAxisId="right"
                        orientation="right"
                        tick={{ fill: '#8A5E1B', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(val) => `${Math.round(val / 1000)}k`}
                      />
                      <Tooltip content={<GdpTooltip />} />
                      <Legend
                        wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                      />
                      <Bar
                        yAxisId="left"
                        dataKey="gdp"
                        name="ВВП (млрд $)"
                        fill="#4E5D3E"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={48}
                      />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="gdpPerCapita"
                        name="ВВП на душу (ППС, $)"
                        stroke="#B88234"
                        strokeWidth={3}
                        dot={{ r: 5, fill: '#EDE3D1', stroke: '#B88234', strokeWidth: 2.5 }}
                        activeDot={{ r: 6, fill: '#A94828' }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* График 2: Добыча нефти и инфляция */}
              <div className="min-w-0 rounded-xl border border-sand-border bg-sand-subtle/80 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                      График 2 · Таблица 17
                    </div>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                      Добыча нефти и инфляция (2010–2020)
                    </h3>
                  </div>
                  <TrendingDown className="h-5 w-5 shrink-0 text-terracotta" />
                </div>
                <p className="mt-1 text-xs text-ink-muted">
                  Столбцы — опорный уровень добычи нефти (млн барр./сут.); линия —
                  инфляция (%). Точные диапазоны показаны во всплывающей
                  подсказке.
                </p>

                <div className="mt-4 h-[290px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                      data={MACRO_OIL_INFLATION_DATA}
                      margin={{ top: 12, right: 8, left: -12, bottom: 4 }}
                    >
                      <CartesianGrid strokeDasharray="3 4" stroke="#BFA988" opacity={0.55} />
                      <XAxis
                        dataKey="year"
                        tick={{ fill: '#4E463B', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                        axisLine={{ stroke: '#BFA988' }}
                        tickLine={false}
                      />
                      <YAxis
                        yAxisId="left"
                        domain={[0, 1.8]}
                        tick={{ fill: '#8A5E1B', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        yAxisId="right"
                        orientation="right"
                        domain={[0, 65]}
                        tick={{ fill: '#A94828', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        unit="%"
                      />
                      <Tooltip content={<OilInflationTooltip />} />
                      <Legend
                        wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                      />
                      <Bar
                        yAxisId="left"
                        dataKey="oilPlot"
                        name="Добыча нефти (млн барр./сут.)"
                        fill="#B88234"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={48}
                      />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="inflationPlot"
                        name="Инфляция (%)"
                        stroke="#A94828"
                        strokeWidth={3}
                        dot={{ r: 5, fill: '#EDE3D1', stroke: '#A94828', strokeWidth: 2.5 }}
                        activeDot={{ r: 6, fill: '#252A21' }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Компактная плашка с Индексом восприятия коррупции из Таблицы 17 */}
            <div className="rounded-xl border border-sand-border bg-sand-card/80 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs leading-relaxed text-ink-muted">
                  <span className="font-mono font-semibold text-olive-dark uppercase">
                    Индекс восприятия коррупции (Transparency International, 0–100):
                  </span>{' '}
                  показатель оставался на критически низком уровне на протяжении
                  всего десятилетия.
                </div>
                <div className="flex shrink-0 flex-wrap gap-2 font-mono text-xs">
                  {MACRO_OIL_INFLATION_DATA.map((item) => (
                    <span
                      key={`cpi-${item.year}`}
                      className="rounded border border-sand-border bg-sand-subtle px-2.5 py-1 text-ink"
                    >
                      {item.year}: <strong className="text-terracotta">{item.cpi}</strong>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="editorial-divider my-10" />

          {/* ============================================================== */}
          {/* 7.3 СОЦИАЛЬНЫЕ И ГУМАНИТАРНЫЕ ПОСЛЕДСТВИЯ                       */}
          {/* ============================================================== */}
          <section id="cons-social" className="scroll-mt-32 space-y-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <HeartCrack className="h-4 w-4 text-terracotta" />
              <span>7.3 · Социальные и гуманитарные последствия</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-ink">
              Жертвы конфликта, вынужденное перемещение и права человека
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-sand-border bg-sand-subtle/75 p-4">
                <div className="font-serif text-3xl font-bold text-terracotta">
                  10–30 тыс.
                </div>
                <div className="mt-1 text-xs font-semibold text-ink">
                  Погибших в 2011 г. (ООН)
                </div>
                <p className="mt-1 text-[11px] text-ink-muted">
                  Оценка ПНС — ~30 тыс. погибших и 50 тыс. раненых; невоенные
                  потери — 1–6 тыс.
                </p>
              </div>
              <div className="rounded-lg border border-sand-border bg-sand-subtle/75 p-4">
                <div className="font-serif text-3xl font-bold text-ochre-deep">
                  500 тыс.
                </div>
                <div className="mt-1 text-xs font-semibold text-ink">
                  Внутренне перемещённых лиц
                </div>
                <p className="mt-1 text-[11px] text-ink-muted">
                  К концу 2011 г. (400 тыс. в 2015 г.; около 200 тыс. к 2019 г.)
                </p>
              </div>
              <div className="rounded-lg border border-sand-border bg-sand-subtle/75 p-4">
                <div className="font-serif text-3xl font-bold text-olive-dark">
                  ~800 тыс.
                </div>
                <div className="mt-1 text-xs font-semibold text-ink">
                  Бежавших иностранных рабочих
                </div>
                <p className="mt-1 text-[11px] text-ink-muted">
                  По данным МОМ в 2011–2012 гг. (прежде всего из Египта, Туниса
                  и Сахеля)
                </p>
              </div>
              <div className="rounded-lg border border-sand-border bg-sand-subtle/75 p-4">
                <div className="font-serif text-3xl font-bold text-terracotta">
                  &gt; 8 000
                </div>
                <div className="mt-1 text-xs font-semibold text-ink">
                  Задержанных без обвинений
                </div>
                <p className="mt-1 text-[11px] text-ink-muted">
                  По данным UNHCR в 2014 г. в центрах, подконтрольных бригадам
                </p>
              </div>
            </div>

            <div className="max-w-4xl space-y-3 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                Отчёты Amnesty International, Human Rights Watch и правозащитного
                подразделения <DocRef id="unsc-2009">МООНПЛ</DocRef> регулярно
                фиксировали практику произвольных задержаний, пыток и внесудебных
                казней в более чем десятке тюрем, контролируемых вооружёнными
                формированиями, несмотря на обязательства по{' '}
                <DocRef id="geneva-conventions" />.
              </p>
              <p className="text-ink-muted">
                В наиболее уязвимом положении оказались выходцы из стран Африки
                южнее Сахары (Эритрея, Сомали, Судан, Нигерия): в условиях
                безвластия получили распространение системное рабство и торговля
                людьми в Себхе и Триполи (подтверждённые расследованиями в
                ноябре 2017 года).
              </p>
            </div>
          </section>

          <div className="editorial-divider my-10" />

          {/* ============================================================== */}
          {/* 7.4 РЕГИОНАЛЬНЫЕ ПОСЛЕДСТВИЯ + ГРАФИК FRONTEX                   */}
          {/* ============================================================== */}
          <section id="cons-regional" className="scroll-mt-32 space-y-6">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <Globe2 className="h-4 w-4 text-ochre-dark" />
              <span>7.4 · Региональные последствия: Сахель, Мали и Европа</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-ink">
              Эффект домино в Сахеле и средиземноморский миграционный кризис
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5">
                <div className="font-mono text-[11px] font-semibold text-ochre-dark">
                  7.4.1 · Распространение оружия
                </div>
                <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                  Арсеналы Каддафи в странах Сахеля
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  По оценкам ООН и Amnesty International, после краха режима в
                  руки вооружённых группировок попало{' '}
                  <strong>10 000–15 000 единиц оружия</strong> (по отдельным
                  оценкам — до 30 000), включая ПЗРК «Стрела-3» и «Игла»,
                  миномёты и ПТУР. Потоки вооружений через южные границы
                  достигли Чада, Нигера, Мали, Алжира, северной Нигерии и
                  Сомали.
                </p>
              </div>

              <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5">
                <div className="font-mono text-[11px] font-semibold text-ochre-dark">
                  7.4.2 · Кризис в Мали и череда переворотов
                </div>
                <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                  Возвращение туарегов и дестабилизация Сахеля
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  После гибели Каддафи возвращение вооружённых туарегов,
                  служивших в ливийских подразделениях, запустило восстание на
                  севере Мали (НДОА, январь 2012), военный переворот в марте
                  2012 года и наступление джихадистов («Ансар-дин», ДЭДЗА,
                  АКИМ), что вынудило Францию начать операции «Serval» (2013) и
                  «Barkhane». Кризис вылился в серию переворотов 2020–2023 гг. в
                  Мали, Гвинее, Буркина-Фасо и Нигере.
                </p>
              </div>
            </div>

            {/* 7.4.3 Миграционный кризис + график Frontex */}
            <div className="grid gap-6 rounded-xl border border-sand-border bg-sand-subtle/80 p-5 sm:p-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-6">
                <div className="font-mono text-[11px] font-semibold text-terracotta-dark uppercase">
                  7.4.3 · Миграционный кризис в Европе (данные Frontex)
                </div>
                <h3 className="font-serif text-2xl font-bold text-ink">
                  Центральный средиземноморский маршрут (2014–2017)
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  Распад пограничного контроля превратил побережье Ливии в
                  главный транзитный узел нелегальной миграции из Африки в ЕС.
                  Пик пришёлся на <strong>2016 год (181 000 прибывших)</strong>;
                  только в апреле 2015 года в Средиземном море погибло около
                  1 200 человек.
                </p>
                <p className="text-sm leading-relaxed text-ink-muted">
                  В 2017 году ЕС заключил соглашение с ливийскими властями о
                  сдерживании контрабанды людей. Поток снизился, но привёл к
                  формированию сети центров содержания в Ливии, где, по данным
                  МОМ, в 2017–2019 годах находилось до <strong>700 000</strong>{' '}
                  мигрантов.
                </p>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <div className="h-[240px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={FRONTEX_MIGRATION_DATA}
                      margin={{ top: 10, right: 10, left: -12, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 4" stroke="#BFA988" opacity={0.55} />
                      <XAxis
                        dataKey="year"
                        tick={{ fill: '#4E463B', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                        axisLine={{ stroke: '#BFA988' }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: '#4E463B', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        unit=" тыс."
                      />
                      <Tooltip content={<FrontexTooltip />} />
                      <Bar
                        dataKey="arrivals"
                        name="Прибывшие в ЕС (тыс. чел.)"
                        fill="#A94828"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={52}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <EditorialImage id="post-conflict-sahel" />
          </section>

          <div className="editorial-divider my-10" />

          {/* ============================================================== */}
          {/* 7.5 СРАВНИТЕЛЬНАЯ ТАБЛИЦА ПОСЛЕДСТВИЙ (ТАБЛИЦА 18)              */}
          {/* ============================================================== */}
          <section id="cons-matrix" className="scroll-mt-32 space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <Scale className="h-4 w-4 text-ochre-dark" />
              <span>7.5 · Баланс изменений по уровням анализа (Таблица 18)</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-ink">
              Положительные и отрицательные последствия вмешательства
            </h2>

            <div className="editorial-scroll overflow-x-auto rounded-xl border border-sand-border">
              <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-olive-deep text-sand-light">
                    <th className="w-[20%] border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                      Уровень анализа
                    </th>
                    <th className="w-[38%] border-b border-ochre/40 bg-olive-dark/90 px-4 py-3 font-mono text-xs font-semibold tracking-wider text-olive-soft uppercase">
                      Положительные изменения
                    </th>
                    <th className="w-[42%] border-b border-ochre/40 bg-terracotta-dark/90 px-4 py-3 font-mono text-xs font-semibold tracking-wider text-[#F7DDD4] uppercase">
                      Отрицательные изменения
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-border bg-sand-card/85">
                  {COMPARISON_TABLE.map((row) => (
                    <tr key={row.level} className="hover:bg-sand-subtle/70">
                      <td className="px-4 py-4 align-top font-serif text-lg font-bold text-ink">
                        {row.level}
                      </td>
                      <td className="border-l border-sand-border/60 bg-olive-soft/25 px-4 py-4 align-top leading-relaxed text-ink">
                        {row.positive}
                      </td>
                      <td className="border-l border-sand-border/60 bg-terracotta/6 px-4 py-4 align-top leading-relaxed text-ink">
                        {row.negative}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </article>

      <SectionNav prev={NAV_SECTIONS[4]} next={NAV_SECTIONS[6]} />
    </div>
  );
}