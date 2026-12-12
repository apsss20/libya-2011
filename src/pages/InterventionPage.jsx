import { useEffect, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ChevronDown,
  ExternalLink,
  Globe,
  Info,
  Scale,
  Shield,
  ShieldAlert,
  Vote,
} from 'lucide-react';
import DocRef from '../components/DocRef';
import EditorialImage from '../components/EditorialImage';
import SectionNav from '../components/SectionNav';
import { DOCUMENTS } from '../data/documents';
import { LEGAL_DOCUMENTS, SUMMARY_LEGAL_TABLE } from '../data/legalDocuments';
import { NAV_SECTIONS } from '../data/navigation';

const INTERVENTION_REASONS = [
  {
    num: '4.1.1',
    title: 'Угроза гуманитарной катастрофы в Бенгази',
    content:
      'К 17 марта 2011 года войска Каддафи вышли на подступы к Бенгази с населением около 700 000 человек. Заявления руководства режима о «зачистке» города «дом за домом» на фоне исторической памяти о Сребренице (1995) и Руанде (1994) стали главным аргументом сторонников немедленного вмешательства.',
  },
  {
    num: '4.1.2',
    title: 'Поддержка Лиги арабских государств',
    content:
      '12 марта 2011 года Совет министров ЛАГ на экстренном заседании в Каире проголосовал (11 «за», 0 «против», 6 воздержались) за обращение к СБ ООН с просьбой ввести бесполётную зону. Без этого беспрецедентного решения региональной организации принятие резолюции в СБ ООН было бы практически невозможным.',
    docId: 'arab-league-pact',
  },
  {
    num: '4.1.3',
    title: 'Доктрина R2P — «обязанность по защите»',
    content:
      'Концепция Responsibility to Protect, принятая на Всемирном саммите ООН 2005 года (п. 138–139) и подтверждённая Резолюцией ГА ООН 63/308 (2009), допускает коллективные меры через СБ ООН по главе VII Устава, если государство неспособно или не желает защитить население от массовых преступлений. Ливия стала первым случаем её военного применения с санкции СБ ООН.',
    docId: 'r2p-2005',
  },
  {
    num: '4.1.4',
    title: 'Стратегические интересы держав',
    content:
      'Франция (Н. Саркози) стремилась укрепить лидерство в Средиземноморье; Великобритания (Д. Кэмерон) — подтвердить атлантическую дееспособность после Ирака; США (Б. Обама) выбрали формулу «leading from behind»; Италия защищала энергетические позиции концерна Eni; Катар и ОАЭ усиливали региональное влияние в арабском мире.',
  },
];

const ABSTAINING_COUNTRIES = [
  {
    country: 'Россия и Китай',
    role: 'Постоянные члены СБ ООН (право вето)',
    position:
      'Не заблокировали резолюцию с учётом обращения Лиги арабских государств, но выразили серьёзные сомнения в параметрах применения силы и отсутствии чётких ограничений мандата.',
  },
  {
    country: 'Германия',
    role: 'Непостоянный член СБ ООН · Член НАТО',
    position:
      'Указала на высокие риски военной эскалации и непредсказуемые долгосрочные последствия для Северной Африки; отказалась от участия в ударной операции.',
  },
  {
    country: 'Бразилия и Индия',
    role: 'Непостоянные члены СБ ООН',
    position:
      'Критиковали поспешность военного сценария и недостаточную проработку политико-дипломатического урегулирования; позднее активно критиковали превышение мандата.',
  },
];

