const managedImage = /^\/images\/(projects|clients|reviews|skills)\/[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}\.(jpg|png|webp)$/;

export function managedImagePreviewUrl(src: string): string {
  try {
    const url = new URL(src);
    if (
      url.origin === "https://media.promdevs.com" &&
      !url.username &&
      !url.password &&
      !url.search &&
      !url.hash &&
      managedImage.test(url.pathname)
    ) {
      return `/media-preview${url.pathname}`;
    }
  } catch {
    // Locally bundled and incomplete URLs are not managed uploads.
  }
  return src;
}
