import type { Locale } from "@/lib/locales";
import { photos, type PhotoRef } from "@/lib/media";

type Pair = readonly [zh: string, en: string];

export type FlowStep = {
  no: number;
  name: string;
  repair?: string;
  /** Step number the unit returns to after repair. */
  returnTo?: number;
  returnName?: string;
};

export type FlowStage = { name?: string; steps: FlowStep[] };

export type ProcessFlow = { id: string; title: string; note: string; stages: FlowStage[]; count: number };

export type SolutionExtras = {
  badge: string;
  gallery: { photo: PhotoRef; caption: string }[];
  flows: ProcessFlow[];
};

type StepDef = { name: Pair; repair?: Pair; back?: number };
type StageDef = { name?: Pair; steps: StepDef[] };
type FlowDef = { id: string; title: Pair; note: Pair; stages: StageDef[] };

const look: Pair = ["外观维修", "Appearance repair"];
const board: Pair = ["保护板维修", "Protection board repair"];
const vision: Pair = ["2D视觉检测维修", "2D vision repair"];

const SEMI_TEST = 10;

const assembly: FlowDef = {
  id: "flow-assembly",
  title: ["移动电源组装测试包装流程", "Power bank assembly, test, and packing flow"],
  note: [
    "从主板测试到成品出库，按阶段展示每道工序及其维修去向。",
    "Every step from the main board test to stock-out, grouped by stage with its repair path.",
  ],
  stages: [
    {
      name: ["板件测试与焊接", "Board test and welding"],
      steps: [
        { name: ["主板测试", "Main board test"], repair: ["主板维修", "Main board repair"] },
        { name: ["保护板测试", "Protection board test"], repair: board },
        { name: ["激光点焊", "Laser spot welding"], repair: look },
        { name: ["激光焊接焊后检测", "Post-laser-weld inspection"], repair: vision },
      ],
    },
    {
      name: ["锁付与电池组焊接", "Fastening and pack welding"],
      steps: [
        { name: ["主板螺丝锁付", "Main board screw fastening"], repair: look },
        { name: ["副板螺丝锁付", "Sub-board screw fastening"], repair: look },
        { name: ["电池成组绑定", "Battery pack binding"], repair: look },
        { name: ["脉冲点焊", "Pulse spot welding"] },
        { name: ["脉冲点焊2", "Pulse spot welding 2"] },
      ],
    },
    {
      name: ["半成品测试与整机组装", "Semi-finished test and assembly"],
      steps: [
        { name: ["半成品测试", "Semi-finished test"], repair: ["半成品测试维修", "Semi-finished test repair"] },
        { name: ["电池组入壳", "Pack into housing"], repair: look },
        { name: ["成品SN号绑定", "Finished-unit SN binding"], repair: look },
      ],
    },
    {
      name: ["老化与成品检测", "Aging and final inspection"],
      steps: [
        { name: ["老化测试", "Aging test"], repair: ["老化测试维修", "Aging test repair"], back: SEMI_TEST },
        { name: ["成品漏液检测", "Finished-unit leak inspection"], repair: ["成品漏液检测维修", "Leak inspection repair"], back: SEMI_TEST },
        { name: ["成品测试", "Finished-unit test"], repair: ["成品测试维修", "Finished-unit test repair"], back: SEMI_TEST },
        { name: ["客户数据上传", "Customer data upload"] },
        { name: ["成品尺寸检测", "Finished-unit dimension inspection"], repair: look, back: SEMI_TEST },
      ],
    },
    {
      name: ["包装与出入库", "Packing and warehousing"],
      steps: [
        { name: ["包装入箱", "Carton packing"] },
        { name: ["FQC质检", "FQC inspection"] },
        { name: ["成品入库扫描", "Finished-goods stock-in scan"] },
        { name: ["成品出库扫描", "Finished-goods stock-out scan"] },
      ],
    },
  ],
};

const grouping: FlowDef = {
  id: "flow-grouping",
  title: ["电池成组流程", "Battery pack assembly flow"],
  note: [
    "电池成组的独立工序路线，从保护板测试到电池组尺寸检测。",
    "A separate route for battery packs, from the protection board test to pack dimension inspection.",
  ],
  stages: [
    {
      steps: [
        { name: ["保护板测试", "Protection board test"], repair: board },
        { name: ["电池成组绑定", "Battery pack binding"] },
        { name: ["激光点焊", "Laser spot welding"] },
        { name: ["激光焊接焊后检测", "Post-laser-weld inspection"], repair: vision },
        { name: ["电池极耳整形", "Battery tab forming"] },
        { name: ["电池组尺寸检测", "Pack dimension inspection"], repair: vision },
      ],
    },
  ],
};

const extras: Record<string, { badge: Pair; gallery: { photo: PhotoRef; caption: Pair }[]; flows: FlowDef[] }> = {
  "power-bank": {
    badge: ["通过3C新规认定", "Recognized under the new 3C requirements"],
    gallery: [
      { photo: photos.powerBankLine, caption: ["移动电源车间全自动生产线", "Fully automated power bank production line"] },
      { photo: photos.powerBankWorkshop, caption: ["移动电源车间", "Power bank workshop"] },
    ],
    flows: [assembly, grouping],
  },
};

function build(def: FlowDef, i: 0 | 1): ProcessFlow {
  const all = def.stages.flatMap((stage) => stage.steps);
  let no = 0;
  const stages = def.stages.map((stage) => ({
    name: stage.name?.[i],
    steps: stage.steps.map((step): FlowStep => {
      no += 1;
      if (!step.repair) return { no, name: step.name[i] };
      const returnTo = step.back ?? no;
      return { no, name: step.name[i], repair: step.repair[i], returnTo, returnName: all[returnTo - 1].name[i] };
    }),
  }));
  return { id: def.id, title: def.title[i], note: def.note[i], stages, count: all.length };
}

/** Fixed page content tied to a solution slug, kept outside the editable documents. */
export function solutionExtras(slug: string, locale: Locale): SolutionExtras | null {
  if (!Object.hasOwn(extras, slug)) return null;
  const def = extras[slug];
  const i = locale === "en" ? 1 : 0;
  return {
    badge: def.badge[i],
    gallery: def.gallery.map(({ photo, caption }) => ({
      photo: { ...photo, alt: i === 1 ? `Sample image: ${caption[i]}` : photo.alt },
      caption: caption[i],
    })),
    flows: def.flows.map((flow) => build(flow, i)),
  };
}

export function hasSolutionExtras(slug: string) {
  return Object.hasOwn(extras, slug);
}
