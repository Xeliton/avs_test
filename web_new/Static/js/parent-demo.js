(() => {
"use strict";
// Обезличенная фикстура первой карточки HAR14. В production список будет
// формироваться по фактическому ответу сервера для каждого лицевого счёта.
const services=[
{id:"hot",title:"Горячее питание",icon:"◉",route:"/client/gethot",description:"Просмотр сведений о горячем питании и доступных данных по выбранному ребёнку."},
{id:"buffet",title:"Буфет",icon:"▤",route:"/client/getbar",description:"Просмотр сведений о буфетном питании и истории по датам."},
{id:"ban",title:"Запрет продукции буфета",icon:"⊘",route:"/client/bargoodsexception",description:"Просмотр настроек запрета продукции буфета. Изменение настроек отключено в первом прототипе."},
{id:"school",title:"Услуги школы",icon:"⌂",route:"/client/getdoulists",description:"Список услуг, которые сервер предоставляет для выбранного лицевого счёта."},
{id:"future",title:"Управление питанием",icon:"◷",route:"/client/gethotsalefuture",description:"Просмотр дневных заявок на питание и состояний по датам. Изменяющие действия отключены."},
{id:"push",title:"Push-уведомления",icon:"♧",route:"/client/getsmslists",description:"Просмотр сведений о доступных уведомлениях и текущем состоянии услуги."},
{id:"attendance",title:"Посещаемость",icon:"▦",route:"/client/getvisiting",description:"Просмотр данных посещаемости и фильтрация истории по периоду."},
{id:"chat",title:"Обращения",icon:"✉",route:"/client/getchat",description:"История обращений в AVSU. Отправка новых сообщений отключена."},
{id:"info",title:"Информация",icon:"ⓘ",route:"/client/getinfo",description:"Информационные материалы, которые сервер возвращает для текущего контекста."}
];
const grid=document.getElementById("service-grid"),home=document.getElementById("home-view"),detail=document.getElementById("service-view"),pageTitle=document.getElementById("page-title");
function render(){
grid.innerHTML=services.map(s=>'<button class="service-tile" type="button" data-service-id="'+s.id+'"><span class="tile-icon" aria-hidden="true">'+s.icon+'</span><strong>'+s.title+'</strong><small>Внутренний раздел AVSU</small></button>').join("");
document.getElementById("service-count").textContent=String(services.length);
document.getElementById("services-count-label").textContent=services.length+" разделов";
}
function openService(id){
const s=services.find(x=>x.id===id);if(!s)return;
document.getElementById("detail-icon").textContent=s.icon;
document.getElementById("detail-title").textContent=s.title;
document.getElementById("detail-description").textContent=s.description;
document.getElementById("detail-route").textContent=s.route;
home.hidden=true;detail.hidden=false;pageTitle.textContent=s.title;window.scrollTo({top:0,behavior:"smooth"});
}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-service-id]");if(b)openService(b.dataset.serviceId);});
document.getElementById("back-home").addEventListener("click",()=>{detail.hidden=true;home.hidden=false;pageTitle.textContent="Мои лицевые счета";window.scrollTo({top:0,behavior:"smooth"});});
render();
})();
