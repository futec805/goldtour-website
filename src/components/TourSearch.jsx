import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Calendar, Users, Moon, Sparkles, Filter, Check, Plane, Star, ArrowRight, ExternalLink, RefreshCw, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../data/siteContent';
import { copyMaxNumber } from '../utils/maxMessenger';
import egyptImg from '../assets/destinations/egypt.jpg';
import turkeyImg from '../assets/destinations/turkey.jpg';
import uaeImg from '../assets/destinations/uae.jpg';
import thailandImg from '../assets/destinations/thailand.jpg';
import maldivesImg from '../assets/destinations/maldives.jpg';
import hainanImg from '../assets/destinations/hainan.jpg';

const MEAL_PLAN_EN = {
  'Все включено (AI)': 'All Inclusive (AI)',
  'Ультра все включено (UAI)': 'Ultra All Inclusive (UAI)',
  'Завтрак + ужин (HB)': 'Half Board (HB)',
  'Завтраки (BB)': 'Breakfast (BB)',
  'Полный пансион (FB)': 'Full Board (FB)',
};

const RESORT_EN = {
  'Хургада (Hurghada)': 'Hurghada',
  'Анталья (Antalya)': 'Antalya',
  'Фуджейра (Fujairah)': 'Fujairah',
  'Пхукет, Карон (Phuket)': 'Phuket (Karon Beach)',
  'Южный Мале Атолл (Male)': 'South Male Atoll',
  'Санья, о. Хайнань (Sanya)': 'Sanya (Hainan)',
};

const localizeMealPlan = (mealPlan, lang) =>
  lang === 'en' ? (MEAL_PLAN_EN[mealPlan] || mealPlan) : mealPlan;

const localizeResort = (resort, lang) =>
  lang === 'en' ? (RESORT_EN[resort] || resort) : resort.replace(/\s*\([^)]+\)$/, '');

const MONTHS_RU = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function buildUpcomingRange(offsetDays, nights) {
  const start = new Date();
  start.setDate(start.getDate() + offsetDays);
  const end = new Date(start);
  end.setDate(end.getDate() + nights);

  const sDay = start.getDate();
  const eDay = end.getDate();
  const sMon = start.getMonth();
  const eMon = end.getMonth();

  const nightsLabelRu = nights >= 5 ? 'ночей' : 'ночи';
  const ru =
    sMon === eMon
      ? `${sDay} – ${eDay} ${MONTHS_RU[eMon]} (${nights} ${nightsLabelRu})`
      : `${sDay} ${MONTHS_RU[sMon]} – ${eDay} ${MONTHS_RU[eMon]} (${nights} ${nightsLabelRu})`;
  const en =
    sMon === eMon
      ? `${MONTHS_EN[sMon]} ${sDay} – ${eDay} (${nights} nights)`
      : `${MONTHS_EN[sMon]} ${sDay} – ${MONTHS_EN[eMon]} ${eDay} (${nights} nights)`;
  return { ru, en };
}

