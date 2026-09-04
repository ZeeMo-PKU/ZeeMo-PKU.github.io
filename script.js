const translations = {
  en: {
    brand: "Jiarong Xu",
    navHome: "Home",
    navProjects: "Projects",
    navEducation: "Education",
    navContact: "Contact",
    navResume: "Resume",
    themeDark: "Dark",
    themeLight: "Light",
    name: "Jiarong Xu",
    cnName: "贾镕旭 · ZeeMo",
    role: "Integrated Circuits Undergraduate",
    affiliation: "Peking University",
    resumeButton: "Resume",
    eyebrow: "EDA · Compiler Infrastructure · LLM for RTL · Computer Architecture",
    headline: "Building practical compiler and AI workflows for hardware design.",
    bio1: "I am an undergraduate at Peking University, majoring in Integrated Circuits in the Electronics and Information Experimental Class (Xin Class) and pursuing a dual degree in Economics.",
    bio2: "My current work centers on MyGO, a research compiler that lowers a synthesizable subset of Go through Go SSA, a custom IR, and MLIR/CIRCT to SystemVerilog. I am also exploring LLM-assisted RTL generation, verification, and debugging.",
    interestsTitle: "Research & Engineering Interests",
    interest1: "EDA and compiler infrastructure for hardware generation",
    interest2: "LLM-assisted RTL generation, verification, and debugging",
    interest3: "Digital design, computer architecture, and processing-in-memory",
    statusSeekingLabel: "Open To",
    statusSeeking: "Research and internship opportunities in EDA, hardware compilers, LLM for RTL, and computer architecture.",
    statusFocusLabel: "Current Focus",
    statusFocus: "Improving MyGO, evaluating it on CVDP, and documenting compiler, input-generation, and benchmark-contract issues separately.",
    highlightsTitle: "Highlights",
    highlight1: "Contributed the latest MyGO compiler snapshot and evaluated a 78-case CVDP replay with stage-by-stage failure triage.",
    highlight2: "Studying Integrated Circuits in PKU's Electronics and Information Experimental Class (Xin Class), alongside a dual degree in Economics.",
    awardDate: "Awards",
    highlight3: "Peking University Merit Student, top 10% academic ranking, and provincial second prize in an Olympiad mathematics competition.",
    projectsTitle: "Selected Projects",
    projectMygo: "A research compiler that lowers a synthesizable subset of Go through Go SSA, a custom IR, and MLIR/CIRCT to SystemVerilog.",
    projectMygoPoint1: "Implemented and evaluated output-port normalization and an initial path for module-parameter propagation.",
    projectMygoPoint2: "Ran and triaged a 78-case CVDP replay; the latest compiler snapshot is under review in upstream PR #23.",
    projectFiberforge: "An explainable AI workflow for PAN-based carbon-fiber process recommendations and microscopy evidence analysis.",
    projectSimulator: "A configurable performance-modeling project for exploring matrix-compute architecture, dataflow, and memory behavior.",
    projectDrone: "A Jetson-based drone application integrating an onboard SDK with AI-assisted visual perception.",
    projectLogbook: "A public, date-based record of verified research progress, experiments, problem analysis, and open questions.",
    educationTitle: "Education",
    eduPku: "Peking University",
    eduMajor: "B.S. candidate in Integrated Circuits, Electronics and Information Experimental Class (Xin Class); dual degree candidate in Economics. Expected graduation: 2028.",
    skillsTitle: "Skills",
    skillsText: "Go, Python, C++, SystemVerilog, MLIR/CIRCT, cocotb, Verilator, Icarus Verilog, Git, Linux, and LaTeX.",
    experienceTitle: "Experience",
    exp1Title: "MyGO Research Compiler",
    exp1Text: "Working across frontend restrictions, IR construction and lowering, MLIR/CIRCT emission, SystemVerilog generation, and benchmark-driven debugging. The latest compiler snapshot is currently under upstream review.",
    exp2Title: "Architecture Modeling Practice",
    exp2Text: "Built a configurable simulator for matrix-compute architecture exploration, focusing on performance modeling, dataflow, and memory-system behavior.",
    exp3Title: "IC Device and Process Research Practice",
    exp3Text: "Participated in undergraduate research practice related to IC device design and fabrication processes at Peking University.",
    contactTitle: "Contact",
    resumeLabel: "Resume:",
    downloadResume: "Download PDF",
    footer: "© 2026 Jiarong Xu. Bilingual academic homepage."
  },
  zh: {
    brand: "贾镕旭",
    navHome: "首页",
    navProjects: "项目",
    navEducation: "教育",
    navContact: "联系",
    navResume: "简历",
    themeDark: "暗色",
    themeLight: "亮色",
    name: "贾镕旭",
    cnName: "Jiarong Xu · ZeeMo",
    role: "集成电路专业本科生",
    affiliation: "北京大学",
    resumeButton: "简历",
    eyebrow: "EDA · 编译器基础设施 · LLM for RTL · 计算机体系结构",
    headline: "为硬件设计构建实用的编译器与 AI 工作流。",
    bio1: "我就读于北京大学集成电路专业，是电子信息实验班（信班）学生，同时修读经济学双学位。",
    bio2: "我目前主要参与 MyGO 研究型编译器：把可综合的 Go 子集依次降低为 Go SSA、自定义 IR 和 MLIR/CIRCT，并生成 SystemVerilog。我也在探索大模型辅助 RTL 生成、验证与调试。",
    interestsTitle: "研究与工程兴趣",
    interest1: "面向硬件生成的 EDA 与编译器基础设施",
    interest2: "大模型辅助 RTL 生成、验证与调试",
    interest3: "数字电路、计算机体系结构与存算一体",
    statusSeekingLabel: "关注机会",
    statusSeeking: "EDA、硬件编译器、LLM for RTL 与计算机体系结构方向的科研和实习机会。",
    statusFocusLabel: "当前重点",
    statusFocus: "改进 MyGO，在 CVDP 上开展评测，并区分记录编译器、输入生成与题库契约问题。",
    highlightsTitle: "亮点",
    highlight1: "贡献最新版 MyGO 编译器快照，并对 78 个 CVDP case 进行全流程测试和分阶段问题归因。",
    highlight2: "北京大学集成电路专业、电子信息实验班（信班）本科在读，同时修读经济学双学位。",
    awardDate: "荣誉",
    highlight3: "曾获北京大学三好学生、学业排名前 10%、奥林匹克数学竞赛省级二等奖。",
    projectsTitle: "代表项目",
    projectMygo: "一个研究型编译器，将可综合的 Go 子集经 Go SSA、自定义 IR 和 MLIR/CIRCT 降低为 SystemVerilog。",
    projectMygoPoint1: "实现并评测输出端口规范化与初步的模块参数传递路径。",
    projectMygoPoint2: "完成 78 个 CVDP case 的全量回放与问题归因；最新版编译器快照正在上游 PR #23 中评审。",
    projectFiberforge: "面向 PAN 基碳纤维工艺推荐与显微图像证据分析的可解释 AI 工作流。",
    projectSimulator: "用于探索矩阵计算架构、数据流和存储行为的可配置性能建模项目。",
    projectDrone: "基于 Jetson 的无人机应用，结合机载 SDK 与 AI 视觉感知。",
    projectLogbook: "按日期公开记录已核实的科研进展、实验结果、问题分析和未解决事项。",
    educationTitle: "教育经历",
    eduPku: "北京大学",
    eduMajor: "集成电路专业本科，电子信息实验班（信班）；经济学双学位。预计 2028 年毕业。",
    skillsTitle: "技能",
    skillsText: "Go、Python、C++、SystemVerilog、MLIR/CIRCT、cocotb、Verilator、Icarus Verilog、Git、Linux 与 LaTeX。",
    experienceTitle: "研究与实践",
    exp1Title: "MyGO 研究型编译器",
    exp1Text: "参与前端子集约束、IR 构建与降低、MLIR/CIRCT 生成、SystemVerilog 后端和 benchmark 驱动的调试。最新版编译器快照目前正在上游评审。",
    exp2Title: "体系结构建模实践",
    exp2Text: "构建用于矩阵计算架构探索的可配置仿真器，关注性能建模、数据流与存储系统行为。",
    exp3Title: "IC 器件工艺科研实践",
    exp3Text: "参与北京大学 IC 器件设计与工艺实现相关本科科研实践。",
    contactTitle: "联系方式",
    resumeLabel: "简历：",
    downloadResume: "下载 PDF",
    footer: "© 2026 贾镕旭。中英双语学术主页。"
  }
};

