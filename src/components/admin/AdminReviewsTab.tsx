import React from 'react';
import { Star, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface AdminReviewsTabProps {
  onNotify: (msg: string) => void;
}

export const AdminReviewsTab: React.FC<AdminReviewsTabProps> = ({ onNotify }) => {
  const { reviews, deleteReview } = useStore();

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`هل أنتِ متأكدة من حذف تقييم "${name}"؟`)) return;
    try {
      await deleteReview(id);
      onNotify('تم حذف التقييم بنجاح');
    } catch {
      onNotify('تعذر حذف التقييم');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-[#4A0E1C]">
          إدارة آراء العميلات ({reviews.length})
        </h2>
        <p className="text-xs text-[#6E6259]">
          شاهدي جميع التقييمات المنشورة من المتجر واحذفي أي تعليق غير مناسب فوراً.
        </p>
      </div>

      {reviews.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#DFD3C3] bg-[#FAF7F2] py-14 text-center text-sm font-semibold text-[#6E6259]">
          لا توجد تقييمات حالياً.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DFD3C3] bg-[#FAF7F2] p-5 shadow-warm"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: Math.min(5, Math.max(1, review.rating || 5)) }).map(
                      (_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#C5A059] text-[#C5A059]" />
                      )
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(review.id, review.nameAr)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#F5EFE6] text-[#5E1224] transition-colors hover:bg-[#5E1224] hover:text-[#F5EFE6]"
                    title="حذف التقييم"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-[#3D3532]">“{review.commentAr}”</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#DFD3C3] pt-3">
                <div>
                  <p className="text-sm font-extrabold text-[#4A0E1C]">{review.nameAr}</p>
                  <p className="text-xs text-[#6E6259]">{review.cityAr}</p>
                </div>
                <span className="max-w-[150px] truncate rounded-full bg-[#EDE3D2] px-3 py-1 text-[11px] font-bold text-[#5E1224]">
                  {review.productAr}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