const SAMPLE_RESULTS = [
  {
    id: 1,
    hotel: 'Pickalbatros Dana Beach Resort 5★',
    country: 'Египет',
    countryEn: 'Egypt',
    resort: 'Хургада (Hurghada)',
    stars: 5,
    mealPlan: 'Все включено (AI)',
    departure: 'Нижний Новгород (GOJ)',
    departureEn: 'Nizhny Novgorod (GOJ)',
    ...(() => { const d = buildUpcomingRange(9, 7); return { dates: d.ru, datesEn: d.en }; })(),
    nights: 7,
    price: '54 800 ₽',
    oldPrice: '72 000 ₽',
    operator: 'Coral Travel',
    image: egyptImg,
    tags: ['Первая линия', 'Собственный пляж', 'Песчаный вход']
  },
  {
    id: 2,
    hotel: 'Rixos Downtown Antalya 5★',
    country: 'Турция',
    countryEn: 'Turkey',
    resort: 'Анталья (Antalya)',
    stars: 5,
    mealPlan: 'Ультра все включено (UAI)',
    departure: 'Нижний Новгород (GOJ)',
    departureEn: 'Nizhny Novgorod (GOJ)',
    ...(() => { const d = buildUpcomingRange(12, 9); return { dates: d.ru, datesEn: d.en }; })(),
    nights: 9,
    price: '68 400 ₽',
    oldPrice: '89 000 ₽',
    operator: 'Anex Tour',
    image: turkeyImg,
    tags: ['Подогреваемый бассейн', 'Премиум сервис']
  },
  {
    id: 3,
    hotel: 'Fairmont Fujairah Beach Resort 5★',
    country: 'ОАЭ',
    countryEn: 'UAE',
    resort: 'Фуджейра (Fujairah)',
    stars: 5,
    mealPlan: 'Завтрак + ужин (HB)',
    departure: 'Москва (SVO)',
    departureEn: 'Moscow (SVO)',
    ...(() => { const d = buildUpcomingRange(8, 7); return { dates: d.ru, datesEn: d.en }; })(),
    nights: 7,
    price: '79 500 ₽',
    oldPrice: '105 000 ₽',
    operator: 'Pegas Touristik',
    image: uaeImg,
    tags: ['Оманский залив', 'Горный пейзаж']
  },
  {
    id: 4,
    hotel: 'Centara Grand Beach Resort Phuket 5★',
    country: 'Таиланд',
    countryEn: 'Thailand',
    resort: 'Пхукет, Карон (Phuket)',
    stars: 5,
    mealPlan: 'Завтраки (BB)',
    departure: 'Москва (DME)',
    departureEn: 'Moscow (DME)',
    ...(() => { const d = buildUpcomingRange(14, 10); return { dates: d.ru, datesEn: d.en }; })(),
    nights: 10,
    price: '98 000 ₽',
    oldPrice: '135 000 ₽',
    operator: 'Fun&Sun',
    image: thailandImg,
    tags: ['Пляж Карон', 'Аквапарк для детей']
  },
  {
    id: 5,
    hotel: 'Sun Siyam Olhuveli Maldives 4★+',
    country: 'Мальдивы',
    countryEn: 'Maldives',
    resort: 'Южный Мале Атолл (Male)',
    stars: 5,
    mealPlan: 'Полный пансион (FB)',
    departure: 'Москва (SVO)',
    departureEn: 'Moscow (SVO)',
    ...(() => { const d = buildUpcomingRange(11, 7); return { dates: d.ru, datesEn: d.en }; })(),
    nights: 7,
    price: '148 000 ₽',
    oldPrice: '195 000 ₽',
    operator: 'Biblio Globus',
    image: maldivesImg,
    tags: ['Водная вилла', 'Домашний риф']
  },
  {
    id: 6,
    hotel: 'Atlantis Sanya 5★',
    country: 'Китай',
    countryEn: 'China',
    resort: 'Санья, о. Хайнань (Sanya)',
    stars: 5,
    mealPlan: 'Завтраки (BB)',
    departure: 'Москва (SVO)',
    departureEn: 'Moscow (SVO)',
    ...(() => { const d = buildUpcomingRange(15, 10); return { dates: d.ru, datesEn: d.en }; })(),
    nights: 10,
    price: '84 900 ₽',
    oldPrice: '112 000 ₽',
    operator: 'Coral Travel',
    image: hainanImg,
    tags: ['Аквапарк Aquaventure', 'Океанариум']
  }
];

