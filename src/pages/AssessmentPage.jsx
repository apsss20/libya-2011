import {
  AlertTriangle,
  CheckCircle2,
  MessageSquareQuote,
  Scale,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import DocRef from '../components/DocRef';
import EditorialImage from '../components/EditorialImage';
import SectionNav from '../components/SectionNav';
import { NAV_SECTIONS } from '../data/navigation';

const POSITIVE_ARGUMENTS = [
  {
    num: '9.1.1',
    title: 'Гуманитарный успех и предотвращение резни в Бенгази',
    text: 'Сторонники операции (администрация Б. Обамы, правительство Н. Саркози, кабинет Д. Кэмерона, правозащитные структуры, ориентированные на R2P) указывали, что удары 19 марта предотвратили массовые убийства в Бенгази. На фоне заявлений Каддафи о «зачистке» города и исторической памяти о Сребренице (1995) и Руанде (1994) британский аналитический центр RUSI оценил число спасённых жизней в Бенгази не менее чем в 10 000 человек.',
  },
  {
    num: '9.1.2',
    title: 'Первое применение R2P по мандату СБ ООН',
    text: 'В отличие от операции НАТО в Косово (1999), проводившейся без санкции Совета Безопасности, кампания в Ливии опиралась на обращение Лиги арабских государств и юридически обязывающий мандат. Отсутствие вето со стороны России и Китая в марте 2011 года рассматривалось как редкий пример международного консенсуса.',
    docIds: ['r2p-2005', 'unsc-1973', 'arab-league-pact'],
  },
  {
    num: '9.1.3',
    title: 'Свержение 42-летней диктатуры и первые выборы',
    text: 'Падение одного из самых длительных и репрессивных режимов Ближнего Востока открыло путь к первым с 1952 года свободным выборам: во Всеобщий национальный конгресс (июль 2012) и Палату представителей (2014). В 2014 году институт International IDEA перевёл Ливию из категории «автократий» в «переходные гибридные режимы».',
  },
];

const NEGATIVE_ARGUMENTS = [
  {
    num: '9.2.1',
    title: 'Превышение мандата и фактическая смена режима',
    text: 'Критики (Россия, Китай, Бразилия, Индия, Германия и специалисты по международному праву) подчёркивали, что мандат предусматривал защиту гражданского населения, но не смену власти. Авиационная поддержка наступления повстанцев на Триполи, удары по резиденциям Каддафи (30 апреля) и атака на его колонну в Сирте 20 октября 2011 года подорвали доверие к многосторонним механизмам СБ ООН.',
    docIds: ['unsc-1973', 'un-charter'],
  },
  {
    num: '9.2.2',
    title: 'Провал постконфликтного устройства',
    text: 'В отличие от Боснии (1995) и Косово (1999), после завершения бомбардировок в Ливии не были развёрнуты миротворческие силы — ограничились политической миссией МООНПЛ без военной компоненты. К 2020 году страна заняла 187-е место из 191 в Индексе хрупкости государств Фонда мира (Fragile States Index), уступая лишь Сирии, Йемену, Сомали, Южному Судану и ЦАР.',
    docIds: ['unsc-2009'],
  },
  {
    num: '9.2.3',
    title: 'Рост терроризма и дестабилизация Сахеля',
    text: 'Расползание ливийских арсеналов спровоцировало восстание в Мали (2012) и волну военных переворотов в Мали (2020, 2021), Буркина-Фасо (2022, дважды), Нигере (2023), Гвинее (2021) и Судане (2019–2023). Возникли очаги «Исламского государства» в Сирте (2014–2016), ИГ Большой Сахары и ИГ в Западной Африке; к 2023 году в Сахеле действовало не менее пяти крупных джихадистских группировок (6 000–10 000 бойцов).',
  },
];

const KEY_DISCUSSIONS = [
  {
    num: '9.3.1',
    tag: 'США · 2016',
    title: 'Признание Барака Обамы и «худшая ошибка»',
    text: 'В апреле 2016 года в интервью журналу The Atlantic президент США Барак Обама назвал главным просчётом своего президентства отсутствие плана постконфликтного восстановления. Он подчеркнул, что сама операция была правильно мотивирована, но требовала заблаговременного планирования политической стабилизации. Это признание стало центральным аргументом критиков американской стратегии «leading from behind».',
    quote: '«Худшей ошибкой моего президентства было отсутствие планирования того, что будет на следующий день после свержения Каддафи».',
    quoteAuthor: 'Барак Обама, интервью журналу The Atlantic, апрель 2016 г.',
  },
  {
    num: '9.3.2',
    tag: 'СБ ООН · 2011–2012',
    title: '«Ливийская модель» и сирийский прецедент',
    text: 'Расширительная трактовка мандата в Ливии напрямую повлияла на дипломатию вокруг Сирии. В 2011–2012 годах Россия и Китай четыре раза накладывали вето на проекты резолюций СБ ООН по Сирии (в октябре 2011 г., феврале и июле 2012 г.), прямо ссылаясь на нежелание допустить повторения «ливийского сценария». В результате ливийский прецедент на годы затормозил коллективное реагирование Совета Безопасности на крупные гуманитарные кризисы.',
  },
  {
    num: '9.3.3',
    tag: 'ООН · R2P и RwP',
    title: 'Кризис концепции «Обязанности по защите» (R2P)',
    text: 'В 2014 году Генеральный секретарь ООН Пан Ги Мун в докладе A/68/947 признал, что итоги применения R2P в Ливии вызвали разочарование международного сообщества. В ответ на ливийский опыт Бразилия ещё в 2011 году предложила доктрину «Ответственности при защите» (Responsibility while Protecting, RwP), требующую чётких критериев применения силы, регулярной отчётности перед СБ ООН и запрета на выход за рамки мандата. В 2016 году доклад ООН A/70/999 закрепил элементы надлежащего применения R2P, однако практические перспективы концепции остаются под вопросом.',
    docId: 'r2p-2005',
  },
  {
    num: '9.3.4',
    tag: 'Chatham House · 2016',
    title: 'Тактический успех против стратегического провала',
    text: 'В экспертном сообществе сложилось разделение между оценкой тактики и стратегии. Сторонники подчёркивают выполнение непосредственных задач за 222 дня при нулевых боевых потерях коалиции и наличии мандата ООН. Критики указывают на разрушение государственности, дестабилизацию Северной и Западной Африки, европейский миграционный кризис и подрыв доверия к международным институтам.',
    quote: '«Операция в Ливии стала тактическим триумфом и стратегической катастрофой».',
    quoteAuthor: 'Оценка исследователей Chatham House, 2016 г.',
  },
];

// Таблица 19: Сравнительная оценка операции по ключевым критериям
const ASSESSMENT_MATRIX = [
  {
    criterion: 'Легитимность мандата',
    positive:
      'Резолюция СБ ООН 1973 по главе VII Устава ООН; поддержка Лиги арабских государств; участие арабских партнёров.',
    negative:
      'Фактическое превышение мандата: защита гражданского населения переросла в смену режима; утрата доверия внутри СБ ООН.',
  },
  {
    criterion: 'Военная эффективность',
    positive:
      'Достижение тактических целей за 222 дня при отсутствии боевых потерь среди военнослужащих коалиции.',
    negative:
      'Невозможность переломить ход боёв без прямого содействия повстанцам; полное игнорирование постконфликтной фазы.',
  },
  {
    criterion: 'Гуманитарный итог',
    positive:
      'Спасение Бенгази и предотвращение вероятной резни (по оценкам RUSI — не менее 10 000 спасённых жизней).',
    negative:
      '10 000–30 000 погибших за конфликт; пытки и эксплуатация мигрантов; рост радикализма и гуманитарная катастрофа в Сахеле.',
  },
  {
    criterion: 'Политическое устройство',
    positive:
      'Свержение 42-летней диктатуры; первые за 60 лет свободные выборы (2012); принятие Конституционной декларации.',
    negative:
      'Раскол страны на конкурирующие правительства; гражданская война 2014–2020 гг.; затяжная внешняя интервенция.',
  },
  {
    criterion: 'Региональные последствия',
    positive:
      'Устранение непредсказуемого фактора прежнего режима на северных и южных рубежах (ядерная программа была закрыта ранее, в 2003 г.).',
    negative:
      'Расползание оружия по Сахелю; кризис в Мали и череда переворотов; укрепление ИГ и «Аль-Каиды»; миграционный кризис в Европе.',
  },
  {
    criterion: 'Доктринальное значение',
    positive:
      'Первое применение доктрины R2P с санкции СБ ООН и практическая реализация Стратегической концепции НАТО 2010 года.',
    negative:
      'Дискредитация R2P; вето России и Китая по Сирии; формирование «ливийского синдрома», ограничившего гуманитарные операции.',
  },
];

export default function AssessmentPage() {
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
                РАЗДЕЛ 07
              </span>
              <span className="inline-flex items-center rounded border border-ochre/45 bg-ochre-soft/65 px-2.5 py-1 font-mono text-[11px] font-medium text-ochre-deep">
                ИСТОРИЧЕСКАЯ ПОЛЕМИКА · R2P · ИТОГИ
              </span>
            </div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              АНАЛИЗ И ДИСКУССИИ · 2011–2026
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            Историческая оценка и международные дискуссии
          </h1>

          <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink-muted">
            Операция международной коалиции в Ливии остаётся одним из наиболее
            поляризованных сюжетов мировой политики XXI века: её оценки
            расходятся от первого успешного применения доктрины{' '}
            <DocRef id="r2p-2005" /> и <DocRef id="nato-concept-2010" /> до
            жёсткого осуждения как стратегической ошибки, подорвавшей доверие к
            Совету Безопасности ООН.
          </p>

          <div className="editorial-divider my-8" />

          {/* 9.1 и 9.2 Два взгляда на операцию */}
          <section className="space-y-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <Scale className="h-4 w-4 text-ochre-dark" />
              <span>9.1–9.2 · Два взгляда на операцию</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-ink">
              Аргументы сторонников и критиков вмешательства
            </h2>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Колонка сторонников (оливковый акцент) */}
              <div className="rounded-xl border border-olive/40 bg-olive-soft/35 p-5 sm:p-6">
                <div className="flex items-center gap-2.5 border-b border-olive/25 pb-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-olive-dark text-ochre-soft">
                    <ThumbsUp className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                      Позиция сторонников · 9.1
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-ink">
                      Положительные оценки
                    </h3>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {POSITIVE_ARGUMENTS.map((arg) => (
                    <div
                      key={arg.num}
                      className="rounded-lg border border-olive/25 bg-sand-card/85 p-4"
                    >
                      <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-olive-dark">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span>{arg.num}</span>
                      </div>
                      <h4 className="mt-1 font-serif text-xl font-bold text-ink">
                        {arg.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {arg.text}
                      </p>
                      {arg.docIds && (
                        <div className="mt-3 flex flex-wrap gap-2 border-t border-sand-border/70 pt-2.5 text-xs">
                          {arg.docIds.map((docId) => (
                            <DocRef key={docId} id={docId} />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Колонка критиков (терракотовый акцент) */}
              <div className="rounded-xl border border-terracotta/40 bg-terracotta/7 p-5 sm:p-6">
                <div className="flex items-center gap-2.5 border-b border-terracotta/25 pb-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-terracotta text-sand-light">
                    <ThumbsDown className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-terracotta-dark uppercase">
                      Позиция критиков · 9.2
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-ink">
                      Отрицательные оценки
                    </h3>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {NEGATIVE_ARGUMENTS.map((arg) => (
                    <div
                      key={arg.num}
                      className="rounded-lg border border-terracotta/25 bg-sand-card/85 p-4"
                    >
                      <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-terracotta-dark">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                        <span>{arg.num}</span>
                      </div>
                      <h4 className="mt-1 font-serif text-xl font-bold text-ink">
                        {arg.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {arg.text}
                      </p>
                      {arg.docIds && (
                        <div className="mt-3 flex flex-wrap gap-2 border-t border-sand-border/70 pt-2.5 text-xs">
                          {arg.docIds.map((docId) => (
                            <DocRef key={docId} id={docId} />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="editorial-divider my-10" />

          {/* 9.3 Ключевые международные дискуссии */}
          <section className="space-y-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <MessageSquareQuote className="h-4 w-4 text-ochre-dark" />
              <span>9.3 · Ключевые международные дискуссии</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-ink">
              Четыре главных спора о наследии ливийского прецедента
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              {KEY_DISCUSSIONS.map((item) => (
                <div
                  key={item.num}
                  className="flex flex-col justify-between rounded-xl border border-sand-border bg-sand-subtle/75 p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-ochre-dark">
                        {item.num}
                      </span>
                      <span className="rounded border border-olive/30 bg-olive-soft/75 px-2 py-0.5 font-mono text-[10px] font-semibold text-olive-dark uppercase">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-2xl font-bold leading-snug text-ink">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {item.text}
                      {item.docId && (
                        <>
                          {' '}
                          <DocRef id={item.docId} />
                        </>
                      )}
                    </p>
                  </div>

                  {item.quote && (
                    <blockquote className="mt-4 rounded-r-lg border-l-4 border-ochre bg-sand-card/90 px-4 py-3 font-serif text-base italic text-ink sm:text-lg">
                      {item.quote}
                      <footer className="mt-1.5 font-mono text-[10px] not-italic tracking-wider text-ink-muted uppercase">
                        — {item.quoteAuthor}
                      </footer>
                    </blockquote>
                  )}
                </div>
              ))}
            </div>

            <EditorialImage id="international-debate" />
          </section>

          <div className="editorial-divider my-10" />

          {/* 9.4 Сравнительная матрица оценок (Таблица 19) */}
          <section className="space-y-4">
            <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              9.4 · Сравнительная матрица оценок (Таблица 19)
            </div>

            <h2 className="font-serif text-3xl font-bold text-ink">
              Итоговая оценка операции по шести ключевым критериям
            </h2>

            <p className="max-w-4xl text-sm leading-relaxed text-ink-muted">
              Сопоставление правовых, военных, гуманитарных, политических,
              региональных и доктринальных итогов показывает разрыв между
              краткосрочными результатами 2011 года и долгосрочной ценой
              вмешательства. В контексте доктринальных итогов ключевое значение
              имели <DocRef id="unsc-1973" />, <DocRef id="un-charter" /> и{' '}
              <DocRef id="nato-concept-2010" />.
            </p>

            <div className="editorial-scroll overflow-x-auto rounded-xl border border-sand-border">
              <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-olive-deep text-sand-light">
                    <th className="w-[22%] border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                      Критерий
                    </th>
                    <th className="w-[39%] border-b border-ochre/40 bg-olive-dark/90 px-4 py-3 font-mono text-xs font-semibold tracking-wider text-olive-soft uppercase">
                      Положительная оценка
                    </th>
                    <th className="w-[39%] border-b border-ochre/40 bg-terracotta-dark/90 px-4 py-3 font-mono text-xs font-semibold tracking-wider text-[#F7DDD4] uppercase">
                      Отрицательная оценка
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-border bg-sand-card/85">
                  {ASSESSMENT_MATRIX.map((row) => (
                    <tr key={row.criterion} className="hover:bg-sand-subtle/70">
                      <td className="px-4 py-4 align-top font-serif text-lg font-bold text-ink">
                        {row.criterion}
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

      <SectionNav prev={NAV_SECTIONS[5]} next={NAV_SECTIONS[7]} />
    </div>
  );
}