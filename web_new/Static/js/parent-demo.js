(() => {
"use strict";
// Обезличенная фикстура первой карточки HAR14.
// В production список будет формироваться по фактическому ответу сервера.
const services = [
  {id:"hot",title:"Горячее питание",icon:"◉",tone:"blue",route:"/client/gethot",description:"Просмотр сведений о горячем питании и доступных данных по выбранному ребёнку."},
  {id:"buffet",title:"Буфет",icon:"▤",tone:"orange",route:"/client/getbar",description:"Просмотр сведений о буфетном питании и истории по датам."},
  {id:"ban",title:"Запрет продукции буфета",icon:"⊘",tone:"red",route:"/client/bargoodsexception",description:"Просмотр настроек запрета продукции буфета. Изменение настроек отключено в первом прототипе."},
  {id:"school",title:"Услуги школы",icon:"⌂",tone:"blue",route:"/client/getdoulists",description:"Список услуг, которые сервер предоставляет для выбранного лицевого счёта."},
  {id:"future",title:"Управление питанием",icon:"◷",tone:"orange",route:"/client/gethotsalefuture",description:"Просмотр дневных заявок на питание и состояний по датам. Изменяющие действия отключены."},
  {id:"push",title:"Push-уведомления",icon:"♧",tone:"red",route:"/client/getsmslists",description:"Просмотр сведений о доступных уведомлениях и текущем состоянии услуги."},
  {id:"attendance",title:"Посещаемость",icon:"▦",tone:"blue",route:"/client/getvisiting",description:"Просмотр данных посещаемости и фильтрация истории по периоду."},
  {id:"chat",title:"Обращения",icon:"✉",tone:"orange",route:"/client/getchat",description:"История обращений в AVSU. Отправка новых сообщений отключена."},
  {id:"info",title:"Информация",icon:"ⓘ",tone:"red",route:"/client/getinfo",description:"Информационные материалы, которые сервер возвращает для текущего контекста."}
];

const grid = document.getElementById("service-grid");
const home = document.getElementById("home-view");
const detail = document.getElementById("service-view");
const pageTitle = document.getElementById("page-title");

function render() {
  grid.innerHTML = services.map(service =>
    '<button class="service-tile tone-' + service.tone + '" type="button" data-service-id="' + service.id + '">' +
      '<span class="tile-icon" aria-hidden="true">' + service.icon + '</span>' +
      '<strong>' + service.title + '</strong>' +
      '<small>Открыть раздел</small>' +
    '</button>'
  ).join("");
  document.getElementById("service-count").textContent = String(services.length);
  document.getElementById("services-count-label").textContent = services.length + " разделов";
}

function openService(id) {
  const service = services.find(item => item.id === id);
  if (!service) return;
  document.getElementById("detail-icon").textContent = service.icon;
  document.getElementById("detail-title").textContent = service.title;
  document.getElementById("detail-description").textContent = service.description;
  document.getElementById("detail-route").textContent = service.route;
  home.hidden = true;
  detail.hidden = false;
  pageTitle && (pageTitle.textContent = service.title);
  window.scrollTo({top:0, behavior:"smooth"});
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-service-id]");
  if (button) openService(button.dataset.serviceId);
});

document.getElementById("back-home").addEventListener("click", () => {
  detail.hidden = true;
  home.hidden = false;
  pageTitle && (pageTitle.textContent = "Мои лицевые счета");
  window.scrollTo({top:0, behavior:"smooth"});
});

render();
})();