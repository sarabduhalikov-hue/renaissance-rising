
const archiveSections = {
  "01": {
    title: "УСТАНОВЛЕННЫЙ ПОРЯДОК",
    documents: [
      {
        title: "Устав и правила",
        paragraphs: [
          "Настоящий документ определяет общий порядок, действующий на территории государства, а также основные правила взаимодействия между гражданами и административными учреждениями.",
          "Все положения настоящего раздела обязательны к ознакомлению. Дополнительные разъяснения публикуются уполномоченными ведомствами."
        ]
      },
      {
        title: "Сведения о мире",
        paragraphs: [
          "К 1923 году общественный уклад приобрёл устойчивую форму. Государственные учреждения ведут учёт населения, регулируют деятельность организаций и обеспечивают исполнение установленных норм.",
          "Исторические сведения, географические особенности и общественные процессы собраны в настоящем справочном материале."
        ]
      },
      {
        title: "Географический справочник",
        paragraphs: [
          "Справочник содержит краткие сведения о регионах, административных центрах, транспортных путях и значимых населённых пунктах.",
          "Информация предназначена для общего ознакомления и может дополняться по мере обновления архивных записей."
        ]
      },
      {
        title: "Общие сведения о зверолюдском населении",
        paragraphs: [
          "В данном документе собраны общие сведения о правовом положении, общественном статусе и повседневной жизни зверолюдского населения.",
          "Материал объединён с разделом «Установленный порядок» и рассматривается как часть общего государственного справочника."
        ]
      }
    ]
  },

  "02": {
    title: "ОБЩЕСТВЕННЫЕ ОРГАНИЗАЦИИ",
    documents: [
      {
        title: "Организация сопротивления",
        paragraphs: [
          "Организация действует вне официальной административной структуры. Её внутреннее устройство, цели и методы работы известны лишь ограниченному кругу лиц.",
          "Настоящая архивная запись содержит вводную справку. Подробные сведения доступны только при наличии соответствующего допуска."
        ]
      },
      {
        title: "Общественные объединения",
        paragraphs: [
          "В этом разделе собраны сведения об официально зарегистрированных объединениях, их назначении и порядке взаимодействия с государственными учреждениями."
        ]
      }
    ]
  },

  "03": {
    title: "УЧЁТ И РЕГИСТРАЦИЯ",
    documents: [
      {
        title: "Центральный реестр населения",
        paragraphs: [
          "Центральный реестр предназначен для систематизированного хранения сведений о зарегистрированных жителях.",
          "Каждая запись должна содержать необходимые идентификационные и административные данные. Изменения вносятся уполномоченными сотрудниками."
        ]
      },
      {
        title: "Регистрационные заявления",
        paragraphs: [
          "Заявления принимаются в письменной форме и передаются на рассмотрение соответствующего учреждения.",
          "Неполные или некорректно заполненные документы могут быть возвращены заявителю для уточнения сведений."
        ]
      },
      {
        title: "Установленные формы анкет",
        paragraphs: [
          "Анкеты используются для сбора сведений, необходимых для регистрации и ведения личных дел.",
          "Заполнять форму следует разборчиво, указывая только достоверную информацию."
        ]
      }
    ]
  },

  "04": {
    title: "СПРАВОЧНЫЙ ОТДЕЛ",
    documents: [
      {
        title: "Перечень доступных ролей и известные личности",
        paragraphs: [
          "В данном перечне собраны сведения о доступных для участия ролях, а также краткие записи об известных личностях и значимых фигурах.",
          "Список может обновляться администрацией проекта по мере развития сюжета и появления новых материалов."
        ]
      },
      {
        title: "Справочные материалы",
        paragraphs: [
          "Здесь размещаются дополнительные сведения, необходимые участникам для ориентации в мире проекта."
        ]
      }
    ]
  },

  "05": {
    title: "АДМИНИСТРАТИВНОЕ УПРАВЛЕНИЕ",
    documents: [
      {
        title: "Сведения об администрации",
        paragraphs: [
          "Административное управление отвечает за организацию работы архива, рассмотрение обращений и поддержание установленного порядка.",
          "Вопросы, требующие официального решения, направляются ответственным представителям администрации."
        ]
      },
      {
        title: "Порядок обращения",
        paragraphs: [
          "Обращения принимаются через предусмотренные проектом каналы связи. В сообщении необходимо кратко изложить суть вопроса и приложить относящиеся к нему материалы.",
          "Ответ предоставляется после рассмотрения обращения ответственным лицом."
        ]
      }
    ]
  }
};


