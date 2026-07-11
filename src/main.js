import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CalendarRange,
  Check,
  Clock3,
  Coffee,
  Gift,
  Image,
  Layers3,
  LockKeyhole,
  Map as MapIcon,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  MoveUpRight,
  Navigation,
  Package,
  Phone,
  Plus,
  QrCode,
  Quote,
  Route,
  ShieldCheck,
  Store,
  UserRound,
  Users,
  X,
  createIcons,
} from "lucide";

const iconSet = {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CalendarRange,
  Check,
  Clock3,
  Coffee,
  Gift,
  Image,
  Layers3,
  LockKeyhole,
  Map: MapIcon,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  MoveUpRight,
  Navigation,
  Package,
  Phone,
  Plus,
  QrCode,
  Quote,
  Route,
  ShieldCheck,
  Store,
  UserRound,
  Users,
  X,
};

const renderIcons = (root = document) => {
  createIcons({ icons: iconSet, attrs: { "stroke-width": 1.6 }, root });
};

renderIcons();

const body = document.body;
const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const toast = document.querySelector("[data-toast]");
let toastTimer;

const showToast = (message) => {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
};

const closeMenu = () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "打开导航菜单");
  menu.classList.remove("is-open");
  body.classList.remove("menu-open");
};

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "打开导航菜单" : "关闭导航菜单");
  menu.classList.toggle("is-open", !isOpen);
  body.classList.toggle("menu-open", !isOpen);
});

menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

window.addEventListener(
  "scroll",
  () => header.classList.toggle("is-scrolled", window.scrollY > 24),
  { passive: true },
);

window.addEventListener("resize", () => {
  if (window.innerWidth > 960) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    closeMenu();
    menuToggle.focus();
  }
});

const sceneContent = {
  daily: {
    number: "SCENE 01",
    title: "一款能陪伴每天的茶",
    description: "适合经常冲泡、重视顺口与性价比。重点看耐泡度、冲泡容错和长期喝起来是否舒服。",
    tags: ["清爽不闷", "容易冲泡", "日常复购"],
    link: "看日常茶",
    placeholder: "日常饮茶场景图",
    caption: "清晨、书桌或家中茶席，呈现真实使用感",
    aria: "场景图占位：居家日常饮茶场景，比例四比五",
  },
  gift: {
    number: "SCENE 02",
    title: "送得体面，也说得明白",
    description: "按对象、场合和预算选择。包装需要体面，茶品的产地、年份与冲泡方式也应让收礼的人看得懂。",
    tags: ["礼盒实拍", "预算匹配", "信息说明卡"],
    link: "去选茶礼",
    placeholder: "礼赠使用场景图",
    caption: "节日往来、长辈赠礼或朋友相聚的真实场景",
    aria: "场景图占位：黑茶礼赠使用场景，比例四比五",
  },
  starter: {
    number: "SCENE 03",
    title: "第一泡，不需要背术语",
    description: "从小规格、易冲泡、风味清晰的茶开始。先认识香气和汤感，再逐步比较工艺与年份。",
    tags: ["小规格", "风味清晰", "冲泡建议"],
    link: "从第一泡开始",
    placeholder: "年轻人冲泡场景图",
    caption: "轻松、现代的桌面冲泡，不做刻意古装化表达",
    aria: "场景图占位：年轻消费者轻松冲泡黑茶，比例四比五",
  },
  tasting: {
    number: "SCENE 04",
    title: "把年份与仓储放进茶汤里比较",
    description: "为资深茶客准备对比品鉴。围绕真实批次，比较香气、汤感、回味与不同泡次的变化。",
    tags: ["批次茶档", "对比品饮", "仓储说明"],
    link: "预约对比品鉴",
    placeholder: "资深茶客品鉴场景图",
    caption: "多款茶汤并置、批次记录与真实品饮过程",
    aria: "场景图占位：资深茶客对比品鉴黑茶，比例四比五",
  },
};