const html = document.documentElement;
const button = document.getElementById("lang-toggle");
const themeButton = document.getElementById("theme-toggle");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("nav-links");

function applyLanguage(lang) {
  const dictionary = translations[lang];
  html.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });
  button.textContent = lang === "en" ? "中文" : "EN";
  updateThemeButton();
  localStorage.setItem("site-language", lang);
}

function preferredTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  const resolved = theme === "dark" || theme === "light" ? theme : preferredTheme();
  html.dataset.theme = resolved;
  localStorage.setItem("site-theme", resolved);
  updateThemeButton();
}

function updateThemeButton() {
  if (!themeButton) return;
  const lang = html.lang.startsWith("zh") ? "zh" : "en";
  const current = html.dataset.theme || preferredTheme();
  themeButton.textContent = current === "dark"
    ? translations[lang].themeLight
    : translations[lang].themeDark;
  themeButton.setAttribute(
    "aria-label",
    current === "dark" ? "Switch to light mode" : "Switch to dark mode"
  );
}

button.addEventListener("click", () => {
  const next = html.lang.startsWith("zh") ? "en" : "zh";
  applyLanguage(next);
});

themeButton.addEventListener("click", () => {
  const next = html.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
});

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
const requestedTheme = new URLSearchParams(window.location.search).get("theme");
applyTheme(requestedTheme || localStorage.getItem("site-theme") || preferredTheme());
applyLanguage(requestedLanguage === "zh" ? "zh" : localStorage.getItem("site-language") || "en");
