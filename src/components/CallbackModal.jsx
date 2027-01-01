import { useState, useEffect } from 'react';
import { X, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../data/siteContent';
import { sendLeadToJivo } from '../utils/jivoBridge';
import { useModalEffects } from '../utils/useModalEffects';
import { DEFAULT_PHONE_VALUE, formatPhoneInput, isValidPhone, normalizePhoneForLead } from '../utils/phoneInput';
import { trackGoal } from '../utils/analytics';

export default function CallbackModal({ isOpen, onClose }) {
  const { t } = useLanguage();
  const { callbackModal } = siteContent;
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState(DEFAULT_PHONE_VALUE);
  const [phoneError, setPhoneError] = useState('');

  useModalEffects(isOpen, onClose);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidPhone(phone)) {
      setPhoneError(
        t({
          ru: 'Введите корректный номер телефона (10 цифр без кода или 11 цифр с +7 / 8)',
          en: 'Please enter a complete phone number (at least 10 digits)',
        }),
      );
      return;
    }
    setPhoneError('');
    sendLeadToJivo({
      source: 'Заказ обратного звонка',
      name,
      phone: normalizePhoneForLead(phone),
      message: 'Прошу перезвонить по поводу подбора тура.',
    });
    trackGoal('callback_submit');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setPhone(DEFAULT_PHONE_VALUE);
      setPhoneError('');
      onClose();
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-[10000] isolate flex items-center justify-center p-4"
         onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative bg-navy-900 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl"
           onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 text-white/50 hover:text-white">
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Phone size={28} className="text-navy-950" />
              </div>
              <h3 className="text-xl font-heading font-bold text-white mb-2">
                {t(callbackModal.title)}
              </h3>
              <p className="text-white/60 text-sm">{t(callbackModal.subtitle)}</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                placeholder={t(callbackModal.namePlaceholder)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-gold-500 transition-colors"
                required />
              <div>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    const next = formatPhoneInput(e.target.value, phone);
                    setPhone(next);
                    if (phoneError && isValidPhone(next)) setPhoneError('');
                  }}
                  placeholder={t({ ru: '+7 (960) 000-00-00 или 960 000-00-00', en: '+7 (___) ___-__-__ or 10 digits' })}
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none transition-colors ${
                    phoneError ? 'border-red-400 focus:border-red-400' : 'border-white/10 focus:border-gold-500'
                  }`}
                  required
                />
                {phoneError && (
                  <p className="text-xs text-red-400 mt-1.5">{phoneError}</p>
                )}
              </div>
              <button type="submit"
                className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold py-3 rounded-full transition-all shadow-lg shadow-gold-500/20">
                {t(callbackModal.submitButton)}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">✅</div>
            <p className="text-white text-lg font-medium">{t(callbackModal.successMessage)}</p>
          </div>
        )}
      </div>
    </div>
  );
}
