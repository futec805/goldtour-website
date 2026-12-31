import { Star, Quote, ExternalLink, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../data/siteContent';

export default function Reviews() {
  const { t } = useLanguage();
  const { reviews, company } = siteContent;

  return (
    <section id="reviews" className="scroll-mt-20 py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 text-gold-700 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-3">
            <Star size={15} className="text-gold-500 fill-gold-500" />
            <span>{t({ ru: 'Проверенные отзывы клиентов • 5.0 ★', en: 'Verified Traveler Reviews • 5.0 ★' })}</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-navy-950 mb-3">
            {t(reviews.sectionTitle)}
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm sm:text-base">
            {t(reviews.sectionSubtitle)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.items.map((review, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-gold-400/60 hover:shadow-lg transition-all relative flex flex-col justify-between"
            >
              <div>
                <Quote size={30} className="text-gold-200 absolute top-4 right-4" />

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} size={15} className="text-gold-500 fill-gold-500" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <CheckCircle2 size={12} />
                    {t({ ru: 'Подтверждён', en: 'Verified' })}
                  </span>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-5 italic">
                  &ldquo;{t(review.text)}&rdquo;
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4 flex items-center justify-between gap-2">
                <div>
                  <div className="font-heading font-bold text-navy-950 text-sm">{t(review.name)}</div>
                  <div className="text-xs text-slate-400">
                    {t(review.destination)} · {t(review.date)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* External Review & Community Action Links */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="https://yandex.ru/maps/org/zolotoy_tur/1129767100/reviews/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-navy-950 hover:bg-navy-900 text-gold-400 font-semibold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02]"
          >
            <Star size={15} className="fill-gold-400 text-gold-400" />
            <span>{t({ ru: 'Оставить отзыв на Яндекс Картах', en: 'Leave a Review on Yandex Maps' })}</span>
            <ExternalLink size={14} />
          </a>

          <a
            href={company.vkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-blue-50 text-navy-950 border border-slate-200 hover:border-blue-300 font-semibold text-xs sm:text-sm shadow-2xs transition-all"
          >
            <span className="inline-flex items-center justify-center rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-black text-white">VK</span>
            <span>{t({ ru: 'Читать отзывы и горящие туры ВКонтакте', en: 'Read Reviews & Deals on VKontakte' })}</span>
            <ExternalLink size={14} className="text-slate-400" />
          </a>
        </div>
      </div>
    </section>
  );
}
