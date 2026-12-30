import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Quote, Sparkles, Star, X } from 'lucide-react';
import { GOVERNORATES } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';

export const ReviewsSection: React.FC = () => {
  const { lang, isRtl, t } = useLanguage();
  const { reviews, products, addReview } = useStore();

  const [modalOpen, setModalOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [governorate, setGovernorate] = useState('');
  const [purchasedItem, setPurchasedItem] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [thankYouVisible, setThankYouVisible] = useState(false);

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / reviews.length).toFixed(1)
      : '5.0';

  const resetForm = () => {
    setRating(5);
    setHoverRating(0);
    setName('');
    setGovernorate('');
    setPurchasedItem('');
    setComment('');
    setErrorMsg('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !governorate.trim() || !purchasedItem.trim() || !comment.trim()) {
      setErrorMsg(t('يرجى ملء جميع الحقول المطلوبة', 'Please complete all required fields'));
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    try {
      const govObj = GOVERNORATES.find((g) => g.ar === governorate);
      await addReview({
        nameAr: name.trim(),
        nameEn: name.trim(),
        cityAr: governorate.trim(),
        cityEn: govObj?.en ?? governorate.trim(),
        rating,
        commentAr: comment.trim(),
        commentEn: comment.trim(),
        productAr: purchasedItem.trim(),
        productEn: purchasedItem.trim(),
      });
      setModalOpen(false);
      resetForm();
      setThankYouVisible(true);
      setTimeout(() => setThankYouVisible(false), 3800);
    } catch {
      setErrorMsg(t('حدث خطأ أثناء حفظ التقييم، حاولي مرة أخرى.', 'Could not save review, please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="relative overflow-hidden bg-[#EDE3D2] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#9E7834]">
            {t('تجارب حقيقية', 'CUSTOMER LOVE')}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#4A0E1C] sm:text-4xl">
            {t('آراء عميلات RAQIA', 'What Our Customers Say')}
          </h2>
          <div className="mt-3 flex items-center justify-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#C5A059] text-[#C5A059]" />
              ))}
            </div>
            <span className="text-sm font-bold text-[#3D3532]">
              {t(
                `تقييم ${avgRating} من 5 بناءً على ${reviews.length} تقييم`,
                `Rated ${avgRating}/5 across ${reviews.length} reviews`
              )}
            </span>
          </div>

          {/* Prominent Luxury Add Review Button */}
          <div className="mt-6 flex justify-center">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E5C98B]/70 bg-[#5E1224] px-7 py-3.5 text-sm font-extrabold text-[#F5EFE6] shadow-burgundy-glow transition-colors hover:bg-[#7A1B31]"
            >
              <Sparkles className="h-4 w-4 text-[#E5C98B]" />
              <span>{t('✨ أضيفي رأيك', '✨ Add Your Review')}</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Smooth Infinite Reviews Marquee */}
      {reviews.length > 0 && (
        <div className="marquee-container relative overflow-hidden py-3">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#EDE3D2] to-transparent sm:w-28"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#EDE3D2] to-transparent sm:w-28"
            aria-hidden="true"
          />

          <div
            className={`marquee-track flex w-max gap-5 px-3 ${
              isRtl ? 'animate-marquee-rtl' : 'animate-marquee'
            }`}
          >
            {[...reviews, ...reviews].map((review, index) => (
              <article
                key={`${review.id}-${index}`}
                className="flex w-[300px] shrink-0 flex-col justify-between rounded-3xl border border-[#DFD3C3] bg-[#FAF7F2] p-6 shadow-warm transition-all hover:border-[#C5A059] sm:w-[360px]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: Math.min(5, Math.max(1, review.rating || 5)) }).map(
                        (_, i) => (
                          <Star key={i} className="h-4 w-4 fill-[#C5A059] text-[#C5A059]" />
                        )
                      )}
                    </div>
                    <Quote className="h-5 w-5 text-[#C5A059]/60" />
                  </div>

                  <p className="text-sm leading-relaxed text-[#3D3532]">
                    “{lang === 'ar' ? review.commentAr : review.commentEn}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#DFD3C3] pt-4">
                  <div>
                    <p className="text-sm font-extrabold text-[#4A0E1C]">
                      {lang === 'ar' ? review.nameAr : review.nameEn}
                    </p>
                    <p className="text-xs text-[#6E6259]">
                      {lang === 'ar' ? review.cityAr : review.cityEn}
                    </p>
                  </div>
                  <span className="max-w-[150px] truncate rounded-full bg-[#EDE3D2] px-3 py-1 text-[11px] font-bold text-[#5E1224]">
                    {lang === 'ar' ? review.productAr : review.productEn}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Thank You Toast */}
      <AnimatePresence>
        {thankYouVisible && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-24 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl border border-[#C5A059] bg-[#4A0E1C] px-5 py-3.5 text-[#F5EFE6] shadow-warm-lg"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#E5C98B]" />
            <p className="text-xs font-bold leading-snug sm:text-sm">
              {t(
                'شكراً لكِ من القلب! تم نشر تقييمك بنجاح وأصبح ظاهراً للجميع 🤍',
                'Thank you so much! Your review is now live for everyone 🤍'
              )}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Review Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-[#231815]/65 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.93, y: 22 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-[2rem] border border-[#C5A059]/60 bg-[#FAF7F2] shadow-warm-lg"
            >
              <div className="flex items-center justify-between border-b border-[#C5A059]/40 bg-[#5E1224] px-6 py-4 text-[#F5EFE6]">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#E5C98B]" />
                  <h3 className="text-lg font-extrabold">
                    {t('شاركينا تجربتك مع RAQIA', 'Share Your RAQIA Experience')}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#4A0E1C] text-[#F5EFE6] hover:bg-[#7A1B31]"
                  aria-label={t('إغلاق', 'Close')}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 p-6">
                {/* Interactive 5-Star Rating */}
                <div className="text-center">
                  <p className="mb-2 text-xs font-bold text-[#4A0E1C]">
                    {t('تقييمك للتجربة', 'Your Rating')}
                  </p>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD3C3] bg-[#F5EFE6] px-4 py-2">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= (hoverRating || rating);
                      return (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setRating(star)}
                          className="transition-transform hover:scale-125 focus:outline-none"
                          aria-label={`${star} stars`}
                        >
                          <Star
                            className={`h-7 w-7 transition-colors ${
                              active ? 'fill-[#C5A059] text-[#C5A059]' : 'text-[#DFD3C3]'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                    {t('الاسم', 'Name')} <span className="text-[#5E1224]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('مثال: نورهان محمد', 'e.g. Nourhan Mohamed')}
                    className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
                  />
                </div>

                {/* Governorate */}
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                    {t('المحافظة', 'Governorate')} <span className="text-[#5E1224]">*</span>
                  </label>
                  <select
                    required
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
                  >
                    <option value="">{t('اختاري المحافظة...', 'Select governorate...')}</option>
                    {GOVERNORATES.map((g) => (
                      <option key={g.id} value={g.ar}>
                        {lang === 'ar' ? g.ar : g.en}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Purchased Item (datalist + free input) */}
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                    {t('اشتريتي إيه؟', 'What did you buy?')} <span className="text-[#5E1224]">*</span>
                  </label>
                  <input
                    type="text"
                    list="raqia-product-options"
                    required
                    value={purchasedItem}
                    onChange={(e) => setPurchasedItem(e.target.value)}
                    placeholder={t('اختاري من القائمة أو اكتبي اسم القطعة', 'Pick or type item name')}
                    className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
                  />
                  <datalist id="raqia-product-options">
                    {products.map((p) => (
                      <option key={p.id} value={lang === 'ar' ? p.nameAr : p.nameEn} />
                    ))}
                  </datalist>
                </div>

                {/* Comment */}
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                    {t('رأيك في المنتج', 'Your Review')} <span className="text-[#5E1224]">*</span>
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={t(
                      'احكي لنا رأيك في الخامة، التغليف وسرعة التوصيل...',
                      'Tell us about the quality, packaging, and delivery...'
                    )}
                    className="w-full resize-none rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-xl bg-[#5E1224]/10 px-3 py-2 text-xs font-bold text-[#5E1224]">
                    {errorMsg}
                  </p>
                )}

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#5E1224] py-3.5 text-sm font-extrabold text-[#F5EFE6] shadow-burgundy-glow transition-colors hover:bg-[#7A1B31] disabled:opacity-60"
                >
                  <Sparkles className="h-4 w-4 text-[#E5C98B]" />
                  <span>
                    {submitting
                      ? t('جاري النشر...', 'Publishing...')
                      : t('نشر التقييم الآن', 'Submit Review')}
                  </span>
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