const GOALS_COMPARISON = [
  {
    declared: 'Введение бесполётной зоны для защиты мирного населения',
    actual:
      'Уничтожение ливийской ПВО и авиации в первые 48 часов; систематические авиаудары по войскам Каддафи.',
    status: 'Соответствует (п. 6–8 резолюции)',
    tone: 'ok',
  },
  {
    declared: 'Строгое эмбарго на поставки оружия',
    actual:
      'Морское патрулирование и перехват судов в Средиземноморье при параллельном снабжении повстанцев оружием через Катар и ОАЭ.',
    status: 'Частичное нарушение (поставки повстанцам)',
    tone: 'warn',
  },
  {
    declared: 'Защита гражданского населения от угрозы нападения',
    actual:
      'Авиаудары по колоннам бронетехники, складам боеприпасов и командным пунктам лояльных режиму войск.',
    status: 'Соответствует (п. 4 резолюции)',
    tone: 'ok',
  },
  {
    declared: 'Исключение наземной оккупации (п. 4 Резолюции 1973)',
    actual:
      'Крупные наземные контингенты не вводились, однако действовали военные советники, разведка и спецназ США, Великобритании, Франции и Катара.',
    status: 'Формально соблюдено; граница размыта',
    tone: 'warn',
  },
  {
    declared: '«Не предполагает смены режима» (заявления Б. Обамы, Н. Саркози, Д. Кэмерона)',
    actual:
      'Удары по резиденциям Каддафи в Триполи (30 апреля — гибель сына Саифа аль-Араба и трёх внуков); прямое содействие наступлению на Триполи и Сирт.',
    status: 'Превышение мандата',
    tone: 'breach',
  },
  {
    declared: 'Гуманитарная защита и минимизация жертв среди гражданских',
    actual:
      'При декларируемой точности ударов гибель мирных жителей (по оценкам от 70 до 600+ человек) стала предметом международных расследований.',
    status: 'Спорное соответствие',
    tone: 'warn',
  },
];

const STATUS_BADGE_CLASSES = {
  ok: 'border-olive/40 bg-olive-soft/90 text-olive-dark',
  warn: 'border-ochre/50 bg-ochre-soft/85 text-ochre-deep',
  breach: 'border-terracotta/45 bg-terracotta/15 text-terracotta-dark',
};

