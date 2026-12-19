import type { PhotoRef } from "@/lib/media";

export function Photo({
  photo,
  priority = false,
  className,
}: {
  photo: PhotoRef;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className ? `photo ${className}` : "photo"}>
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
      <figcaption>示例影像</figcaption>
    </figure>
  );
}
