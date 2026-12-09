export const MAX_IMAGE_FILE_BYTES = 600 * 1024; // 600KB

export class ImageUploadError extends Error {
  code: 'INVALID_TYPE' | 'TOO_LARGE' | 'READ_FAILED';

  constructor(code: 'INVALID_TYPE' | 'TOO_LARGE' | 'READ_FAILED', message: string) {
    super(message);
    this.code = code;
  }
}

export async function processImageUpload(
  file: File,
  options: { maxDim?: number; targetDataUrlChars?: number } = {}
): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new ImageUploadError('INVALID_TYPE', 'Please select a valid image file.');
  }

  if (file.size > MAX_IMAGE_FILE_BYTES) {
    throw new ImageUploadError('TOO_LARGE', 'Image file exceeds the 600KB limit.');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () =>
      reject(new ImageUploadError('READ_FAILED', 'Unable to read the selected image file.'));
    reader.readAsDataURL(file);
  });

  const targetChars = options.targetDataUrlChars ?? 220_000;
  if (rawDataUrl.length <= targetChars && !file.type.includes('bmp')) {
    return rawDataUrl;
  }

  // Re-encode large images (<600KB binary) cleanly so multiple images fit inside a single Firestore doc
  return new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = options.maxDim ?? 1200;
      let width = img.naturalWidth || 1000;
      let height = img.naturalHeight || 700;

      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      let quality = 0.85;
      let output = canvas.toDataURL('image/jpeg', quality);
      while (output.length > targetChars && quality > 0.5) {
        quality -= 0.1;
        output = canvas.toDataURL('image/jpeg', quality);
      }
      resolve(output);
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}