export default function InterventionPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const tabsRef = useRef(null);

  const tabFromUrl = searchParams.get('tab');
  const rawDocParam = searchParams.get('doc');

  const [activeTab, setActiveTab] = useState(
    tabFromUrl === 'legal' || rawDocParam ? 'legal' : 'decisions'
  );
  const [openIds, setOpenIds] = useState(() => new Set(['un-charter', 'unsc-1973']));
  const [highlightedId, setHighlightedId] = useState(null);

  // Реакция на переход из <DocRef /> (?tab=legal&doc=...) или смену URL
  useEffect(() => {
    const resolvedDocId = rawDocParam
      ? DOCUMENTS[rawDocParam]?.anchorId || rawDocParam
      : null;

    if (tabFromUrl === 'legal' || resolvedDocId) {
      setActiveTab('legal');
    } else if (tabFromUrl === 'decisions') {
      setActiveTab('decisions');
    }

    if (!resolvedDocId) return;

    setOpenIds((prev) => {
      const next = new Set(prev);
      next.add(resolvedDocId);
      return next;
    });

    setHighlightedId(resolvedDocId);

    const scrollTimer = window.setTimeout(() => {
      const targetEl = document.getElementById(resolvedDocId);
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
    }, 120);

    const highlightTimer = window.setTimeout(() => {
      setHighlightedId((current) => (current === resolvedDocId ? null : current));
    }, 2800);

    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(highlightTimer);
    };
  }, [tabFromUrl, rawDocParam, location.key]);

  const handleTabSwitch = (nextTab, scrollToTabs = false) => {
    setActiveTab(nextTab);
    setSearchParams({ tab: nextTab }, { replace: true });

    if (scrollToTabs) {
      window.setTimeout(() => {
        if (!tabsRef.current) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        const headerEl = document.querySelector('header');
        const headerHeight = headerEl
          ? Math.ceil(headerEl.getBoundingClientRect().height)
          : 92;
        const targetY =
          tabsRef.current.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: 'smooth',
        });
      }, 40);
    }
  };

  const toggleDocAccordion = (docId) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(docId)) {
        next.delete(docId);
      } else {
        next.add(docId);
      }
      return next;
    });
  };

  const jumpToLegalDoc = (docId) => {
    setActiveTab('legal');
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.add(docId);
      return next;
    });
    setHighlightedId(docId);

    window.setTimeout(() => {
      const targetEl = document.getElementById(docId);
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
    }, 80);

    window.setTimeout(() => {
      setHighlightedId((current) => (current === docId ? null : current));
    }, 2600);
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
          {/* Заголовок и метаданные раздела */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded bg-olive-dark px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-ochre-soft">
                РАЗДЕЛ 04
              </span>
              <span className="inline-flex items-center rounded border border-ochre/45 bg-ochre-soft/65 px-2.5 py-1 font-mono text-[11px] font-medium text-ochre-deep">
                ДИПЛОМАТИЯ · КОАЛИЦИЯ · ПРАВО
              </span>
            </div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              СБ ООН · ЛАГ · НАТО · МГП
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            Международное вмешательство и правовые основания
          </h1>

          <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink-muted">
            Раздел объединяет политико-дипломатический анализ принятия решения об
            интервенции и структурированный международно-правовой разбор всех
            актов, регламентировавших операцию 2011 года.
          </p>

          {/* Переключатель двух подвкладок */}
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Подвкладки раздела 04"
            className="mt-7 grid gap-2.5 rounded-xl border border-sand-border bg-[#38422F] p-2 sm:grid-cols-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'decisions'}
              onClick={() => handleTabSwitch('decisions')}
              className={`flex items-center justify-between gap-3 rounded-lg px-4 py-3 text-left transition-all cursor-pointer ${
                activeTab === 'decisions'
                  ? 'bg-[#B88234] text-[#1E1B17] shadow-sm'
                  : 'bg-transparent text-[#E8DEC8] hover:bg-[#EFE5D4]/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <Globe
                  className={`h-5 w-5 shrink-0 ${
                    activeTab === 'decisions' ? 'text-[#1E1B17]' : 'text-[#C9B99B]'
                  }`}
                />
                <div>
                  <div
                    className={`font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${
                      activeTab === 'decisions' ? 'text-[#1E1B17]/80' : 'text-[#C9B99B]'
                    }`}
                  >
                    Вкладка 1 · Политический анализ
                  </div>
                  <div className="mt-0.5 text-sm font-semibold sm:text-base">
                    Ход решений и коалиция
                  </div>
                </div>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'legal'}
              onClick={() => handleTabSwitch('legal')}
              className={`flex items-center justify-between gap-3 rounded-lg px-4 py-3 text-left transition-all cursor-pointer ${
                activeTab === 'legal'
                  ? 'bg-[#B88234] text-[#1E1B17] shadow-sm'
                  : 'bg-transparent text-[#E8DEC8] hover:bg-[#EFE5D4]/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <Scale
                  className={`h-5 w-5 shrink-0 ${
                    activeTab === 'legal' ? 'text-[#1E1B17]' : 'text-[#C9B99B]'
                  }`}
                />
                <div>
                  <div
                    className={`font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${
                      activeTab === 'legal' ? 'text-[#1E1B17]/80' : 'text-[#C9B99B]'
                    }`}
                  >
                    Вкладка 2 · 11 документов и сводка
                  </div>
                  <div className="mt-0.5 text-sm font-semibold sm:text-base">
                    Международно-правовая база
                  </div>
                </div>
              </div>
            </button>
          </div>

          <div className="editorial-divider my-8" />

          {/* ============================================================== */}
          {/* ВКЛАДКА 1: ХОД РЕШЕНИЙ И КОАЛИЦИЯ                               */}
          {/* ============================================================== */}
          {activeTab === 'decisions' && (
            <div role="tabpanel" className="space-y-10">
              {/* 4.1 Причины и поводы */}
              <section className="space-y-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                  <ShieldAlert className="h-4 w-4 text-ochre-dark" />
                  <span>4.1 · Причины и поводы для вмешательства</span>
                </div>

                <p className="max-w-4xl text-sm leading-relaxed text-ink sm:text-base">
                  Решение о военной операции сложилось из совпадения четырёх
                  факторов: угрозы расправы над жителями Бенгази, дипломатического
                  запроса арабских государств, готовности применить доктрину{' '}
                  <DocRef id="r2p-2005" /> и стратегических интересов ключевых
                  держав в энергетически важном регионе.
                </p>

                <div className="grid gap-4 md:grid-cols-2">
                  {INTERVENTION_REASONS.map((item) => (
                    <div
                      key={item.num}
                      className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5"
                    >
                      <div className="font-mono text-[11px] font-semibold text-ochre-dark">
                        {item.num}
                      </div>
                      <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
                        {item.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {item.content}
                        {item.docId && (
                          <>
                            {' '}
                            <DocRef id={item.docId} />
                          </>
                        )}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 4.1.5 Отдельный акцентный блок про терроризм */}
                <div className="rounded-xl border border-olive/40 bg-olive-deep/6 p-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                    <Info className="h-4 w-4 text-ochre-dark" />
                    <span>
                      4.1.5 · Почему терроризм не был официальным поводом для
                      вмешательства
                    </span>
                  </div>

                  <div className="mt-3 max-w-4xl space-y-3 text-sm leading-relaxed text-ink">
                    <p>
                      Версия о том, что интервенция проводилась как
                      «антитеррористическая операция», не подтверждается
                      документами марта 2011 года: ни <DocRef id="unsc-1970" />,
                      ни <DocRef id="unsc-1973" /> не содержат ссылок на борьбу с
                      терроризмом или антитеррористические резолюции СБ ООН. Оба
                      акта построены строго в логике главы VII{' '}
                      <DocRef id="un-charter" /> и защиты мирного населения.
                    </p>
                    <p className="text-ink-muted">
                      Хотя в 1980–1990-е годы Ливия фигурировала в списке
                      государств — спонсоров терроризма (теракт в дискотеке «Ла
                      Белль» в 1986 г. и взрыв авиалайнера над Локкерби в 1988 г.),
                      ещё в <strong>декабре 2003 года</strong> М. Каддафи отказался
                      от программ ОМП и выплатил компенсации (2,7 млрд долл. США
                      семьям жертв Локкерби), а в <strong>мае 2006 года</strong>{' '}
                      США официально исключили Ливию из списка спонсоров
                      терроризма. Более того, в 2011 году на стороне повстанцев в
                      Киренаике действовали бойцы Ливийской исламской боевой группы
                      (LIFG) и «Ансар аш-Шариа». Парадокс ливийского прецедента в
                      том, что терроризм стал не юридическим основанием операции, а
                      одним из её главных последствий (Бенгази-2012, ИГ в Сирте и
                      кризис в Сахеле).
                    </p>
                  </div>
                </div>
              </section>

              <div className="editorial-divider" />

              {/* 4.2 Голосование по Резолюции 1973 */}
              <section className="space-y-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                  <Vote className="h-4 w-4 text-ochre-dark" />
                  <span>4.2 · Позиция ООН и голосование по Резолюции 1973</span>
                </div>

                <h2 className="font-serif text-3xl font-bold text-ink">
                  17 марта 2011 года: расклад голосов в Совете Безопасности
                </h2>

                <p className="max-w-4xl text-sm leading-relaxed text-ink sm:text-base">
                  Проект <DocRef id="unsc-1973" />, внесённый Францией,
                  Великобританией и Ливаном, стал лишь десятым в истории ООН
                  случаем применения главы VII <DocRef id="un-charter" /> для
                  санкционирования военной операции, не связанной с самообороной.
                </p>

                {/* Визуализация результатов голосования 10 / 0 / 5 */}
                <div className="rounded-xl border border-sand-border bg-sand-subtle/80 p-5 sm:p-6">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-lg border border-olive/35 bg-olive-soft/75 p-4">
                      <div className="font-serif text-4xl font-bold text-olive-dark">
                        10
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-olive-dark uppercase">
                        Проголосовали «ЗА»
                      </div>
                      <div className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        США, Великобритания, Франция, Ливан, Колумбия, Португалия,
                        ЮАР, Нигерия, Габон, Босния и Герцеговина.
                      </div>
                    </div>

                    <div className="rounded-lg border border-sand-border bg-sand-card p-4">
                      <div className="font-serif text-4xl font-bold text-ink-muted">
                        0
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-ink-muted uppercase">
                        Проголосовали «ПРОТИВ»
                      </div>
                      <div className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        Право вето не было применено ни одним из пяти постоянных
                        членов Совета Безопасности.
                      </div>
                    </div>

                    <div className="rounded-lg border border-ochre/50 bg-ochre-soft/75 p-4">
                      <div className="font-serif text-4xl font-bold text-ochre-deep">
                        5
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-ochre-deep uppercase">
                        Воздержались
                      </div>
                      <div className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        Россия, Китай (постоянные члены), Бразилия, Индия и
                        Германия.
                      </div>
                    </div>
                  </div>

                  {/* Пропорциональная шкала из 15 членов СБ ООН */}
                  <div className="mt-5">
                    <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                      <span>10 «за» (66,7%)</span>
                      <span>5 воздержались (33,3%)</span>
                    </div>
                    <div className="flex h-3.5 w-full overflow-hidden rounded-full border border-sand-border bg-sand-card">
                      <div
                        className="h-full bg-olive"
                        style={{ width: '66.67%' }}
                        title="10 голосов «за»"
                      />
                      <div
                        className="h-full bg-ochre"
                        style={{ width: '33.33%' }}
                        title="5 воздержались"
                      />
                    </div>
                  </div>

                  {/* Пояснение позиций воздержавшихся */}
                  <div className="mt-5 grid gap-3 md:grid-cols-3">
                    {ABSTAINING_COUNTRIES.map((item) => (
                      <div
                        key={item.country}
                        className="rounded-lg border border-sand-border bg-sand-card/85 p-4"
                      >
                        <div className="font-serif text-lg font-bold text-ink">
                          {item.country}
                        </div>
                        <div className="font-mono text-[10px] text-ochre-dark uppercase">
                          {item.role}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                          {item.position}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <EditorialImage id="unsc-vote-1973" />
              </section>

              <div className="editorial-divider" />

              {/* 4.3 Таблица целей и соответствия мандату (Таблица 4) */}
              <section className="space-y-4">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                  4.3 · Заявленные цели и фактические действия (Таблица 4)
                </div>

                <h2 className="font-serif text-3xl font-bold text-ink">
                  Соответствие действий коалиции мандату Резолюции 1973
                </h2>

                <div className="editorial-scroll overflow-x-auto rounded-xl border border-sand-border">
                  <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-olive-deep text-sand-light">
                        <th className="w-[30%] border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                          Заявленная цель
                        </th>
                        <th className="w-[45%] border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                          Фактические действия коалиции
                        </th>
                        <th className="w-[25%] border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                          Соответствие мандату
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sand-border bg-sand-card/85">
                      {GOALS_COMPARISON.map((row) => (
                        <tr key={row.declared} className="hover:bg-sand-subtle/70">
                          <td className="px-4 py-3.5 align-top font-semibold text-ink">
                            {row.declared}
                          </td>
                          <td className="px-4 py-3.5 align-top leading-relaxed text-ink-muted">
                            {row.actual}
                          </td>
                          <td className="px-4 py-3.5 align-top">
                            <span
                              className={`inline-block rounded-md border px-2.5 py-1 text-xs font-medium ${
                                STATUS_BADGE_CLASSES[row.tone]
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <div className="editorial-divider" />

              {/* 4.4 Состав международной коалиции */}
              <section className="space-y-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                  <Shield className="h-4 w-4 text-ochre-dark" />
                  <span>4.4 · Состав международной коалиции и переход к НАТО</span>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                  <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-6">
                    <h3 className="font-serif text-2xl font-bold text-ink">
                      Западные участники и арабские партнёры
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      На первом этапе («Odyssey Dawn», 19–31 марта 2011 г.)
                      лидерство принадлежало США; вместе с ними действовали
                      Великобритания, Франция, Италия, Канада, Бельгия, Дания,
                      Норвегия, Испания и Нидерланды. Швеция направила истребители
                      для разведки.
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      Арабское участие обеспечили <strong>Катар</strong> (первое
                      арабское государство, совершившее боевые вылеты в коалиции со
                      времён 1973 года), <strong>ОАЭ</strong> (истребители F-16 и
                      Mirage 2000) и <strong>Иордания</strong>.
                    </p>
                  </div>

                  <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-6">
                    <h3 className="font-serif text-2xl font-bold text-ink">
                      Переход командования к НАТО (31 марта 2011 г.)
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      Операция «Unified Protector» (более 200 боевых самолётов и
                      десятки кораблей под командованием канадского
                      генерал-лейтенанта Шарля Бушара) стала крупнейшей военной
                      акцией альянса со времён 1999 года и первой практической
                      проверкой <DocRef id="nato-concept-2010" /> в рамках{' '}
                      <DocRef id="nato-treaty" />.
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      США формально передали лидерство союзникам («leading from
                      behind»), но сохранили ключевую роль в разведке,
                      дозаправке в воздухе и целеуказании.
                    </p>
                  </div>
                </div>
              </section>

              <div className="editorial-divider" />

              {/* 4.5 Дискуссия о легитимности и пределах мандата */}
              <section className="rounded-xl border border-terracotta/35 bg-terracotta/7 p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-terracotta-dark uppercase">
                  <AlertTriangle className="h-4 w-4" />
                  <span>4.5 · Дискуссия о легитимности и пределах мандата</span>
                </div>

                <div className="mt-3 max-w-4xl space-y-3 text-sm leading-relaxed text-ink sm:text-base">
                  <p>
                    Применение силы по <DocRef id="unsc-1973" /> сразу вызвало
                    острый международный спор. Критики указывали, что мандат
                    предусматривал «защиту мирного населения», но не смену режима,
                    а авиаудары по резиденциям Каддафи, поддержка штурма Триполи и
                    удар по колонне в Сирте 20 октября вышли за рамки санкции СБ
                    ООН. Сторонники операции возражали, что безопасность гражданских
                    невозможно было гарантировать при сохранении прежней власти, а
                    пункт 4 резолюции запрещал лишь иностранную оккупацию.
                  </p>
                  <p className="text-ink-muted">
                    Политические последствия этого спора оказались долгосрочными:
                    утрата доверия России и Китая к западным трактовкам резолюций
                    предопределила их вето по сирийским проектам 2011–2012 годов,
                    а внутри НАТО выявились разногласия — Германия вышла из
                    участия в операции, а Турция и Польша отказались от ударной
                    компоненты.
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => handleTabSwitch('legal', true)}
                    className="inline-flex items-center gap-2 rounded-lg bg-olive-deep px-4 py-2.5 text-xs font-medium text-ochre-soft transition-colors hover:bg-olive-dark cursor-pointer"
                  >
                    <Scale className="h-4 w-4 text-ochre" />
                    <span>Перейти к полному разбору документов (Вкладка 2)</span>
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* ============================================================== */}
          {/* ВКЛАДКА 2: МЕЖДУНАРОДНО-ПРАВОВАЯ БАЗА                           */}
          {/* ============================================================== */}
          {activeTab === 'legal' && (
            <div role="tabpanel" className="space-y-8">
              {/* Вводка и быстрый указатель */}
              <div className="space-y-4">
                <div className="max-w-4xl">
                  <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                    Глава 05 · Юридическая иерархия актов (11 документов)
                  </div>
                  <h2 className="mt-1.5 font-serif text-3xl font-bold text-ink">
                    Международно-правовая база вмешательства
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Документы выстроены в логике их юридической иерархии — от
                    Устава ООН и ключевых резолюций Совета Безопасности к нормам
                    международного гуманитарного права, региональным договорам и
                    доктринальным актам.
                  </p>
                </div>

                {/* Быстрый указатель документов (кнопки-якоря без #) */}
                <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-3.5">
                  <div className="mb-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                    Быстрый переход к документу:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {LEGAL_DOCUMENTS.map((doc) => {
                      const isOpen = openIds.has(doc.id);
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => jumpToLegalDoc(doc.id)}
                          className={`inline-flex items-baseline gap-1.5 rounded-md border px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                            isOpen
                              ? 'border-ochre/70 bg-ochre-soft/75 font-medium text-ochre-deep'
                              : 'border-sand-border bg-sand-card/80 text-ink-muted hover:border-ochre hover:text-ink'
                          }`}
                        >
                          <span className="font-mono text-[10px] font-semibold text-ochre-dark">
                            {doc.num}
                          </span>
                          <span>{doc.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Список 11 карточек-аккордеонов */}
              <div className="space-y-4">
                {LEGAL_DOCUMENTS.map((doc) => {
                  const isOpen = openIds.has(doc.id);
                  const isHighlighted = highlightedId === doc.id;

                  return (
                    <section
                      key={doc.id}
                      id={doc.id}
                      className={`scroll-mt-32 overflow-hidden rounded-xl border transition-all duration-500 ${
                        isHighlighted
                          ? 'border-[#B88234] bg-[#EFE2CA] ring-2 ring-[#B88234]/80 shadow-lg shadow-[#B88234]/20'
                          : isOpen
                          ? 'border-ochre/65 bg-sand-subtle/75 shadow-sm'
                          : 'border-sand-border bg-sand-subtle/50 hover:border-ochre/55'
                      }`}
                    >
                      {/* Шапка аккордеона */}
                      <button
                        type="button"
                        onClick={() => toggleDocAccordion(doc.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-4 p-5 text-left transition-colors hover:bg-sand-card/45 sm:p-6 cursor-pointer"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-olive-deep px-2 py-0.5 font-mono text-[11px] font-semibold text-ochre-soft">
                              {doc.num}
                            </span>
                            <span className="rounded border border-olive/30 bg-olive-soft/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-olive-dark uppercase">
                              {doc.category}
                            </span>
                            <span className="font-mono text-[11px] text-ink-muted">
                              {doc.date}
                            </span>
                          </div>

                          <h3 className="mt-2.5 font-serif text-2xl font-bold leading-snug text-ink sm:text-[26px]">
                            {doc.title}
                          </h3>

                          {!isOpen && (
                            <p className="mt-1.5 line-clamp-2 max-w-4xl text-sm text-ink-muted">
                              {doc.lead}
                            </p>
                          )}
                        </div>

                        <div
                          className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-all ${
                            isOpen
                              ? 'border-ochre bg-ochre text-[#1E1B17]'
                              : 'border-sand-border bg-sand-card text-olive-dark'
                          }`}
                        >
                          <ChevronDown
                            className={`h-4.5 w-4.5 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                      </button>

                      {/* Раскрытое содержимое документа */}
                      {isOpen && (
                        <div className="space-y-5 border-t border-sand-border/80 bg-sand-card/75 px-5 py-5 sm:px-6 sm:py-6">
                          <p className="max-w-4xl text-sm leading-relaxed text-ink sm:text-base">
                            {doc.lead}
                          </p>

                          {/* Структурированный список статей / пунктов */}
                          {doc.keyPoints && (
                            <div className="space-y-2.5">
                              {doc.keyPointsTitle && (
                                <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-olive-dark uppercase">
                                  {doc.keyPointsTitle}
                                </div>
                              )}
                              <div className="grid gap-3 md:grid-cols-2">
                                {doc.keyPoints.map((pt) => (
                                  <div
                                    key={pt.label}
                                    className="rounded-lg border border-sand-border bg-sand-subtle/75 p-4"
                                  >
                                    <div className="font-mono text-xs font-semibold text-ochre-dark">
                                      {pt.label}
                                    </div>
                                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                                      {pt.text}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Внутренняя таблица положений документа */}
                          {doc.table && (
                            <div className="space-y-2">
                              <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-olive-dark uppercase">
                                {doc.table.caption}
                              </div>
                              <div className="editorial-scroll overflow-x-auto rounded-lg border border-sand-border">
                                <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                                  <thead>
                                    <tr className="bg-olive-deep/95 text-sand-light">
                                      {doc.table.headers.map((header) => (
                                        <th
                                          key={header}
                                          className="border-b border-ochre/35 px-3.5 py-2.5 font-mono text-[11px] font-semibold tracking-wider uppercase"
                                        >
                                          {header}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-sand-border bg-sand-card">
                                    {doc.table.rows.map((row, idx) => (
                                      <tr
                                        key={`${doc.id}-row-${idx}`}
                                        className="hover:bg-sand-subtle/60"
                                      >
                                        {row.map((cell, cellIdx) => (
                                          <td
                                            key={`${doc.id}-cell-${idx}-${cellIdx}`}
                                            className={`px-3.5 py-3 align-top leading-relaxed ${
                                              cellIdx === 0
                                                ? 'whitespace-nowrap font-semibold text-ink'
                                                : 'text-ink-muted'
                                            }`}
                                          >
                                            {cell}
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}

                          {/* Цитата из первоисточника */}
                          {doc.quote && (
                            <blockquote className="max-w-4xl rounded-r-lg border-l-4 border-ochre bg-sand-subtle/85 px-4 py-3.5 font-serif text-base italic text-ink sm:text-lg">
                              {doc.quote.text}
                              <footer className="mt-1.5 font-mono text-[10px] not-italic tracking-wider text-ink-muted uppercase">
                                — {doc.quote.source}
                              </footer>
                            </blockquote>
                          )}

                          {/* Правовой комментарий */}
                          {doc.commentary && (
                            <p className="max-w-4xl text-sm leading-relaxed text-ink-muted">
                              {doc.commentary}
                            </p>
                          )}

                          {/* Ссылка на официальный источник */}
                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sand-border/80 pt-4">
                            {doc.officialUrl ? (
                              <a
                                href={doc.officialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg border border-ochre/65 bg-ochre/12 px-4 py-2 text-xs font-semibold text-ochre-deep transition-colors hover:bg-ochre hover:text-[#1E1B17]"
                              >
                                <span>{doc.officialLabel}</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <span className="font-mono text-xs text-ink-muted">
                                {doc.officialLabel}
                              </span>
                            )}

                            <button
                              type="button"
                              onClick={() => toggleDocAccordion(doc.id)}
                              className="font-mono text-[11px] text-ink-muted underline decoration-sand-border underline-offset-4 hover:text-ink cursor-pointer"
                            >
                              Свернуть карточку
                            </button>
                          </div>
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>

              <div className="editorial-divider my-8" />

              {/* 5.12 Сводная таблица международно-правовых документов (Таблица 14) */}
              <section className="space-y-4">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                  5.12 · Сводная матрица правовой базы (Таблица 14)
                </div>

                <h2 className="font-serif text-3xl font-bold text-ink">
                  Сводная таблица международно-правовых документов
                </h2>

                <div className="editorial-scroll overflow-x-auto rounded-xl border border-sand-border">
                  <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-olive-deep text-sand-light">
                        <th className="w-[34%] border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                          Документ
                        </th>
                        <th className="w-[20%] border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                          Дата принятия
                        </th>
                        <th className="w-[46%] border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                          Применение к ливийскому кризису
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sand-border bg-sand-card/85">
                      {SUMMARY_LEGAL_TABLE.map((row) => (
                        <tr key={row.docId} className="hover:bg-sand-subtle/75">
                          <td className="px-4 py-3.5 align-top">
                            <button
                              type="button"
                              onClick={() => jumpToLegalDoc(row.docId)}
                              className="text-left font-semibold text-ochre-dark underline decoration-ochre/70 decoration-dashed underline-offset-4 transition-colors hover:text-ochre-deep hover:decoration-solid cursor-pointer"
                            >
                              {row.name}
                            </button>
                          </td>
                          <td className="px-4 py-3.5 align-top font-mono text-xs text-ink-muted">
                            {row.date}
                          </td>
                          <td className="px-4 py-3.5 align-top leading-relaxed text-ink-muted">
                            {row.application}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}
        </div>
      </article>

      <SectionNav prev={NAV_SECTIONS[2]} next={NAV_SECTIONS[4]} />
    </div>
  );
}