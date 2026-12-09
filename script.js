// Демонстрационные тексты. Позже их можно будет заменить настоящими материалами.
const archiveSections = {
  "01": {
    title: "УСТАНОВЛЕННЫЙ ПОРЯДОК",
    documents: [
      { title: "Устав и правила", paragraphs: ["Настоящий документ определяет общий порядок, действующий на территории государства, а также основные правила взаимодействия между гражданами и административными учреждениями.", "Все положения настоящего раздела обязательны к ознакомлению. Дополнительные разъяснения публикуются уполномоченными ведомствами."] },
      { title: "Сведения о мире", paragraphs: ["К 1923 году общественный уклад приобрёл устойчивую форму. Государственные учреждения ведут учёт населения, регулируют деятельность организаций и обеспечивают исполнение установленных норм.", "Исторические сведения, географические особенности и общественные процессы собраны в настоящем справочном материале."] },
      { title: "Географический справочник", paragraphs: ["Справочник содержит краткие сведения о регионах, административных центрах, транспортных путях и значимых населённых пунктах.", "Информация предназначена для общего ознакомления и может дополняться по мере обновления архивных записей."] },
      { title: "Общие сведения о зверолюдском населении", paragraphs: ["В данном документе собраны общие сведения о правовом положении, общественном статусе и повседневной жизни зверолюдского населения.", "Материал объединён с разделом «Установленный порядок» и рассматривается как часть общего государственного справочника."] }
    ]
  },
  "02": {
    title: "ОБЩЕСТВЕННЫЕ ОРГАНИЗАЦИИ",
    documents: [
      { title: "Организация сопротивления", paragraphs: ["Организация действует вне официальной административной структуры. Её внутреннее устройство, цели и методы работы известны лишь ограниченному кругу лиц.", "Настоящая архивная запись содержит вводную справку. Подробные сведения доступны только при наличии соответствующего допуска."] },
      { title: "Общественные объединения", paragraphs: ["В этом разделе собраны сведения об официально зарегистрированных объединениях, их назначении и порядке взаимодействия с государственными учреждениями."] }
    ]
  },
  "03": {
    title: "УЧЁТ И РЕГИСТРАЦИЯ",
    documents: [
      { title: "Центральный реестр населения", paragraphs: ["Центральный реестр предназначен для систематизированного хранения сведений о зарегистрированных жителях.", "Каждая запись должна содержать необходимые идентификационные и административные данные. Изменения вносятся уполномоченными сотрудниками."] },
      { title: "Регистрационные заявления", paragraphs: ["Заявления принимаются в письменной форме и передаются на рассмотрение соответствующего учреждения.", "Неполные или некорректно заполненные документы могут быть возвращены заявителю для уточнения сведений."] },
      { title: "Установленные формы анкет", paragraphs: ["Анкеты используются для сбора сведений, необходимых для регистрации и ведения личных дел.", "Заполнять форму следует разборчиво, указывая только достоверную информацию."] }
    ]
  },
  "04": {
    title: "СПРАВОЧНЫЙ ОТДЕЛ",
    documents: [
      { title: "Перечень доступных ролей и известные личности", paragraphs: ["В данном перечне собраны сведения о доступных для участия ролях, а также краткие записи об известных личностях и значимых фигурах.", "Список может обновляться администрацией проекта по мере развития сюжета и появления новых материалов."] },
      { title: "Справочные материалы", paragraphs: ["Здесь размещаются дополнительные сведения, необходимые участникам для ориентации в мире проекта."] }
    ]
  },
  "05": {
    title: "АДМИНИСТРАТИВНОЕ УПРАВЛЕНИЕ",
    documents: [
      { title: "Сведения об администрации", paragraphs: ["Административное управление отвечает за организацию работы архива, рассмотрение обращений и поддержание установленного порядка.", "Вопросы, требующие официального решения, направляются ответственным представителям администрации."] },
      { title: "Порядок обращения", paragraphs: ["Обращения принимаются через предусмотренные проектом каналы связи. В сообщении необходимо кратко изложить суть вопроса и приложить относящиеся к нему материалы.", "Ответ предоставляется после рассмотрения обращения ответственным лицом."] }
    ]
  }
};

const stack = document.getElementById("folder-stack");
const layers = [...stack.querySelectorAll(".folder-layer")];
const homePage = document.getElementById("home-page");
const accountPage = document.getElementById("account-page");
let activeSection = null;
let activeDocumentButton = null;
let openShift = 0;

