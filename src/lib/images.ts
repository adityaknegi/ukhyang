/** Ask Cloudinary for a resized, compressed version. Other URLs pass through unchanged. */
export function sized(url: string, width: number) {
  const marker = "/image/upload/";
  if (!url.includes("res.cloudinary.com") || !url.includes(marker)) return url;
  return url.replace(marker, `${marker}f_auto,q_auto,c_limit,w_${width}/`);
}
