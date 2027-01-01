/**
 * Asks Cloudinary for a copy cropped to this size. Format and quality are
 * fixed, not left to each browser, so one address is always one stored copy.
 */
export function croppedPhoto(
  url: string,
  width: number,
  height: number,
  format: "webp" | "jpg" = "webp"
): string {
  return url.replace(
    "/image/upload/",
    `/image/upload/c_fill,g_auto,w_${width},h_${height},q_auto:good,f_${format}/`
  );
}
