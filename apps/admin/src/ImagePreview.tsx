import { useState, type ReactNode } from "react";
import { managedImagePreviewUrl } from "./image-preview";

type ImagePreviewProps = {
  src: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
};

function Preview({ src, alt, className, fallback }: ImagePreviewProps) {
  const [url, setUrl] = useState<string | null>(() =>
    import.meta.env?.PROD ? managedImagePreviewUrl(src) : src,
  );
  if (url === null) return fallback;

  return (
    <img
      key={url}
      className={className}
      src={url}
      alt={alt}
      loading="lazy"
      onError={() => setUrl(url === src ? null : src)}
    />
  );
}

export function ImagePreview(props: ImagePreviewProps) {
  return <Preview key={props.src} {...props} />;
}
