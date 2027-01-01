import { useState } from 'react';
import { Phone, MessageCircle, Send, MessageSquare, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../data/siteContent';
import { copyMaxNumber } from '../utils/maxMessenger';
import { trackGoal } from '../utils/analytics';

export default function MobileQuickBar() {
  const { t } = useLanguage();
  const { company } = siteContent;
  const [maxCopied, setMaxCopied] = useState(false);

  const handleMaxTap = () => {
    trackGoal('max_click', { placement: 'mobile_bar' });
    copyMaxNumber(company.maxPhoneRaw, () => {
      setMaxCopied(true);
      setTimeout(() => setMaxCopied(false), 2500);
    });
  };

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy-950/95 backdrop-blur-md border-t border-white/15 px-2 py-1.5 shadow-2xl">
      <div className="grid grid-cols-5 gap-1 items-center max-w-md mx-auto">
        <a
          href={`tel:${company.phone}`}
          onClick={() => trackGoal('phone_click', { placement: 'mobile_bar' })}
          className="flex flex-col items-center justify-center py-1 rounded-xl text-white/85 hover:text-gold-400 active:bg-white/5 transition-colors"
        >
          <Phone size={17} className="text-gold-400 mb-0.5" />
          <span className="text-[10px] font-semibold leading-tight">
            {t({ ru: 'Звонок', en: 'Call' })}
          </span>
        </a>

        <a
          href={company.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGoal('whatsapp_click', { placement: 'mobile_bar' })}
          className="flex flex-col items-center justify-center py-1 rounded-xl text-white/85 hover:text-green-400 active:bg-white/5 transition-colors"
        >
          <MessageCircle size={17} className="text-green-400 mb-0.5" />
          <span className="text-[10px] font-semibold leading-tight">WhatsApp</span>
        </a>

        <a
          href={company.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGoal('telegram_click', { placement: 'mobile_bar' })}
          className="flex flex-col items-center justify-center py-1 rounded-xl text-white/85 hover:text-sky-400 active:bg-white/5 transition-colors"
        >
          <Send size={17} className="text-sky-400 mb-0.5" />
          <span className="text-[10px] font-semibold leading-tight">Telegram</span>
        </a>

        <a
          href={company.maxUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleMaxTap}
          className="flex flex-col items-center justify-center py-1 rounded-xl text-white/85 hover:text-violet-400 active:bg-white/5 transition-colors"
        >
          <MessageSquare size={17} className="text-violet-400 mb-0.5" />
          <span className="text-[10px] font-semibold leading-tight truncate max-w-full px-0.5">
            {maxCopied ? t({ ru: 'Скопир.', en: 'Copied' }) : 'MAX'}
          </span>
        </a>

        <a
          href="#search"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 font-bold shadow-md shadow-gold-500/20"
        >
          <Search size={16} className="mb-0.5" />
          <span className="text-[10px] font-extrabold leading-tight">
            {t({ ru: 'Туры', en: 'Tours' })}
          </span>
        </a>
      </div>
    </div>
  );
}
