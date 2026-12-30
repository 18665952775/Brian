import type { Catalog, Product } from "@/content/types";
import { productTree, splitSystemName } from "@/lib/products";
import { solutionExtras } from "@/content/solution-flows";
import seed from "@/content/seed.json";
import seedEn from "@/content/seed.en.json";
import type { Locale } from "@/lib/locale";

const zhSeed = seed as Catalog;
const enSeed = seedEn as Catalog;

const ui = {
  zh: {
    skip: "跳到正文",
    menuOpen: "目录",
    menuClose: "关闭",
    navLabel: "主导航",
    search: "搜索",
    searchPlaceholder: "搜索页面或内容",
    searchSubmit: "搜索",
    submenu: "子菜单",
    langZh: "中文",
    langEn: "English",
    langLabel: "语言",
    sampleImage: "示例影像",
    workOrders: "现场工单示意",
    scenes: "核心业务场景",
    scenesNote: "每个模块都读写同一张工单",
    enterModule: "进入模块",
    architecture: "业务架构",
    architectureNote: "工单把计划、现场和复盘串在一起",
    arch1Title: "计划进入现场",
    arch1Body: "订单和计划落成可开工的工单，变更留在同一条记录上。",
    arch2Title: "工序按节拍执行",
    arch2Body: "开工、报工、停线和复线由班组完成，产量与进度同源。",
    arch3Title: "物料与质量同行",
    arch3Body: "批次、检验和不合格处置跟着工单移动，不靠事后补记。",
    arch4Title: "例外回到管理",
    arch4Body: "缺料、停机和超时进入同一张清单，看板口径与报工一致。",
    value: "应用价值",
    valueNote: "先让现场把当班动作做完",
    solutions: "行业方案",
    solutionsNote: "按现场节拍选择进入方式",
    cases: "客户案例",
    casesNote: "用现场问题说明交付",
    sampleCase: "示例案例",
    challenge: "现场问题",
    work: "交付动作",
    readSampleCase: "阅读这篇示例案例",
    readCase: "阅读案例",
    insights: "资讯",
    insightsNote: "实施前后反复出现的判断",
    products: "产品模块",
    productsNote: "覆盖生产、仓储、设备、作业指导与数据采集",
    enterSystem: "查看系统",
    systemIntro: "系统说明",
    systemModules: "功能模块",
    systemModulesNote: "各模块读写同一套工单与批次数据，可按需分期上线",
    otherModules: "同系统其他模块",
    bookThisSystem: "预约演示这一系统",
    viewSolution: "查看方案",
    readFull: "阅读全文",
    deliveryCheck: "交付核对 · 示例",
    industryEntry: "行业入口 · 示意",
    articleIndex: "稿件目录 · 示例",
    contactSample: "联系方式 · 示例",
    moduleKicker: "产品模块",
    moduleCaps: "本模块能力",
    pageContents: "本页内容",
    moduleIntro: "模块说明",
    capability: "能力",
    shopResult: "现场结果",
    bookDemo: "预约演示",
    bookThisModule: "预约演示这一模块",
    solutionKicker: "行业方案 · 示例",
    solutionKickerPlain: "行业方案",
    flowStep: "工序",
    flowRepair: "维修",
    flowReturn: "返回",
    flowReturnBack: "返回前序工序",
    flowReturnSame: "返回本工序",
    flowCount: "共 {n} 道工序",
    flowStage: "阶段 {n}",
    alignFirst: "实施时先对齐",
    solutionBody: "方案说明",
    commonPains: "常见现场问题",
    caseInfo: "案例信息 · 示例",
    caseProblem: "当时的问题",
    caseResult: "结果说明",
    caseAside: "案例信息",
    sampleNarrative: "示例叙述，非真实客户",
    sampleArticle: "示例稿件",
    articleInfo: "稿件信息",
    aboutPlate: "主体信息 · 示例站点",
    legalName: "法定名称",
    aboutTitle: "关于",
    notFoundTitle: "没有这一页",
    notFoundLead: "目录里没有对应的模块、方案、案例或文章。",
    backHome: "返回首页",
    studio: "内容管理",
    searchTitle: "搜索",
    searchLead: "在本站页面和内容中查找。",
    searchEmpty: "请输入关键词。下面列出本站页面，也可以直接进入。",
    searchBrowse: "本站页面",
    searchNone: "没有找到匹配的页面或内容。",
    searchResults: "条结果",
    kindPage: "页面",
    kindProduct: "产品模块",
    kindSolution: "行业方案",
    kindCase: "客户案例",
    kindInsight: "资讯",
    formWebsite: "网站",
    formCompany: "工厂或公司",
    formContact: "联系人称呼",
    formPhone: "电话",
    formEmail: "邮箱",
    formIndustry: "行业",
    formChoose: "请选择",
    formMessage: "产线与希望演示的内容",
    formSubmit: "提交预约",
    formPending: "提交中…",
    formFail: "提交未成功，请稍后重试。",
    formOk: "已收到预约。站点负责人可在内容管理中查看。",
    formNetwork: "网络异常，请稍后重试。",
    formBadRequest: "请求格式不正确。",
    formRequired: "请填写工厂名称、联系人称呼和电话。",
    formRateLimit: "提交过于频繁，请稍后再试。",
    formChallenge: "请完成计算题后再提交。",
    formChallengeLabel: "计算题",
    formEmailInvalid: "邮箱格式不正确。",
    formMessageSubmit: "提交留言",
    formMessageOk: "已收到留言。站点负责人可在内容管理中查看。",
    formDownloadSubmit: "提交并下载资料",
    formDownloadOk: "资料已开始下载。",
    contactMessage: "留言",
    contactDownload: "下载资料",
    footerProducts: "产品模块",
    footerSolutions: "行业方案",
    footerSite: "站点",
    footerContact: "联系",
    capabilityTitle: "执行能力",
    capabilityNote: "用现场能力说明系统做什么，不填写未经核定的经营数字。",
    heroEntries: "产品入口",
    heroPrev: "上一张",
    heroNext: "下一张",
    heroSlide: "首屏影像",
    industries: ["SMT贴片", "移动电源", "物流", "电子组装", "机加与模具", "离散装配", "装备制造", "批次型制造", "芯片分选与测试", "其他"],
  },
  en: {
    skip: "Skip to content",
    menuOpen: "Menu",
    menuClose: "Close",
    navLabel: "Main navigation",
    search: "Search",
    searchPlaceholder: "Search",
    searchSubmit: "Search",
    submenu: "Submenu",
    langZh: "中文",
    langEn: "English",
    langLabel: "Language",
    sampleImage: "Sample image",
    workOrders: "Sample shop-floor orders",
    scenes: "Core shop-floor scenes",
    scenesNote: "Every module reads and writes the same work order",
    enterModule: "Open module",
    architecture: "Operating structure",
    architectureNote: "The work order connects planning, the floor, and review",
    arch1Title: "Plans reach the floor",
    arch1Body: "Orders and plans become work orders that can start. Changes stay on the same record.",
    arch2Title: "Operations follow the pace",
    arch2Body: "Teams start, report, stop, and restart the line. Output and progress share one source.",
    arch3Title: "Materials and quality travel together",
    arch3Body: "Lots, inspections, and reject handling move with the work order, not as later notes.",
    arch4Title: "Exceptions return to management",
    arch4Body: "Shortages, downtime, and overtime enter one list. Board figures match the reports.",
    value: "What it changes",
    valueNote: "Let the floor finish the shift actions first",
    solutions: "Industry solutions",
    solutionsNote: "Choose the entry that matches the line pace",
    cases: "Customer cases",
    casesNote: "Explain delivery through shop-floor problems",
    sampleCase: "Sample case",
    challenge: "Shop-floor problem",
    work: "Delivery actions",
    readSampleCase: "Read this sample case",
    readCase: "Read case",
    insights: "Insights",
    insightsNote: "Judgments that come up before and after implementation",
    products: "Product modules",
    productsNote: "Production, warehousing, equipment, work instructions, and data collection",
    enterSystem: "View system",
    systemIntro: "System overview",
    systemModules: "Modules",
    systemModulesNote: "Modules share the same order and lot data and can go live in stages",
    otherModules: "Other modules in this system",
    bookThisSystem: "Book a demo of this system",
    viewSolution: "View solution",
    readFull: "Read full article",
    deliveryCheck: "Delivery check · sample",
    industryEntry: "Industry entry · sample",
    articleIndex: "Article index · sample",
    contactSample: "Contact · sample",
    moduleKicker: "Product module",
    moduleCaps: "Module capabilities",
    pageContents: "On this page",
    moduleIntro: "Module notes",
    capability: "Capabilities",
    shopResult: "Shop-floor result",
    bookDemo: "Book a demo",
    bookThisModule: "Book a demo of this module",
    solutionKicker: "Industry solution · sample",
    solutionKickerPlain: "Industry solution",
    flowStep: "Step",
    flowRepair: "Repair",
    flowReturn: "Return to",
    flowReturnBack: "Returns to an earlier step",
    flowReturnSame: "Returns to the same step",
    flowCount: "{n} steps",
    flowStage: "Stage {n}",
    alignFirst: "Align these first",
    solutionBody: "Solution notes",
    commonPains: "Common shop-floor problems",
    caseInfo: "Case details · sample",
    caseProblem: "The problem at the time",
    caseResult: "Result notes",
    caseAside: "Case details",
    sampleNarrative: "Sample narrative, not a real customer",
    sampleArticle: "Sample article",
    articleInfo: "Article details",
    aboutPlate: "Company details · sample site",
    legalName: "Legal name",
    aboutTitle: "About",
    notFoundTitle: "This page is not here",
    notFoundLead: "No module, solution, case, or article matches this address.",
    backHome: "Back to home",
    studio: "Content management",
    searchTitle: "Search",
    searchLead: "Find pages and content on this site.",
    searchEmpty: "Enter a keyword. The pages below are also open to browse.",
    searchBrowse: "Pages on this site",
    searchNone: "No matching page or content.",
    searchResults: "results",
    kindPage: "Page",
    kindProduct: "Product module",
    kindSolution: "Industry solution",
    kindCase: "Customer case",
    kindInsight: "Insight",
    formWebsite: "Website",
    formCompany: "Factory or company",
    formContact: "Contact name",
    formPhone: "Phone",
    formEmail: "Email",
    formIndustry: "Industry",
    formChoose: "Please choose",
    formMessage: "Line and what you want to see in the demo",
    formSubmit: "Submit request",
    formPending: "Submitting…",
    formFail: "The request was not sent. Please try again.",
    formOk: "Request received. The site owner can review it in content management.",
    formNetwork: "Network error. Please try again.",
    formBadRequest: "The request format is invalid.",
    formRequired: "Please fill in the factory name, contact name, and phone.",
    formRateLimit: "Too many submissions. Please try again later.",
    formChallenge: "Please complete the calculation before submitting.",
    formChallengeLabel: "Calculation",
    formEmailInvalid: "The email format is invalid.",
    formMessageSubmit: "Send message",
    formMessageOk: "Message received. The site owner can review it in content management.",
    formDownloadSubmit: "Submit and download",
    formDownloadOk: "The download has started.",
    contactMessage: "Message",
    contactDownload: "Download materials",
    footerProducts: "Products",
    footerSolutions: "Solutions",
    footerSite: "Site",
    footerContact: "Contact",
    capabilityTitle: "Execution capability",
    capabilityNote: "These labels describe what the system does. Unconfirmed operating figures are not shown.",
    heroEntries: "Product entries",
    heroPrev: "Previous image",
    heroNext: "Next image",
    heroSlide: "Hero image",
    industries: ["SMT placement", "Power banks", "Warehouse logistics", "Electronics assembly", "Machining and tooling", "Discrete assembly", "Equipment manufacturing", "Batch manufacturing", "Chip sorting and test", "Other"],
  },
} as const;

