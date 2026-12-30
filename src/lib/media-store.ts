import { sql } from "@/lib/db";
import { photos, type PhotoRef } from "@/lib/media";

export type MediaSlot = {
  slot: string;
  label: string;
  fallback: PhotoRef;
};

export const MEDIA_SLOTS: MediaSlot[] = [
  { slot: "hero.0", label: "首页轮播 1", fallback: photos.digitalWorkshop },
  { slot: "hero.1", label: "首页轮播 2", fallback: photos.bigData },
  { slot: "hero.2", label: "首页轮播 3", fallback: photos.iot },
  { slot: "hero.3", label: "首页轮播 4", fallback: photos.agv },
  { slot: "home.planning", label: "首页·计划与排程", fallback: photos.desk },
  { slot: "home.execution", label: "首页·工单执行", fallback: photos.line },
  { slot: "home.material", label: "首页·物料与在制", fallback: photos.kitting },
  { slot: "home.quality", label: "首页·质量与追溯", fallback: photos.quality },
  { slot: "home.equipment", label: "首页·设备与安灯", fallback: photos.machining },
  { slot: "home.integration", label: "首页·采集与集成", fallback: photos.pda },
  { slot: "home.kanban", label: "首页·现场看板", fallback: photos.factory },
  { slot: "home.repair", label: "首页·维修管理", fallback: photos.quality },
  { slot: "home.auxiliary", label: "首页·辅料管理", fallback: photos.iot },
  { slot: "home.wms", label: "首页·仓储管理（WMS）", fallback: photos.agv },
  { slot: "page.products", label: "产品页首图", fallback: photos.line },
  { slot: "page.solutions", label: "方案页首图", fallback: photos.factory },
  { slot: "page.cases", label: "案例页首图", fallback: photos.kitting },
  { slot: "page.insights", label: "资讯页首图", fallback: photos.desk },
  { slot: "page.about", label: "关于页首图", fallback: photos.factory },
  { slot: "page.contact", label: "演示页首图", fallback: photos.desk },
];

export function slotFallback(slot: string): PhotoRef {
  return MEDIA_SLOTS.find((item) => item.slot === slot)?.fallback ?? photos.factory;
}

export async function latestMedia(slot: string): Promise<PhotoRef | null> {
  const rows = await sql<{ id: string; width: number; height: number }>(
    `select id, width, height from media_files where slot = $1 order by created_at desc limit 1`,
    [slot],
  );
  const row = rows[0];
  if (!row) return null;
  const fallback = slotFallback(slot);
  return {
    src: `/api/media/${row.id}`,
    fallback: `/api/media/${row.id}`,
    srcSet: `/api/media/${row.id}`,
    alt: fallback.alt,
    width: row.width,
    height: row.height,
  };
}

export async function photoForSlot(slot: string, fallback = slotFallback(slot)): Promise<PhotoRef> {
  return (await latestMedia(slot)) ?? fallback;
}

export async function listLatestMedia() {
  const rows = await sql<{ slot: string; id: string; width: number; height: number; created_at: string }>(
    `select distinct on (slot) slot, id, width, height, created_at
     from media_files
     order by slot, created_at desc`,
  );
  return rows;
}
