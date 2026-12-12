import { AlertTriangle, Flame, Shield, Users } from 'lucide-react';
import DocRef from '../components/DocRef';
import EditorialImage from '../components/EditorialImage';
import SectionNav from '../components/SectionNav';
import { NAV_SECTIONS } from '../data/navigation';

const ACTORS_TABLE = [
  {
    side: 'Режим Каддафи (Джамахирия)',
    leaders: 'М. Каддафи, Саиф аль-Ислам, Хамис, Мутассим, Абдулла аль-Сенусси',
    resources:
      'Регулярная армия (~50 000 чел.), 32-я бригада Хамиса, Революционные комитеты, наёмники (туареги, выходцы из Сахеля), авиация и тяжёлая техника.',
  },
  {
    side: 'Повстанцы / ПНС',
    leaders: 'М. Абдельджалиль, М. Джибриль, Абдель Фаттах Юнис (погиб 28 июля 2011 г.), Омар аль-Харири',
    resources:
      'Перешедшие на сторону восставших части армии, племенные ополчения, добровольческие отряды; изначально слабо вооружены, с апреля 2011 года — при авиаподдержке НАТО.',
  },
  {
    side: 'Лига арабских государств (ЛАГ)',
    leaders: 'Генеральный секретарь Амр Муса',
    resources:
      'Политико-дипломатическая поддержка: 12 марта — призыв к введению бесполётной зоны; 25 марта — приостановка членства Ливии.',
  },
  {
    side: 'НАТО и международная коалиция',
    leaders: 'Генсек НАТО А. Ф. Расмуссен, командующий операцией Ш. Бушар (Канада)',
    resources:
      'Около 26 500 вылетов (~9 700 ударных), боевая авиация, корабли, разведка, БПЛА (США, Великобритания, Франция, Италия, Канада, Бельгия, Дания, Катар, ОАЭ и др.).',
  },
  {
    side: 'ООН, МУС и МККК',
    leaders: 'Генсек ООН Пан Ги Мун, спецпредставитель И. Мартин',
    resources:
      'Резолюции СБ ООН 1970, 1973, 2009, 2016; политическая миссия МООНПЛ (с сентября 2011 г.); расследование МУС; гуманитарная деятельность МККК.',
  },
  {
    side: 'Исламистские группировки',
    leaders: 'Абдельхаким Бельхадж (ЛИБГ), «Ансар аш-Шариа»',
    resources:
      'Вошли в состав повстанческих формирований (прежде всего в Дерне и Бенгази); сыграли заметную роль в боях и в последующей постконфликтной дестабилизации.',
  },
];

