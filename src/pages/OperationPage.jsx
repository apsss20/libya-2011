import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Crosshair,
  Flag,
  Plane,
  Shield,
} from 'lucide-react';
import DocRef from '../components/DocRef';
import EditorialImage from '../components/EditorialImage';
import SectionNav from '../components/SectionNav';
import { NAV_SECTIONS } from '../data/navigation';

const OPERATION_METRICS = [
  {
    value: '222 дня',
    label: 'Общая длительность',
    detail: '19 марта — 31 октября 2011 г. («Odyssey Dawn» — 12 дней; «Unified Protector» — 215 дней)',
    accent: 'text-terracotta',
  },
  {
    value: '~26 500',
    label: 'Всего вылетов авиации',
    detail: 'Из них около 9 700 ударных (~124 вылета и ~45 ударных в сутки)',
    accent: 'text-olive-dark',
  },
  {
    value: '18 стран',
    label: 'Участниц коалиции',
    detail: 'США, Великобритания, Франция, Италия, Канада, Бельгия, Дания, Норвегия, Катар, ОАЭ, Иордания и др.',
    accent: 'text-ochre-deep',
  },
  {
    value: '~40 / ~20',
    label: 'Самолётов и кораблей',
    detail: 'Уничтожено ~40 ливийских самолётов (полная ликвидация ВВС) и около 20 кораблей',
    accent: 'text-ink',
  },
  {
    value: '> 2 млрд $',
    label: 'Стоимость операции',
    detail: 'Бюджет США — около 1,1 млрд долл.; Великобритании — около 400 млн фунтов стерлингов',
    accent: 'text-ochre-deep',
  },
  {
    value: '10–30 тыс.',
    label: 'Оценка жертв (ООН)',
    detail: 'Совокупные потери населения за весь период вооружённого конфликта 2011 года',
    accent: 'text-terracotta',
  },
];

const ODYSSEY_DAWN_CHRONOLOGY = [
  {
    date: '19 марта',
    event: 'Первые удары французской авиации (Rafale, Mirage 2000) и пуск 112 крылатых ракет Tomahawk; сорвано наступление на Бенгази.',
  },
  {
    date: '20 марта',
    event: 'Расширение операции: к боевым вылетам присоединяются Дания, Норвегия и Канада; Великобритания применяет ракеты Storm Shadow.',
  },
  {
    date: '21 марта',
    event: 'Удары по объектам ПВО и командному центру в комплексе Баб-аль-Азизия в Триполи.',
  },
  {
    date: '23 марта',
    event: 'НАТО приступает к морской операции по обеспечению оружейного эмбарго в Средиземноморье.',
  },
  {
    date: '24 марта',
    event: 'Первые удары коалиции по танковым колоннам лояльных Каддафи войск в окрестностях Адждабии.',
  },
  {
    date: '26 марта',
    event: 'Повстанцы при авиаподдержке занимают Адждабию — ключевой транспортный узел восточной Ливии.',
  },
  {
    date: '27 марта',
    event: 'Североатлантический совет согласовывает полный переход командования операцией к НАТО с 31 марта.',
  },
  {
    date: '28 марта',
    event: 'Силы оппозиции занимают нефтяные центры Рас-Лануф и Брегу.',
  },
  {
    date: '29 марта',
    event: 'Лондонская конференция по Ливии с участием 40 государств, ООН, ЛАГ, НАТО и ЕС.',
  },
  {
    date: '30 марта',
    event: 'Контратака лоялистов: повстанцы вновь отброшены к Адждабии.',
  },
  {
    date: '31 марта',
    event: 'Официальный переход командования к НАТО; начало операции «Unified Protector».',
  },
];

