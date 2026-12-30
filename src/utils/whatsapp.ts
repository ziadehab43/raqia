import { BRAND_CONFIG, COLOR_VARIANTS } from '../data/products';
import type { CartItem, CheckoutFormData, ColorId, Product } from '../types';

export function formatLocalEgyptPhone(whatsappNumber: string): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  if (digits.startsWith('20') && digits.length === 12) {
    return `0${digits.slice(2)}`;
  }
  return digits || '01043142069';
}

export function cleanWhatsAppDigits(whatsappNumber?: string): string {
  const digits = (whatsappNumber || BRAND_CONFIG.defaultWhatsappNumber).replace(/\D/g, '');
  if (digits.startsWith('01') && digits.length === 11) {
    return `2${digits}`;
  }
  return digits || BRAND_CONFIG.defaultWhatsappNumber;
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  form: CheckoutFormData,
  shippingCost: number,
  whatsappNumber?: string
): string {
  const phone = cleanWhatsAppDigits(whatsappNumber);

  const lines: string[] = [
    '✨ طلب جديد من موقع RAQIA ✨',
    '━━━━━━━━━━━━━━━',
    '👤 بيانات العميل:',
    `الاسم: ${form.fullName.trim()}`,
    `المحافظة: ${form.governorate.trim()}`,
    `العنوان بالتفصيل: ${form.address.trim()}`,
  ];

  if (form.notes.trim()) {
    lines.push(`ملاحظات إضافية: ${form.notes.trim()}`);
  }

  lines.push('', '🛍️ المنتجات المطلوبة:');

  let subtotal = 0;
  items.forEach((item, index) => {
    const colorName = COLOR_VARIANTS[item.color].nameAr;
    const itemTotal = item.product.price * item.quantity;
    subtotal += itemTotal;
    lines.push(
      `${index + 1}. ${item.product.nameAr}`,
      `   اللون: ${colorName} | الكمية: ${item.quantity} | السعر: ${itemTotal.toLocaleString('en-US')} ج.م`
    );
  });

  const grandTotal = subtotal + shippingCost;

  lines.push(
    '━━━━━━━━━━━━━━━',
    `المجموع الفرعي: ${subtotal.toLocaleString('en-US')} ج.م`,
    `مصاريف الشحن (${form.governorate.trim()}): ${shippingCost.toLocaleString('en-US')} ج.م`,
    `💰 الإجمالي النهائي: ${grandTotal.toLocaleString('en-US')} ج.م`,
    'شكراً لاختياركم RAQIA — راقية 🤍'
  );

  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildQuickProductWhatsAppUrl(
  product: Product,
  color: ColorId,
  quantity: number,
  whatsappNumber?: string
): string {
  const phone = cleanWhatsAppDigits(whatsappNumber);
  const colorName = COLOR_VARIANTS[color].nameAr;
  const total = product.price * quantity;
  const message = [
    '✨ طلب سريع من موقع RAQIA ✨',
    '━━━━━━━━━━━━━━━',
    `المنتج: ${product.nameAr}`,
    `اللون: ${colorName}`,
    `الكمية: ${quantity}`,
    `السعر: ${total.toLocaleString('en-US')} ج.م (قبل مصاريف الشحن)`,
    '',
    'أرغب في تأكيد هذا الطلب ومعرفة تفاصيل التوصيل.',
  ].join('\n');

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(whatsappNumber?: string, text?: string): string {
  const phone = cleanWhatsAppDigits(whatsappNumber);
  const msg = text ?? 'مرحباً RAQIA! أرغب في الاستفسار عن الإكسسوارات المتاحة.';
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}