function showPage(page) {
  homePage.hidden = page !== homePage;
  accountPage.hidden = page !== accountPage;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function createParagraphs(container, paragraphs) {
  paragraphs.forEach((line) => {
    const p = document.createElement("p");
    p.textContent = line;
    container.appendChild(p);
  });
}

function closeInlineDocument(content) {
  const article = content.querySelector(".inline-document");
  if (article) article.remove();
  content.querySelectorAll(".document-link").forEach((button) => {
    button.classList.remove("selected");
    button.querySelector(".document-arrow").textContent = "＋";
  });
  activeDocumentButton = null;
}

function openInlineDocument(item, button, content) {
  if (activeDocumentButton === button) {
    closeInlineDocument(content);
    updateExpansion();
    return;
  }
  closeInlineDocument(content);
  activeDocumentButton = button;
  button.classList.add("selected");
  button.querySelector(".document-arrow").textContent = "−";

  const article = document.createElement("article");
  article.className = "inline-document";
  const top = document.createElement("div");
  top.className = "inline-document-top";
  const caption = document.createElement("span");
  caption.textContent = "АРХИВНЫЙ ДОКУМЕНТ";
  const close = document.createElement("button");
  close.type = "button";
  close.className = "inline-document-close";
  close.setAttribute("aria-label", "Свернуть текст документа");
  close.textContent = "×";
  close.addEventListener("click", () => {
    closeInlineDocument(content);
    updateExpansion();
  });
  top.append(caption, close);
  const title = document.createElement("h3");
  title.textContent = item.title;
  const text = document.createElement("div");
  text.className = "inline-document-text";
  createParagraphs(text, item.paragraphs);
  article.append(top, title, text);
  button.after(article);
  updateExpansion();
}

function buildFolder(layer, number) {
  const section = archiveSections[number];
  const content = layer.querySelector(".folder-content");
  content.replaceChildren();
  content.hidden = false;

  const header = document.createElement("header");
  header.className = "folder-content-head";
  const titleGroup = document.createElement("div");
  const kicker = document.createElement("p");
  kicker.className = "folder-content-kicker";
  kicker.textContent = `СОДЕРЖАНИЕ · РАЗДЕЛ ${number}`;
  const title = document.createElement("h2");
  title.className = "folder-content-title";
  title.textContent = section.title;
  titleGroup.append(kicker, title);
  const close = document.createElement("button");
  close.type = "button";
  close.className = "folder-close";
  close.textContent = "СВЕРНУТЬ ×";
  close.addEventListener("click", closeFolder);
  header.append(titleGroup, close);

  const documents = document.createElement("div");
  documents.className = "folder-documents";
  section.documents.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "document-link";
    const name = document.createElement("span");
    name.textContent = item.title;
    const arrow = document.createElement("span");
    arrow.className = "document-arrow";
    arrow.textContent = "＋";
    button.append(name, arrow);
    button.addEventListener("click", () => openInlineDocument(item, button, content));
    documents.appendChild(button);
  });
  content.append(header, documents);
}

function updateExpansion() {
  if (!activeSection) return;

  const layerIndex = Number(activeSection) - 1;
  const layer = layers[layerIndex];
  const content = layer.querySelector(".folder-content");
  const width = stack.getBoundingClientRect().width;
  const imageHeight = width * 1600 / 780;
  const folderOffset = parseFloat(getComputedStyle(stack).getPropertyValue("--folder-offset")) || 24;
  const safetyGap = Math.max(20, width * 0.04);

  // Считаем нижнюю границу текста внутри выбранной папки.
  const contentBottom = content.offsetTop + content.scrollHeight;

  // У следующей папки выступ расположен на своей высоте, а не на общей
  // координате для всех слоёв. Поэтому её подпись и край не накрывают текст.
  const tabPositions = [575, 648, 743, 834, 925].map(y => y / 1600);
  const nextTabTop = layerIndex < 4
    ? folderOffset * (layerIndex + 1) + imageHeight * tabPositions[layerIndex + 1]
    : imageHeight;
  const currentLayerTop = folderOffset * layerIndex;
  const contentBottomInStack = currentLayerTop + contentBottom;

  // Также оставляем место для текста ниже исходного края самой PNG.
  const neededForContent = contentBottom - imageHeight + safetyGap;
  const isLastFolder = layerIndex === layers.length - 1;

const neededForNextFolder = isLastFolder
  ? 0
  : contentBottomInStack + safetyGap - nextTabTop;

const minimumShift = isLastFolder ? 0 : width * 0.48;

openShift = Math.ceil(
  Math.max(minimumShift, neededForContent, neededForNextFolder, 0)
);
  stack.style.setProperty("--open-shift", `${openShift}px`);
}

