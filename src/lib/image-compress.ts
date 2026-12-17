export interface CompressedImage {
  base64: string;
  mimeType: "image/jpeg";
  previewUrl: string;
  originalKB: number;
  compressedKB: number;
}

export async function compressImageForVision(
  file: File,
  maxDimension = 1600,
  quality = 0.82
): Promise<CompressedImage> {
  const originalKB = Math.max(1, Math.round(file.size / 1024));

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Görsel dosyası okunamadı."));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Görsel yüklenemedi. Lütfen JPG veya PNG bir fotoğraf seçin."));
    image.src = dataUrl;
  });

  let { width, height } = img;
  if (width > maxDimension || height > maxDimension) {
    const ratio = Math.min(maxDimension / width, maxDimension / height);
    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Tarayıcı görsel sıkıştırma bağlamı başlatılamadı.");
  }

  ctx.fillStyle = "#0C1021";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const compressedDataUrl = canvas.toDataURL("image/jpeg", quality);
  const base64 = compressedDataUrl.split(",")[1] ?? "";
  const compressedKB = Math.max(1, Math.round((base64.length * 3) / 4 / 1024));

  return {
    base64,
    mimeType: "image/jpeg",
    previewUrl: compressedDataUrl,
    originalKB,
    compressedKB,
  };
}
