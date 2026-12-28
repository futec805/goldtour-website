import { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const FAQ_ITEMS = [
  {
    q: {
      ru: 'Где находится офис турагентства «Золотой тур» и можно ли купить тур онлайн?',
      en: 'Where is the Gold Tour agency office located and can I book online?',
    },
    a: {
      ru: 'Наш офис расположен по адресу: Нижегородская область, г. Кстово, ул. Чванова, д. 26 (Пн–Сб 10:00–19:00, бесплатная парковка у входа). Мы также оформляем туры полностью онлайн для туристов из Нижнего Новгорода, Москвы и всей России — с официальным договором, чеком и круглосуточной поддержкой менеджера.',
      en: 'Our office is located at 26 Chvanova St., Kstovo, Nizhny Novgorod Region (Mon–Sat 10:00–19:00). You can also book 100% online from Nizhny Novgorod, Moscow, or anywhere in Russia with an official contract, receipt, and 24/7 manager support.',
    },
  },
  {
    q: {
      ru: 'Из каких городов есть прямые вылеты на курорты?',
      en: 'Which departure cities offer direct charter and scheduled flights?',
    },
    a: {
      ru: 'В нашем онлайн-поиске доступны туры с прямыми вылетами из Нижнего Новгорода (аэропорт им. В. П. Чкалова / Стригино), Москвы (Шереметьево, Домодедово, Внуково), Казани и других городов России в Турцию, Египет, ОАЭ, Таиланд, Китай (о. Хайнань), Вьетнам и на Мальдивы.',
      en: 'Our live search covers direct charter and regular flights from Nizhny Novgorod (GOJ), Moscow (SVO, DME, VKO), Kazan (KZN), and other cities to Turkey, Egypt, UAE, Thailand, China (Hainan), Vietnam, and the Maldives.',
    },
  },
  {
    q: {
      ru: 'Есть ли наценка агентства или скрытые комиссии при покупке тура?',
      en: 'Are there any agency markups or hidden fees when booking a tour?',
    },
    a: {
      ru: 'Нет — 0% скрытых комиссий. Вы покупаете тур строго по официальной цене туроператора (Coral Travel, Anex Tour, Pegas Touristik, Fun&Sun, Biblio Globus и ещё 80+ надёжных операторов), при этом получаете бесплатный персональный подбор отеля, регистрацию на рейс и сопровождение до возвращения домой.',
      en: 'Zero hidden fees. You pay the exact official tour operator price across 80+ trusted operators (Coral Travel, Anex, Pegas, Fun&Sun, Biblio Globus), while receiving free personalized hotel matching and full trip support.',
    },
  },
  {
    q: {
      ru: 'В какие страны россиянам не нужна виза для пляжного отдыха?',
      en: 'Which beach destinations are visa-free for Russian travelers?',
    },
    a: {
      ru: 'Без предварительного оформления визы доступны: Турция (до 60 дней), Таиланд (до 60 дней), ОАЭ (бесплатный штамп по прилёту), Мальдивы (до 30 дней), Китай / о. Хайнань (безвизовый въезд), Вьетнам, а также Египет (марка в аэропорту Хургады или бесплатный Синайский штамп в Шарм-эль-Шейхе).',
      en: 'Popular visa-free or visa-on-arrival destinations include Turkey (up to 60 days), Thailand (up to 60 days), UAE (free stamp on arrival), Maldives (30 days), China / Hainan, Vietnam, and Egypt (visa on arrival).',
    },
  },
  {
    q: {
      ru: 'Что входит в стандартный пакетный тур «Всё включено» (All Inclusive)?',
      en: 'What is included in a standard All-Inclusive package tour?',
    },
    a: {
      ru: 'В стоимость пакетного тура входят: авиаперелёт туда и обратно с багажом, групповой трансфер аэропорт — отель — аэропорт, проживание в выбранном отеле, питание по системе «Всё включено» (AI / Ultra All Inclusive), медицинская страховка и сопровождение персонального менеджера 24/7.',
      en: 'Package tours include round-trip flights with baggage, airport-hotel-airport transfers, hotel accommodation, All-Inclusive / Ultra All-Inclusive dining, travel medical insurance, and 24/7 manager support.',
    },
  },
  {
    q: {
      ru: 'Как поймать горящий тур со скидкой до 30% из Нижнего Новгорода или Москвы?',
      en: 'How can I catch last-minute hot deals up to 30% off?',
    },
    a: {
      ru: 'Следите за ежедневными подборками в нашей группе Telegram (@agencygoldtour) и сообществе ВКонтакте (vk.ru/goldtour_nn), пользуйтесь живым модулем поиска «Турвизор» на сайте goldtour-nn.ru или оставьте заявку по телефону +7 (960) 189-24-64 — мы пришлём лучшие горящие предложения за 15 минут.',
      en: 'Follow our daily deal drops on Telegram (@agencygoldtour) and VK (vk.ru/goldtour_nn), search real-time prices on goldtour-nn.ru, or call +7 (960) 189-24-64 to receive a custom hot-deals shortlist within 15 minutes.',
    },
  },
];

export default function FaqSection() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="scroll-mt-20 py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 text-gold-700 px-4 py-2 rounded-full text-sm font-semibold mb-3">
            <HelpCircle size={16} />
            <span>{t({ ru: 'Частые вопросы туристов', en: 'Frequently Asked Questions' })}</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-navy-950 mb-3">
            {t({
              ru: 'Ответы на популярные вопросы о подборе и покупке туров',
              en: 'Answers to Popular Questions About Booking Your Vacation',
            })}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            {t({
              ru: 'Всё, что важно знать перед бронированием отдыха в турагентстве «Золотой тур» (Кстово и Нижний Новгород).',
              en: 'Everything you need to know before booking your trip with Gold Tour Travel Agency.',
            })}
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 bg-white overflow-hidden ${
                  isOpen
                    ? 'border-gold-400 shadow-md'
                    : 'border-slate-200 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <h3 className="font-heading font-bold text-base sm:text-lg text-navy-950 leading-snug">
                    {t(item.q)}
                  </h3>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-gold-500 text-navy-950 rotate-180'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <ChevronDown size={18} />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100">
                    <p className="pt-3.5">{t(item.a)}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
