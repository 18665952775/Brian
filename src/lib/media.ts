export type PhotoRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const photos = {
  factory: {
    src: "/images/factory-hall.jpg",
    alt: "示例影像：明亮的装配车间",
    width: 1280,
    height: 720,
  },
  line: {
    src: "/images/production-line.jpg",
    alt: "示例影像：电路板在产线上装配",
    width: 1280,
    height: 720,
  },
  pda: {
    src: "/images/pda-scan.jpg",
    alt: "示例影像：用手持终端扫描工位物料",
    width: 1152,
    height: 864,
  },
  quality: {
    src: "/images/quality-inspection.jpg",
    alt: "示例影像：在检验台查看电路板",
    width: 1152,
    height: 864,
  },
  desk: {
    src: "/images/control-desk.jpg",
    alt: "示例影像：车间控制台与产线看板",
    width: 1280,
    height: 720,
  },
  kitting: {
    src: "/images/material-kitting.jpg",
    alt: "示例影像：线边物料齐套与料架",
    width: 1280,
    height: 720,
  },
  machining: {
    src: "/images/machining-shop.jpg",
    alt: "示例影像：机加车间的设备与在制件",
    width: 1280,
    height: 720,
  },
  digitalWorkshop: {
    src: "/images/digital-workshop.jpg",
    alt: "示例影像：数字化车间里的协作机器人和检测工位",
    width: 1280,
    height: 720,
  },
  bigData: {
    src: "/images/factory-big-data.jpg",
    alt: "示例影像：俯瞰产线的生产大数据监控室",
    width: 1280,
    height: 720,
  },
  iot: {
    src: "/images/factory-iot.jpg",
    alt: "示例影像：产线上的物联网传感器与手持终端",
    width: 1280,
    height: 720,
  },
  agv: {
    src: "/images/smart-agv.jpg",
    alt: "示例影像：车间通道里运送料箱的智能AGV",
    width: 1280,
    height: 720,
  },
} as const satisfies Record<string, PhotoRef>;

const productPhotos: Record<string, PhotoRef> = {
  planning: photos.desk,
  execution: photos.line,
  material: photos.kitting,
  quality: photos.quality,
  equipment: photos.machining,
  integration: photos.pda,
  kanban: photos.desk,
};

const solutionPhotos: Record<string, PhotoRef> = {
  smt: photos.line,
  "power-bank": photos.factory,
  logistics: photos.kitting,
  electronics: photos.line,
  machining: photos.machining,
  assembly: photos.factory,
  "equipment-build": photos.machining,
  batch: photos.quality,
};

const casePhotos: Record<string, PhotoRef> = {
  "sample-electronics-line": photos.line,
  "sample-assembly-kitting": photos.kitting,
  "sample-machining-wip": photos.machining,
};

const insightPhotos: Record<string, PhotoRef> = {
  "mes-and-planning": photos.desk,
  "trace-granularity": photos.pda,
  "before-golive-data": photos.factory,
  "exception-board": photos.quality,
};

export function photoFor(map: Record<string, PhotoRef>, slug: string, fallback: PhotoRef = photos.factory): PhotoRef {
  return map[slug] ?? fallback;
}

export function productPhoto(slug: string) {
  return photoFor(productPhotos, slug, photos.line);
}

const homeModulePhotos: Record<string, PhotoRef> = {
  planning: photos.desk,
  execution: photos.line,
  material: photos.kitting,
  quality: photos.quality,
  equipment: photos.machining,
  integration: photos.pda,
  kanban: photos.factory,
};

export function homeModulePhoto(slug: string) {
  return photoFor(homeModulePhotos, slug, photos.line);
}

export function solutionPhoto(slug: string) {
  return photoFor(solutionPhotos, slug);
}

export function casePhoto(slug: string) {
  return photoFor(casePhotos, slug, photos.factory);
}

export function insightPhoto(slug: string) {
  return photoFor(insightPhotos, slug, photos.desk);
}
