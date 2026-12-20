/**
 * Client-side image compressor & format matcher.
 * - Preserves PNG transparency for Ganpati & floral artwork.
 * - Converts JPEG targets cleanly to high-quality compressed JPEG so mobile loads stay fast.
 */
export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function optimizeImageFile(file, { mimeType, maxDimension = 1280, quality = 0.88 }) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
      img.onload = () => {
        let { width, height } = img;
        if (Math.max(width, height) > maxDimension) {
          const ratio = maxDimension / Math.max(width, height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        if (mimeType === 'image/jpeg') {
          // Fill warm ivory backdrop behind any transparent PNG uploaded into a JPEG slot
          ctx.fillStyle = '#FAF6F0';
          ctx.fillRect(0, 0, width, height);
        } else {
          ctx.clearRect(0, 0, width, height);
        }

        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl =
          mimeType === 'image/png'
            ? canvas.toDataURL('image/png')
            : canvas.toDataURL('image/jpeg', quality);

        const base64Content = dataUrl.split(',')[1];
        const approxBytes = Math.round((base64Content.length * 3) / 4);

        resolve({
          dataUrl,
          base64Content,
          width,
          height,
          originalBytes: file.size,
          optimizedBytes: approxBytes,
        });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
