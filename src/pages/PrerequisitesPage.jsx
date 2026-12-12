import { BookMarked, Flame, Landmark, Map, Users } from 'lucide-react';
import DocRef from '../components/DocRef';
import EditorialImage from '../components/EditorialImage';
import SectionNav from '../components/SectionNav';
import { NAV_SECTIONS } from '../data/navigation';

const GEO_STATS = [
  { label: 'Площадь страны', value: '1,76 млн км²', detail: '4-я в Африке, 16-я в мире (~90% — Сахара)' },
  { label: 'Население (2011)', value: '~6,5 млн чел.', detail: 'Более 90% проживает в прибрежной полосе' },
  { label: 'Запасы нефти', value: '46,4 млрд барр.', detail: 'Крупнейшие доказанные запасы в Африке' },
  { label: 'Доля углеводородов', value: '~95% экспорта', detail: 'Основа бюджетных доходов государства' },
];

const CONTRADICTIONS = [
  {
    num: '2.5.1',
    title: 'Политический плюрализм и репрессии',
    text: 'Закон № 71 от 1972 года запрещал деятельность политических партий вплоть до смертной казни. Оппозиция жёстко подавлялась Революционными комитетами. В июне 1996 года в тюрьме Абу-Слим в Триполи были расстреляны от 1 200 до 1 270 заключённых — крупнейшее массовое убийство в новейшей истории страны, долгие годы скрывавшееся властями.',
  },
  {
    num: '2.5.2',
    title: 'Региональное неравенство',
    text: 'Историческое соперничество Триполитании и Киренаики сохранилось при Каддафи. Восток страны (Бенгази, Эль-Байда, Дерна) систематически получал меньшее финансирование и ощущал политическую дискриминацию. Поскольку свергнутая королевская династия происходила из Киренаики, регион оставался очагом скрытой оппозиции и федералистских настроений.',
  },
  {
    num: '2.5.3',
    title: 'Экономические парадоксы «нефтяного государства»',
    text: 'При нефтяных доходах около 40 млрд долларов в 2010 году и ВВП на душу населения около 14 000 долларов (по ППС) реальный уровень жизни значительной части граждан оставался низким. Молодёжная безработица достигала 30%, коррупция приняла системный характер, а финансовые потоки контролировались узким кругом семьи Каддафи и лояльных племён.',
  },
  {
    num: '2.5.4',
    title: 'Племенная структура',
    text: 'В Ливии насчитывается около 140 племён и кланов, из которых около 30 обладают серьёзным политическим весом. Режим удерживал власть, опираясь на собственное племя каддафа и союзные племена (уарфалла, магарха, туареги) при маргинализации других групп, что сформировало глубокие горизонтальные разломы.',
  },
];