const scenePanel = {
  number: document.querySelector("[data-scene-number]"),
  title: document.querySelector("[data-scene-title]"),
  description: document.querySelector("[data-scene-description]"),
  tags: document.querySelector("[data-scene-tags]"),
  link: document.querySelector("[data-scene-link]"),
  placeholder: document.querySelector("[data-scene-placeholder]"),
  caption: document.querySelector("[data-scene-caption]"),
  media: document.querySelector("[data-scene-media]"),
};

const activateScene = (button) => {
  const content = sceneContent[button.dataset.scene];
  document.querySelectorAll("[data-scene]").forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  scenePanel.number.textContent = content.number;
  scenePanel.title.textContent = content.title;
  scenePanel.description.textContent = content.description;
  scenePanel.tags.innerHTML = content.tags.map((tag) => `<span>${tag}</span>`).join("");
  scenePanel.link.childNodes[0].textContent = `${content.link} `;
  scenePanel.placeholder.textContent = content.placeholder;
  scenePanel.caption.textContent = content.caption;
  scenePanel.media.setAttribute("aria-label", content.aria);
  document.querySelector("#scene-panel").setAttribute("aria-labelledby", button.id);
};

const setupRovingTabs = (selector, activate) => {
  const tabs = [...document.querySelectorAll(selector)];
  tabs.forEach((tab, index) => {
    tab.tabIndex = tab.classList.contains("is-active") ? 0 : -1;
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      activate(tabs[nextIndex]);
      tabs[nextIndex].focus();
    });
  });
};

setupRovingTabs("[data-scene]", activateScene);

const evidenceContent = {
  origin: {
    step: "第一步 · ORIGIN",
    title: "来处，是一款茶的第一条信息。",
    description: "标注真实产区、原料类别与可公开的来源信息。不同产品与批次单独说明，不用一个品牌故事代替全部茶品依据。",
    facts: ["产区信息", "原料类别", "批次对应"],
    placeholder: "产地场景图",
    caption: "真实产区、原料与环境，不使用无关茶山图库",
    ratio: "ORIGIN · 3:2",
    aria: "产地场景图占位：真实产区、原料与环境，比例三比二",
  },
  date: {
    step: "第二步 · DATE & BATCH",
    title: "年份要拆开说，才有意义。",
    description: "生产日期、原料年份与陈化时间分别标注；涉及批次差异时，也需要对应到具体产品，而不是只用一个醒目的年份数字。",
    facts: ["生产日期", "原料年份", "批次编号"],
    placeholder: "批次资料图",
    caption: "包装标签、生产信息与可公开的批次记录",
    ratio: "BATCH RECORD · 3:2",
    aria: "批次资料图占位：包装标签、生产日期与批次记录，比例三比二",
  },
  craft: {
    step: "第三步 · CRAFT",
    title: "工艺不是名词堆砌，而是味道的原因。",
    description: "只讲与这款茶真实相关的关键工序，并解释它们如何影响香气、汤感与后续转化，让新客也能建立理解。",
    facts: ["关键工序", "工艺作用", "产品对应"],
    placeholder: "工艺流程图",
    caption: "原料、制茶与关键工序的真实记录或清晰示意",
    ratio: "PROCESS · 16:9",
    aria: "工艺流程图占位：黑茶制作关键工序，比例十六比九",
  },
  storage: {
    step: "第四步 · STORAGE",
    title: "怎样存，决定时间如何发生。",
    description: "说明可公开的仓储地点、环境与管理方式。对于无法核验的历史信息保持克制，不用模糊的“干仓”“珍藏”替代证据。",
    facts: ["仓储地点", "环境说明", "管理记录"],
    placeholder: "仓储场景图",
    caption: "真实仓储空间、环境记录与茶品存放状态",
    ratio: "STORAGE · 3:2",
    aria: "仓储场景图占位：真实仓储空间与茶品存放状态，比例三比二",
  },
  taste: {
    step: "第五步 · TASTE",
    title: "最后，让信息落进一杯茶汤。",
    description: "用干香、汤感、回味和不同泡次变化描述真实品饮结果，同时给出明确的投茶量、水温与出汤建议。",
    facts: ["香气描述", "汤感与回味", "冲泡参数"],
    placeholder: "茶汤细节图",
    caption: "不同泡次的真实汤色、叶底与品饮记录",
    ratio: "TASTE · 3:2",
    aria: "茶汤细节图占位：不同泡次的真实汤色与叶底，比例三比二",
  },
};

