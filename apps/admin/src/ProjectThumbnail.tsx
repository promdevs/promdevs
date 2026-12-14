import { FolderOpen } from "lucide-react";
import { ImagePreview } from "./ImagePreview";

export function ProjectThumbnail({
  src,
  contain = false,
}: {
  src: string | null;
  contain?: boolean;
}) {
  return (
    <span className={`catalog-thumbnail${contain ? " is-contained" : ""}`}>
      {src ? (
        <ImagePreview
          src={src}
          alt=""
          fallback={
            <FolderOpen size={20} aria-hidden>
              <title>Image unavailable</title>
            </FolderOpen>
          }
        />
      ) : (
        <FolderOpen size={20} aria-hidden />
      )}
    </span>
  );
}