export type UiCopy = (typeof ui)[Locale];

export function getUi(locale: Locale): UiCopy {
  return ui[locale];
}

function slugOf(value: unknown): string | null {
  if (value && typeof value === "object" && "slug" in value && typeof (value as { slug: unknown }).slug === "string") {
    return (value as { slug: string }).slug;
  }
  return null;
}

function localizeNode(current: unknown, zh: unknown, en: unknown): unknown {
  if (typeof current === "string") {
    return typeof zh === "string" && typeof en === "string" && current === zh ? en : current;
  }
  if (Array.isArray(current)) {
    const zhArr = Array.isArray(zh) ? zh : [];
    const enArr = Array.isArray(en) ? en : [];
    return current.map((item, index) => {
      const slug = slugOf(item);
      if (slug) {
        const zhItem = zhArr.find((entry) => slugOf(entry) === slug);
        const enItem = enArr.find((entry) => slugOf(entry) === slug);
        return localizeNode(item, zhItem, enItem);
      }
      return localizeNode(item, zhArr[index], enArr[index]);
    });
  }
  if (current && typeof current === "object") {
    const zhObj = zh && typeof zh === "object" ? (zh as Record<string, unknown>) : {};
    const enObj = en && typeof en === "object" ? (en as Record<string, unknown>) : {};
    const next: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(current)) {
      next[key] = localizeNode(value, zhObj[key], enObj[key]);
    }
    return next;
  }
  return current;
}

