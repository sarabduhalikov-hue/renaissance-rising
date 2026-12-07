// Демонстрационные тексты. Позже заменим их твоими документами.
const archiveSections = {
"01":{title:"УСТАНОВЛЕННЫЙ ПОРЯДОК",documents:[
{title:"Устав и правила",text:["Настоящий документ определяет общий порядок, действующий на территории государства, а также основные правила взаимодействия между гражданами и административными учреждениями.","Все положения настоящего раздела обязательны к ознакомлению. Дополнительные разъяснения публикуются уполномоченными ведомствами."]},
{title:"Сведения о мире",text:["К 1923 году общественный уклад приобрёл устойчивую форму. Государственные учреждения ведут учёт населения, регулируют деятельность организаций и обеспечивают исполнение установленных норм.","Исторические сведения, географические особенности и общественные процессы собраны в настоящем справочном материале."]},
{title:"Географический справочник",text:["Справочник содержит краткие сведения о регионах, административных центрах, транспортных путях и значимых населённых пунктах.","Информация предназначена для общего ознакомления и может дополняться по мере обновления архивных записей."]},
{title:"Общие сведения о зверолюдском населении",text:["В данном документе собраны общие сведения о правовом положении, общественном статусе и повседневной жизни зверолюдского населения.","Материал объединён с разделом «Установленный порядок» и рассматривается как часть общего государственного справочника."]},
{title:"Права и обязанности владельцев",text:["Документ описывает основные обязанности лиц, ответственных за содержание, регистрацию и благополучие подопечных.","Все регистрационные сведения должны быть представлены в установленной форме и своевременно обновляться."]}
]},
"02":{title:"ОБЩЕСТВЕННЫЕ ОРГАНИЗАЦИИ",documents:[
{title:"Организация сопротивления",text:["Организация действует вне официальной административной структуры. Её внутреннее устройство, цели и методы работы известны лишь ограниченному кругу лиц.","Настоящая архивная запись содержит вводную справку. Подробные сведения доступны только при наличии соответствующего допуска."]}
]},
"03":{title:"УЧЁТ И РЕГИСТРАЦИЯ",documents:[
{title:"Центральный реестр населения",text:["Центральный реестр предназначен для систематизированного хранения сведений о зарегистрированных жителях.","Каждая запись должна содержать необходимые идентификационные и административные данные. Изменения вносятся уполномоченными сотрудниками."]},
{title:"Регистрационные заявления",text:["Заявления принимаются в письменной форме и передаются на рассмотрение соответствующего учреждения.","Неполные или некорректно заполненные документы могут быть возвращены заявителю для уточнения сведений."]},
{title:"Установленные формы анкет",text:["Анкеты используются для сбора сведений, необходимых для регистрации и ведения личных дел.","Заполнять форму следует разборчиво, указывая только достоверную информацию."]}
]},
"04":{title:"СПРАВОЧНЫЙ ОТДЕЛ",documents:[
{title:"Перечень доступных ролей и известные личности",text:["В данном перечне собраны сведения о доступных для участия ролях, а также краткие записи об известных личностях и значимых фигурах.","Список может обновляться администрацией проекта по мере развития сюжета и появления новых материалов."]}
]},
"05":{title:"АДМИНИСТРАТИВНОЕ УПРАВЛЕНИЕ",documents:[
{title:"Сведения об администрации",text:["Административное управление отвечает за организацию работы архива, рассмотрение обращений и поддержание установленного порядка.","Вопросы, требующие официального решения, направляются ответственным представителям администрации."]},
{title:"Порядок обращения",text:["Обращения принимаются через предусмотренные проектом каналы связи. В сообщении необходимо кратко изложить суть вопроса и приложить относящиеся к нему материалы.","Ответ предоставляется после рассмотрения обращения ответственным лицом."]}
]}
};

const home=document.getElementById("home-page"), account=document.getElementById("account-page");
const stack=document.getElementById("folder-stack"), drawer=document.getElementById("folder-drawer");
const drawerTitle=document.getElementById("drawer-title"), docsBox=document.getElementById("drawer-documents");
const article=document.getElementById("inline-document"), articleTitle=document.getElementById("inline-document-title");
const articleText=document.getElementById("inline-document-text");
const folderButtons=[...document.querySelectorAll(".file-spine")];
let activeSection=null, activeDocButton=null;

