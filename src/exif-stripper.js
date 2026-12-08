/**
 * Zero-Upload Client-Side EXIF & GPS Metadata Stripper via HTML5 Canvas
 * Live demo: https://dprime.org/tools/exif-metadata-remover/
 */
export async function stripExifMetadata(file, { mime = "image/jpeg", quality = 0.92 } = {}) {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext("2d").drawImage(bitmap, 0, 0);
  bitmap.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("re-encode failed"))), mime, quality);
  });
}
