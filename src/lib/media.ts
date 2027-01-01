export type PhotoRef = {
  src: string;
  fallback?: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  /** Product shot whose subject must stay fully in frame. */
  framed?: boolean;
  /** CSS object-position that keeps the subject in frame when cropped. */
  focus?: string;
};

function shot(file: string, alt: string, width: number, height: number): PhotoRef {
  return {
    src: `/images/${file}.webp`,
    fallback: `/images/${file}.jpg`,
    srcSet: `/images/${file}-640.webp 640w, /images/${file}.webp ${width}w`,
    alt,
    width,
    height,
  };
}

export const photos = {
  factory: shot("factory-hall", "示例影像：明亮的装配车间", 1280, 720),
  line: shot("production-line", "示例影像：贴片车间里成排的模块化贴片机，机台前装着飞达与料盘", 1280, 720),
  pda: shot("pda-scan", "示例影像：用手持终端扫描工位物料", 1152, 864),
  quality: shot("quality-inspection", "示例影像：在检验台查看电路板", 1152, 864),
  desk: shot("control-desk", "示例影像：车间控制台与产线看板", 1280, 720),
  kitting: shot("material-kitting", "示例影像：线边物料齐套与料架", 1280, 720),
  machining: shot("machining-shop", "示例影像：机加车间的设备与在制件", 1280, 720),
  digitalWorkshop: shot("digital-workshop", "示例影像：数字化车间里的协作机器人和检测工位", 1280, 720),
  bigData: shot("factory-big-data", "示例影像：俯瞰产线的生产大数据监控室", 1280, 720),
  iot: shot("factory-iot", "示例影像：产线上的物联网传感器与手持终端", 1280, 720),
  agv: { ...shot("agv-laser", "示例影像：车间通道里运送料箱的潜伏式搬运机器人，车头发出激光导航光束", 1280, 720), focus: "50% 85%" },
  logistics: { ...shot("smart-logistics", "示例影像：潜伏式搬运机器人驮运货架，车头发出激光导航光束", 1280, 720), focus: "50% 90%" },
  smt: shot("smt-line", "示例影像：贴片车间里成排的贴片机，机台前装着飞达与料盘，操作员在机台终端前作业", 1280, 720),
  powerBank: { ...shot("power-bank", "示例影像：三款充电宝和一根充电线", 1280, 720), framed: true },
  powerBankLine: shot("power-bank-auto-line", "示例影像：移动电源车间全自动生产线", 1024, 576),
  powerBankWorkshop: shot("power-bank-workshop", "示例影像：移动电源车间里成排的测试柜", 1024, 576),
} as const satisfies Record<string, PhotoRef>;

const productPhotos: Record<string, PhotoRef> = {
  mes: photos.line,
  iwms: photos.agv,
  ems: photos.machining,
  esop: photos.desk,
  iot: photos.iot,
  planning: photos.desk,
  execution: photos.line,
  material: photos.kitting,
  quality: photos.quality,
  equipment: photos.machining,
  integration: photos.pda,
  kanban: photos.desk,
  repair: photos.factory,
  auxiliary: photos.iot,
  wms: photos.agv,
};

const solutionPhotos: Record<string, PhotoRef> = {
  smt: photos.smt,
  "power-bank": photos.powerBank,
  logistics: photos.logistics,
  electronics: photos.line,
  machining: photos.machining,
  assembly: photos.factory,
  "equipment-build": photos.machining,
  batch: photos.quality,
  "chip-test": photos.digitalWorkshop,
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


export function solutionPhoto(slug: string) {
  return photoFor(solutionPhotos, slug);
}

export function casePhoto(slug: string) {
  return photoFor(casePhotos, slug, photos.factory);
}

export function insightPhoto(slug: string) {
  return photoFor(insightPhotos, slug, photos.desk);
}

export function homeModuleSlot(slug: string) {
  return `home.${slug}`;
}
