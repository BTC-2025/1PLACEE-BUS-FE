export function isSupportedProductVideo(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && !url.username && !url.password && /\.(mp4|webm)$/i.test(url.pathname);
  } catch {
    return false;
  }
}
