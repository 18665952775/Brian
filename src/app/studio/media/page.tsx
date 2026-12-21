import { MediaEditor } from "@/components/studio/MediaEditor";
import { getCatalog } from "@/lib/content";
import { casePhoto, insightPhoto, productPhoto, solutionPhoto } from "@/lib/media";
import { MEDIA_SLOTS, photoForSlot } from "@/lib/media-store";

export default async function StudioMediaPage() {
  const catalog = await getCatalog();
  const fixed = await Promise.all(
    MEDIA_SLOTS.map(async (item) => ({
      slot: item.slot,
      label: item.label,
      preview: (await photoForSlot(item.slot)).src,
    })),
  );
  const dynamicSlots = [
    ...catalog.products.map((item) => ({
      slot: `product.${item.slug}`,
      label: `产品·${item.name}`,
      fallback: productPhoto(item.slug),
    })),
    ...catalog.solutions.map((item) => ({
      slot: `solution.${item.slug}`,
      label: `方案·${item.name}`,
      fallback: solutionPhoto(item.slug),
    })),
    ...catalog.cases.map((item) => ({
      slot: `case.${item.slug}`,
      label: `案例·${item.title}`,
      fallback: casePhoto(item.slug),
    })),
    ...catalog.insights.map((item) => ({
      slot: `insight.${item.slug}`,
      label: `资讯·${item.title}`,
      fallback: insightPhoto(item.slug),
    })),
  ];
  const dynamic = await Promise.all(
    dynamicSlots.map(async (item) => ({
      slot: item.slot,
      label: item.label,
      preview: (await photoForSlot(item.slot, item.fallback)).src,
    })),
  );

  return (
    <main>
      <h1>图片</h1>
      <p className="lead">上传后会转成 WebP，并替换对应位置的公开配图。</p>
      <MediaEditor slots={[...fixed, ...dynamic]} />
    </main>
  );
}
