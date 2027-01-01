/** Asks Cloudinary for a copy cropped to this size, compressed for the browser. */
export function croppedPhoto(url: string, width: number, height: number): string {
  return url.replace(
    "/image/upload/",
    `/image/upload/c_fill,g_auto,w_${width},h_${height},q_auto,f_auto/`
  );
}