export default function TourSearch({ onSelectTour }) {
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState('tourvisor'); // Default: Live Tourvisor Engine
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [maxCopied, setMaxCopied] = useState(false);

  const handleMaxClick = () => {
    copyMaxNumber(siteContent.company.maxPhoneRaw, () => {
      setMaxCopied(true);
      setTimeout(() => setMaxCopied(false), 3000);
    });
  };

  // Quick Filter state for Tab 2
  const [departure, setDeparture] = useState('nn');
  const [destination, setDestination] = useState('all');
  const [nights, setNights] = useState('7-10');
  const [travelers, setTravelers] = useState('2');
  const [meal, setMeal] = useState('all');
  const [searching, setSearching] = useState(false);
  const [iframeExpanded, setIframeExpanded] = useState(false);
  const [filteredResults, setFilteredResults] = useState(SAMPLE_RESULTS);

  // Check if running on registered production domain
  const isProductionDomain = typeof window !== 'undefined' && 
    (window.location.hostname === 'goldtour-nn.ru' || window.location.hostname === 'www.goldtour-nn.ru');

  // Trigger native TV modules when on registered domain
  useEffect(() => {
    if (!isProductionDomain) return undefined;

    const tryInit = () => {
      const container = document.querySelector('.tv-moduleid-9975387');
      if (container && container.children.length > 0) return true;
      if (window.TV && typeof window.TV.loadModules === 'function') {
        try {
          window.TV.loadModules();
        } catch (e) {
          console.warn('TV error:', e);
        }
      }
      return Boolean(container && container.children.length > 0);
    };

    if (!window.TV && !window.TVCoreLoad && !document.getElementById('tv-init-script')) {
      const s = document.createElement('script');
      s.id = 'tv-init-script';
      s.src = 'https://tourvisor.ru/module/init.js';
      s.type = 'text/javascript';
      s.onload = () => {
        tryInit();
      };
      document.body.appendChild(s);
    } else {
      tryInit();
    }

    let attempts = 0;
    const timer = setInterval(() => {
      attempts += 1;
      if (tryInit() || attempts >= 24) {
        clearInterval(timer);
      }
    }, 250);

    return () => clearInterval(timer);
  }, [activeTab, isProductionDomain]);

  // Filter logic for quick search
  const handleSearch = () => {
    setSearching(true);
    setTimeout(() => {
      let res = SAMPLE_RESULTS.filter((item) => {
        if (destination !== 'all') {
          const matchDest =
            item.country.toLowerCase() === destination.toLowerCase() ||
            item.countryEn.toLowerCase() === destination.toLowerCase();
          if (!matchDest) return false;
        }
        if (departure === 'nn' && destination === 'all') {
          if (!item.departure.includes('Нижний Новгород')) return false;
        }
        if (nights === '6-8' && (item.nights < 6 || item.nights > 8)) return false;
        if (nights === '7-10' && (item.nights < 7 || item.nights > 10)) return false;
        if (nights === '11-14' && item.nights < 11) return false;
        return true;
      });
      setFilteredResults(res);
      setSearching(false);
    }, 300);
  };

  const resetFilters = () => {
    setDeparture('nn');
    setDestination('all');
    setNights('7-10');
    setTravelers('2');
    setFilteredResults(SAMPLE_RESULTS);
  };

  return (
    <section id="search" className="scroll-mt-20 py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 text-gold-600 px-4 py-2 rounded-full text-sm font-semibold mb-3">
            <Search size={16} />
            <span>{lang === 'ru' ? 'Поиск туров онлайн' : 'Live Tour Search'}</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-navy-950 mb-3">
            {lang === 'ru' ? 'Поиск туров по 80+ туроператорам' : 'Search Tours Across 80+ Tour Operators'}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            {lang === 'ru' 
              ? 'Официальный модуль поисковой системы «Турвизор» агентства «Золотой тур». Сравните актуальные цены туроператоров с прямыми вылетами из Нижнего Новгорода и Москвы.'
              : 'Official live Tourvisor booking engine for "Gold Tour". Real-time pricing streamed directly from 80+ tour operators with direct flights.'}
          </p>

          {/* Mode Switch Tabs */}
          <div className="flex justify-center mt-6">
            <div className="bg-slate-200/80 p-1 rounded-full flex gap-1 shadow-inner">
              <button
                onClick={() => setActiveTab('tourvisor')}
                className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'tourvisor'
                    ? 'bg-navy-950 text-gold-400 shadow-md scale-105'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                <Sparkles size={14} className={activeTab === 'tourvisor' ? 'text-gold-400' : 'text-slate-400'} />
                <span>{lang === 'ru' ? 'Модуль Турвизор (Live)' : 'Tourvisor Engine (Live)'}</span>
              </button>
              <button
                onClick={() => setActiveTab('interactive')}
                className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'interactive'
                    ? 'bg-navy-950 text-gold-400 shadow-md scale-105'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                <Filter size={14} className={activeTab === 'interactive' ? 'text-gold-400' : 'text-slate-400'} />
                <span>{lang === 'ru' ? 'Быстрый каталог туров' : 'Quick Deals Catalog'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* TAB 1: LIVE TOURVISOR ENGINE                             */}
        {/* ======================================================== */}
        <div className={activeTab === 'tourvisor' ? 'bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden isolate' : 'hidden'}>
            
            {/* Top Engine Status Bar */}
            <div className="bg-gradient-to-r from-navy-950 to-navy-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-heading font-bold text-sm text-gold-400">
                  {lang === 'ru' ? 'Модуль поиска туров «Турвизор» • Золотой тур' : 'Tourvisor Live Search Engine • Gold Tour'}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-white/10 text-slate-300 hidden sm:inline-block">
                  ID: 223415
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-300">
                <span className="flex items-center gap-1">
                  <Plane size={13} className="text-gold-400" />
                  {lang === 'ru' ? 'Вылеты: Н.Новгород & Москва' : 'Flights: Nizhny Novgorod & Moscow'}
                </span>
                {!isProductionDomain && (
                  <button
                    type="button"
                    onClick={() => setIframeExpanded((prev) => !prev)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs transition-colors"
                  >
                    {iframeExpanded
                      ? (lang === 'ru' ? 'Свернуть высоту' : 'Compact View')
                      : (lang === 'ru' ? 'Увеличить окно' : 'Expand View')}
                  </button>
                )}
                <a 
                  href="https://goldtour-nn.ru/podbor-tura" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gold-400 hover:text-gold-300 underline font-medium text-xs ml-2"
                >
                  <span>{lang === 'ru' ? 'Открыть в полном окне' : 'Full Window'}</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Tourvisor Engine: Native on goldtour-nn.ru, Component iframe on staging/GitHub */}
            {isProductionDomain ? (
              <div className="p-4 sm:p-6 min-h-[220px]">
                <div className="tv-search-form tv-moduleid-9975387"></div>
              </div>
            ) : (
              <div className={`relative w-full bg-white overflow-x-auto transition-all duration-300 ${iframeExpanded ? 'h-[860px] lg:h-[920px]' : 'h-[526px] sm:h-[515px]'}`}>
                {!iframeLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 z-10 p-6 text-center">
                    <div className="w-10 h-10 border-4 border-gold-500 border-t-transparent rounded-full animate-spin mb-4" />
                    <p className="font-heading font-bold text-navy-950 text-base mb-1">
                      {lang === 'ru' ? 'Загрузка системы поиска туров Турвизор...' : 'Loading live Tourvisor engine...'}
                    </p>
                    <p className="text-xs text-slate-500 max-w-sm">
                      {lang === 'ru' 
                        ? 'Подключение к базам данных 80+ туроператоров и проверка актуальных чартерных рейсов'
                        : 'Connecting to 80+ tour operators database and verifying real-time flight charters'}
                    </p>
                  </div>
                )}

                {/* Live Tourvisor Engine Component Frame (No Joomla templates/headers) */}
                <iframe
                  src="https://goldtour-nn.ru/podbor-tura?tmpl=component"
                  title="Tourvisor Live Search Engine"
                  className="block w-full h-full border-0"
                  onLoad={() => setIframeLoaded(true)}
                />
              </div>
            )}

            {/* Bottom Support Banner */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
              <span>
                {lang === 'ru' 
                  ? '💡 Нашли подходящий тур? Забронируйте онлайн или свяжитесь с менеджером «Золотой тур» по тел. +7 (960) 189-24-64'
                  : '💡 Found a tour? Book online or call Gold Tour manager directly at +7 (960) 189-24-64'}
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
                <a 
                  href={siteContent.company.whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold whitespace-nowrap shadow-sm transition-all"
                >
                  WhatsApp +7 (960) 189-24-64
                </a>
                <a 
                  href={siteContent.company.telegramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-bold whitespace-nowrap shadow-sm transition-all"
                >
                  Telegram
                </a>
                <a 
                  href={siteContent.company.maxUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={handleMaxClick}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold whitespace-nowrap shadow-sm transition-all"
                >
                  <MessageSquare size={14} className="shrink-0" />
                  {maxCopied
                    ? (lang === 'ru' ? 'Скопировано!' : 'Copied!')
                    : 'MAX'}
                </a>
              </div>
            </div>

          </div>

        {/* ======================================================== */}
        {/* TAB 2: QUICK DEALS CATALOG                               */}
        {/* ======================================================== */}
        {activeTab === 'interactive' && (
          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Departure City */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Plane size={14} className="text-gold-500" />
                    {t({ ru: 'Город вылета', en: 'Departure City' })}
                  </label>
                  <select
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-sm text-navy-900 font-medium focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                  >
                    <option value="nn">{t({ ru: 'Нижний Новгород (GOJ)', en: 'Nizhny Novgorod (GOJ)' })}</option>
                    <option value="mow">{t({ ru: 'Москва (все аэропорты)', en: 'Moscow (All Airports)' })}</option>
                    <option value="kzn">{t({ ru: 'Казань (KZN)', en: 'Kazan (KZN)' })}</option>
                  </select>
                </div>

                {/* Destination Country */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <MapPin size={14} className="text-gold-500" />
                    {t({ ru: 'Страна отдыха', en: 'Destination' })}
                  </label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-sm text-navy-900 font-medium focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                  >
                    <option value="all">{t({ ru: 'Все направления', en: 'All Destinations' })}</option>
                    <option value="Египет">{t({ ru: 'Египет', en: 'Egypt' })}</option>
                    <option value="Турция">{t({ ru: 'Турция', en: 'Turkey' })}</option>
                    <option value="ОАЭ">{t({ ru: 'ОАЭ', en: 'UAE' })}</option>
                    <option value="Таиланд">{t({ ru: 'Таиланд', en: 'Thailand' })}</option>
                    <option value="Мальдивы">{t({ ru: 'Мальдивы', en: 'Maldives' })}</option>
                    <option value="Китай">{t({ ru: 'Китай, Хайнань', en: 'China (Hainan)' })}</option>
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Moon size={14} className="text-gold-500" />
                    {t({ ru: 'Ночей', en: 'Duration (Nights)' })}
                  </label>
                  <select
                    value={nights}
                    onChange={(e) => setNights(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-sm text-navy-900 font-medium focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                  >
                    <option value="6-8">{t({ ru: '6 – 8 ночей', en: '6 – 8 nights' })}</option>
                    <option value="7-10">{t({ ru: '7 – 10 ночей', en: '7 – 10 nights' })}</option>
                    <option value="11-14">{t({ ru: '11 – 14 ночей', en: '11 – 14 nights' })}</option>
                  </select>
                </div>

                {/* Travelers */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Users size={14} className="text-gold-500" />
                    {t({ ru: 'Туристы', en: 'Travelers' })}
                  </label>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-sm text-navy-900 font-medium focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                  >
                    <option value="2">{t({ ru: '2 взрослых', en: '2 Adults' })}</option>
                    <option value="1">{t({ ru: '1 взрослый', en: '1 Adult' })}</option>
                    <option value="2+1">{t({ ru: '2 взр. + 1 ребёнок', en: '2 Adults + 1 Child' })}</option>
                    <option value="2+2">{t({ ru: '2 взр. + 2 детей', en: '2 Adults + 2 Children' })}</option>
                  </select>
                </div>

                {/* Search Button */}
                <div className="flex items-end">
                  <button
                    onClick={handleSearch}
                    disabled={searching}
                    className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold py-3.5 px-6 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    {searching ? (
                      <div className="w-5 h-5 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Search size={16} />
                        {t({ ru: 'Найти туры', en: 'Search Deals' })}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Results Grid */}
            {filteredResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResults.map((tour) => (
                  <div
                    key={tour.id}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={tour.image} 
                          alt={tour.hotel}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                        <div className="absolute top-3 left-3 bg-navy-950/85 backdrop-blur-sm text-gold-400 text-xs font-semibold px-2.5 py-1 rounded-full">
                          {tour.operator}
                        </div>
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-navy-950 text-[11px] font-bold px-2.5 py-1 rounded-full">
                          {tour.nights} {t({ ru: 'ночей', en: 'nights' })}
                        </div>
                        <div className="absolute bottom-3 left-3 right-3 text-white">
                          <div className="text-xs text-slate-300">{lang === 'ru' ? tour.country : tour.countryEn} • {localizeResort(tour.resort, lang)}</div>
                          <h4 className="font-heading font-bold text-base truncate">{tour.hotel}</h4>
                        </div>
                      </div>

                      <div className="px-4 pt-3 pb-1 flex flex-wrap gap-1.5 text-[11px] text-slate-600">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 font-medium">{localizeMealPlan(tour.mealPlan, lang)}</span>{' '}
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 font-medium">{lang === 'ru' ? tour.dates : tour.datesEn}</span>
                      </div>
                    </div>

                    <div className="p-4 flex items-center justify-between gap-2 border-t border-slate-100 mt-2">
                      <div>
                        <div className="text-xs text-slate-400">{lang === 'ru' ? tour.departure : tour.departureEn}</div>
                        <div className="flex items-baseline gap-2">
                          <div className="text-lg font-bold text-navy-950 whitespace-nowrap">{tour.price}</div>
                          {tour.oldPrice && <span className="text-xs text-slate-400 line-through whitespace-nowrap">{tour.oldPrice}</span>}
                        </div>
                      </div>
                      <button
                        onClick={() => onSelectTour && onSelectTour(tour)}
                        className="px-4 py-2 rounded-xl bg-navy-950 text-gold-400 text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
                      >
                        {t({ ru: 'Забронировать', en: 'Book' })}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center shadow-sm">
                <p className="text-navy-950 font-heading font-bold text-lg mb-2">
                  {t({ ru: 'По выбранным параметрам туры не найдены в быстром каталоге', en: 'No matching deals in quick catalog for these filters' })}
                </p>
                <p className="text-slate-500 text-sm mb-5">
                  {t({ ru: 'Сбросьте фильтры или воспользуйтесь полным живым поиском Турвизор (80+ туроператоров).', en: 'Reset filters or switch to the full Live Tourvisor Search Engine above.' })}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={resetFilters}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-navy-950 font-bold text-xs transition-colors"
                  >
                    <RefreshCw size={14} /> {t({ ru: 'Показать все предложения', en: 'Reset Filters' })}
                  </button>
                  <button
                    onClick={() => setActiveTab('tourvisor')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy-950 hover:bg-navy-900 text-gold-400 font-bold text-xs transition-colors"
                  >
                    <Search size={14} /> {t({ ru: 'Открыть модуль Турвизор', en: 'Open Live Tourvisor' })}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