export default function CivilWarPage() {
  return (
    <div className="space-y-8">
      <article className="editorial-card relative overflow-hidden rounded-xl">
        <div className="flex h-1.5 w-full">
          <div className="w-1/2 bg-olive-dark" />
          <div className="w-1/4 bg-terracotta" />
          <div className="w-1/4 bg-ochre" />
        </div>

        <div className="p-6 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center rounded bg-olive-dark px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-ochre-soft">
              РАЗДЕЛ 03
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              ЭСКАЛАЦИЯ · 15 ФЕВРАЛЯ — 17 МАРТА 2011
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            Начало гражданской войны
          </h1>

          <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink-muted">
            За один месяц локальная акция протеста в Бенгази переросла в
            полномасштабный вооружённый конфликт, раскол вооружённых сил,
            формирование альтернативного правительства и непосредственную угрозу
            штурма восточной столицы войсками режима.
          </p>

          <div className="editorial-divider my-8" />

          {/* 3.1 Искра */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              <Flame className="h-4 w-4 text-terracotta" />
              <span>3.1 · Искра: арест Фатхи Тербиля (15–16 февраля 2011)</span>
            </div>

            <div className="max-w-4xl space-y-3.5 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                Непосредственным поводом к восстанию стал арест{' '}
                <strong>15 февраля 2011 года</strong> в Бенгази правозащитника и
                адвоката <strong>Фатхи Тербиля</strong>, представлявшего интересы
                семей жертв расстрела в тюрьме Абу-Слим 1996 года. Его задержание
                вызвало стихийную демонстрацию родственников погибших у здания
                органов безопасности. Силовой разгон акции и стремительно
                разошедшиеся в социальных сетях кадры за несколько часов
                превратили локальный протест в общегородской.
              </p>
              <p>
                В ночь на 16 февраля в Бенгази вспыхнули столкновения с полицией;
                к утру 17 февраля число демонстрантов достигло 5 000–10 000
                человек. Дата 17 февраля была заранее назначена активистами как
                «День гнева» — в пятую годовщину разгона демонстрации в Бенгази
                17 февраля 2006 года, когда погибли не менее 11 человек.
              </p>
            </div>

            <EditorialImage id="benghazi-protests" />
          </section>

          <div className="editorial-divider my-9" />

          {/* 3.2 День гнева */}
          <section className="space-y-4">
            <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              3.2 · «День гнева» 17 февраля и эскалация
            </div>

            <div className="max-w-4xl space-y-3.5 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                17 февраля 2011 года выступления охватили Бенгази, Эль-Байду,
                Адждабию, Дерну, Тобрук, Зинтан, Завию, Мисурату и отдельные
                районы Триполи. В Эль-Байде и Дерне протестующие заняли
                административные здания и полицейские участки. В Бенгази силы
                безопасности применили боевое оружие: по данным Human Rights
                Watch, за два дня погибли не менее 84 человек, а к 20 февраля, по
                оценкам Международной комиссии ООН, число жертв по стране
                превысило 200.
              </p>
              <p>
                19 февраля Муаммар Каддафи назвал протестующих «крысами» и
                «агентами Аль-Каиды», пригрозив жёстким подавлением. 20 февраля
                его сын Саиф аль-Ислам Каддафи заявил по телевидению, что «Ливия
                — не Египет и не Тунис», предупредив о риске гражданской войны и
                распада страны. К 21 февраля значительная часть Киренаики перешла
                под контроль восставших.
              </p>
            </div>
          </section>

          <div className="editorial-divider my-9" />

          {/* 3.3 Раскол армии и 3.4 ПНС */}
          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                <Shield className="h-4 w-4 text-ochre-dark" />
                <span>3.3 · Раскол армии и переход власти в Киренаике</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                Ливийская регулярная армия насчитывала около 50 000 человек
                (боеготовых — около 25 000) и была намеренно ослаблена наличием
                параллельных структур — Революционных комитетов и элитной 32-й
                бригады под командованием сына Каддафи Хамиса.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                20–21 февраля в Бенгази и Киренаике на сторону восстания перешли
                гарнизоны регулярной армии; в распоряжении оппозиции оказались
                арсеналы стрелкового оружия, лёгкой артиллерии и зенитных
                установок. К 22 февраля повстанцы контролировали территорию от
                египетской границы до окрестностей Адждабии.
              </p>
            </div>

            <div className="rounded-xl border border-sand-border bg-sand-subtle/75 p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
                <Users className="h-4 w-4 text-ochre-dark" />
                <span>3.4 · Формирование Переходного национального совета</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                <strong>27 февраля 2011 года</strong> в Бенгази создан Переходный
                национальный совет (ПНС), объединивший представителей 22 городов.
                Председателем стал бывший министр юстиции Мустафа Абдельджалиль,
                главой исполнительного комитета — Махмуд Джибриль.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                5 марта ПНС объявил себя «единственным законным представителем
                Ливии». Первой совет признала Франция (10 марта), затем Катар,
                Италия, США (15 июля), Великобритания (28 июля) и десятки других
                стран. 16 сентября 2011 года Генеральная Ассамблея ООН передала
                место Ливии в ООН представителям ПНС (A/RES/66/1).
              </p>
            </div>
          </section>

          <div className="editorial-divider my-9" />

          {/* 3.5 Основные участники конфликта (Таблица 3) */}
          <section className="space-y-4">
            <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-olive-dark uppercase">
              3.5 · Основные участники конфликта (Таблица 3)
            </div>

            <h2 className="font-serif text-3xl font-bold text-ink">
              Расстановка сил и ключевые акторы
            </h2>

            <div className="editorial-scroll overflow-x-auto rounded-xl border border-sand-border">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-olive-deep text-sand-light">
                    <th className="w-1/4 border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                      Сторона
                    </th>
                    <th className="w-1/4 border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                      Лидеры
                    </th>
                    <th className="w-1/2 border-b border-ochre/40 px-4 py-3 font-mono text-xs font-semibold tracking-wider uppercase">
                      Состав, ресурсы и роль
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-border bg-sand-card/85">
                  {ACTORS_TABLE.map((row) => (
                    <tr key={row.side} className="hover:bg-sand-subtle/70">
                      <td className="px-4 py-3.5 align-top font-semibold text-ink">
                        {row.side}
                      </td>
                      <td className="px-4 py-3.5 align-top text-ink-muted">
                        {row.leaders}
                      </td>
                      <td className="px-4 py-3.5 align-top leading-relaxed text-ink-muted">
                        {row.resources}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="editorial-divider my-9" />

          {/* 3.6 Военная ситуация к середине марта */}
          <section className="rounded-xl border border-terracotta/40 bg-terracotta/8 p-6">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-terracotta-dark uppercase">
              <AlertTriangle className="h-4 w-4" />
              <span>3.6 · Критическая ситуация к середине марта 2011 года</span>
            </div>

            <div className="mt-3 max-w-4xl space-y-3 text-sm leading-relaxed text-ink sm:text-base">
              <p>
                Контрнаступление лояльных Каддафи войск с опорой на тяжёлую
                технику, артиллерию и авиацию позволило режиму за несколько дней
                отбить Рас-Лануф, Брегу и Адждабию. К{' '}
                <strong>16 марта 2011 года</strong> правительственные колонны
                находились в 50 км от Бенгази, а руководство страны заявило о
                намерении «зачистить» город «дом за домом, переулок за
                переулком».
              </p>
              <p>
                17 марта государственное телевидение передало обращение М.
                Каддафи к жителям Бенгази с предупреждением, что «пощады не
                будет». Именно эта непосредственная угроза массовой расправы
                стала решающим фактором принятия Советом Безопасности ООН вечером
                того же дня <DocRef id="unsc-1973" />, открывшей путь военной
                операции международной коалиции.
              </p>
            </div>
          </section>
        </div>
      </article>

      <SectionNav prev={NAV_SECTIONS[1]} next={NAV_SECTIONS[3]} />
    </div>
  );
}