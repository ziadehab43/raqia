import React, { useState } from 'react';
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface AdminCategoriesTabProps {
  onNotify: (msg: string) => void;
}

export const AdminCategoriesTab: React.FC<AdminCategoriesTabProps> = ({ onNotify }) => {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useStore();

  const [newNameAr, setNewNameAr] = useState('');
  const [newNameEn, setNewNameEn] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editNameAr, setEditNameAr] = useState('');
  const [editNameEn, setEditNameEn] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNameAr.trim()) return;
    try {
      await addCategory({ nameAr: newNameAr.trim(), nameEn: newNameEn.trim() || newNameAr.trim() });
      setNewNameAr('');
      setNewNameEn('');
      onNotify('تمت إضافة القسم الجديد وسيظهر فوراً في المتجر وقائمة المنتجات ✨');
    } catch {
      onNotify('تعذر إضافة القسم');
    }
  };

  const startEdit = (id: string, nameAr: string, nameEn: string) => {
    setEditingId(id);
    setEditNameAr(nameAr);
    setEditNameEn(nameEn);
  };

  const handleSaveEdit = async (id: string) => {
    if (!editNameAr.trim()) return;
    try {
      await updateCategory(id, {
        nameAr: editNameAr.trim(),
        nameEn: editNameEn.trim() || editNameAr.trim(),
      });
      setEditingId(null);
      onNotify('تم تعديل اسم القسم بنجاح ✓');
    } catch {
      onNotify('تعذر تحديث القسم');
    }
  };

  const handleDelete = async (id: string, nameAr: string) => {
    const count = products.filter((p) => p.category === id).length;
    const msg =
      count > 0
        ? `يوجد ${count} منتجات في قسم "${nameAr}". هل أنتِ متأكدة من حذفه؟`
        : `هل أنتِ متأكدة من حذف قسم "${nameAr}"؟`;
    if (!window.confirm(msg)) return;
    try {
      await deleteCategory(id);
      onNotify('تم حذف القسم');
    } catch {
      onNotify('تعذر حذف القسم');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-[#4A0E1C]">
          إدارة الأقسام ({categories.length})
        </h2>
        <p className="text-xs text-[#6E6259]">
          أي قسم جديد تضيفينه هنا (مثل: محافظ، ساعات، حلقان...) يظهر فوراً في تبويبات المتجر وقائمة إضافة المنتجات.
        </p>
      </div>

      {/* Add Category Form */}
      <form
        onSubmit={handleAdd}
        className="flex flex-col gap-3 rounded-3xl border border-[#C5A059]/50 bg-[#FAF7F2] p-5 shadow-warm sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label className="mb-1 block text-xs font-bold text-[#3D3532]">
            اسم القسم (عربي) <span className="text-[#5E1224]">*</span>
          </label>
          <input
            type="text"
            required
            value={newNameAr}
            onChange={(e) => setNewNameAr(e.target.value)}
            placeholder="مثال: محافظ أو ساعات"
            className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
          />
        </div>
        <div className="flex-1">
          <label className="mb-1 block text-xs font-bold text-[#3D3532]">
            الاسم بالإنجليزي (اختياري)
          </label>
          <input
            type="text"
            value={newNameEn}
            onChange={(e) => setNewNameEn(e.target.value)}
            placeholder="e.g. Wallets / Watches"
            dir="ltr"
            className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5E1224] px-6 py-2.5 text-sm font-bold text-[#F5EFE6] shadow-burgundy-glow transition-colors hover:bg-[#7A1B31]"
        >
          <Plus className="h-4 w-4 text-[#E5C98B]" />
          <span>إضافة قسم</span>
        </button>
      </form>

      {/* Categories List */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const count = products.filter((p) => p.category === cat.id).length;
          const isEditing = editingId === cat.id;

          return (
            <div
              key={cat.id}
              className="rounded-2xl border border-[#DFD3C3] bg-[#FAF7F2] p-4 shadow-warm transition-all hover:border-[#C5A059]"
            >
              {isEditing ? (
                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={editNameAr}
                    onChange={(e) => setEditNameAr(e.target.value)}
                    className="w-full rounded-lg border border-[#C5A059] bg-[#F5EFE6] px-3 py-1.5 text-sm font-bold focus:outline-none"
                  />
                  <input
                    type="text"
                    value={editNameEn}
                    onChange={(e) => setEditNameEn(e.target.value)}
                    dir="ltr"
                    className="w-full rounded-lg border border-[#DFD3C3] bg-[#F5EFE6] px-3 py-1.5 text-xs focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSaveEdit(cat.id)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#5E1224] px-3 py-1.5 text-xs font-bold text-[#F5EFE6]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      حفظ
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#EDE3D2] px-3 py-1.5 text-xs font-bold text-[#3D3532]"
                    >
                      <X className="h-3.5 w-3.5" />
                      إلغاء
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-[#4A0E1C]">{cat.nameAr}</h3>
                    <p className="text-xs text-[#6E6259]">
                      {cat.nameEn} • {count} منتج
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(cat.id, cat.nameAr, cat.nameEn)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#F5EFE6] text-[#4A0E1C] hover:border-[#C5A059]"
                      title="تعديل"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cat.id, cat.nameAr)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#F5EFE6] text-[#5E1224] hover:bg-[#5E1224] hover:text-[#F5EFE6]"
                      title="حذف"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