const evidencePanel = {
  step: document.querySelector("[data-evidence-step]"),
  title: document.querySelector("[data-evidence-title]"),
  description: document.querySelector("[data-evidence-description]"),
  facts: document.querySelector("[data-evidence-facts]"),
  placeholder: document.querySelector("[data-evidence-placeholder]"),
  caption: document.querySelector("[data-evidence-caption]"),
  ratio: document.querySelector("[data-evidence-ratio]"),
  media: document.querySelector("[data-evidence-media]"),
};

const activateEvidence = (button) => {
  const content = evidenceContent[button.dataset.evidence];
  document.querySelectorAll("[data-evidence]").forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  evidencePanel.step.textContent = content.step;
  evidencePanel.title.textContent = content.title;
  evidencePanel.description.textContent = content.description;
  evidencePanel.facts.innerHTML = content.facts
    .map((fact) => `<span><i data-lucide="check" aria-hidden="true"></i>${fact}</span>`)
    .join("");
  evidencePanel.placeholder.textContent = content.placeholder;
  evidencePanel.caption.textContent = content.caption;
  evidencePanel.ratio.textContent = content.ratio;
  evidencePanel.media.setAttribute("aria-label", content.aria);
  document.querySelector("#evidence-panel").setAttribute("aria-labelledby", button.id);
  renderIcons(evidencePanel.facts);
};

setupRovingTabs("[data-evidence]", activateEvidence);

const budgetContent = {
  300: {
    kicker: "入门茶礼",
    title: "克制包装，信息完整",
    description: "建议选择一至两款风味清晰、易冲泡的茶品，搭配茶品说明卡。实际产品与价格待门店确认。",
    list: ["礼盒实拍确认", "茶品与冲泡说明卡", "配送范围待确认"],
  },
  600: {
    kicker: "重点往来",
    title: "兼顾茶品表达与礼赠分量",
    description: "可选择更具年份或工艺特点的代表茶，重点呈现包装细节、茶品依据与收礼后的冲泡体验。",
    list: ["按对象推荐", "包装与内含实拍", "贺卡服务待确认"],
  },
  premium: {
    kicker: "高阶茶礼",
    title: "先确认茶，再决定包装",
    description: "高预算不应只增加包装体积。建议先确认茶品、年份依据与适饮对象，再组合更完整的交付方式。",
    list: ["重点茶品茶档", "一对一选茶", "专属交付方式待确认"],
  },
  business: {
    kicker: "企业批量",
    title: "从人数、预算与交期倒推方案",
    description: "需要进一步确认数量、单份预算、送达时间、发票与定制范围，页面将承接需求并由门店人工报价。",
    list: ["批量阶梯报价", "企业信息定制范围", "发票与交期确认"],
  },
};

const budgetPanel = {
  kicker: document.querySelector("[data-budget-kicker]"),
  title: document.querySelector("[data-budget-title]"),
  description: document.querySelector("[data-budget-description]"),
  list: document.querySelector("[data-budget-list]"),
};

document.querySelectorAll("[data-budget]").forEach((button) => {
  button.addEventListener("click", () => {
    const content = budgetContent[button.dataset.budget];
    document.querySelectorAll("[data-budget]").forEach((option) => {
      option.classList.toggle("is-active", option === button);
      option.setAttribute("aria-pressed", String(option === button));
    });
    budgetPanel.kicker.textContent = content.kicker;
    budgetPanel.title.textContent = content.title;
    budgetPanel.description.textContent = content.description;
    budgetPanel.list.innerHTML = content.list
      .map((item) => `<li><i data-lucide="check" aria-hidden="true"></i>${item}</li>`)
      .join("");
    renderIcons(budgetPanel.list);
  });
});