export function localizeCatalog(catalog: Catalog, locale: Locale): Catalog {
  return locale === "en" ? catalog : catalog;
}

export type SearchHit = {
  href: string;
  title: string;
  summary: string;
  kind: string;
};

function haystack(parts: Array<string | undefined>) {
  return parts.filter(Boolean).join("\n").toLowerCase();
}

function matches(query: string, parts: Array<string | undefined>) {
  return haystack(parts).includes(query);
}

export function searchCatalog(catalog: Catalog, locale: Locale, query: string, source: Catalog = catalog): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const copy = getUi(locale);
  const hits: SearchHit[] = [];
  const pages = [
    { href: "/", shown: catalog.home, raw: source.home },
    { href: "/products", shown: catalog.productsIntro, raw: source.productsIntro },
    { href: "/solutions", shown: catalog.solutionsIntro, raw: source.solutionsIntro },
    { href: "/cases", shown: catalog.casesIntro, raw: source.casesIntro },
    { href: "/insights", shown: catalog.insightsIntro, raw: source.insightsIntro },
    { href: "/about", shown: { headline: catalog.about.headline, lead: catalog.about.lead }, raw: { headline: source.about.headline, lead: source.about.lead } },
    { href: "/contact", shown: catalog.contactPage, raw: source.contactPage },
  ];
  for (const page of pages) {
    if (matches(q, [page.shown.headline, page.shown.lead, page.raw.headline, page.raw.lead])) {
      hits.push({ href: page.href, title: page.shown.headline, summary: page.shown.lead, kind: copy.kindPage });
    }
  }
  const productText = (item: Product) => {
    const raw = source.products.find((entry) => entry.slug === item.slug) ?? item;
    return [item, raw].flatMap((entry) => [entry.name, entry.summary, entry.body, ...entry.capabilities, ...entry.outcomes]);
  };
  for (const { system, modules, merged } of productTree(catalog.products)) {
    if (matches(q, [system, ...merged].flatMap(productText))) {
      hits.push({ href: `/products/${system.slug}`, title: system.name, summary: system.summary, kind: copy.kindProduct });
    }
    for (const item of modules) {
      if (matches(q, productText(item))) {
        hits.push({
          href: `/products/${item.slug}`,
          title: item.name,
          summary: item.summary,
          kind: `${splitSystemName(system.name).short} · ${copy.systemModules}`,
        });
      }
    }
  }
  for (const item of catalog.solutions) {
    const raw = source.solutions.find((entry) => entry.slug === item.slug) ?? item;
    const extra = solutionExtras(item.slug, locale);
    const extras = extra
      ? [extra.badge, ...extra.flows.flatMap((flow) => [flow.title, ...flow.stages.flatMap((stage) => stage.steps.map((step) => step.name))])]
      : [];
    if (matches(q, [item.name, item.summary, item.body, raw.name, raw.summary, raw.body, ...item.pains, ...raw.pains, ...item.approach, ...raw.approach, ...extras])) {
      hits.push({ href: `/solutions/${item.slug}`, title: item.name, summary: item.summary, kind: copy.kindSolution });
    }
  }
  for (const item of catalog.cases) {
    const raw = source.cases.find((entry) => entry.slug === item.slug) ?? item;
    if (matches(q, [item.title, item.summary, item.challenge, item.work, item.result, item.industry, raw.title, raw.summary, raw.challenge, raw.work, raw.result, raw.industry])) {
      hits.push({ href: `/cases/${item.slug}`, title: item.title, summary: item.summary, kind: copy.kindCase });
    }
  }
  for (const item of catalog.insights) {
    const raw = source.insights.find((entry) => entry.slug === item.slug) ?? item;
    if (matches(q, [item.title, item.summary, item.body, item.category, raw.title, raw.summary, raw.body, raw.category])) {
      hits.push({ href: `/insights/${item.slug}`, title: item.title, summary: item.summary, kind: copy.kindInsight });
    }
  }
  return hits;
}