export default function PrerequisitesPage() {
  return (
    <div className="space-y-8">
      <article className="editorial-card relative overflow-hidden rounded-xl">
        <div className="flex h-1.5 w-full">
          <div className="w-1/2 bg-olive-dark" />
          <div className="w-1/4 bg-terracotta" />
          <div className="w-1/4 bg-ochre" />
        </div>

        <div className="p-6 sm:p-10 lg:p-12">
          {/* Шапка раздела */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center rounded bg-olive-dark px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-ochre-soft">
              РАЗДЕЛ 02
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              ПРЕДПОСЫЛКИ · 1911 — ФЕВРАЛЬ 2011
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            Исторические предпосылки конфликта
          </h1>

          <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink-muted">
            К началу 2011 года ливийская Джамахирия находилась в состоянии
            глубокого структурного кризиса, в котором переплелись колониальное
            наследие, региональное деление, 42-летнее персоналистское правление
            Муаммара Каддафи и внешний импульс «Арабской весны».
          </p>

          <div className="editorial-divider my-8" />

          {/* 2.1 География и демография */}
          <section className="space-y-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <span>2.1 · География и демография Ливии</span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {GEO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-sand-border bg-sand-subtle/75 p-4"
                >
                  <div className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                    {stat.label}
                  </div>
                  <div className="mt-1 font-serif text-2xl font-bold text-ink">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-ink-muted">{stat.detail}</div>
                </div>
              ))}
            </div>

            <div className="max-w-4xl space-y-3.5 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                По данным переписи 2006 года население Ливии составляло около 5,7
                млн человек, а к 2011 году достигло примерно 6,5 млн, причём
                значительную долю составляла молодёжь до 25 лет. Этническое
                большинство — арабы и арабизированные берберы; на юге проживают
                туареги и тубу. Крупнейшие города — столица Триполи (около 1,8
                млн жителей в 2011 году) и Бенгази (около 700 тыс. жителей),
                исторический центр востока страны.
              </p>
              <p>
                Исторически территория разделена на три региона:{' '}
                <strong>Триполитанию</strong> (запад),{' '}
                <strong>Киренаику</strong> (восток с центром в Бенгази) и{' '}
                <strong>Феццан</strong> (юг). Это деление восходит к османскому
                и итальянскому периодам и стало фундаментом региональных
                противоречий, которые режиму Каддафи так и не удалось преодолеть.
              </p>
            </div>

            <EditorialImage id="libya-regions-map" />
          </section>

          <div className="editorial-divider my-9" />

          {/* 2.2 От османского владычества к независимости */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <Landmark className="h-4 w-4 text-ochre-dark" />
              <span>2.2 · От османского владычества к независимости</span>
            </div>

            <div className="max-w-4xl space-y-3.5 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                До 1911 года ливийские земли входили в состав Османской империи.
                В ходе Итало-турецкой войны 1911–1912 годов Италия захватила
                Триполитанию и Киренаику, объединив их в колонию Итальянская
                Ливия. Колониальное господство сопровождалось упорным
                вооружённым сопротивлением, символом которого стал Омар
                аль-Мухтар, казнённый итальянскими властями в 1931 году. Позднее
                в 2008 году Италия (С. Берлускони) и Ливия подписали договор о
                дружбе с компенсацией в 5 млрд долларов за колониальный период.
              </p>
              <p>
                В годы Второй мировой войны Ливия стала ареной кампании в
                Западной пустыне (1940–1943). По решению Генеральной Ассамблеи
                ООН от 21 ноября 1949 года страна получила независимость{' '}
                <strong>24 декабря 1951 года</strong> как Соединённое Ливийское
                королевство во главе с королём Идрисом I (лидером сенуситского
                ордена). В 1963 году государство было преобразовано в унитарное
                Королевство Ливия.
              </p>
            </div>
          </section>

          <div className="editorial-divider my-9" />

          {/* 2.3 Революция 1969 года и Джамахирия */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <Flame className="h-4 w-4 text-terracotta" />
              <span>2.3 · Революция 1 сентября 1969 года и приход М. Каддафи</span>
            </div>

            <div className="max-w-4xl space-y-3.5 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                1 сентября 1969 года группа молодых офицеров во главе с
                27-летним капитаном Муаммаром Каддафи совершила бескровный
                военный переворот («Аль-Фатех»), свергнув находившегося на
                лечении в Турции короля Идриса I. Была провозглашена Ливийская
                Арабская Республика (ЛАР) и учреждён Совет революционного
                командования под руководством полковника Каддафи.
              </p>
              <p>
                Режим взял курс на панарабизм, антиимпериализм и национализацию
                ресурсов. В 1970 году были закрыты иностранные военные базы
                (британская в Эль-Адеме и американская в Уилус-Филде), в 1973
                году национализированы нефтяные месторождения. В{' '}
                <strong>1977 году</strong> Декларация об учреждении власти
                народа провозгласила Ливию Великой Социалистической Народной
                Ливийской Арабской Джамахирией — государством «прямого
                народовластия» без политических партий и парламента.
              </p>
            </div>

            <EditorialImage id="gaddafi-era" />
          </section>

          <div className="editorial-divider my-9" />

          {/* 2.4 Зелёная книга */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <BookMarked className="h-4 w-4 text-ochre-dark" />
              <span>2.4 · «Зелёная книга» как идеологическая основа режима</span>
            </div>

            <div className="max-w-4xl space-y-3.5 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                Программный труд <DocRef id="green-book" /> (издан в трёх частях
                в 1975–1979 годах) провозглашал «Всемирную Третью теорию»,
                альтернативную капитализму и марксизму. Его положения были
                инкорпорированы в Закон о власти народа № 1 от 2 марта 1977 года
                и обязательны для изучения в школах и университетах.
              </p>
            </div>

            <blockquote className="max-w-4xl rounded-r-xl border-l-4 border-ochre bg-sand-subtle/85 px-5 py-4 font-serif text-lg italic text-ink sm:text-xl">
              «Настоящая демократия существует тогда, когда управление
              осуществляется народом, а не от его имени. Представительство — это
              фальсификация демократии».
              <footer className="mt-2 font-mono text-[11px] not-italic tracking-wider text-ink-muted uppercase">
                — «Зелёная книга», часть вторая
              </footer>
            </blockquote>

            <div className="max-w-4xl text-sm leading-relaxed text-ink sm:text-base">
              <p>
                На практике концепция «прямого народовластия» служила прикрытием
                персоналистской диктатуры: с 1979 года Каддафи формально не
                занимал государственных должностей (нося титулы «Брат-лидер» и
                «Гид революции»), но через Революционные комитеты и подконтрольные
                народные конгрессы сохранял абсолютную власть вплоть до августа
                2011 года.
              </p>
            </div>
          </section>

          <div className="editorial-divider my-9" />

          {/* 2.5 Внутренние противоречия */}
          <section className="space-y-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <Users className="h-4 w-4 text-ochre-dark" />
              <span>2.5 · Внутренние противоречия режима и причины недовольства</span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {CONTRADICTIONS.map((item) => (
                <div
                  key={item.num}
                  className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5"
                >
                  <div className="font-mono text-[11px] font-semibold text-ochre-dark">
                    {item.num}
                  </div>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="max-w-4xl text-sm leading-relaxed text-ink-muted">
              Распространение интернета и спутникового телевидения (Al Jazeera,
              Al Arabiya) дополнительно разрушило прежнюю информационную изоляцию
              страны.
            </p>
          </section>

          <div className="editorial-divider my-9" />

          {/* 2.6 Арабская весна */}
          <section className="space-y-4">
            <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              2.6 · «Арабская весна» как внешний контекст
            </div>

            <div className="max-w-4xl space-y-3.5 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                Ливийские события стали частью региональной волны массовых
                выступлений 2010–2012 годов на Ближнем Востоке и в Северной
                Африке. Непосредственным психологическим триггером послужили
                события в двух соседних государствах:
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5">
                <div className="font-mono text-xs font-semibold text-terracotta">
                  Тунис · 17 декабря 2010 — 14 января 2011
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Самосожжение Мохаммеда Буазизи запустило «Жасминовую
                  революцию», завершившуюся бегством президента Зин эль-Абидина
                  бен Али.
                </p>
              </div>
              <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-5">
                <div className="font-mono text-xs font-semibold text-terracotta">
                  Египет · 25 января — 11 февраля 2011
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  «Революция 25 января» привела к отставке Хосни Мубарака,
                  создав для ливийской оппозиции прецедент свержения многолетней
                  власти.
                </p>
              </div>
            </div>

            <p className="max-w-4xl text-sm leading-relaxed text-ink sm:text-base">
              Отсутствие в Ливии легальных каналов выражения политического
              недовольства и политической либерализации предопределило
              стремительный переход мирных протестов в вооружённую фазу уже в
              феврале 2011 года.
            </p>
          </section>
        </div>
      </article>

      <SectionNav prev={NAV_SECTIONS[0]} next={NAV_SECTIONS[2]} />
    </div>
  );
}