const dialogs = [...document.querySelectorAll("dialog")];
const wechatDialog = document.querySelector("[data-wechat-dialog]");
const productDialog = document.querySelector("[data-product-dialog]");
let dialogTrigger = null;

const updateDialogState = () => {
  body.classList.toggle("modal-open", dialogs.some((dialog) => dialog.open));
};

const openDialog = (dialog, trigger) => {
  dialogTrigger = trigger || document.activeElement;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  updateDialogState();
};

const closeDialog = (dialog, restoreFocus = true) => {
  if (!dialog.open) return;
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
  updateDialogState();
  if (restoreFocus && dialogTrigger instanceof HTMLElement) dialogTrigger.focus();
};

document.querySelectorAll("[data-wechat-open]").forEach((button) => {
  button.addEventListener("click", () => {
    if (productDialog.open) closeDialog(productDialog, false);
    openDialog(wechatDialog, button);
  });
});

document.querySelectorAll("[data-product-open]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("[data-dialog-product-name]").textContent = button.dataset.product;
    openDialog(productDialog, button);
  });
});

document.querySelectorAll("[data-dialog-close]").forEach((button) => {
  button.addEventListener("click", () => closeDialog(button.closest("dialog")));
});

dialogs.forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });
  dialog.addEventListener("close", updateDialogState);
  dialog.addEventListener("cancel", updateDialogState);
});

const bookingForm = document.querySelector("[data-booking-form]");
const submitButton = document.querySelector("[data-submit-button]");
const formStatus = document.querySelector("[data-form-status]");
const dateInput = bookingForm.querySelector('input[type="date"]');
dateInput.min = new Date().toISOString().split("T")[0];

bookingForm.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const requiredFields = [...bookingForm.querySelectorAll("[required]")];
  const phone = bookingForm.elements.phone;
  const phoneDigits = phone.value.replace(/\D/g, "");
  phone.setCustomValidity(phoneDigits.length >= 7 ? "" : "请输入有效的联系电话");

  requiredFields.forEach((field) => {
    const invalid = !field.checkValidity();
    field.classList.toggle("is-invalid", invalid);
    if (invalid) field.setAttribute("aria-invalid", "true");
  });

  const firstInvalid = requiredFields.find((field) => !field.checkValidity());
  if (firstInvalid) {
    formStatus.textContent = "请先完成称呼、联系电话和到店日期。";
    formStatus.className = "form-status is-error";
    firstInvalid.focus();
    return;
  }

  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "正在记录…";
  formStatus.textContent = "";

  window.setTimeout(() => {
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "提交预约";
    formStatus.textContent = "结构演示：预约信息已通过前端校验。接入后台后，将在这里显示门店确认结果。";
    formStatus.className = "form-status is-success";
    showToast("预约结构演示完成：当前尚未连接真实后台。");
  }, 650);
});

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const messages = {
      navigate: "地图与真实门店地址待补充，正式上线后将唤起导航应用。",
      phone: "门店电话号码待补充，正式上线后将使用 tel: 直接拨号。",
      content: "内容详情页尚未搭建，本轮先展示完整首页骨架。",
      "evidence-detail": "完整茶档需要真实产品、批次与仓储资料后接入。",
    };
    if (messages[action]) showToast(messages[action]);
  });
});

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8%", threshold: 0.08 },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
}

const navLinks = [...document.querySelectorAll(".site-nav a")];
const navTargets = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        const current = link.getAttribute("href") === `#${visible.target.id}`;
        link.classList.toggle("is-current", current);
        if (current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-25% 0px -60%", threshold: [0.05, 0.25] },
  );
  navTargets.forEach((section) => sectionObserver.observe(section));
}

document.querySelector("[data-current-year]").textContent = new Date().getFullYear();