// ЭЛЕМЕНТЫ СТРАНИЦЫ

const homePage = document.getElementById("home-page");
const accountPage = document.getElementById("account-page");

const archiveStage = document.querySelector(".archive-stage");
const sectionPanel = document.getElementById("section-panel");

const sectionTitle = document.getElementById("section-title");
const sectionKicker = document.getElementById("section-kicker");

const documentList = document.getElementById("document-list");
const documentView = document.getElementById("document-view");


// ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ

function showPage(page) {
  homePage.hidden = page !== homePage;
  accountPage.hidden = page !== accountPage;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// ЗАКРЫТИЕ ДОКУМЕНТА

function closeDocument() {
  documentView.hidden = true;
  documentView.replaceChildren();

  documentList.querySelectorAll(".document-link").forEach(button => {
    button.setAttribute("aria-expanded", "false");

    const arrow = button.querySelector(".arrow");

    if (arrow) {
      arrow.textContent = "+";
    }
  });
}


// ОТКРЫТИЕ РАЗДЕЛА

function openSection(number) {
  const section = archiveSections[number];

  if (!section) return;

  sectionKicker.textContent =
    `АРХИВНЫЙ УКАЗАТЕЛЬ · РАЗДЕЛ ${number}`;

  sectionTitle.textContent = section.title;

  documentList.replaceChildren();
  closeDocument();

  section.documents.forEach(item => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "document-link";
    button.setAttribute("aria-expanded", "false");

    const name = document.createElement("span");
    name.textContent = item.title;

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.textContent = "+";

    button.append(name, arrow);

    button.addEventListener("click", () => {

      const wasOpen =
        button.getAttribute("aria-expanded") === "true";

      closeDocument();

      if (wasOpen) return;

      button.setAttribute("aria-expanded", "true");
      arrow.textContent = "−";

      const label = document.createElement("p");
      label.className = "doc-label";
      label.textContent = "АРХИВНЫЙ ДОКУМЕНТ";

      const title = document.createElement("h2");
      title.textContent = item.title;

      documentView.append(label, title);

      item.paragraphs.forEach(line => {
        const paragraph = document.createElement("p");
        paragraph.textContent = line;
        documentView.append(paragraph);
      });

      documentView.hidden = false;

      documentView.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });

    });

    documentList.append(button);

  });

  // ПОКАЗЫВАЕМ РАЗДЕЛ В ПУСТОЙ ОБЛАСТИ ПОД ШАПКОЙ

  sectionPanel.hidden = false;

  sectionPanel.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}


// ЗАКРЫТИЕ РАЗДЕЛА

document.getElementById("close-section")
  .addEventListener("click", () => {

    sectionPanel.hidden = true;
    closeDocument();

    archiveStage.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });


// КЛИКИ ПО ПАПКАМ

document.querySelectorAll(".folder-button").forEach(button => {

  button.addEventListener("click", () => {

    openSection(button.dataset.section);

  });

});


// ЛИЧНЫЙ КАБИНЕТ

document.getElementById("account-button")
  .addEventListener("click", () => {

    showPage(accountPage);

  });

document.getElementById("back-account")
  .addEventListener("click", () => {

    showPage(homePage);

  });


// КНОПКА МЕНЮ

document.querySelector(".menu-button")
  .addEventListener("click", () => {

    document.querySelector(".folder-list").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });
