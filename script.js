/* =================================
   RENAISSANCE RISING
   ARCHIVE NAVIGATION
================================= */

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

const homePage = document.getElementById("home-page");
const sectionPage = document.getElementById("section-page");
const documentPage = document.getElementById("document-page");
const accountPage = document.getElementById("account-page");

const documentCategory = document.getElementById("document-category");
const documentTitle = document.getElementById("document-title");
const documentContent = document.getElementById("document-content");
const folderDrawer = document.getElementById("folder-drawer");

let activeSectionNumber = null;

function showPage(page) {
    [homePage, sectionPage, documentPage, accountPage].forEach(item => {
        item.hidden = item !== page;
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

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

function openSection(number) {
    if (!archiveSections[number]) return;

    if (activeSectionNumber === number && !folderDrawer.hidden) {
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

function openDocument(sectionNumber, name) {
    documentCategory.textContent = archiveSections[sectionNumber].title;
    documentTitle.textContent = name;
    documentContent.innerHTML = "";
    showPage(documentPage);
}

document.querySelectorAll(".file-spine").forEach(button => {
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => openSection(button.dataset.section));
});

document.getElementById("account-button").addEventListener("click", () => showPage(accountPage));
document.getElementById("back-home").addEventListener("click", () => showPage(homePage));

document.getElementById("back-section").addEventListener("click", () => {
    showPage(homePage);
});

document.getElementById("back-account").addEventListener("click", () => showPage(homePage));

showPage(homePage);
