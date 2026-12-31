import { useState, lazy, Suspense } from 'react';
import { Menu, X, Phone, MessageCircle, Send, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../data/siteContent';
import { copyMaxNumber } from '../utils/maxMessenger';
import logoImg from '../assets/logo.png';

const CallbackModal = lazy(() => import('./CallbackModal'));

export default function Header() {
  const { lang, toggleLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [maxCopied, setMaxCopied] = useState(false);
  const { nav, company } = siteContent;

  const handleMaxCopied = () => {
    copyMaxNumber(company.maxPhoneRaw, () => {
      setMaxCopied(true);
      setTimeout(() => setMaxCopied(false), 2500);
    });
  };

  const navItems = [
    { label: t(nav.search), href: '#search' },
    { label: t(nav.destinations), href: '#destinations' },
    { label: t(nav.services), href: '#services' },
    { label: t(nav.reviews), href: '#reviews' },
    { label: t({ ru: 'Вопросы', en: 'FAQ' }), href: '#faq' },
    { label: t(nav.contacts), href: '#contacts' },
  ];

  return (
    <>
      {/* Top utility bar */}
      <div className="bg-navy-950 text-white/80 text-xs lg:text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center gap-4">
          <div className="flex items-center gap-3 lg:gap-4 min-w-0">
            <span className="truncate">{t(company.address)}</span>
            <span className="text-white/40 shrink-0">|</span>
            <span className="whitespace-nowrap shrink-0">{t(company.workingHours)}</span>
          </div>
          <div className="flex items-center gap-3 lg:gap-4 shrink-0 whitespace-nowrap">
            <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-1.5 hover:text-green-400 transition-colors">
              <MessageCircle size={14} /> WhatsApp
            </a>
            <a href={company.telegramUrl} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-1.5 hover:text-sky-400 transition-colors">
              <Send size={14} /> Telegram
            </a>
            <a href={company.maxUrl} target="_blank" rel="noopener noreferrer"
               onClick={handleMaxCopied}
               title={t({ ru: 'Открыть MAX', en: 'Open MAX' })}
               className="flex items-center gap-1.5 hover:text-violet-400 transition-colors">
              <MessageSquare size={14} /> {maxCopied ? t({ ru: 'Скопировано!', en: 'Copied!' }) : 'MAX'}
            </a>
            <a href={company.vkUrl} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-1.5 hover:text-blue-400 transition-colors">
              <span className="inline-flex items-center justify-center rounded bg-blue-500/20 px-1.5 py-0.5 text-[10px] font-black text-blue-300">VK</span>
              {t({ ru: 'ВКонтакте', en: 'VKontakte' })}
            </a>
            <a href={`tel:${company.phone}`} className="flex items-center gap-1.5 hover:text-gold-400 transition-colors font-medium whitespace-nowrap">
              <Phone size={14} className="shrink-0" /> {company.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <header className="sticky top-0 z-50 bg-navy-900/95 backdrop-blur-md border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img 
              src={logoImg} 
              alt="Золотой тур" 
              className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105" 
            />
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg sm:text-xl text-white leading-tight">
                {t(siteContent.company.name)}
              </span>
              <span className="text-[10px] sm:text-xs text-gold-400 font-medium">
                {t({ ru: 'Туристическое агентство', en: 'Travel Agency' })}
              </span>
            </div>
          </a>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}
                 className="text-sm text-white/80 hover:text-gold-400 transition-colors font-medium">
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button onClick={toggleLang}
                    className="text-xs font-bold px-3 py-1.5 rounded-full border border-white/20 text-white/70 hover:text-gold-400 hover:border-gold-400 transition-all">
              {lang === 'ru' ? 'EN' : 'RU'}
            </button>
            <button onClick={() => setCallbackOpen(true)}
                    className="hidden md:flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-semibold text-sm px-5 py-2.5 rounded-full transition-all shadow-lg shadow-gold-500/20">
              <Phone size={16} />
              {t(nav.callback)}
            </button>
            <button className="lg:hidden text-white p-2" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile nav panel */}
        {mobileOpen && (
          <div className="lg:hidden bg-navy-950 border-t border-white/10 px-4 py-6 space-y-4">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}
                 onClick={() => setMobileOpen(false)}
                 className="block text-white/80 hover:text-gold-400 transition-colors font-medium py-2">
                {item.label}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-4 border-t border-white/10">
              <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer"
                 className="flex items-center justify-center gap-1.5 bg-green-600 text-white py-2.5 rounded-full font-medium text-xs">
                <MessageCircle size={15} /> WhatsApp
              </a>
              <a href={company.telegramUrl} target="_blank" rel="noopener noreferrer"
                 className="flex items-center justify-center gap-1.5 bg-sky-500 text-white py-2.5 rounded-full font-medium text-xs">
                <Send size={15} /> Telegram
              </a>
              <a href={company.maxUrl} target="_blank" rel="noopener noreferrer"
                 onClick={handleMaxCopied}
                 className="flex items-center justify-center gap-1.5 bg-violet-600 text-white py-2.5 rounded-full font-medium text-xs">
                <MessageSquare size={15} /> MAX
              </a>
              <a href={company.vkUrl} target="_blank" rel="noopener noreferrer"
                 className="flex items-center justify-center gap-1.5 bg-blue-600 text-white py-2.5 rounded-full font-medium text-xs">
                <span className="font-black text-[11px]">VK</span> {t({ ru: 'ВКонтакте', en: 'VKontakte' })}
              </a>
            </div>
            <button onClick={() => { setCallbackOpen(true); setMobileOpen(false); }}
                    className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 font-semibold py-2.5 rounded-full">
              {t(nav.callback)}
            </button>
          </div>
        )}
      </header>

      {callbackOpen && (
        <Suspense fallback={null}>
          <CallbackModal isOpen={callbackOpen} onClose={() => setCallbackOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
