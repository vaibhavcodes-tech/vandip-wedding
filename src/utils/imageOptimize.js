/**
 * Mobile-safe client-side image compressor & format matcher.
 * - Uses createImageBitmap with EXIF orientation when supported (iPhone & Android portraits stay upright).
 * - Avoids duplicating multi-MB phone photos into FileReader base64 strings.
 * - Preserves PNG transparency when mimeType is 'image/png'.
 */
export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function loadDrawableImage(file) {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => bitmap.close?.(),
      };
    } catch {
      // Fall through to <img> decoding
    }
  }

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({
        source: img,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        cleanup: () => URL.revokeObjectURL(objectUrl),
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not open this photo. Please choose a JPG, PNG, or WebP image.'));
    };
    img.src = objectUrl;
  });
}

export async function optimizeImageFile(file, { mimeType, maxDimension = 1200, quality = 0.86 }) {
  const loaded = await loadDrawableImage(file);
  const canvas = document.createElement('canvas');

  try {
    let { width, height } = loaded;
    if (Math.max(width, height) > maxDimension) {
      const ratio = maxDimension / Math.max(width, height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
    }

    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not prepare image on this device.');
    }

    if (mimeType === 'image/jpeg') {
      ctx.fillStyle = '#FAF6F0';
      ctx.fillRect(0, 0, width, height);
    } else {
      ctx.clearRect(0, 0, width, height);
    }

    ctx.drawImage(loaded.source, 0, 0, width, height);

    const dataUrl =
      mimeType === 'image/png'
        ? canvas.toDataURL('image/png')
        : canvas.toDataURL('image/jpeg', quality);

    const base64Content = dataUrl.split(',')[1];
    const approxBytes = Math.round((base64Content.length * 3) / 4);

    return {
      dataUrl,
      base64Content,
      width,
      height,
      originalBytes: file.size,
      optimizedBytes: approxBytes,
    };
  } finally {
    loaded.cleanup();
    // Free mobile Safari/Android canvas memory immediately
    canvas.width = 0;
    canvas.height = 0;
  }
}
