const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined;
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined;

export const isCloudinaryConfigured = Boolean(cloudName && uploadPreset);

export interface UploadResult {
  url: string;
  isLocalFallback?: boolean;
}

/**
 * Uploads an image directly from the user's device to Cloudinary (unsigned upload).
 * If Cloudinary environment variables are not configured yet, gracefully converts
 * the file to a compressed Data URL for local preview mode so the Admin UI keeps working.
 */
export async function uploadImageToCloudinary(file: File): Promise<UploadResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error('يرجى اختيار ملف صورة صالح (JPG, PNG, WebP)');
  }

  if (isCloudinaryConfigured && cloudName && uploadPreset) {
    const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);
    formData.append('folder', 'raqia-products');

    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      let msg = 'فشل رفع الصورة إلى Cloudinary';
      try {
        const errData = await response.json();
        if (errData?.error?.message) msg = errData.error.message;
      } catch {
        // Keep generic message
      }
      throw new Error(msg);
    }

    const data = (await response.json()) as { secure_url?: string };
    if (!data.secure_url) {
      throw new Error('لم يتم إرجاع رابط الصورة من Cloudinary');
    }

    return { url: data.secure_url };
  }

  // Graceful local preview fallback when Cloudinary env vars are missing
  const dataUrl = await fileToDataUrl(file);
  return { url: dataUrl, isLocalFallback: true };
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('تعذر قراءة الصورة محلياً'));
      }
    };
    reader.onerror = () => reject(new Error('تعذر قراءة الصورة محلياً'));
    reader.readAsDataURL(file);
  });
}
