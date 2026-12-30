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
  const classes = ["photo", className, photo.framed ? "is-framed" : ""].filter(Boolean).join(" ");
  return (
    <figure className={classes}>
      <picture>
        {photo.srcSet ? <source type="image/webp" srcSet={photo.srcSet} sizes="(max-width: 860px) 100vw, 640px" /> : null}
        <img
          src={photo.fallback ?? photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
        />
      </picture>
      <figcaption>{copy.sampleImage}</figcaption>
    </figure>
  );
}
