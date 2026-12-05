import type { TicketAttachment } from "@/lib/tickets/types";

// Firestore document hard limit is 1 MiB. Base64 expands payloads by ~33%,
// so 650 KB raw (~870 KB encoded) guarantees safe persistence in Firestore.
export const MAX_ATTACHMENT_BYTES = 665_600; // 650 KB
const MAX_IMAGE_SOURCE_BYTES = 10_000_000; // Accept up to 10 MB phone photos and auto-compress
const MAX_IMAGE_DIMENSION = 1400;

function readRawDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        reject(new Error("READ_FAILED"));
        return;
      }
      resolve(dataUrl);
    };
    reader.onerror = () => reject(new Error("READ_FAILED"));
    reader.readAsDataURL(file);
  });
}

function estimateDataUrlBytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(",");
  if (commaIdx === -1) return dataUrl.length;
  const base64Len = dataUrl.length - commaIdx - 1;
  return Math.floor((base64Len * 3) / 4);
}

async function compressImageFile(file: File): Promise<TicketAttachment> {
  const rawUrl = await readRawDataUrl(file);
  if (file.size <= 450_000) {
    return {
      name: file.name,
      type: file.type || "image/jpeg",
      size: file.size,
      dataUrl: rawUrl,
    };
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > MAX_IMAGE_DIMENSION || height > MAX_IMAGE_DIMENSION) {
        const scale = MAX_IMAGE_DIMENSION / Math.max(width, height);
        width = Math.max(1, Math.round(width * scale));
        height = Math.max(1, Math.round(height * scale));
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("READ_FAILED"));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);

      const qualities = [0.82, 0.7, 0.56, 0.42];
      for (const q of qualities) {
        const compressed = canvas.toDataURL("image/jpeg", q);
        const bytes = estimateDataUrlBytes(compressed);
        if (bytes <= MAX_ATTACHMENT_BYTES) {
          const cleanName = file.name.replace(/\.[^.]+$/, "") + ".jpg";
          resolve({
            name: cleanName,
            type: "image/jpeg",
            size: bytes,
            dataUrl: compressed,
          });
          return;
        }
      }

      reject(new Error("FILE_TOO_LARGE"));
    };
    img.onerror = () => reject(new Error("READ_FAILED"));
    img.src = rawUrl;
  });
}

export async function readFileAsAttachment(file: File): Promise<TicketAttachment> {
  const isCompressibleImage =
    file.type.startsWith("image/") && file.type !== "image/svg+xml" && file.type !== "image/gif";

  if (isCompressibleImage) {
    if (file.size > MAX_IMAGE_SOURCE_BYTES) {
      throw new Error("FILE_TOO_LARGE");
    }
    return compressImageFile(file);
  }

  if (file.size > MAX_ATTACHMENT_BYTES) {
    throw new Error("FILE_TOO_LARGE");
  }

  const dataUrl = await readRawDataUrl(file);
  return {
    name: file.name,
    type: file.type || "application/octet-stream",
    size: file.size,
    dataUrl,
  };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