function showPage(page){home.hidden=page!==home;account.hidden=page!==account;window.scrollTo({top:0,behavior:"smooth"});}

function showDocument(item,button){
 if(activeDocButton)activeDocButton.classList.remove("selected");
 activeDocButton=button;button.classList.add("selected");
 articleTitle.textContent=item.title;articleText.replaceChildren();
 item.text.forEach(line=>{const p=document.createElement("p");p.textContent=line;articleText.appendChild(p);});
 article.hidden=false;
 requestAnimationFrame(()=>article.scrollIntoView({behavior:"smooth",block:"nearest"}));
}

function buildFolder(number){
 const section=archiveSections[number];drawerTitle.textContent=section.title;docsBox.replaceChildren();
 article.hidden=true;articleText.replaceChildren();activeDocButton=null;
 section.documents.forEach(item=>{
  const b=document.createElement("button");b.type="button";b.className="document-link";
  const name=document.createElement("span");name.textContent=item.title;
  const plus=document.createElement("span");plus.className="arrow";plus.textContent="＋";
  b.append(name,plus);
  b.addEventListener("click",()=>{
   if(activeDocButton===b&&!article.hidden){article.hidden=true;b.classList.remove("selected");plus.textContent="＋";activeDocButton=null;return;}
   docsBox.querySelectorAll(".arrow").forEach(a=>a.textContent="＋");
   plus.textContent="−";showDocument(item,b);
  });
  docsBox.appendChild(b);
 });
}

function openFolder(number){
 if(activeSection===number&&!drawer.hidden){closeFolder();return;}
 activeSection=number;drawer.dataset.section=number;buildFolder(number);drawer.hidden=false;
 folderButtons.forEach(b=>b.setAttribute("aria-expanded",String(b.dataset.section===number)));
 drawer.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function closeFolder(){drawer.hidden=true;activeSection=null;activeDocButton=null;folderButtons.forEach(b=>b.setAttribute("aria-expanded","false"));}
document.getElementById("close-folder").addEventListener("click",closeFolder);
document.getElementById("close-document").addEventListener("click",()=>{article.hidden=true;if(activeDocButton)activeDocButton.classList.remove("selected");activeDocButton=null;});


// Check PNG transparency so a transparent part of a front layer does not block a folder behind it.
const layers=folderButtons.map(button=>{
 const img=button.querySelector("img"),canvas=document.createElement("canvas"),ctx=canvas.getContext("2d",{willReadFrequently:true});
 const layer={button,img,canvas,ctx,ready:false};
 const prepare=()=>{if(!img.naturalWidth)return;canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;ctx.drawImage(img,0,0);layer.ready=true;};
 if(img.complete)prepare();else img.addEventListener("load",prepare,{once:true});
 return layer;
});
function getOffset(){return parseFloat(getComputedStyle(stack).getPropertyValue("--folder-offset"))||22;}
function findFolder(x,y){
 const r=stack.getBoundingClientRect(),localX=x-r.left,localY=y-r.top,offset=getOffset();
 for(let i=layers.length-1;i>=0;i--){
  const l=layers[i];if(!l.ready)continue;
  const h=r.width*l.img.naturalHeight/l.img.naturalWidth, iy=localY-offset*i;
  if(localX<0||localX>r.width||iy<0||iy>h)continue;
  const px=Math.min(l.canvas.width-1,Math.max(0,Math.floor(localX/r.width*l.canvas.width)));
  const py=Math.min(l.canvas.height-1,Math.max(0,Math.floor(iy/h*l.canvas.height)));
  try{if(l.ctx.getImageData(px,py,1,1).data[3]>12)return l.button;}catch(e){console.warn(e);return null;}
 }
 return null;
}
stack.addEventListener("click",e=>{const b=findFolder(e.clientX,e.clientY);if(b)openFolder(b.dataset.section);});
folderButtons.forEach(b=>b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openFolder(b.dataset.section);}}));

document.getElementById("account-button").addEventListener("click",()=>showPage(account));
document.getElementById("back-account").addEventListener("click",()=>showPage(home));
showPage(home);