const UNIFIED_PROTECTOR_STAGES = [
  {
    period: 'Апрель — июль 2011',
    num: '6.2.1',
    title: 'Позиционный тупик на востоке и осада Мисураты',
    tone: 'olive',
    paragraphs: [
      'Весной и в начале лета на восточном фронте сложился позиционный тупик: отряды ПНС не располагали организацией и тяжёлой техникой для самостоятельного прорыва, и авиация НАТО фактически взяла на себя роль «летающей артиллерии», уничтожая колонны бронетехники и склады боеприпасов лоялистов.',
      '30 апреля 2011 года авиаудар НАТО разрушил резиденцию в Триполи, в результате чего погибли младший сын Каддафи Саиф аль-Араб и трое его внуков. Этот эпизод вызвал резкую критику со стороны России и ряда других государств как прямое превышение мандата Резолюции 1973; НАТО подтвердила факт удара, но отрицала, что целью был сам Каддафи.',
      'Параллельно развернулась ожесточённая осада Мисураты (март — май 2011 г.) — единственного крупного города в Триполитании, удерживаемого повстанцами. По данным Human Rights Watch и МККК, войска режима применяли тяжёлую артиллерию и кассетные боеприпасы. Авиаудары коалиции по ливийским судам, минировавшим порт, помогли снять осаду в начале мая, а к середине июня повстанцы заняли горный регион Нафуса на западе страны.',
    ],
  },
  {
    period: 'Август 2011',
    num: '6.2.2',
    title: 'Битва за Триполи и падение Баб-аль-Азизии',
    tone: 'ochre',
    paragraphs: [
      '20 августа 2011 года началось согласованное наступление на столицу с двух направлений — морем из Мисураты и с запада из гор Нафуса. В ночь на 21 августа отряды под командованием Абдельхакима Бельхаджа (Ливийская исламская боевая группа) и племенные ополчения Нафуса вошли в Триполи.',
      '21–22 августа пал укреплённый комплекс Баб-аль-Азизия — резиденция М. Каддафи, где символическим актом стал снос статуи «Рука, сокрушающая американский самолёт». 23 августа перешли под контроль повстанцев международный аэропорт, отель Rixos и правительственные кварталы.',
      '28 августа ПНС объявил о переносе органов власти в столицу. Сам Каддафи и его ближайшее окружение отступили в родной город Сирт, часть руководства бежала в Алжир и Нигер. В руках лоялистов оставались три очага сопротивления — Сирт, Бани-Валид (пал 17 октября) и Себха.',
    ],
  },
  {
    period: '20 октября 2011',
    num: '6.2.3',
    title: 'Бои за Сирт и гибель Муаммара Каддафи',
    tone: 'terracotta',
    paragraphs: [
      'После почти месячной осады Сирта 20 октября 2011 года М. Каддафи попытался вырваться из окружения в колонне из 75 автомобилей. Колонну обнаружил французский самолёт-разведчик, после чего по ней нанесли удар французский истребитель Rafale и американский беспилотник Predator.',
      'Оставшиеся в живых укрылись в дренажных трубах под дорогой, где Каддафи был обнаружен и захвачен бойцами повстанцев. В ходе пленения он был избит, а затем застрелен. Его тело перевезли в Мисурату, четыре дня выставляли в холодильной камере и 25 октября захоронили в тайном месте в пустыне.',
      'Международная комиссия ООН по расследованию в докладе от 8 марта 2012 года классифицировала гибель Каддафи как военное преступление (убийство пленного). В марте 2013 года МУС подтвердил наличие серьёзных оснований для расследования, однако обвинения конкретным лицам так и не были предъявлены.',
    ],
  },
  {
    period: '23 — 31 октября 2011',
    num: '6.2.4',
    title: 'Объявление об «освобождении» и завершение операции',
    tone: 'olive-deep',
    paragraphs: [
      '23 октября 2011 года на официальной церемонии в Бенгази председатель ПНС Мустафа Абдельджалиль в присутствии иностранных делегаций провозгласил: «Ливия свободна!».',
      '27 октября Совет Безопасности ООН единогласно принял Резолюцию 2016 о прекращении действия бесполётной зоны и силового мандата. 28 октября НАТО объявила об окончании операции «Unified Protector» с 23:59 ливийского времени 31 октября 2011 года.',
    ],
    quote: {
      text: '«Мы выполнили нашу миссию, и мы сделали это хорошо».',
      author: 'Андерс Фог Расмуссен, Генеральный секретарь НАТО, 31 октября 2011 г.',
    },
  },
];

const STAGE_BADGE_CLASSES = {
  olive: 'bg-olive-soft/90 text-olive-dark border-olive/35',
  ochre: 'bg-ochre-soft/90 text-ochre-deep border-ochre/45',
  terracotta: 'bg-terracotta/15 text-terracotta-dark border-terracotta/35',
  'olive-deep': 'bg-olive-deep text-ochre-soft border-olive-deep',
};

