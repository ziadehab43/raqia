import React, { useState } from 'react';
import {
  Check,
  ImagePlus,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { COLOR_VARIANTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { isCloudinaryConfigured, uploadImageToCloudinary } from '../../lib/cloudinary';
import type { ColorId, Product, ProductBadge } from '../../types';

interface AdminProductsTabProps {
  onNotify: (msg: string) => void;
}

const ALL_COLORS: ColorId[] = ['gold', 'silver', 'rose-gold'];

export const AdminProductsTab: React.FC<AdminProductsTabProps> = ({ onNotify }) => {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useStore();

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [category, setCategory] = useState(categories[0]?.id ?? 'rings');
  const [regularPrice, setRegularPrice] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [image, setImage] = useState('');
  const [descriptionAr, setDescriptionAr] = useState('');
  const [colors, setColors] = useState<ColorId[]>(['gold', 'silver', 'rose-gold']);
  const [badge, setBadge] = useState<ProductBadge | ''>('');
  const [inStock, setInStock] = useState(true);

  const resetForm = () => {
    setEditingId(null);
    setNameAr('');
    setNameEn('');
    setCategory(categories[0]?.id ?? 'rings');
    setRegularPrice('');
    setSalePrice('');
    setImage('');
    setDescriptionAr('');
    setColors(['gold', 'silver', 'rose-gold']);
    setBadge('');
    setInStock(true);
    setUploadError('');
  };

  const openAdd = () => {
    resetForm();
    setFormOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingId(p.id);
    setNameAr(p.nameAr);
    setNameEn(p.nameEn);
    setCategory(p.category);
    if (p.oldPrice && p.oldPrice > p.price) {
      setRegularPrice(String(p.oldPrice));
      setSalePrice(String(p.price));
    } else {
      setRegularPrice(String(p.price));
      setSalePrice('');
    }
    setImage(p.image);
    setDescriptionAr(p.descriptionAr);
    setColors(p.colors.length ? p.colors : ['gold']);
    setBadge(p.badge ?? '');
    setInStock(p.inStock);
    setUploadError('');
    setFormOpen(true);
  };

  const toggleColor = (c: ColorId) => {
    setColors((prev) => {
      if (prev.includes(c)) {
        return prev.length === 1 ? prev : prev.filter((item) => item !== c);
      }
      return [...prev, c];
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const result = await uploadImageToCloudinary(file);
      setImage(result.url);
      onNotify(
        result.isLocalFallback
          ? 'تم تحميل معاينة الصورة محلياً (أضيفي مفاتيح Cloudinary للرفع السحابي)'
          : 'تم رفع الصورة إلى Cloudinary بنجاح ✨'
      );
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'تعذر رفع الصورة');
    } finally {
      setUploading(false);
    }
  };

  const regNum = Number(regularPrice);
  const saleNum = Number(salePrice);
  const hasDiscount = salePrice.trim() !== '' && saleNum > 0 && regNum > saleNum;
  const computedDiscountPct = hasDiscount ? Math.round(((regNum - saleNum) / regNum) * 100) : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameAr.trim() || !regNum || regNum <= 0) {
      onNotify('يرجى إدخال اسم المنتج والسعر الأساسي بشكل صحيح');
      return;
    }
    if (!image.trim()) {
      onNotify('يرجى رفع صورة للمنتج أو إدخال رابط صورة');
      return;
    }

    setSaving(true);
    try {
      const finalPrice = hasDiscount ? saleNum : regNum;
      const oldPrice = hasDiscount ? regNum : undefined;
      const discountPercentage = hasDiscount ? computedDiscountPct : undefined;
      const finalBadge: ProductBadge | undefined =
        badge || (hasDiscount ? 'sale' : undefined);

      const payload: Omit<Product, 'id'> = {
        nameAr: nameAr.trim(),
        nameEn: nameEn.trim() || nameAr.trim(),
        category,
        price: finalPrice,
        oldPrice,
        discountPercentage,
        badge: finalBadge,
        image: image.trim(),
        descriptionAr:
          descriptionAr.trim() ||
          'قطعة فاخرة من الاستانلس ستيل الأصلي 316L ضد الماء والصدأ، آمنة على البشرة الحساسة.',
        descriptionEn:
          descriptionAr.trim() ||
          'Luxury 316L waterproof stainless steel piece, hypoallergenic and tarnish-free.',
        specsAr: ['استانلس ستيل 316L أصلي', 'ضد الماء والصدأ', 'آمن على البشرة الحساسة', 'تغليف هدايا فاخر'],
        specsEn: ['Genuine 316L steel', 'Waterproof & tarnish-free', 'Hypoallergenic', 'Luxury gift box'],
        colors,
        inStock,
      };

      if (editingId) {
        await updateProduct(editingId, payload);
        onNotify('تم تحديث بيانات المنتج بنجاح ✓');
      } else {
        await addProduct(payload);
        onNotify('تمت إضافة المنتج بنجاح وظهوره في المتجر فوراً ✨');
      }
      setFormOpen(false);
      resetForm();
    } catch {
      onNotify('حدث خطأ أثناء حفظ المنتج، يرجى المحاولة مرة أخرى');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product: Product) => {
    if (!window.confirm(`هل أنتِ متأكدة من حذف "${product.nameAr}"؟`)) return;
    try {
      await deleteProduct(product.id);
      onNotify('تم حذف المنتج بنجاح');
    } catch {
      onNotify('تعذر حذف المنتج');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-[#4A0E1C]">
            إدارة المنتجات ({products.length})
          </h2>
          <p className="text-xs text-[#6E6259]">
            أضيفي منتجات جديدة مع رفع الصور مباشرة أو عدّلي الأسعار والخصومات.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-full bg-[#5E1224] px-5 py-2.5 text-sm font-bold text-[#F5EFE6] shadow-burgundy-glow transition-colors hover:bg-[#7A1B31]"
        >
          <Plus className="h-4 w-4 text-[#E5C98B]" />
          <span>إضافة منتج جديد</span>
        </button>
      </div>

      {/* Add / Edit Product Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-3xl border border-[#C5A059]/60 bg-[#FAF7F2] p-5 shadow-warm sm:p-6"
        >
          <div className="flex items-center justify-between border-b border-[#DFD3C3] pb-3">
            <h3 className="text-lg font-extrabold text-[#4A0E1C]">
              {editingId ? 'تعديل المنتج' : 'إضافة منتج جديد'}
            </h3>
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                resetForm();
              }}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EDE3D2] text-[#4A0E1C] hover:bg-[#5E1224] hover:text-[#F5EFE6]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Arabic Name */}
            <div>
              <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                اسم المنتج (عربي) <span className="text-[#5E1224]">*</span>
              </label>
              <input
                type="text"
                required
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                placeholder="مثال: خاتم لوتس الذهبي"
                className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
              />
            </div>

            {/* English Name */}
            <div>
              <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                اسم المنتج (إنجليزي - اختياري)
              </label>
              <input
                type="text"
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="e.g. Lotus Gold Ring"
                dir="ltr"
                className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                القسم <span className="text-[#5E1224]">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm font-semibold text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nameAr} ({cat.nameEn})
                  </option>
                ))}
              </select>
            </div>

            {/* Badge */}
            <div>
              <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                شارة المنتج (Badge)
              </label>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value as ProductBadge | '')}
                className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm font-semibold text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
              >
                <option value="">بدون شارة</option>
                <option value="bestseller">الأكثر مبيعاً</option>
                <option value="new">جديد</option>
                <option value="sale">خصم</option>
              </select>
            </div>

            {/* Regular Price */}
            <div>
              <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                السعر الأساسي (ج.م) <span className="text-[#5E1224]">*</span>
              </label>
              <input
                type="number"
                required
                min={1}
                value={regularPrice}
                onChange={(e) => setRegularPrice(e.target.value)}
                placeholder="350"
                className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
              />
            </div>

            {/* Sale Price */}
            <div>
              <label className="mb-1 flex items-center justify-between text-xs font-bold text-[#3D3532]">
                <span>سعر الخصم (اختياري)</span>
                {hasDiscount && (
                  <span className="rounded-full bg-[#5E1224] px-2 py-0.5 text-[10px] font-bold text-[#E5C98B]">
                    خصم {computedDiscountPct}%
                  </span>
                )}
              </label>
              <input
                type="number"
                min={1}
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
                placeholder="اتركيه فارغاً إذا لا يوجد خصم"
                className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
              />
            </div>
          </div>

          {/* Image Upload (Cloudinary) */}
          <div className="rounded-2xl border border-dashed border-[#C5A059] bg-[#F5EFE6] p-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#DFD3C3] bg-[#EDE3D2]">
                {image ? (
                  <img src={image} alt="معاينة" className="h-full w-full object-cover" />
                ) : (
                  <ImagePlus className="h-7 w-7 text-[#9E7834]" />
                )}
              </div>

              <div className="flex-1 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#5E1224] px-4 py-2 text-xs font-bold text-[#F5EFE6] transition-colors hover:bg-[#7A1B31]">
                    {uploading ? (
                      <Loader2 className="h-4 w-4 animate-spin text-[#E5C98B]" />
                    ) : (
                      <Upload className="h-4 w-4 text-[#E5C98B]" />
                    )}
                    <span>{uploading ? 'جاري رفع الصورة...' : 'رفع صورة من الهاتف / الكمبيوتر'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                  <span className="text-[11px] font-medium text-[#6E6259]">
                    {isCloudinaryConfigured
                      ? 'متصل بـ Cloudinary للرفع السحابي'
                      : 'وضع المعاينة المحلية (بدون مفاتيح Cloudinary)'}
                  </span>
                </div>

                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="أو الصقي رابط الصورة مباشرة https://..."
                  dir="ltr"
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FAF7F2] px-3 py-2 text-xs text-[#231815] focus:border-[#C5A059] focus:outline-none"
                />

                {uploadError && (
                  <p className="text-xs font-bold text-[#5E1224]">{uploadError}</p>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-1 block text-xs font-bold text-[#3D3532]">وصف المنتج</label>
            <textarea
              rows={2}
              value={descriptionAr}
              onChange={(e) => setDescriptionAr(e.target.value)}
              placeholder="اكتبي وصفاً جذاباً للقطعة ومميزاتها..."
              className="w-full resize-none rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
            />
          </div>

          {/* Colors & Stock */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold text-[#3D3532]">الألوان المتاحة</p>
              <div className="flex flex-wrap items-center gap-2">
                {ALL_COLORS.map((c) => {
                  const active = colors.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleColor(c)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                        active
                          ? 'border-[#5E1224] bg-[#EDE3D2] text-[#4A0E1C]'
                          : 'border-[#DFD3C3] bg-[#FAF7F2] text-[#6E6259]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#231815]/15"
                        style={{ backgroundColor: COLOR_VARIANTS[c].hex }}
                      />
                      <span>{COLOR_VARIANTS[c].nameAr}</span>
                      {active && <Check className="h-3 w-3 text-[#5E1224]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DFD3C3] bg-[#F5EFE6] px-4 py-2 text-xs font-bold text-[#4A0E1C]">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="accent-[#5E1224]"
              />
              <span>متوفر في المخزون</span>
            </label>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving || uploading}
              className="inline-flex items-center gap-2 rounded-full bg-[#5E1224] px-7 py-3 text-sm font-extrabold text-[#F5EFE6] shadow-burgundy-glow transition-colors hover:bg-[#7A1B31] disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{editingId ? 'حفظ التعديلات' : 'إضافة المنتج'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                resetForm();
              }}
              className="rounded-full border border-[#DFD3C3] bg-[#F5EFE6] px-5 py-3 text-sm font-bold text-[#3D3532] hover:bg-[#EDE3D2]"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}

      {/* Products List */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {products.map((product) => {
          const catName =
            categories.find((c) => c.id === product.category)?.nameAr ?? product.category;
          const pct =
            product.discountPercentage ??
            (product.oldPrice && product.oldPrice > product.price
              ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
              : null);

          return (
            <div
              key={product.id}
              className="flex items-center gap-3.5 rounded-2xl border border-[#DFD3C3] bg-[#FAF7F2] p-3.5 shadow-warm transition-all hover:border-[#C5A059]"
            >
              <img
                src={product.image}
                alt={product.nameAr}
                className="h-20 w-20 shrink-0 rounded-xl border border-[#DFD3C3] object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#EDE3D2] px-2.5 py-0.5 text-[10px] font-bold text-[#4A0E1C]">
                    {catName}
                  </span>
                  {pct && (
                    <span className="rounded-full bg-[#5E1224] px-2 py-0.5 text-[10px] font-bold text-[#E5C98B]">
                      خصم {pct}%
                    </span>
                  )}
                  {!product.inStock && (
                    <span className="rounded-full bg-[#231815]/10 px-2 py-0.5 text-[10px] font-bold text-[#5E1224]">
                      نفد
                    </span>
                  )}
                </div>
                <h4 className="mt-1 truncate text-sm font-extrabold text-[#231815]">
                  {product.nameAr}
                </h4>
                <div className="mt-0.5 flex items-baseline gap-2">
                  <span className="text-sm font-extrabold text-[#5E1224]">
                    {product.price} ج.م
                  </span>
                  {product.oldPrice && product.oldPrice > product.price && (
                    <span className="text-xs text-[#6E6259] line-through">
                      {product.oldPrice} ج.م
                    </span>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(product)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#F5EFE6] text-[#4A0E1C] transition-colors hover:border-[#C5A059] hover:bg-[#EDE3D2]"
                  title="تعديل"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(product)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#F5EFE6] text-[#5E1224] transition-colors hover:bg-[#5E1224] hover:text-[#F5EFE6]"
                  title="حذف"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
