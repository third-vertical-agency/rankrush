// Turns a user-picked image file into a small square data URL for the profile
// avatar. Everything happens in the browser; nothing is uploaded anywhere.

export const AVATAR_IMAGE_SIZE = 256; // px, square
const MAX_FILE_BYTES = 15 * 1024 * 1024;

export class AvatarImageError extends Error {}

async function decode(file) {
  // createImageBitmap honours EXIF rotation with imageOrientation: "from-image".
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch {
      /* fall back to <img> below (older Safari rejects the options bag) */
    }
  }

  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Center-crops `file` to a square, scales it to AVATAR_IMAGE_SIZE and returns a
 * WebP (or JPEG where WebP encoding isn't supported) data URL, ~10-40 KB.
 * Throws AvatarImageError with a user-facing message on bad input.
 */
export async function fileToAvatarDataUrl(file) {
  if (!file || !file.type?.startsWith("image/")) {
    throw new AvatarImageError("Please choose an image file.");
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new AvatarImageError("That image is too large (max 15 MB).");
  }

  let source;
  try {
    source = await decode(file);
  } catch {
    throw new AvatarImageError(
      "Couldn't read that image. Try a JPG, PNG or WebP file.",
    );
  }

  const width = source.width ?? source.naturalWidth;
  const height = source.height ?? source.naturalHeight;
  if (!width || !height) {
    throw new AvatarImageError("Couldn't read that image.");
  }

  const side = Math.min(width, height);
  const sx = (width - side) / 2;
  const sy = (height - side) / 2;
  const out = Math.min(AVATAR_IMAGE_SIZE, side);

  const canvas = document.createElement("canvas");
  canvas.width = out;
  canvas.height = out;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new AvatarImageError("Your browser can't process images.");

  // Flatten transparency onto white in every browser: JPEG (Safari's fallback)
  // would turn it black, and dark logos stay readable on the dark-theme avatar.
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, out, out);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, sx, sy, side, side, 0, 0, out, out);
  source.close?.();

  let dataUrl = canvas.toDataURL("image/webp", 0.85);
  // Browsers that can't encode WebP silently return PNG; use JPEG instead.
  if (!dataUrl.startsWith("data:image/webp")) {
    dataUrl = canvas.toDataURL("image/jpeg", 0.85);
  }
  return dataUrl;
}