export default function OperationPage() {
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
                РАЗДЕЛ 05
              </span>
              <span className="inline-flex items-center rounded border border-ochre/45 bg-ochre-soft/65 px-2.5 py-1 font-mono text-[11px] font-medium text-ochre-deep">
                ВОЕННАЯ КАМПАНИЯ · 222 ДНЯ
              </span>
            </div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              19 МАРТА — 31 ОКТЯБРЯ 2011
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            Ход военной операции
          </h1>

          <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink-muted">
            Военная кампания международной коалиции в Ливии продолжалась 222 дня
            на основании <DocRef id="unsc-1973" /> и прошла два этапа:
            первоначальный удар коалиции во главе с США, Великобританией и
            Францией («Odyssey Dawn») и семимесячную операцию под объединённым
            командованием НАТО («Unified Protector»).
          </p>

          <div className="editorial-divider my-8" />

          {/* Сводка количественных параметров операции (Таблица 16) */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <Crosshair className="h-4 w-4 text-ochre-dark" />
              <span>Сводка количественных параметров операции (Таблица 16)</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {OPERATION_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5"
                >
                  <div className={`font-serif text-3xl font-bold sm:text-4xl ${metric.accent}`}>
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-ink">
                    {metric.label}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="editorial-divider my-9" />

          {/* Этап 1: Операция «Odyssey Dawn» */}
          <section className="space-y-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <Plane className="h-4 w-4 text-terracotta" />
              <span>6.1 · Этап 1: Операция «Odyssey Dawn» (19–31 марта 2011)</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-ink">
              Первые удары, спасение Бенгази и подавление ПВО
            </h2>

            <div className="max-w-4xl space-y-3.5 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                <strong>19 марта 2011 года в 16:45 по Гринвичу</strong>{' '}
                французская авиация (истребители Rafale и Mirage 2000) нанесла
                первые удары по бронетанковым колоннам лоялистов на подступах к
                Бенгази, уничтожив танки Т-72 в 20 км от города и сорвав штурм.
                В тот же день с американских и британских кораблей и подлодок
                (USS Barry, USS Stout, USS Florida, HMS Triumph) было выпущено{' '}
                <strong>112 крылатых ракет BGM-109 Tomahawk</strong> по 20
                объектам ливийской ПВО.
              </p>
              <p>
                20–21 марта Великобритания применила крылатые ракеты Storm
                Shadow, к вылетам подключились Дания, Норвегия, Бельгия, Канада
                и Италия. <strong>Катар</strong> развернул истребители Mirage
                2000 на базе Суда-Бей на Крите, став первым арабским
                государством, выполнившим боевые вылеты в коалиции со времён
                1973 года; <strong>ОАЭ</strong> направили F-16. 27 марта
                Североатлантический совет согласовал полную передачу
                командования альянсу с 31 марта.
              </p>
            </div>

            {/* Таблица 15: Хронология Odyssey Dawn */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                <Clock className="h-3.5 w-3.5 text-ochre-dark" />
                <span>Хронология операции «Odyssey Dawn» (Таблица 15)</span>
              </div>

              <div className="editorial-scroll overflow-x-auto rounded-xl border border-sand-border">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-olive-deep text-sand-light">
                      <th className="w-[22%] border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                        Дата (2011 г.)
                      </th>
                      <th className="w-[78%] border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                        Ключевое событие
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand-border bg-sand-card/85">
                    {ODYSSEY_DAWN_CHRONOLOGY.map((row) => (
                      <tr key={row.date} className="hover:bg-sand-subtle/70">
                        <td className="whitespace-nowrap px-4 py-3 align-top font-mono text-xs font-semibold text-ochre-dark">
                          {row.date}
                        </td>
                        <td className="px-4 py-3 align-top leading-relaxed text-ink-muted">
                          {row.event}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <EditorialImage id="odyssey-dawn-aviation" />
          </section>

          <div className="editorial-divider my-9" />

          {/* Этап 2: Операция «Unified Protector» */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <Shield className="h-4 w-4 text-ochre-dark" />
              <span>6.2 · Этап 2: Операция НАТО «Unified Protector» (31 марта — 31 октября 2011)</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-ink">
              Единое командование НАТО и перелом в войне
            </h2>

            <div className="max-w-4xl space-y-3.5 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                Операция «Unified Protector» стала крупнейшей военной акцией
                НАТО со времён 1999 года и первой боевой реализацией{' '}
                <DocRef id="nato-concept-2010" /> в рамках{' '}
                <DocRef id="nato-treaty" />. Главнокомандующим был назначен
                канадский генерал-лейтенант <strong>Шарль Бушар</strong> (штаб
                в Неаполе; оперативные авиабазы в Италии — Авиано, Дечимоманну,
                Трапани, Сигонелла — и Суда-Бей на Крите).
              </p>
              <p>
                Командование объединило три задачи по <DocRef id="unsc-1973" />:
                защиту гражданского населения (п. 4), обеспечение бесполётной
                зоны (п. 6–8) и морского оружейного эмбарго (п. 9–13). Были
                задействованы более 200 боевых и разведывательных самолётов
                (включая БПЛА MQ-1 Predator и MQ-9 Reaper, а также шведские
                разведчики JAS 39 Gripen) и свыше 20 боевых кораблей в
                Центральном Средиземноморье.
              </p>
            </div>

            {/* Четыре логических этапа «Unified Protector» */}
            <div className="relative pl-6 sm:pl-8">
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-2.5 w-0.5 bg-sand-border sm:left-3.5"
              />

              <div className="space-y-5">
                {UNIFIED_PROTECTOR_STAGES.map((stage) => (
                  <div
                    key={stage.num}
                    className="relative rounded-xl border border-sand-border bg-sand-subtle/75 p-5 sm:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-[22px] h-3.5 w-3.5 rounded-full border-2 border-sand-card bg-ochre sm:-left-[27px]"
                    />

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-olive-dark">
                        {stage.num}
                      </span>
                      <span
                        className={`rounded border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                          STAGE_BADGE_CLASSES[stage.tone]
                        }`}
                      >
                        {stage.period}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-2xl font-bold text-ink sm:text-[26px]">
                      {stage.title}
                    </h3>

                    <div className="mt-3 max-w-4xl space-y-3 text-sm leading-relaxed text-ink-muted">
                      {stage.paragraphs.map((paragraph, index) => (
                        <p key={`${stage.num}-p-${index}`}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Контекстные правовые ссылки под ключевыми этапами */}
                    {stage.num === '6.2.1' && (
                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-sand-border/80 pt-3.5 text-xs text-ink-muted">
                        <span className="font-mono text-[10px] uppercase text-olive-dark">
                          Правовой контекст:
                        </span>
                        <DocRef id="unsc-1973" />
                        <span>·</span>
                        <DocRef id="icrc-statutes" />
                      </div>
                    )}

                    {stage.num === '6.2.3' && (
                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-sand-border/80 pt-3.5 text-xs text-ink-muted">
                        <span className="font-mono text-[10px] uppercase text-terracotta-dark">
                          Оценка МГП и юстиции:
                        </span>
                        <DocRef id="geneva-conventions" />
                        <span>·</span>
                        <DocRef id="rome-statute" />
                      </div>
                    )}

                    {stage.num === '6.2.4' && (
                      <>
                        {stage.quote && (
                          <blockquote className="mt-4 max-w-3xl rounded-r-lg border-l-4 border-ochre bg-sand-card/85 px-4 py-3 font-serif text-lg italic text-ink">
                            {stage.quote.text}
                            <footer className="mt-1 font-mono text-[10px] not-italic tracking-wider text-ink-muted uppercase">
                              — {stage.quote.author}
                            </footer>
                          </blockquote>
                        )}
                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-sand-border/80 pt-3.5 text-xs text-ink-muted">
                          <span className="font-mono text-[10px] uppercase text-olive-dark">
                            Завершающие акты СБ ООН:
                          </span>
                          <DocRef id="unsc-2009" />
                          <span>·</span>
                          <DocRef id="unsc-2016" />
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <EditorialImage id="tripoli-august-2011" />

            {/* Итоговый акцентный вывод перед переходом к разделу 06 */}
            <div className="rounded-xl border border-olive/35 bg-olive-deep/6 p-5">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-olive-deep text-ochre">
                  <Flag className="h-4 w-4" />
                </div>
                <div className="max-w-4xl text-sm leading-relaxed text-ink">
                  <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                    Тактическое завершение без постконфликтного плана
                  </div>
                  <p className="mt-1.5 text-ink-muted">
                    С военной точки зрения операция завершилась без боевых потерь
                    со стороны коалиции и привела к падению 42-летнего режима.
                    Однако отсутствие миротворческого контингента и плана
                    стабилизации после 31 октября 2011 года обернулось глубоким
                    государственным распадом — подробнее об этом в следующем
                    разделе.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </article>

      <SectionNav prev={NAV_SECTIONS[3]} next={NAV_SECTIONS[5]} />
    </div>
  );
}