function openFolder(number) {
  if (activeSection === number) {
    closeFolder();
    return;
  }
  layers.forEach((layer) => {
    layer.classList.remove("is-open");
    layer.querySelector(".folder-content").hidden = true;
    layer.querySelector(".folder-hitarea").setAttribute("aria-expanded", "false");
  });
  activeSection = number;
  stack.dataset.open = number;
  const selected = layers.find((layer) => layer.dataset.section === number);
  selected.classList.add("is-open");
  selected.querySelector(".folder-hitarea").setAttribute("aria-expanded", "true");
  buildFolder(selected, number);
  updateExpansion();
  requestAnimationFrame(() => {
    updateExpansion();
    const content = selected.querySelector(".folder-content");
    const y = content.getBoundingClientRect().top + window.scrollY - 18;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  });
}

function closeFolder() {
  layers.forEach((layer) => {
    layer.classList.remove("is-open");
    layer.querySelector(".folder-content").hidden = true;
    layer.querySelector(".folder-hitarea").setAttribute("aria-expanded", "false");
  });
  activeSection = null;
  activeDocumentButton = null;
  delete stack.dataset.open;
  openShift = 0;
  stack.style.setProperty("--open-shift", "0px");
}

// Проверяем прозрачность PNG: нажатие по прозрачной части верхней картинки
// должно достать до папки, которая действительно видна под ней.
const pixelLayers = layers.map((layer) => {
  const img = layer.querySelector(".folder-art");
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const item = { layer, img, canvas, ctx, ready: false };
  const prepare = () => {
    if (!img.naturalWidth || !img.naturalHeight) return;
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    item.ready = true;
  };
  if (img.complete) prepare();
  else img.addEventListener("load", prepare, { once: true });
  return item;
});

function folderAtPoint(clientX, clientY) {
  const rect = stack.getBoundingClientRect();
  const localX = clientX - rect.left;
  const localY = clientY - rect.top;
  const offset = parseFloat(getComputedStyle(stack).getPropertyValue("--folder-offset")) || 22;
  const activeIndex = activeSection ? Number(activeSection) - 1 : -1;
  for (let i = pixelLayers.length - 1; i >= 0; i--) {
    const item = pixelLayers[i];
    if (!item.ready) continue;
    const shifted = activeIndex >= 0 && i > activeIndex ? openShift : 0;
    const topOffset = offset * i + shifted;
    const imageHeight = rect.width * item.img.naturalHeight / item.img.naturalWidth;
    const y = localY - topOffset;
    if (localX < 0 || localX > rect.width || y < 0 || y > imageHeight) continue;
    const px = Math.min(item.canvas.width - 1, Math.max(0, Math.floor(localX / rect.width * item.canvas.width)));
    const py = Math.min(item.canvas.height - 1, Math.max(0, Math.floor(y / imageHeight * item.canvas.height)));
    try {
      if (item.ctx.getImageData(px, py, 1, 1).data[3] > 12) return item.layer;
    } catch (error) {
      console.warn("Не удалось проверить прозрачность изображения:", error);
      return null;
    }
  }
  return null;
}

stack.addEventListener("click", (event) => {
  if (event.target.closest(".folder-content")) return;
  const layer = folderAtPoint(event.clientX, event.clientY);
  if (layer) openFolder(layer.dataset.section);
});

layers.forEach((layer) => {
  const button = layer.querySelector(".folder-hitarea");
  button.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openFolder(layer.dataset.section);
    }
  });
});

window.addEventListener("resize", () => {
  if (activeSection) updateExpansion();
});

if ("ResizeObserver" in window) {
  const activeContentObserver = new ResizeObserver(() => {
    if (activeSection) updateExpansion();
  });
  layers.forEach((layer) => activeContentObserver.observe(layer.querySelector(".folder-content")));
}

document.getElementById("account-button").addEventListener("click", () => showPage(accountPage));
document.getElementById("back-account").addEventListener("click", () => showPage(homePage));
showPage(homePage);
