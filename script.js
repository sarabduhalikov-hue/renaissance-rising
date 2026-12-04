
/* =================================
   RENAISSANCE RISING
   ARCHIVE NAVIGATION
================================= */

// СТРУКТУРА АРХИВА

const archiveSections = {
    "01": {
        title: "УСТАНОВЛЕННЫЙ ПОРЯДОК",
        documents: [
            "Устав и правила",
            "Сведения о мире",
            "Географический справочник"
        ]
    },

    "02": {
        title: "ЗВЕРОЛЮДСКОЕ НАСЕЛЕНИЕ",
        documents: [
            "Общие сведения",
            "Права и обязанности владельцев"
        ]
    },

    "03": {
        title: "ОБЩЕСТВЕННЫЕ ОРГАНИЗАЦИИ",
        documents: [
            "Организация сопротивления"
        ]
    },

    "04": {
        title: "УЧЁТ И РЕГИСТРАЦИЯ",
        documents: [
            "Центральный реестр населения",
            "Регистрационные заявления",
            "Установленные формы анкет"
        ]
    },

    "05": {
        title: "СПРАВОЧНЫЙ ОТДЕЛ",
        documents: [
            "Перечень доступных ролей и известные личности"
        ]
    },

    "06": {
        title: "АДМИНИСТРАТИВНОЕ УПРАВЛЕНИЕ",
        documents: [
            "Сведения об администрации",
            "Порядок обращения"
        ]
    }
};


// ЭЛЕМЕНТЫ СТРАНИЦ

const homePage = document.getElementById("home-page");
const sectionPage = document.getElementById("section-page");
const documentPage = document.getElementById("document-page");
const accountPage = document.getElementById("account-page");

const sectionNumber = document.getElementById("section-number");
const sectionTitle = document.getElementById("section-title");
const documentList = document.getElementById("document-list");

const documentCategory = document.getElementById("document-category");
const documentTitle = document.getElementById("document-title");
const documentContent = document.getElementById("document-content");


// ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ

function showPage(page) {
    const pages = [
        homePage,
        sectionPage,
        documentPage,
        accountPage
    ];

    pages.forEach(item => {
        item.hidden = item !== page;
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ОТКРЫТИЕ АРХИВНОГО РАЗДЕЛА

function openSection(number) {
    const section = archiveSections[number];

    if (!section) return;

    sectionNumber.textContent = `РАЗДЕЛ ${number}`;
    sectionTitle.textContent = section.title;

    documentList.innerHTML = "";

    section.documents.forEach((documentName, index) => {
        const button = document.createElement("button");

        button.className = "document-link";

        const title = document.createElement("span");
        title.textContent = documentName;

        const arrow = document.createElement("span");
        arrow.className = "document-arrow";
        arrow.textContent = "→";

        button.append(title, arrow);

        button.addEventListener("click", () => {
            openDocument(number, documentName);
        });

        documentList.appendChild(button);
    });

    showPage(sectionPage);
}


// ОТКРЫТИЕ ДОКУМЕНТА

function openDocument(sectionNumberValue, name) {
    const section = archiveSections[sectionNumberValue];

    documentCategory.textContent = section.title;
    documentTitle.textContent = name;

    // Здесь позднее будет размещаться текст документа.
    documentContent.innerHTML = "";

    showPage(documentPage);
}


// КНОПКИ ГЛАВНОЙ СТРАНИЦЫ

document.querySelectorAll(".file-spine").forEach(button => {
    button.addEventListener("click", () => {
        openSection(button.dataset.section);
    });
});


// ЛИЧНЫЙ КАБИНЕТ

document.getElementById("account-button")
    .addEventListener("click", () => {
        showPage(accountPage);
    });


// ВОЗВРАТЫ

document.getElementById("back-home")
    .addEventListener("click", () => {
        showPage(homePage);
    });

document.getElementById("back-section")
    .addEventListener("click", () => {
        showPage(sectionPage);
    });

document.getElementById("back-account")
    .addEventListener("click", () => {
        showPage(homePage);
    });


// НАЧАЛЬНАЯ СТРАНИЦА

showPage(homePage);
