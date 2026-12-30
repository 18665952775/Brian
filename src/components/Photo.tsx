import type { PhotoRef } from "@/lib/media";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export async function Photo({
  photo,
  priority = false,
  className,
}: {
  photo: PhotoRef;
  priority?: boolean;
  className?: string;
}) {
  const copy = getUi(await getLocale());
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
      <figcaption>{copy.sampleImage}</figcaption>
    </figure>
  );
}
