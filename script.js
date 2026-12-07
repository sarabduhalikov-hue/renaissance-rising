/* =================================
   RENAISSANCE RISING
   FIVE-FOLDER ARCHIVE
================================= */

/*
  Порядок разделов соответствует рисункам:
  01 — самый задний PNG
  05 — самый передний PNG
*/

const archiveSections = {
    "01": {
        title: "УСТАНОВЛЕННЫЙ ПОРЯДОК",
        documents: [
            "Устав и правила",
            "Сведения о мире",
            "Географический справочник",
            "Общие сведения о зверолюдском населении",
            "Права и обязанности владельцев"
        ]
    },

    "02": {
        title: "ОБЩЕСТВЕННЫЕ ОРГАНИЗАЦИИ",
        documents: [
            "Организация сопротивления"
        ]
    },

    "03": {
        title: "УЧЁТ И РЕГИСТРАЦИЯ",
        documents: [
            "Центральный реестр населения",
            "Регистрационные заявления",
            "Установленные формы анкет"
        ]
    },

    "04": {
        title: "СПРАВОЧНЫЙ ОТДЕЛ",
        documents: [
            "Перечень доступных ролей и известные личности"
        ]
    },

    "05": {
        title: "АДМИНИСТРАТИВНОЕ УПРАВЛЕНИЕ",
        documents: [
            "Сведения об администрации",
            "Порядок обращения"
        ]
    }
};

/* ЭЛЕМЕНТЫ СТРАНИЦ */
const homePage = document.getElementById("home-page");
const documentPage = document.getElementById("document-page");
const accountPage = document.getElementById("account-page");

const folderStack = document.getElementById("folder-stack");
const folderDrawer = document.getElementById("folder-drawer");

const documentCategory = document.getElementById("document-category");
const documentTitle = document.getElementById("document-title");
const documentContent = document.getElementById("document-content");

let activeSectionNumber = null;

/* ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ */
function showPage(page) {
    [homePage, documentPage, accountPage].forEach(item => {
        item.hidden = item !== page;
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* СОЗДАНИЕ СПИСКА ДОКУМЕНТОВ В РАСКРЫТОЙ ПАПКЕ */
function buildFolderDocuments(number) {
    const section = archiveSections[number];
    folderDrawer.innerHTML = "";

    const heading = document.createElement("div");
    heading.className = "drawer-heading";

    const label = document.createElement("span");
    label.textContent = `СОДЕРЖАНИЕ · РАЗДЕЛ ${number}`;

    const close = document.createElement("button");
    close.className = "drawer-close";
    close.type = "button";
    close.textContent = "СВЕРНУТЬ ×";
    close.setAttribute("aria-label", "Свернуть папку");
    close.addEventListener("click", closeFolder);

    heading.append(label, close);
    folderDrawer.appendChild(heading);

    const list = document.createElement("div");
    list.className = "drawer-documents";

    section.documents.forEach(name => {
        const button = document.createElement("button");
        button.className = "document-link";
        button.type = "button";

        const title = document.createElement("span");
        title.textContent = name;

        const arrow = document.createElement("span");
        arrow.className = "document-arrow";
        arrow.textContent = "→";

        button.append(title, arrow);
        button.addEventListener("click", () => openDocument(number, name));

        list.appendChild(button);
    });

    folderDrawer.appendChild(list);
}

/* ОТКРЫТИЕ ПАПКИ */
function openSection(number, forceOpen = false) {
    if (!archiveSections[number]) return;

    if (
        activeSectionNumber === number &&
        !folderDrawer.hidden &&
        !forceOpen
    ) {
        closeFolder();
        return;
    }

    activeSectionNumber = number;

    document.querySelectorAll(".file-spine").forEach(button => {
        const active = button.dataset.section === number;
        button.classList.toggle("expanded", active);
        button.setAttribute("aria-expanded", String(active));
    });

    buildFolderDocuments(number);

    folderDrawer.hidden = false;
    folderDrawer.classList.remove("drawer-enter");
    void folderDrawer.offsetWidth;
    folderDrawer.classList.add("drawer-enter");
}

/* ЗАКРЫТИЕ ПАПКИ */
function closeFolder() {
    folderDrawer.hidden = true;
    folderDrawer.innerHTML = "";
    folderDrawer.classList.remove("drawer-enter");
    activeSectionNumber = null;

    document.querySelectorAll(".file-spine").forEach(button => {
        button.classList.remove("expanded");
        button.setAttribute("aria-expanded", "false");
    });
}

/* ОТКРЫТИЕ ДОКУМЕНТА */
function openDocument(sectionNumber, name) {
    const section = archiveSections[sectionNumber];
    if (!section) return;

    documentCategory.textContent = section.title;
    documentTitle.textContent = name;

    // Текст документа добавим сюда позднее.
    documentContent.replaceChildren();

    showPage(documentPage);
}

/*
  КЛИК ПО ПРОЗРАЧНЫМ PNG

  Каждый рисунок — отдельный слой.
  Проверяем альфа-канал PNG в точке нажатия:
  прозрачные пиксели пропускают нажатие к папке позади.
  Поэтому не приходится угадывать форму папки вручную.
*/
const folderButtons = Array.from(
    document.querySelectorAll(".file-spine")
);

const folderLayers = folderButtons.map(button => {
    const img = button.querySelector("img");
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { willReadFrequently: true });

    const layer = {
        button,
        img,
        canvas,
        context,
        ready: false
    };

    function prepareCanvas() {
        if (!img.naturalWidth || !img.naturalHeight) return;

        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0);

        layer.ready = true;
    }

    if (img.complete) {
        prepareCanvas();
    } else {
        img.addEventListener("load", prepareCanvas, { once: true });
    }

    img.addEventListener("error", () => {
        console.error("Не удалось загрузить изображение папки:", img.src);
    });

    return layer;
});

function getFolderOffset() {
    const value = getComputedStyle(folderStack)
        .getPropertyValue("--folder-offset")
        .trim();

    return Number.parseFloat(value) || 22;
}

function findTopFolderAtPoint(clientX, clientY) {
    const rect = folderStack.getBoundingClientRect();
    if (!rect.width) return null;

    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const offset = getFolderOffset();

    // Идём от передней папки к задней.
    for (let i = folderLayers.length - 1; i >= 0; i--) {
        const layer = folderLayers[i];
        if (!layer.ready) continue;

        const layerY = y - offset * i;
        const displayedHeight = rect.width *
            (layer.img.naturalHeight / layer.img.naturalWidth);

        if (
            x < 0 || x > rect.width ||
            layerY < 0 || layerY > displayedHeight
        ) {
            continue;
        }

        const pixelX = Math.min(
            layer.canvas.width - 1,
            Math.max(0, Math.floor(x / rect.width * layer.canvas.width))
        );

        const pixelY = Math.min(
            layer.canvas.height - 1,
            Math.max(0, Math.floor(layerY / displayedHeight * layer.canvas.height))
        );

        try {
            const alpha = layer.context.getImageData(
                pixelX, pixelY, 1, 1
            ).data[3];

            // Маленький порог учитывает сглаженные края PNG.
            if (alpha > 12) {
                return layer.button;
            }
        } catch (error) {
            console.warn("Не удалось проверить прозрачность PNG:", error);
            return null;
        }
    }

    return null;
}

/* Нажатия пальцем/мышью по видимой части изображения */
folderStack.addEventListener("click", event => {
    const selected = findTopFolderAtPoint(event.clientX, event.clientY);

    if (selected) {
        openSection(selected.dataset.section);
    }
});

/* Клавиатурная доступность кнопок */
folderButtons.forEach(button => {
    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", event => {
        // detail === 0 означает активацию клавиатурой,
        // так как обычные нажатия мышью обрабатывает проверка PNG выше.
        if (event.detail === 0) {
            openSection(button.dataset.section);
        }
    });
});

/* ЛИЧНЫЙ КАБИНЕТ */
document.getElementById("account-button").addEventListener("click", () => {
    showPage(accountPage);
});

/* ВОЗВРАТ ИЗ ДОКУМЕНТА К ТОЙ ЖЕ ПАПКЕ */
document.getElementById("back-section").addEventListener("click", () => {
    showPage(homePage);

    if (activeSectionNumber) {
        openSection(activeSectionNumber, true);
    }
});

/* ВОЗВРАТ ИЗ ЛИЧНОГО КАБИНЕТА */
document.getElementById("back-account").addEventListener("click", () => {
    showPage(homePage);
});

/* НАЧАЛЬНОЕ СОСТОЯНИЕ */
showPage(homePage);
