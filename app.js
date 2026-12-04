function startAnalyticsApp(){
  document.body.innerHTML="<div class=\"app\">\n<aside>\n  <div class=\"brand\"><b>Analytics Center</b><span>Чистая сборка V2</span></div>\n  <nav>\n    <button class=\"navbtn active\" data-page=\"pulse\">Пульс</button>\n    <button class=\"navbtn\" data-page=\"sources\">Источники демо</button>\n    <button class=\"navbtn\" data-page=\"mail\">Письма ДЕМО</button>\n    <button class=\"navbtn\" data-page=\"thematic\">Тематические триггеры</button>\n    <button class=\"navbtn\" data-page=\"trade\">Торговые письма</button>\n    <button class=\"navbtn\" data-page=\"news\">Новости</button>\n    <button class=\"navbtn\" data-page=\"demand\">Спрос / Темы</button>\n    <button class=\"navbtn\" data-page=\"vio\">ВИО / Спрос</button>\n    <button class=\"navbtn\" data-page=\"vika\">План для Вики</button>\n    \n    <button class=\"navbtn\" data-page=\"service\">Служебное</button>\n  </nav>\n  <div class=\"asidefoot\"><b>v2-mail-cache-2026-10-01-03</b>Интерфейс живёт на GitHub Pages. Apps Script используется только как серверный мост к данным.</div>\n</aside>\n<main>\n  <div class=\"topline\">\n    <div class=\"build\"><span id=\"serverDot\" class=\"dot\"></span><span id=\"serverStatus\">Проверяем сервер…</span></div>\n    <div class=\"topactions\"><button class=\"health\" id=\"healthBtn\">Проверить сервер</button><button class=\"health\" id=\"ownerLoginBtn\">Войти владельцу</button><button class=\"health\" id=\"refreshAllMailBtn\">Обновить все письма</button><button class=\"refresh\" id=\"refreshBtn\">Обновить последние 3 дня</button></div>\n  </div>\n\n  <section class=\"page active\" id=\"page-pulse\">\n    <div class=\"head\">\n      <div><div class=\"eyebrow\">Главный экран</div><h1>Пульс</h1><p>Факт читается напрямую из «Статистики по ДЕМО». План считаем только по зелёным; жёлтые — резерв для дожима; красные — диагностика.</p></div>\n      <div class=\"weekmeta\">\n        <div class=\"weekbadge current\" id=\"currentWeekBadge\">Сейчас: неделя —</div>\n        <select class=\"weekselect\" id=\"weekSelect\"><option>Загружаю недели…</option></select>\n      </div>\n    </div>\n    <div id=\"pulseError\" class=\"errorbox hidden\"></div>\n    <div id=\"pulseLoading\" class=\"loading\">Читаю свежий DEMO-факт из исходной таблицы…</div>\n    <div id=\"pulseContent\" class=\"hidden\">\n      <div class=\"freshnote\" id=\"freshNote\"></div>\n      <div class=\"sectiontitle\"><div><h2>Шесть продуктов</h2><p>Факт выбранной недели и решение на следующий шаг.</p></div><p id=\"sourceStamp\"></p></div>\n      <div class=\"productgrid\" id=\"products\"></div>\n      <div class=\"twocol\">\n        <section class=\"panel\"><div class=\"panelhead\"><h2>Что делать сейчас</h2><p>Решение по каждому продукту.</p></div><div class=\"decisionlist\" id=\"decisions\"></div></section>\n        <section class=\"panel\"><div class=\"panelhead\"><h2>Динамика по неделям</h2><p>Номер недели, даты и зелёные относительно плана.</p></div><div class=\"weeks\" id=\"weeks\"></div></section>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"page\" id=\"page-sources\">\n    <div class=\"head\">\n      <div><div class=\"eyebrow\">Откуда приходят DEMO</div><h1>Источники демо</h1><p>Теперь можно провалиться до продукта и недели и увидеть, за счёт чего именно сделан DEMO-факт: Letter, Trigger, Landing или Refer / сайт.</p></div>\n      <div class=\"sources-period\" id=\"sourcesPeriod\">Неделя —</div>\n    </div>\n    <div class=\"tab-tools sources-switch\">\n      <button id=\"sourcesAll\" aria-pressed=\"true\">Все</button>\n      <button id=\"sourcesGf\" aria-pressed=\"false\">Госфинансы</button>\n      <button id=\"sourcesGz\" aria-pressed=\"false\">Госзаказ</button>\n    </div>\n    <div class=\"sources-filters\">\n      <label><span>Продукт</span><select id=\"sourcesProduct\"><option value=\"\">Все продукты</option></select></label>\n      <label><span>Неделя</span><select id=\"sourcesWeek\"><option value=\"\">Загружаю недели…</option></select></label>\n    </div>\n    <p id=\"sourcesStatus\" role=\"status\">Загружаю срез источников…</p>\n    <div id=\"sourcesSummary\" class=\"demand-summary sources-summary\"></div>\n    <div id=\"sourceAnswer\" class=\"source-answer\"></div>\n    <div id=\"sourceCards\" class=\"sources-cards\"></div>\n    <section class=\"panel calls-box sources-weekly-panel\">\n      <div class=\"sources-section-head\"><div><h2>По неделям: за счёт чего сделан факт</h2><p>В ячейке крупно — зелёные DEMO, рядом — сколько DEMO источник дал всего. Так видно не только объём, но и что именно закрывает план.</p></div></div>\n      <div id=\"sourcesWeekly\" class=\"tablewrap\"></div>\n    </section>\n    <div class=\"sources-layout\">\n      <section class=\"panel calls-box sources-site-panel\">\n        <div class=\"sources-section-head\"><div><h2>Что внутри Refer / сайта</h2><p>Сайтовый трафик для выбранного продукта и недели. Landing исключён, чтобы не задваивать его с отдельным источником.</p></div></div>\n        <div id=\"siteBreakdown\"></div>\n      </section>\n      <section class=\"panel calls-box sources-insight-panel\">\n        <h2>Что видно сразу</h2>\n        <div id=\"sourceInsights\" class=\"source-insights\"></div>\n        <details class=\"sources-method\">\n          <summary>Как сгруппированы источники</summary>\n          <div class=\"sources-method-grid\">\n            <p><b>Letter</b><span>Прямые кампании, начинающиеся с letter_. Trigger вынесен отдельно.</span></p>\n            <p><b>Trigger</b><span>letter_trigger_* и letter_triger_*.</span></p>\n            <p><b>Landing</b><span>landing / lending; смешанные search_string_lending,letter_* не задваиваются.</span></p>\n            <p><b>Пейволы</b><span>PW_*, pw_*, pw_click-button, placeholder*, id2panel* и ph_*.</span></p>\n            <p><b>Новости</b><span>UTM Content = news.</span></p>\n            <p><b>Статьи</b><span>UTM Content = article / art и портальные статейные метки.</span></p>\n            <p><b>ВиО / QA</b><span>Question, qa и search_string_qa.</span></p>\n            <p><b>Блоки и кнопки сайта</b><span>push_id2, SB_*, iframe_content, statbloc_*, leftmenu_*, undermainmenucross, dd-ss-* и похожие внутренние точки.</span></p>\n            <p><b>Не размечено</b><span>UTM Content не указан.</span></p>\n          </div>\n        </details>\n      </section>\n    </div>\n    <section class=\"panel calls-box sources-compare\">\n      <div class=\"sources-section-head\"><div><h2>ГФ и ГЗ: сравнение источников</h2><p>Сравнение пересчитывается для выбранной недели. Период «Все полные недели» охватывает фактически подтверждённые данные с W27 до последней завершённой недели.</p></div></div>\n      <div id=\"sourcesCompare\" class=\"tablewrap\"></div>\n    </section>\n  </section>\n\n  <section class=\"page\" id=\"page-mail\"><div class=\"head\"><div><h1>Письма ДЕМО</h1><p>Демо-рассылки по неделям. Новостные рассылки — во вкладке «Новости».</p></div></div><div class=\"tab-tools\"><select id=\"mailWeek\"><option value=\"\">Все недели</option></select><input id=\"mailSearch\" placeholder=\"Поиск по теме или кампании\"><select id=\"mailProduct\"><option value=\"\">Все продукты</option></select><button id=\"mailReload\">Обновить 3 дня</button><button id=\"mailReloadAll\">Обновить все письма</button></div><div id=\"mailWeekSummary\" class=\"mail-week-summary\"></div><p id=\"mailStatus\" role=\"status\"></p><div class=\"registry\" id=\"mailRows\"></div><button id=\"mailMore\" class=\"hidden\">Показать ещё</button></section>\n  <section class=\"page\" id=\"page-thematic\"><div class=\"head\"><div><h1>Тематические триггеры СС и ПЕР</h1><p>Факт Sendsay. Только portal_custom, portal_trigger_ и portal_proverki-v-zakupkah_mcfr. Школы и баннеры исключены.</p></div></div><div class=\"tab-tools\"><select id=\"thematicProduct\"><option value=\"\">Все продукты</option><option value=\"ГЗ Система\">ГЗ Система</option><option value=\"ГФ Система\">ГФ Система</option><option value=\"ГЗ Периодика\">ГЗ ПЕР</option><option value=\"ГФ Периодика\">ГФ ПЕР</option></select><select id=\"thematicWeek\"><option value=\"\">Все недели</option></select><input id=\"thematicSearch\" placeholder=\"Поиск по теме или Campaign\"><button id=\"thematicReload\">Перечитать</button></div><p id=\"thematicStatus\" role=\"status\"></p><div id=\"thematicSummary\" class=\"mail-week-summary\"></div><div class=\"tablewrap\" id=\"thematicRows\"></div><button id=\"thematicMore\" type=\"button\" class=\"hidden\">Показать ещё</button></section>\n  <section class=\"page\" id=\"page-trade\">\n  <div class=\"head\"><div><div class=\"eyebrow\">Факт Sendsay · продажи</div><h1>Торговые письма</h1><p>ГФ и ГЗ, метки Market, Project и Event. Отправки с 27-й недели 2026 года. Без повторного учёта в DEMO.</p></div></div>\n  <div class=\"tab-tools trade-actions\"><button id=\"tradeReload\" type=\"button\">Перечитать данные</button><button id=\"tradeSyncRecent\" type=\"button\">Обновить 3 дня</button><button id=\"tradeSyncHistory\" type=\"button\">Загрузить историю с 27-й недели</button></div>\n  <p id=\"tradeStatus\" role=\"status\"></p>\n  <div class=\"trade-metrics\" id=\"tradeMetrics\"></div>\n  <div class=\"trade-label-totals\" id=\"tradeLabelTotals\"></div>\n  <div class=\"tab-tools trade-filters\">\n    <select id=\"tradeGroup\" aria-label=\"Направление\"><option value=\"\">Госфинансы и Госзаказ</option><option value=\"ГФ\">Госфинансы</option><option value=\"ГЗ\">Госзаказ</option></select>\n    <select id=\"tradeTag\" aria-label=\"Метка Sendsay\"><option value=\"\">Все метки</option><option value=\"Market\">Market</option><option value=\"Project\">Project</option><option value=\"Event\">Event</option></select>\n    <select id=\"tradeWeek\" aria-label=\"Неделя\"><option value=\"\">Все недели</option></select>\n    <input id=\"tradeSearch\" placeholder=\"Тема или название кампании\" aria-label=\"Поиск торговых писем\">\n    <button id=\"tradeReset\" type=\"button\">Сбросить</button>\n  </div>\n  <div class=\"tablewrap\"><table class=\"trade-table\"><thead><tr><th>Дата и время</th><th>Направление</th><th>Метка</th><th>Тема письма</th><th class=\"num\">Доставлено</th><th class=\"num\">Открываемость</th><th class=\"num\">Кликабельность</th><th class=\"num\">Кликнули из открывших</th></tr></thead><tbody id=\"tradeRows\"><tr><td colspan=\"8\">Загружаю сведения…</td></tr></tbody></table></div>\n  <p class=\"trade-hint\">Источник: статистика выпусков Sendsay API по точным значениям меток (issue.label0–issue.label9). Письмо с несколькими метками учитывается в итогах один раз. Метрики не входят в DEMO R/Y/G.</p>\n</section>\n<section class=\"page\" id=\"page-news\"><div class=\"head\"><div><h1>Новости</h1><p>Как читают рассылки и какие материалы приносят демо.</p></div></div>\n<div class=\"tab-tools\"><button id=\"newsLettersTab\" aria-pressed=\"true\">Рассылки с новостями</button><button id=\"newsMaterialsTab\" aria-pressed=\"false\">Какие новости дают демо</button></div>\n<div id=\"newsLettersPanel\"><div class=\"tab-tools\"><input id=\"newsSearch\" placeholder=\"Поиск письма\"><select id=\"newsProduct\"><option value=\"\">Все продукты</option></select><button id=\"newsReload\">Обновить 3 дня</button><button id=\"newsReloadAll\">Обновить все письма</button></div><p id=\"newsStatus\" role=\"status\"></p><div class=\"registry\" id=\"newsRows\"></div><button id=\"newsMore\" class=\"hidden\">Показать ещё</button></div>\n<div id=\"newsMaterialsPanel\" class=\"hidden\"><h2>Какие новости дают демо</h2><p>Все материалы из загруженных новостных писем, включая статьи. Демо — по всем источникам переходов, а не только из рассылок. Повторы материалов учтены один раз.</p><div class=\"tab-tools\"><input id=\"newsMaterialSearch\" placeholder=\"Найти новость или статью\"><select id=\"newsMaterialGroup\"><option value=\"\">ГФ и ГЗ</option><option>ГФ</option><option>ГЗ</option></select><select id=\"newsMaterialWeek\"><option value=\"\">Все доступные недели</option></select><select id=\"newsMaterialFilter\"><option value=\"\">Все материалы</option><option value=\"zero\">Без демо</option><option value=\"green\">С зелёными демо</option></select><select id=\"newsMaterialSort\"><option value=\"green\">Сначала больше зелёных</option><option value=\"total\">Сначала больше всех демо</option></select></div><p id=\"newsMaterialStatus\" role=\"status\"></p><div id=\"newsMaterialSummary\" class=\"demand-summary\"></div><div id=\"newsMaterialRows\" class=\"registry\"></div></div></section>\n  <section class=\"page\" id=\"page-demand\"><div class=\"head\"><div><h1>Спрос: темы, которые дают демо</h1><p>Фактические письма Sendsay, которые дали DEMO. Триггеры включаются только тогда, когда их метка реально есть в статистике DEMO.</p></div><button id=\"demandReload\">Обновить спрос</button></div><div class=\"demand-filters tab-tools\"><select id=\"demandGroup\" aria-label=\"Группа продуктов спроса\"><option value=\"\">ГФ и ГЗ</option><option value=\"ГФ\">ГФ</option><option value=\"ГЗ\">ГЗ</option></select><input id=\"demandSearch\" placeholder=\"Найти тему: зарплата, закупки, ИИ…\" aria-label=\"Поиск темы спроса\"></div><p id=\"demandStatus\" role=\"status\"></p><div id=\"demandSummary\" class=\"demand-summary\"></div><div class=\"demand-panels\"><section class=\"calls-box\"><h2>Какие темы дают DEMO</h2><p>Источник истины здесь не темплан Вики, а факт: Campaign в статистике DEMO → точное письмо в Sendsay → тема письма. Одинаковые темы объединяются внутри продукта.</p><p>Каждая DEMO-метка считается один раз. Если одному Campaign соответствуют несколько фактических отправок, они показываются в доказательствах, но DEMO не суммируется повторно.</p><div id=\"demandDemo\" class=\"tablewrap\"></div></section></div></section><section class=\"page\" id=\"page-vio\"><div class=\"head\"><div><div class=\"eyebrow\">Спрос из ВИО</div><h1>Что спрашивают пользователи</h1><p>Здесь не просто рубрики и частотность. Главный слой — конкретная рабочая ситуация: что делают, с чем и какой ответ хотят получить.</p></div><button id=\"vioReload\">Обновить</button></div><div class=\"tab-tools vio-switch\"><button id=\"vioGz\" aria-pressed=\"true\">Госзаказ</button><button id=\"vioGf\" aria-pressed=\"false\">Госфинансы</button></div><div class=\"vio-period-control\"><span id=\"vioFreshness\"></span></div><p id=\"vioStatus\" role=\"status\"></p><div id=\"vioSummary\" class=\"demand-summary vio-summary\"></div><section class=\"panel calls-box vio-history-panel\"><div class=\"vio-history-head\"><div><h2>Динамика тем по всем месяцам</h2><p>Сравниваем доли тем и число вопросов по месяцам. Ноябрь показан по 18-е число.</p></div></div><div class=\"vio-months-grid\" id=\"vioMonthCards\"></div><div class=\"tab-tools vio-history-filters\"><input id=\"vioTrendSearch\" aria-label=\"Поиск темы в динамике\" placeholder=\"Поиск темы: КОСГУ, нацрежим, НМЦК…\"><select id=\"vioTrendSort\" aria-label=\"Сортировка динамики\"><option value=\"latest\">Сначала актуальные темы</option><option value=\"growth\">Сначала рост доли</option><option value=\"total\">По объёму за период</option></select></div><div id=\"vioTrendTable\" class=\"tablewrap\"></div><p class=\"vio-history-footnote\">Доля темы считается от всех вопросов направления за месяц. Изменение доли указано в процентных пунктах, а скорость публикации учитывает число дней в выборке.</p></section><div class=\"vio-overview-head\"><h2>Обзор спроса</h2><p>Сначала общий масштаб: какие темы доминируют, что растёт и какой результат хотят получить.</p></div><div class=\"vio-grid\"><section class=\"panel calls-box\"><h2>Большие темы</h2><p>Куда приходится основной объём вопросов в текущем месяце.</p><div id=\"vioTopics\"></div></section><section class=\"panel calls-box\"><h2>Что растёт</h2><p>Темы, доля которых выросла относительно прошлого месяца.</p><div id=\"vioRising\"></div></section><section class=\"panel calls-box\"><h2>Что хотят получить</h2><p>Проверить правомерность, оформить, посчитать, исправить ошибку или понять порядок действий.</p><div id=\"vioIntents\"></div></section></div><section class=\"panel calls-box vio-drill-panel\"><div class=\"vio-section-head\"><div><h2>Что именно внутри пяти крупнейших тем</h2><p>Откройте любую тему: внутри конкретные подтемы, вопросы по месяцам и изменение доли спроса. «Прочие» и спорная классификация видны отдельно.</p></div><span class=\"vio-section-hint\">Топ-5 последнего месяца</span></div><div id=\"vioDrilldown\" class=\"vio-drill-grid\"></div></section><section class=\"panel calls-box vio-concrete\"><div class=\"vio-section-head\"><div><h2>Что именно спрашивают</h2><p>Формулировки собраны из повторяющихся вопросов: действие + конкретный предмет + основной интент. Это уже можно использовать как основу для редакционных тем.</p></div><span class=\"vio-section-hint\">действие + предмет + интент</span></div><div id=\"vioConcrete\"></div></section><section class=\"panel calls-box vio-rubric-panel\"><details><summary>Ведущие рубрики исходной выгрузки</summary><p>Контрольный слой классификации. Для редакционной работы полезнее блок «Что именно спрашивают».</p><div id=\"vioRubrics\" class=\"vio-rubrics\"></div></details></section><p class=\"vio-note\">Тексты исходных вопросов используются только для классификации. На экран выводится агрегированный спрос, без самих пользовательских вопросов.</p></section>\n  <section class=\"page\" id=\"page-vika\"><div class=\"head\"><div><h1>План для Вики</h1><p>Письма из действующего рабочего плана. Полный текст и материалы — в каждой строке.</p></div></div><div class=\"tab-tools\"><select id=\"vikaPeriod\"><option>Текущий план</option></select><select id=\"vikaDate\" aria-label=\"Дата писем\"><option value=\"\">Все даты</option></select><input id=\"vikaSearch\" placeholder=\"Поиск по продукту, теме или сегменту\"><button id=\"vikaReload\">Обновить план</button></div><p id=\"vikaStatus\" role=\"status\"></p><p id=\"vikaSource\"></p><div class=\"registry\" id=\"vikaRows\"></div></section>\n  <section class=\"page\" id=\"page-calls\"><div class=\"head\"><div><h1>Звонки / Что продаёт</h1><p>Темы разговоров, потребности клиентов, возражения и подтверждающие фрагменты.</p></div></div><div class=\"panel calls-box\"><h2>Загрузить расшифровки</h2><p>Excel или CSV: «Номер действия», «sl_api_nr», «Анализ — Расшифровка звонков». Также можно загрузить отдельный разговор в TXT.</p><input id=\"callFiles\" type=\"file\" accept=\".xlsx,.csv,.txt\" multiple><p id=\"callImportStatus\" role=\"status\"></p><details><summary>Как обрабатываются разговоры</summary><p>Расшифровки сохраняются в служебной таблице. По кнопке анализа текст с маскировкой телефонов и электронной почты передаётся в OpenAI. Анализ требует настроенного API-ключа и оплачивается по тарифу API.</p></details></div><div class=\"tab-tools\"><button id=\"callsReload\">Обновить результаты</button><button id=\"callsAnalyze\" disabled>Проанализировать загруженные звонки</button><button id=\"callsStop\" class=\"hidden\">Остановить после текущей партии</button></div><p id=\"callsStatus\" role=\"status\"></p><div id=\"callsMetrics\"></div><div class=\"registry\" id=\"callsTopics\"></div><div id=\"callsDetail\" class=\"panel calls-box hidden\"></div><details class=\"calls-box\"><summary>История загрузок</summary><div id=\"callsImports\"></div></details></section>\n  <section class=\"page\" id=\"page-service\"><div class=\"head\"><div><div class=\"eyebrow\">Этап 7</div><h1>Служебное</h1><p>Источники, синхронизация, ошибки и дубли.</p></div></div><div class=\"placeholder\"><h2>Служебный экран</h2></div></section>\n</main>\n</div>";
(function(){
'use strict';
const BUILD='v2-mail-cache-2026-10-02-01';
const buttons=[...document.querySelectorAll('.navbtn')];
const pages=[...document.querySelectorAll('.page')];
let appData=null;
let activeWeek=null;
let sourceData=null;
let sourceGroup='Все';
let sourceProduct='';
let sourceWeek='';
let vioData=null;
let vioGroup='ГЗ';
let tradeData=null;
let tradeLoading=false;
let tradeSyncing=false;

const PAGE_STORAGE_KEY='analytics-active-page';
function validPage(name){return buttons.some(b=>b.dataset.page===name);}
function rememberedPage(){
 const hash=decodeURIComponent(String(location.hash||'').replace(/^#/,''));
 if(validPage(hash))return hash;
 try{const saved=localStorage.getItem(PAGE_STORAGE_KEY);if(validPage(saved))return saved;}catch(e){}
 return 'pulse';
}
function rememberPage(name){
 try{localStorage.setItem(PAGE_STORAGE_KEY,name);}catch(e){}
 if(location.hash!=='#'+name)history.replaceState(null,'','#'+name);
}
function openPage(name,persist=true){
 if(!validPage(name))name='pulse';
 if(name==='demand')loadDemand();
 if(name==='sources'&&!sourceData)loadSources();
 if(name==='vio'&&!vioData)loadVio();
 if(name==='trade'&&!tradeData)loadTrade();
 if(name==='vika'&&!vikaData)loadVika();
 if(name==='calls')loadCalls();
 if(name==='mail')loadRegistry();
 if(name==='thematic')loadThematicReports_(true);
 if(name==='news'){loadNewsAllIssues_().catch(()=>{});loadNewsRecent_();}
 buttons.forEach(b=>b.classList.toggle('active',b.dataset.page===name));
 pages.forEach(p=>p.classList.toggle('active',p.id==='page-'+name));
 if(persist)rememberPage(name);
}
buttons.forEach(b=>b.addEventListener('click',()=>openPage(b.dataset.page)));
window.addEventListener('analytics-authenticated',()=>{
  vikaOwnerMode=true;
  checkServer();
  loadData();
  const page=rememberedPage();
  if(page==='mail'){
    registryData=null;
    registryPromise=null;
    loadRegistry().catch(()=>{});
  }
  if(page==='thematic')loadThematicReports_(true);
  if(page==='news')loadNewsRecent_(true);
  if(page==='demand'){demandData=null;loadDemand(true);}
  if(page==='sources'){sourceData=null;loadSources();}
  if(page==='vio'){vioData=null;loadVio();}
  if(page==='trade'){tradeData=null;loadTrade();}
  if(page==='vika'){vikaData=null;loadVika();}
});
function setHealth(ok,text){document.getElementById('serverDot').className='dot '+(ok?'ok':'bad');document.getElementById('serverStatus').textContent=text;}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function n(v){const x=Number(v);return Number.isFinite(x)?x:0}
function fmt(v){return new Intl.NumberFormat('ru-RU').format(n(v))}
function pct(v){return new Intl.NumberFormat('ru-RU',{maximumFractionDigits:1}).format(n(v))+'%'}
function cleanDecision(t){return String(t||'').replace(/green/gi,'зелёных').replace(/yellow/gi,'жёлтых').replace(/red/gi,'красных')}
function progressTone(v){const p=n(v);if(p>=99)return'progress-good';if(p>=95)return'progress-warn';return'progress-low'}
function productClass(p){if(n(p.progress)>=100)return'done';if(n(p.green)+n(p.yellow)>=n(p.plan)&&n(p.plan)>0)return'reserve';return'risk'}
function productStatus(p){if(n(p.progress)>=100)return'План выполнен';if(n(p.green)+n(p.yellow)>=n(p.plan)&&n(p.plan)>0)return'Резерв есть';if(/школа/i.test(p.product||''))return'Дозревает';return'Нужен приток'}
function dateRu(v){if(!v)return'';const d=new Date(v);return Number.isNaN(d.getTime())?String(v):d.toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}
function isoMonday(year,week){const jan4=new Date(Date.UTC(year,0,4));const jan4day=jan4.getUTCDay()||7;const monday=new Date(jan4);monday.setUTCDate(jan4.getUTCDate()-(jan4day-1)+(week-1)*7);return monday}
function rangeLabel(year,week){const start=isoMonday(year,week),end=new Date(start);end.setUTCDate(start.getUTCDate()+6);const m=['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'];return start.getUTCMonth()===end.getUTCMonth()?`${start.getUTCDate()}–${end.getUTCDate()} ${m[end.getUTCMonth()]}`:`${start.getUTCDate()} ${m[start.getUTCMonth()]}–${end.getUTCDate()} ${m[end.getUTCMonth()]}`}

const RPC_PENDING=new Map();
window.addEventListener('message',e=>{const m=e.data||{};if(m.type!=='analytics-rpc-result'||!m.id)return;const p=RPC_PENDING.get(m.id);if(!p)return;RPC_PENDING.delete(m.id);m.ok?p.resolve(m.result):p.reject(new Error(m.error||'Ошибка сервера'));});
function rpc(method,...args){
 if(window.analyticsRpc)return window.analyticsRpc(method,...args);
 if(window.google&&google.script&&google.script.run){return new Promise((resolve,reject)=>{const r=google.script.run.withSuccessHandler(resolve).withFailureHandler(e=>reject(new Error(e&&e.message?e.message:String(e))));r[method](...args);});}
 if(window.parent!==window){return new Promise((resolve,reject)=>{const id='rpc-'+Date.now()+'-'+Math.random().toString(36).slice(2);RPC_PENDING.set(id,{resolve,reject});window.parent.postMessage({type:'analytics-rpc',id,method,args},'*');setTimeout(()=>{if(RPC_PENDING.has(id)){RPC_PENDING.delete(id);reject(new Error('Сервер не ответил вовремя'));}},30000);});}
 return Promise.reject(new Error('Нет соединения с Apps Script'));
}
function checkServer(){
 rpc('v2HealthCheck').then(r=>setHealth(Boolean(r&&r.ok),r&&r.ok?'GitHub Pages UI · сервер '+(r.backendBuild||'подключён'):'Сервер не ответил')).catch(e=>setHealth(false,'Ошибка сервера: '+e.message));
}

const LEGACY_PULSE_SYSTEM_FIX_={
  27:{'ГЗ Система':[65,24,32,71],'ГФ Система':[64,48,46,105]},
  28:{'ГЗ Система':[94,55,80,71],'ГФ Система':[73,55,89,105]},
  29:{'ГЗ Система':[104,41,55,71],'ГФ Система':[106,60,74,105]},
  30:{'ГЗ Система':[107,42,74,71],'ГФ Система':[213,86,108,105]},
  31:{'ГЗ Система':[163,55,89,71],'ГФ Система':[242,84,105,105]},
  32:{'ГЗ Система':[134,48,70,76],'ГФ Система':[179,69,102,100]},
  33:{'ГЗ Система':[146,59,70,76],'ГФ Система':[159,91,119,100]},
  34:{'ГЗ Система':[129,36,79,76],'ГФ Система':[176,82,113,100]},
  35:{'ГЗ Система':[110,43,53,76],'ГФ Система':[160,99,118,110]},
  36:{'ГЗ Система':[122,46,61,86],'ГФ Система':[209,90,112,200]},
  37:{'ГЗ Система':[111,39,68,86],'ГФ Система':[227,94,136,200]},
  38:{'ГЗ Система':[142,47,66,86],'ГФ Система':[155,79,98,200]},
  39:{'ГЗ Система':[104,29,62,86],'ГФ Система':[193,87,140,200]},
  40:{'ГЗ Система':[119,45,50,86],'ГФ Система':[211,69,97,200]}
};
function pulseDecisionClient_(p){
 if(n(p.green)>=n(p.plan)&&n(p.plan)>0)return'Дополнительный дожим не нужен: план выполнен.';
 if(n(p.green)+n(p.yellow)>=n(p.plan)&&n(p.plan)>0)return'Дожимаем жёлтых: их достаточно, чтобы закрыть текущий разрыв.';
 if(/школа/i.test(p.product||''))return'План ещё не закрыт: ждём дозревание и усиливаем дожим.';
 return'План ещё не закрыт: нужен дополнительный приток и дожим.';
}
function pulseAggregateClient_(products){
 const s=(products||[]).reduce((a,p)=>{a.red+=n(p.red);a.yellow+=n(p.yellow);a.green+=n(p.green);a.plan+=n(p.plan);return a;},{red:0,yellow:0,green:0,plan:0});
 s.progress=s.plan?Math.round(s.green/s.plan*1000)/10:0;
 s.potential=s.green+s.yellow;
 s.totalEvents=s.red+s.yellow+s.green;
 s.greenShare=s.totalEvents?Math.round(s.green/s.totalEvents*1000)/10:0;
 return s;
}
function repairLegacyPulse_(data){
 if(!data||!Array.isArray(data.weekDetails))return data;
 data.weekDetails.forEach(detail=>{
   const fixes=LEGACY_PULSE_SYSTEM_FIX_[Number(detail.week)];
   if(fixes){
     (detail.products||[]).forEach(p=>{
       const v=fixes[p.product];
       if(!v)return;
       p.red=v[0];p.yellow=v[1];p.green=v[2];p.plan=v[3];
       p.progress=p.plan?Math.round(p.green/p.plan*1000)/10:0;
       p.decision=pulseDecisionClient_(p);
     });
   }
   detail.summary=pulseAggregateClient_(detail.products||[]);
 });
 data.weeks=data.weekDetails.map(detail=>({week:detail.week,green:detail.summary.green,yellow:detail.summary.yellow,red:detail.summary.red,plan:detail.summary.plan,progress:detail.summary.progress}));
 const current=data.weekDetails.find(x=>Number(x.week)===Number(data.meta&&data.meta.currentWeek))||data.weekDetails[data.weekDetails.length-1];
 if(current){data.products=current.products;data.summary=current.summary;}
 data.meta=data.meta||{};
 data.meta.parserBuild='legacy-public-endpoint-with-verified-system-correction-20261005';
 return data;
}
const PULSE_PLAN_FALLBACK_={
  41:{'ГЗ Периодика':28,'ГФ Периодика':57,'ГЗ Система':95,'ГФ Система':210,'ГЗ Школа':27,'ГФ Школа':53},
  42:{'ГЗ Периодика':28,'ГФ Периодика':57,'ГЗ Система':92,'ГФ Система':215,'ГЗ Школа':27,'ГФ Школа':53},
  43:{'ГЗ Периодика':28,'ГФ Периодика':57,'ГЗ Система':92,'ГФ Система':220,'ГЗ Школа':27,'ГФ Школа':53},
  44:{'ГЗ Периодика':28,'ГФ Периодика':57,'ГЗ Система':92,'ГФ Система':220,'ГЗ Школа':27,'ГФ Школа':53},
  45:{'ГЗ Периодика':14,'ГФ Периодика':34,'ГЗ Система':45,'ГФ Система':93,'ГЗ Школа':7,'ГФ Школа':35},
  46:{'ГЗ Периодика':24,'ГФ Периодика':59,'ГЗ Система':80,'ГФ Система':250,'ГЗ Школа':20,'ГФ Школа':60},
  47:{'ГЗ Периодика':24,'ГФ Периодика':59,'ГЗ Система':80,'ГФ Система':250,'ГЗ Школа':20,'ГФ Школа':60},
  48:{'ГЗ Периодика':24,'ГФ Периодика':59,'ГЗ Система':80,'ГФ Система':250,'ГЗ Школа':20,'ГФ Школа':60},
  49:{'ГЗ Периодика':32,'ГФ Периодика':54,'ГЗ Система':100,'ГФ Система':250,'ГЗ Школа':16,'ГФ Школа':33},
  50:{'ГЗ Периодика':32,'ГФ Периодика':54,'ГЗ Система':100,'ГФ Система':250,'ГЗ Школа':16,'ГФ Школа':33},
  51:{'ГЗ Периодика':32,'ГФ Периодика':54,'ГЗ Система':100,'ГФ Система':250,'ГЗ Школа':16,'ГФ Школа':33},
  52:{'ГЗ Периодика':32,'ГФ Периодика':54,'ГЗ Система':100,'ГФ Система':250,'ГЗ Школа':16,'ГФ Школа':33},
  53:{'ГЗ Периодика':11,'ГФ Периодика':14,'ГЗ Система':21,'ГФ Система':67,'ГЗ Школа':1,'ГФ Школа':3}
};
function currentIsoWeekClient_(){
 const now=new Date(),d=new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate(),12));
 const day=d.getUTCDay()||7;
 d.setUTCDate(d.getUTCDate()+4-day);
 const start=new Date(Date.UTC(d.getUTCFullYear(),0,1));
 return Math.ceil((((d-start)/86400000)+1)/7);
}
function ensureCalendarPulseWeek_(data){
 if(!data||!Array.isArray(data.weekDetails))return data;
 data.meta=data.meta||{};
 const week=currentIsoWeekClient_();
 data.meta.calendarWeek=week;
 data.meta.currentWeek=week;
 data.meta.year=new Date().getFullYear();

 let detail=data.weekDetails.find(x=>Number(x.week)===week);
 if(!detail){
   const plans=PULSE_PLAN_FALLBACK_[week]||{};
   const order=['ГЗ Периодика','ГЗ Система','ГЗ Школа','ГФ Периодика','ГФ Система','ГФ Школа'];
   const products=order.map(product=>{
     const plan=n(plans[product]);
     const p={product,red:0,yellow:0,green:0,plan,progress:0};
     p.decision=pulseDecisionClient_(p);
     return p;
   });
   detail={week,products,summary:pulseAggregateClient_(products)};
   data.weekDetails.push(detail);
   data.weekDetails.sort((a,b)=>Number(a.week)-Number(b.week));
 }
 data.weeks=data.weekDetails.map(item=>({
   week:item.week,
   green:n(item.summary?.green),
   yellow:n(item.summary?.yellow),
   red:n(item.summary?.red),
   plan:n(item.summary?.plan),
   progress:n(item.summary?.progress)
 }));
 data.products=detail.products;
 data.summary=detail.summary;
 return data;
}
function pulseHasCurrentWeekFact_(data){
 const week=currentIsoWeekClient_();
 const detail=(data&&Array.isArray(data.weekDetails)?data.weekDetails:[]).find(x=>Number(x.week)===week);
 if(!detail)return false;
 return (detail.products||[]).some(p=>n(p.red)>0||n(p.yellow)>0||n(p.green)>0);
}
async function loadPulseStaticCurrent_(){
 try{
   const response=await fetch('pulse-current.json?ts='+Date.now(),{cache:'no-store'});
   if(!response.ok)return null;
   const snapshot=await response.json();
   const week=currentIsoWeekClient_();
   if(!snapshot||Number(snapshot.week)!==week||!Array.isArray(snapshot.products))return null;
   if(!snapshot.products.some(p=>n(p.red)>0||n(p.yellow)>0||n(p.green)>0))return null;
   return snapshot;
 }catch(_){
   return null;
 }
}
function applyPulseStaticCurrent_(data,snapshot){
 if(!snapshot)return data;
 const week=Number(snapshot.week),plans=PULSE_PLAN_FALLBACK_[week]||{};
 const rawByProduct=new Map((snapshot.products||[]).map(p=>[String(p.product||''),p]));
 const order=['ГЗ Периодика','ГЗ Система','ГЗ Школа','ГФ Периодика','ГФ Система','ГФ Школа'];
 const products=order.map(product=>{
   const raw=rawByProduct.get(product)||{};
   const plan=n(raw.plan)||n(plans[product]);
   const p={product,red:n(raw.red),yellow:n(raw.yellow),green:n(raw.green),plan,progress:plan?Math.round(n(raw.green)/plan*1000)/10:0};
   p.decision=pulseDecisionClient_(p);
   return p;
 });
 const detail={week,products,summary:pulseAggregateClient_(products)};
 data=data&&typeof data==='object'?data:{};
 data.weekDetails=Array.isArray(data.weekDetails)?data.weekDetails:[];
 const at=data.weekDetails.findIndex(x=>Number(x.week)===week);
 if(at>=0)data.weekDetails[at]=detail;else data.weekDetails.push(detail);
 data.weekDetails.sort((a,b)=>Number(a.week)-Number(b.week));
 data.weeks=data.weekDetails.map(item=>({week:item.week,green:n(item.summary?.green),yellow:n(item.summary?.yellow),red:n(item.summary?.red),plan:n(item.summary?.plan),progress:n(item.summary?.progress)}));
 data.meta=data.meta||{};
 data.meta.calendarWeek=week;
 data.meta.currentWeek=week;
 data.meta.year=Number(snapshot.year)||new Date().getFullYear();
 data.meta.sourceReadAt=snapshot.generatedAt||data.meta.sourceReadAt||'';
 data.meta.sourceUrl=snapshot.sourceUrl||data.meta.sourceUrl||'';
 data.meta.parserBuild='pulse-static-source-fallback-20261030';
 data.products=detail.products;
 data.summary=detail.summary;
 return data;
}
function pulseCurrentScore_(data){
 const week=currentIsoWeekClient_();
 const detail=(data&&Array.isArray(data.weekDetails)?data.weekDetails:[]).find(x=>Number(x.week)===week);
 const products=detail?.products||[];
 return products.reduce((s,p)=>({
   green:s.green+n(p.green),
   total:s.total+n(p.red)+n(p.yellow)+n(p.green)
 }),{green:0,total:0});
}
function pulseSnapshotScore_(snapshot){
 return (snapshot?.products||[]).reduce((s,p)=>({
   green:s.green+n(p.green),
   total:s.total+n(p.red)+n(p.yellow)+n(p.green)
 }),{green:0,total:0});
}
async function pulseWithStaticFallback_(data){
 let normalized=ensureCalendarPulseWeek_(data&&Array.isArray(data.weekDetails)?data:{meta:{},weekDetails:[]});
 const snapshot=await loadPulseStaticCurrent_();
 if(!snapshot)return normalized;
 const live=pulseCurrentScore_(normalized),staticScore=pulseSnapshotScore_(snapshot);
 // Green is the dashboard's primary "Факт". A stale backend may already have
 // red/yellow rows for the week while all Green values are still zero.
 // Prefer the verified source snapshot whenever it is strictly more complete;
 // once the live source catches up and exceeds the snapshot, live wins again.
 const staticIsMoreComplete=
   staticScore.green>live.green ||
   (staticScore.green===live.green && staticScore.total>live.total);
 return staticIsMoreComplete?applyPulseStaticCurrent_(normalized,snapshot):normalized;
}
async function loadPulseData_(){
 let freshError=null;
 try{
   // Fresh source is authoritative. The stored sheet is only an emergency fallback:
   // it can lag behind DEMO maturation even within the same working day.
   const fresh=repairLegacyPulse_(await rpc('getPulseDataFresh'));
   return await pulseWithStaticFallback_(fresh);
 }catch(error){
   freshError=error;
 }
 try{
   const stored=await rpc('getPulseDataStoredUi');
   return await pulseWithStaticFallback_(stored);
 }catch(storedError){
   const fallback=await pulseWithStaticFallback_({meta:{},weekDetails:[]});
   if(pulseHasCurrentWeekFact_(fallback))return fallback;
   throw freshError||storedError;
 }
}
async function loadData(){
 const btn=document.getElementById('refreshBtn');btn.disabled=true;btn.textContent='Читаю DEMO…';
 document.getElementById('pulseError').classList.add('hidden');
 try{
   const data=await loadPulseData_();
   appData=data;activeWeek=data.meta.currentWeek;setupWeeks();renderSelectedWeek();
 }catch(err){showError(err&&err.message?err.message:String(err));}
 finally{btn.disabled=false;btn.textContent='Обновить последние 3 дня';}
}
function showRefreshError(msg){
 const b=document.getElementById('pulseError');
 b.textContent='Не удалось обновить последние 3 дня: '+msg;
 b.classList.remove('hidden');
}
async function refreshLast3Days(){
 const buttons=[
   document.getElementById('refreshBtn'),
   document.getElementById('mailReload'),
   document.getElementById('newsReload')
 ].filter(Boolean);
 buttons.forEach(button=>{button.disabled=true;});

 document.getElementById('pulseError').classList.add('hidden');
 try{
   buttons.forEach(button=>button.textContent='Обновляю Sendsay…');
   try{
     await rpc('syncSendsayApiLast3Days');
     await rpc('syncDemoStats');
   }catch(syncError){
     const message=String(syncError&&syncError.message?syncError.message:syncError||'');
     if(!/Требуется вход|Сеанс Google|недоступен|not found|not sufficient|permissions/i.test(message))throw syncError;
   }

   buttons.forEach(button=>button.textContent='Забираю 3 дня…');
   const recent=await rpc('getMailRegistryRecentUi',3);
   await mergeRegistryRecent_(recent);

   const recentMail=(registryData||[]).filter(item=>
     !isNewsMail(item)&&
     (!recent.from||item.date>=recent.from)&&
     (!recent.to||item.date<=recent.to)
   );
   buttons.forEach(button=>button.textContent='Загружаю тексты…');
   await preloadMailBodyPreviews_(recentMail,progress=>{
     buttons.forEach(button=>button.textContent='Тексты '+progress.done+'/'+progress.total+'…');
   });

   buttons.forEach(button=>button.textContent='Обновляю Пульс…');
   const data=await loadPulseData_();
   appData=data;activeWeek=data.meta.currentWeek;setupWeeks();renderSelectedWeek();

   if(registryData)renderDemand();
   setHealth(true,'Последние 3 дня перечитаны из свежего серверного хранилища · история осталась в браузере');
 }catch(err){
   showRefreshError(err&&err.message?err.message:String(err));
   setHealth(false,'Ошибка обновления последних 3 дней');
 }finally{
   buttons.forEach(button=>{
     button.disabled=false;
     button.textContent=button.id==='refreshBtn'?'Обновить последние 3 дня':'Обновить 3 дня';
   });
 }
}
async function refreshAllMailRegistry(){
 const buttons=[
   document.getElementById('refreshAllMailBtn'),
   document.getElementById('mailReloadAll'),
   document.getElementById('newsReloadAll')
 ].filter(Boolean);

 buttons.forEach(button=>{button.disabled=true;button.textContent='Загружаю всю историю…';});
 ['mail','news'].forEach(k=>document.getElementById(k+'Status').textContent='Обновляю полный архив писем из служебного хранилища…');

 try{
   await fetchFullRegistryPaged_();
   const demoRows=(registryData||[]).filter(item=>!isNewsMail(item));
   const latestWeek=Math.max(0,...demoRows.map(mailWeek_).filter(Boolean));
   const newestWeekRows=demoRows.filter(item=>mailWeek_(item)===latestWeek);
   buttons.forEach(button=>button.textContent='Загружаю тексты свежей недели…');
   await preloadMailBodyPreviews_(newestWeekRows,progress=>{
     buttons.forEach(button=>button.textContent='Тексты '+progress.done+'/'+progress.total+'…');
   },120);
   renderDemand();
   setHealth(true,'Полный архив писем обновлён · тексты свежей недели сохранены · в браузере '+fmt((registryData||[]).length)+' записей');
 }catch(err){
   ['mail','news'].forEach(k=>document.getElementById(k+'Status').textContent='Не удалось обновить полный архив: '+(err&&err.message?err.message:String(err)));
   setHealth(false,'Ошибка полного обновления писем');
 }finally{
   buttons.forEach(button=>{button.disabled=false;button.textContent='Обновить все письма';});
 }
}
function showError(msg){document.getElementById('pulseLoading').classList.add('hidden');document.getElementById('pulseContent').classList.add('hidden');const b=document.getElementById('pulseError');b.textContent='Не удалось загрузить Пульс: '+msg;b.classList.remove('hidden')}
function setupWeeks(){
 const meta=appData.meta||{},year=meta.year||new Date().getFullYear(),weeks=appData.weekDetails||[];
 document.getElementById('currentWeekBadge').textContent=`Сейчас: неделя ${meta.calendarWeek||'—'} · ${meta.calendarWeek?rangeLabel(year,meta.calendarWeek):'—'}`;
 const select=document.getElementById('weekSelect');
 select.innerHTML=weeks.slice().reverse().map(w=>`<option value="${w.week}" ${w.week===activeWeek?'selected':''}>Показаны: неделя ${w.week} · ${rangeLabel(year,w.week)}</option>`).join('');
 select.onchange=()=>{activeWeek=Number(select.value);renderSelectedWeek()};
}
function renderSelectedWeek(){
 const meta=appData.meta||{},year=meta.year||new Date().getFullYear();
 const detail=(appData.weekDetails||[]).find(w=>Number(w.week)===Number(activeWeek));
 if(!detail){showError('В источнике нет данных выбранной недели.');return}
 const productOrder=['ГЗ Периодика','ГФ Периодика','ГЗ Система','ГФ Система','ГЗ Школа','ГФ Школа'];
 const products=(detail.products||[]).slice().sort((a,b)=>productOrder.indexOf(a.product)-productOrder.indexOf(b.product));
 document.getElementById('pulseLoading').classList.add('hidden');document.getElementById('pulseContent').classList.remove('hidden');
 const current=Number(activeWeek)===Number(meta.calendarWeek);
 document.getElementById('freshNote').textContent=current?`Текущая неделя ${activeWeek} (${rangeLabel(year,activeWeek)}): факт ещё накапливается.`:`Неделя ${activeWeek} (${rangeLabel(year,activeWeek)}): показываем текущий дозревший факт из исходной таблицы, а не старый кэш.`;
 document.getElementById('sourceStamp').textContent='Источник прочитан '+dateRu(meta.sourceReadAt);
 document.getElementById('products').innerHTML=products.map(p=>{const cls=productClass(p),gap=Math.max(0,n(p.plan)-n(p.green)),total=n(p.red)+n(p.yellow)+n(p.green);return `<article class="product ${cls}"><div class="producttop"><h3>${esc(p.product)}</h3><span class="status ${cls}">${productStatus(p)}</span></div><div class="metricrow"><div class="metricbox fact"><span>Факт</span><strong>${fmt(p.green)}</strong><small>зелёных демо</small></div><div class="metricbox plan"><span>План</span><strong>${fmt(p.plan)}</strong><small>зелёных демо</small></div><div class="metricbox progress ${progressTone(p.progress)}"><span>Выполнение</span><strong>${pct(p.progress)}</strong><small>до плана ${fmt(gap)}</small></div></div><div class="bar"><i style="width:${Math.min(100,n(p.progress))}%"></i></div><div class="gapline"><span>Факт <b>${fmt(p.green)}</b> из <b>${fmt(p.plan)}</b></span><span>До плана <b>${fmt(gap)}</b></span></div><div class="triplet"><div class="mini"><span>Зелёные</span><b>${fmt(p.green)}</b></div><div class="mini reserve"><span>Жёлтые</span><b>${fmt(p.yellow)}</b></div><div class="mini red"><span>Красные</span><b>${fmt(p.red)}</b></div></div><div class="green-share"><span>Доля зелёных из всех полученных демо</span><strong>${total>0?pct(n(p.green)/total*100):"—"}</strong><small>${fmt(p.green)} из ${fmt(total)} демо</small></div><div class="decision"><b>Что делать</b>${esc(cleanDecision(p.decision))}<small>Зелёные + жёлтые: ${fmt(n(p.green)+n(p.yellow))} при плане ${fmt(p.plan)}</small></div></article>`}).join('');
 document.getElementById('decisions').innerHTML=products.map(p=>`<div class="decisionrow"><b>${esc(p.product)}</b><span>разрыв ${fmt(Math.max(0,n(p.plan)-n(p.green)))}</span><p>${esc(cleanDecision(p.decision))}</p></div>`).join('');
 const weeks=appData.weeks||[],maxPlan=Math.max(1,...weeks.map(w=>n(w.plan)));
 document.getElementById('weeks').innerHTML=weeks.slice(-8).map(w=>`<div class="weekrow" data-week="${w.week}"><span><b>Неделя ${w.week}</b>${rangeLabel(year,w.week)}</span><div class="weekbar"><i style="width:${Math.min(100,n(w.green)/maxPlan*100)}%"></i></div><b>${fmt(w.green)} / ${fmt(w.plan)}</b></div>`).join('');
 document.querySelectorAll('.weekrow').forEach(row=>row.addEventListener('click',()=>{activeWeek=Number(row.dataset.week);document.getElementById('weekSelect').value=String(activeWeek);renderSelectedWeek()}));
}


let registryData=null,registryPromise=null,registryCacheSavedAt='';
const registryLimits={mail:100,news:100};
const REGISTRY_CACHE_DB='analytics-center-cache';
const REGISTRY_CACHE_STORE='kv';
const REGISTRY_CACHE_KEY='mail-registry-v7';
const REGISTRY_CACHE_VERSION=7;
const TRADE_CACHE_KEY_='trade-mail-registry-v1';
let tradeCacheSavedAt_='';
let tradeLastServerReadAt_=0;
const TRADE_CACHE_RECHECK_MS_=10*60*1000;
let registryCacheTimer=null;
let newsBodyPreloadTimer=null,newsBodyPreloadPromise=null;
function scheduleNewsBodyPreload_(){
 clearTimeout(newsBodyPreloadTimer);
 newsBodyPreloadTimer=setTimeout(()=>preloadLatestNewsBodies_(),100);
}
async function preloadLatestNewsBodies_(){
 if(newsBodyPreloadPromise||(!registryData&&!newsRecentData_))return newsBodyPreloadPromise;
 const news=newsRowsCurrent_();
 const latestWeek=Math.max(0,...news.map(mailWeek_).filter(Boolean));
 const rows=latestWeek?news.filter(item=>mailWeek_(item)===latestWeek):news.slice(0,80);
 if(!rows.length)return null;
 const status=document.getElementById('newsStatus');
 newsBodyPreloadPromise=preloadMailBodyPreviews_(rows,progress=>{
   if(status)status.textContent='Загружаю тексты новостей… '+progress.done+'/'+progress.total;
 },80,true).finally(()=>{newsBodyPreloadPromise=null;});
 return newsBodyPreloadPromise;
}

// Verified direct DEMO facts are refreshed separately from the Sendsay archive.
const MAIL_DEMO_BUILD_='20261016-demo-match-01';
let mailDemoPromise=null,mailDemoTimer=null,mailDemoState='idle',mailDemoMessage='';
function mailSendingId_(value){return String(value||'').replace(/^import-/,'');}
function mailEvidenceCellKey_(e,w){
 return JSON.stringify([e.sourceUrl||e.source||'',e.product||'',e.campaign||'',Number(w.week)]);
}
function mailDemoTotals_(rows){
 const cells=new Map(),evidence=new Map();let checked=0,unmatched=0;
 (rows||[]).forEach(m=>{
  if(m.demoVerifiedBuild!==MAIL_DEMO_BUILD_)return;
  checked++;if(!m.hasDemoData)unmatched++;
  (m.demoEvidence||[]).forEach(e=>{
   const ek=JSON.stringify([e.sourceUrl||e.source||'',e.product||'',e.campaign||'']);
   let entry=evidence.get(ek);
   if(!entry){entry={...e,weeks:[],red:0,yellow:0,green:0};evidence.set(ek,entry);}
   (e.weeks||[]).forEach(w=>{
    const key=mailEvidenceCellKey_(e,w);if(cells.has(key))return;
    const cell={week:Number(w.week),red:n(w.red),yellow:n(w.yellow),green:n(w.green)};
    cells.set(key,cell);entry.weeks.push(cell);
    for(const k of ['red','yellow','green'])entry[k]+=cell[k];
   });
  });
 });
 const result={red:0,yellow:0,green:0,checked,unmatched,evidence:[...evidence.values()]};
 cells.forEach(w=>{for(const k of ['red','yellow','green'])result[k]+=w[k];});
 return result;
}
function applyMailDemoEvidence_(emails,data){
 if(!data||data.ok!==true||!Array.isArray(data.evidence))throw new Error('Сервер не вернул проверенный DEMO-факт. Старые значения сохранены.');
 const bySending=new Map(),readAt=String(data.readAt||new Date().toISOString());
 const count=value=>{const x=Number(value);if(!Number.isFinite(x)||x<0)throw new Error('В DEMO-факте некорректное число. Значения не изменены.');return x;};
 data.evidence.forEach(f=>{
  if(!f||!Array.isArray(f.sendings)||!Array.isArray(f.weeks)||!f.product||!f.factCampaign)throw new Error('Неполная запись DEMO. Значения не изменены.');
  const weeks=f.weeks.map(w=>{
   if(!w||!Number.isInteger(Number(w.week))||Number(w.week)<1||Number(w.week)>53)throw new Error('Некорректная неделя DEMO.');
   return {week:Number(w.week),red:count(w.red),yellow:count(w.yellow),green:count(w.green)};
  });
  const seen=new Set();
  f.sendings.forEach(s=>{
   const id=mailSendingId_(s&&s.id);if(!id||seen.has(id))return;seen.add(id);
   if(!bySending.has(id))bySending.set(id,[]);
   bySending.get(id).push({fact:f,weeks});
  });
 });
 // Prepare the entire result before mutating the displayed archive.
 const changes=[];
 (emails||[]).filter(m=>!isNewsMail(m)).forEach(m=>{
  const week=mailWeek_(m);if(!week)throw new Error('У письма не определена неделя отправки.');
  const evidence=[];
  (bySending.get(mailSendingId_(m.id))||[]).forEach(({fact:f,weeks})=>{
   if(String(f.product)!==String(m.product))return;
   const eligible=weeks.filter(w=>w.week>=week);
   if(!eligible.length)return;
   evidence.push({product:f.product,campaign:f.factCampaign,source:f.demoSource,sourceUrl:f.demoSourceUrl,weeks:eligible});
  });
  const sums=mailDemoTotals_([{demoVerifiedBuild:MAIL_DEMO_BUILD_,hasDemoData:evidence.length>0,demoEvidence:evidence}]);
  changes.push({m,fields:{red:sums.red,yellow:sums.yellow,green:sums.green,potential:sums.yellow+sums.green,
   demoEvidence:sums.evidence,hasDemoData:sums.evidence.length>0,demoVerifiedBuild:MAIL_DEMO_BUILD_,demoCheckedAt:readAt,
   demoMatchStatus:sums.evidence.length?'Связано по фактическому ID отправки и Campaign':'Нет точного сопоставления Campaign',
   note:sums.evidence.length?'DEMO из исходной статистики: с недели отправки, включая последующие недели. Один факт Campaign учитывается в сводке один раз.':'В доступном DEMO-факте точная связь с этой отправкой не найдена. Это не подтверждение нулевой эффективности письма.'}});
 });
 changes.forEach(({m,fields})=>Object.assign(m,fields));
 return {readAt,checked:changes.length,matched:changes.filter(x=>x.fields.hasDemoData).length};
}
function mailDirectDemoHtml_(m){
 if(m.demoVerifiedBuild!==MAIL_DEMO_BUILD_)return '<small>DEMO ожидают проверки</small>';
 if(!m.hasDemoData)return '<small>Нет точного сопоставления Campaign</small>';
 return 'R '+fmt(m.red)+' / Y '+fmt(m.yellow)+' / G '+fmt(m.green)+'<small>Прямые DEMO по Campaign</small>';
}
function ensureMailDemoUi_(){
 if(!document.getElementById('mailDemoReload')){
  const anchor=document.getElementById('mailReloadAll');if(!anchor)return;
  const button=document.createElement('button');button.type='button';button.id='mailDemoReload';button.textContent='Обновить DEMO';
  button.onclick=()=>refreshMailDemo_();anchor.after(button);
  const status=document.createElement('p');status.id='mailDemoStatus';status.setAttribute('role','status');
  document.getElementById('mailStatus').after(status);
 }
 const button=document.getElementById('mailDemoReload'),status=document.getElementById('mailDemoStatus');
 if(button)button.disabled=mailDemoState==='loading'||!registryData;
 if(status)status.textContent=mailDemoMessage||'Прямые DEMO проверяются отдельно от загрузки писем. Content / Term показывает результат материалов, а не письма.';
}
function scheduleMailDemoCheck_(){
 ensureMailDemoUi_();clearTimeout(mailDemoTimer);
 mailDemoTimer=setTimeout(()=>refreshMailDemo_(),150);
}
async function refreshMailDemo_(){
 if(mailDemoPromise)return mailDemoPromise;
 if(!registryData)return;
 const current=registryData;
 mailDemoState='loading';mailDemoMessage='Читаю свежую «Статистику по ДЕМО» и проверяю точные связи с письмами…';ensureMailDemoUi_();
 mailDemoPromise=(async()=>{
  try{
   const data=await rpc('getDemandEvidenceUi');
   if(current!==registryData)return;
   const result=applyMailDemoEvidence_(current,data);
   mailDemoState='ready';mailDemoMessage='DEMO проверены '+dateRu(result.readAt)+' · сопоставлено '+fmt(result.matched)+' из '+fmt(result.checked)+' отправок. Без точной связи: '+fmt(result.checked-result.matched)+'.';
   renderRegistries();scheduleRegistryCacheSave_();
  }catch(e){
   mailDemoState='error';mailDemoMessage='Не удалось обновить DEMO: '+String(e&&e.message||e)+'. Предыдущие значения сохранены; свежесть DEMO не подтверждена.';
  }finally{
   mailDemoPromise=null;ensureMailDemoUi_();
   if(current!==registryData&&registryData)scheduleMailDemoCheck_();
  }
 })();
 return mailDemoPromise;
}
function mailMaterialIds_(value){
 const raw=String(value||'');
 return [...new Set((raw.startsWith('logical:')?raw.slice(8).split(','):[raw]).filter(Boolean))];
}


function isNewsMail(x){return /^Gosfinansi_letter_news_GF_digest(?:_|$)/i.test(x.campaign||'')||/^letter_news_goszakaz_regular_news_digest(?:_|$)/i.test(x.campaign||'');}
function keepMailInReport_(x){
 if(isNewsMail(x))return true;
 const text=[x&&x.campaign,x&&x.segment,x&&x.type,x&&x.fileName,x&&x.issueName,x&&x.name].filter(Boolean).join(' ');
 // Вкладка «Письма» содержит только DEMO-рассылки.
 if(/trigg?er|триггер/i.test(text))return false;
 const type=String(x&&x.type||'').trim().toLowerCase();
 return type==='demo'||/(?:^|[_\s|])demo(?:[_\s|]|$)/i.test(text);
}
function mailDate(x){const t=String(x.time||'00:00').split(':').map(v=>v.padStart(2,'0')).join(':');return String(x.date||'')+'T'+t;}
function mailWeek_(x){
 const ready=Number(x&&x.week);
 if(ready)return ready;
 const iso=String(x&&x.date||'');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(iso))return 0;
 const d=new Date(iso+'T12:00:00Z');
 const day=d.getUTCDay()||7;
 d.setUTCDate(d.getUTCDate()+4-day);
 const start=new Date(Date.UTC(d.getUTCFullYear(),0,1));
 return Math.ceil((((d-start)/86400000)+1)/7);
}
function populateMailWeeks_(){
 const select=document.getElementById('mailWeek');
 if(!select)return;
 const previous=select.value;
 const mailRows=(registryData||[]).filter(x=>!isNewsMail(x));
 const weeks=[...new Set(mailRows.map(mailWeek_).filter(Boolean))].sort((a,b)=>b-a);
 let year=new Date().getFullYear();
 const first=mailRows.find(x=>/^\d{4}-/.test(String(x.date||'')));
 if(first)year=Number(String(first.date).slice(0,4))||year;
 select.innerHTML='<option value="">Все недели</option>'+weeks.map(w=>'<option value="'+w+'">Неделя '+w+' · '+esc(rangeLabel(year,w))+'</option>').join('');
 if(previous&&weeks.includes(Number(previous)))select.value=previous;
 else if(weeks.length)select.value=String(weeks[0]);
}
function mailWeekSummaryHtml_(rows,selectedWeek){
 const logical=logicalMailRows_(rows||[]);
 if(!logical.length)return '<div class="mail-week-note">Писем по выбранным условиям нет.</div>';

 if(!selectedWeek){
   const weeks=[...new Set(logical.map(mailWeek_).filter(Boolean))].sort((a,b)=>a-b);
   if(!weeks.length)return '<div class="mail-week-note">Не удалось определить недели по письмам.</div>';

   const productOrder=['ГЗ Периодика','ГЗ Система','ГЗ Школа','ГФ Периодика','ГФ Система','ГФ Школа'];
   const map=new Map();

   logical.forEach(x=>{
     const product=String(x.product||'Не указано');
     const week=mailWeek_(x);
     if(!week)return;
     if(!map.has(product))map.set(product,{product,total:0,weeks:{}});
     const row=map.get(product);
     const delivered=n(x.delivered);
     row.total+=delivered;
     row.weeks[week]=(row.weeks[week]||0)+delivered;
   });

   const products=[...map.values()].sort((a,b)=>{
     const ai=productOrder.indexOf(a.product),bi=productOrder.indexOf(b.product);
     if(ai>=0||bi>=0)return (ai<0?999:ai)-(bi<0?999:bi);
     return a.product.localeCompare(b.product,'ru');
   });

   const weekTotals={};
   weeks.forEach(w=>weekTotals[w]=0);
   products.forEach(r=>weeks.forEach(w=>weekTotals[w]+=n(r.weeks[w])));
   const grandTotal=products.reduce((sum,r)=>sum+n(r.total),0);

   const header='<tr><th>Продукт</th>'+
     weeks.map(w=>'<th>W'+w+'</th>').join('')+
     '<th>Итого</th></tr>';

   const body=products.map(r=>
     '<tr><td><b>'+esc(r.product)+'</b></td>'+
     weeks.map(w=>'<td>'+fmt(r.weeks[w]||0)+'</td>').join('')+
     '<td><b>'+fmt(r.total)+'</b></td></tr>'
   ).join('');

   const footer='<tr><td><b>Все продукты</b></td>'+
     weeks.map(w=>'<td><b>'+fmt(weekTotals[w]||0)+'</b></td>').join('')+
     '<td><b>'+fmt(grandTotal)+'</b></td></tr>';

   return '<div class="mail-week-head"><div><b>Доставлено по неделям</b>'+
     '<span>По строкам — продукты, по столбцам — недели. В ячейках сумма доставленных DEMO-писем.</span></div></div>'+
     '<div class="registry mail-week-table"><table><thead>'+header+'</thead><tbody>'+body+'</tbody><tfoot>'+footer+'</tfoot></table></div>';
 }

 const preferred=['Живые','Дожим демо','Все доступные','Клики','Демо','Несколько сегментов'];
 const segmentSet=new Set(logical.map(x=>String(x.segment||'Демо')));
 const segments=[...segmentSet].sort((a,b)=>{
   const ai=preferred.indexOf(a),bi=preferred.indexOf(b);
   if(ai>=0||bi>=0)return (ai<0?999:ai)-(bi<0?999:bi);
   return a.localeCompare(b,'ru');
 });
 const map=new Map();
 logical.forEach(x=>{
   const product=String(x.product||'Не указано'),segment=String(x.segment||'Демо');
   if(!map.has(product))map.set(product,{product,total:0,red:0,yellow:0,green:0,segments:{}});
   const row=map.get(product),delivered=n(x.delivered);
   row.total+=delivered;
   row.red+=n(x.red);
   row.yellow+=n(x.yellow);
   row.green+=n(x.green);
   row.segments[segment]=(row.segments[segment]||0)+delivered;
 });
 map.forEach(r=>{const t=mailDemoTotals_(logical.filter(m=>String(m.product||'Не указано')===r.product));r.red=t.red;r.yellow=t.yellow;r.green=t.green;r.demoChecked=t.checked;r.demoUnmatched=t.unmatched;});
 const products=[...map.values()].sort((a,b)=>a.product.localeCompare(b.product,'ru'));
 const header='<tr><th>Продукт</th>'+segments.map(s=>'<th>'+esc(s)+'</th>').join('')+'<th>Доставлено всего</th><th>DEMO R / Y / G</th></tr>';
 const body=products.map(r=>'<tr><td><b>'+esc(r.product)+'</b></td>'+segments.map(s=>'<td>'+fmt(r.segments[s]||0)+'</td>').join('')+'<td><b>'+fmt(r.total)+'</b></td><td>'+(!r.demoChecked?'DEMO не проверены':'<b class="demo-r">'+fmt(r.red)+'</b> / <b class="demo-y">'+fmt(r.yellow)+'</b> / <b class="demo-g">'+fmt(r.green)+'</b><small>Без точной связи: '+fmt(r.demoUnmatched)+'</small>')+'</td></tr>').join('');
 return '<div class="mail-week-head"><div><b>Доставлено за неделю '+esc(String(selectedWeek))+'</b><span>Сумма доставленных писем по сегментам и продуктам. Справа — подтверждённые DEMO по Campaign с недели отправки, включая дозревание. Повторы факта не суммируются.</span></div></div><div class="registry mail-week-table"><table><thead>'+header+'</thead><tbody>'+body+'</tbody></table></div>';
}
function safeLink(url,label){return /^https?:\/\//i.test(String(url||''))?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`:'';}

function mailBodyRef_(x){
 const direct=String(x&&x.bodyRef||'').trim();
 if(/^(?:52|61):\d+$/.test(direct))return direct;
 const id=String(x&&x.id||'').replace(/^import-/i,'').replace(/^api:/i,'');
 const m=id.match(/(?:^|,)(52|61):(\d+)(?:,|$)/);
 return m?m[1]+':'+m[2]:'';
}
function mailBodyPayloadHtml_(data){
 const title=String(data&&data.subject||'').trim();
 const text=String(data&&data.text||'').trim();
 const note=String(data&&data.note||'').trim();
 return (title?'<b class="mail-body-subject">'+esc(title)+'</b>':'')+
   (text?'<div class="mail-body-text">'+esc(text)+'</div>':'<p class="mail-body-empty">'+esc(note||'Текст письма не найден в Sendsay.')+'</p>');
}
function mailBodyPreviewHtml_(x){
 const ref=mailBodyRef_(x);
 if(!ref)return '<small class="mail-body-unavailable">Текст письма через API недоступен</small>';
 const cached=x&&x.bodyPreview;
 if(cached&&(cached.text||cached.note||cached.subject)){
   return '<details class="mail-body-preview" data-body-ref="'+esc(ref)+'" data-loaded="1">'+
     '<summary>Быстро посмотреть текст</summary>'+
     '<div class="mail-body-content">'+mailBodyPayloadHtml_(cached)+'</div>'+
   '</details>';
 }
 return '<details class="mail-body-preview" data-body-ref="'+esc(ref)+'">'+
   '<summary>Быстро посмотреть текст</summary>'+
   '<div class="mail-body-content">Текст загрузится при первом раскрытии.</div>'+
 '</details>';
}
/** Render one demo letter with the existing preview and attribution controls. */
function mailLetterHtml_(mail){
 const x=mail||{};
 const campaigns=Array.isArray(x.campaignLinks)&&x.campaignLinks.length
   ?x.campaignLinks
   :[{url:x.sendsay,campaign:x.campaign}];
 const links=campaigns.map((item,i)=>{
   if(!item)return '';
   const label=campaigns.length>1?'Открыть Sendsay · сегмент '+(i+1):'Открыть Sendsay';
   const link=safeLink(item.url,label);
   return link?'<p>'+link+'</p>':'';
 }).join('');
 const evidence=(Array.isArray(x.demoEvidence)?x.demoEvidence:[])
   .filter(Boolean)
   .map(d=>'<p>'+safeLink(d.sourceUrl,d.source||'Источник DEMO')+' · '+esc(d.product)+
     '<br>'+esc(d.campaign)+'<br>R '+fmt(d.red)+' / Y '+fmt(d.yellow)+' / G '+fmt(d.green)+'</p>')
   .join('');
 return '<b>'+esc(x.subject||'Без темы')+'</b>'+mailBodyPreviewHtml_(x)+
   '<details><summary>Подробности</summary>'+
     '<p>'+esc(x.campaign)+'</p>'+links+
     '<p>'+esc(x.note||x.maturity||'')+'</p>'+evidence+
     '<button type="button" class="material-demo" data-mail-id="'+esc(x.id)+'">Сопоставить материалы по Content / Term</button>'+
     '<div class="material-result"></div>'+
   '</details>';
}

function storeMailBodyPreview_(ref,data){
 const normalized={
   subject:String(data&&data.subject||''),
   text:String(data&&data.text||''),
   note:String(data&&data.note||''),
   truncated:Boolean(data&&data.truncated),
   loadedAt:new Date().toISOString()
 };
 (registryData||[]).forEach(item=>{
   if(mailBodyRef_(item)===ref)item.bodyPreview=normalized;
 });
 (newsRecentData_||[]).forEach(item=>{if(mailBodyRef_(item)===ref)item.bodyPreview=normalized;});
 (newsArchiveIssues_||[]).forEach(item=>{if(mailBodyRef_(item)===ref)item.bodyPreview=normalized;});
 newsRecentScheduleCache_();
 (tradeData?.items||[]).forEach(item=>{
   if((item.direction==='ГФ'?'52':'61')+':'+String(item.issueId||'')===ref)item.bodyPreview=normalized;
 });
 scheduleRegistryCacheSave_();
 return normalized;
}
// Share pending body reads when a table is redrawn during a request.
const MAIL_BODY_PREVIEW_PENDING_=new Map();
async function loadMailBodyPreview_(details){
 if(!details||details.dataset.loaded==='1'||details.dataset.loading==='1')return;
 const box=details.querySelector('.mail-body-content');
 const ref=String(details.dataset.bodyRef||'').trim();
 if(!ref||!box)return;
 details.dataset.loading='1';
 box.textContent='Загружаю текст письма из Sendsay…';
 try{
   let pending=MAIL_BODY_PREVIEW_PENDING_.get(ref);
   if(!pending){
     pending=rpc('getMailBodyUi',ref).then(data=>storeMailBodyPreview_(ref,data));
     MAIL_BODY_PREVIEW_PENDING_.set(ref,pending);
   }
   let normalized;
   try{normalized=await pending;}
   finally{if(MAIL_BODY_PREVIEW_PENDING_.get(ref)===pending)MAIL_BODY_PREVIEW_PENDING_.delete(ref);}
   details.dataset.loaded='1';
   delete details.dataset.needsOwner;
   box.innerHTML=mailBodyPayloadHtml_(normalized);
 }catch(e){
   const message=String(e&&e.message?e.message:e||'');
   if(/Доступен только просмотр аналитики|нужен вход владельца|Для обновления данных нужен вход владельца/i.test(message)){
     details.dataset.needsOwner='1';
     box.innerHTML='<div class="mail-body-auth-note"><b>Публичный сервер ещё не обновлён.</b><span>Текст уже доступен через API владельца.</span><button type="button" class="mail-body-owner-login">Войти владельцу и загрузить текст</button></div>';
     const login=box.querySelector('.mail-body-owner-login');
     if(login)login.onclick=()=>{if(window.analyticsRequestOwnerLogin)window.analyticsRequestOwnerLogin();};
   }else{
     box.innerHTML='<p class="mail-body-error">Не удалось загрузить текст: '+esc(message)+'</p>';
   }
 }finally{
   delete details.dataset.loading;
 }
}
function bindMailBodyPreviews_(rootSelector='#mailRows'){
 document.querySelectorAll(rootSelector+' .mail-body-preview').forEach(details=>{
   if(details.dataset.bound==='1')return;
   details.dataset.bound='1';
   details.addEventListener('toggle',()=>{if(details.open)loadMailBodyPreview_(details);});
 });
}
async function preloadMailBodyPreviews_(rows,onProgress,maxCount,includeNews=false){
 const source=(rows||[]).filter(item=>item&&(includeNews||!isNewsMail(item)));
 const cachedRefs=new Set((registryData||[]).concat(newsRecentData_||[])
   .filter(item=>item&&item.bodyPreview&&(item.bodyPreview.text||item.bodyPreview.note||item.bodyPreview.subject))
   .map(mailBodyRef_).filter(Boolean));
 const refs=[...new Set(source.map(mailBodyRef_).filter(Boolean))]
   .filter(ref=>!cachedRefs.has(ref))
   .slice(0,Number.isFinite(maxCount)?Math.max(0,maxCount):undefined);
 const total=refs.length;
 if(!total)return {total:0,loaded:0,failed:0};

 let cursor=0,loaded=0,failed=0;
 const report=()=>{if(typeof onProgress==='function')onProgress({total,loaded,failed,done:loaded+failed});};
 async function worker(){
   while(cursor<total){
     const index=cursor++;
     const ref=refs[index];
     try{
       const data=await rpc('getMailBodyUi',ref);
       storeMailBodyPreview_(ref,data);
       loaded++;
     }catch(e){
       failed++;
     }
     report();
   }
 }
 const concurrency=Math.min(4,total);
 await Promise.all(Array.from({length:concurrency},()=>worker()));
 if(registryData){try{await registryCacheWrite_(registryData);}catch(e){}}
 if(newsRecentData_)newsRecentScheduleCache_();
 renderRegistries();
 return {total,loaded,failed};
}


function registryDb_(){
 return new Promise((resolve,reject)=>{
  if(!window.indexedDB)return reject(new Error('IndexedDB недоступен'));
  const req=indexedDB.open(REGISTRY_CACHE_DB,1);
  req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(REGISTRY_CACHE_STORE))db.createObjectStore(REGISTRY_CACHE_STORE);};
  req.onsuccess=()=>resolve(req.result);
  req.onerror=()=>reject(req.error||new Error('Не удалось открыть кэш браузера'));
 });
}
async function registryCacheRead_(){
 const db=await registryDb_();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(REGISTRY_CACHE_STORE,'readonly');
  const store=tx.objectStore(REGISTRY_CACHE_STORE);
  const keys=[REGISTRY_CACHE_KEY,'mail-registry-v6','mail-registry-v5','mail-registry-v4'];
  let index=0;
  const next=()=>{
    if(index>=keys.length){db.close();resolve(null);return;}
    const key=keys[index++];
    const req=store.get(key);
    req.onsuccess=()=>{
      const value=req.result;
      if(value&&Array.isArray(value.emails)&&value.emails.length){
        db.close();
        resolve({...value,_fallbackKey:key});
      }else next();
    };
    req.onerror=()=>next();
  };
  next();
 });
}
async function registryCacheWrite_(emails){
 const payload={version:REGISTRY_CACHE_VERSION,savedAt:new Date().toISOString(),emails:Array.isArray(emails)?emails:[]};
 const db=await registryDb_();
 await new Promise((resolve,reject)=>{
  const tx=db.transaction(REGISTRY_CACHE_STORE,'readwrite');
  tx.objectStore(REGISTRY_CACHE_STORE).put(payload,REGISTRY_CACHE_KEY);
  tx.oncomplete=()=>resolve();
  tx.onerror=()=>reject(tx.error||new Error('Не удалось сохранить кэш'));
  tx.onabort=()=>reject(tx.error||new Error('Сохранение кэша отменено'));
 });
 db.close();registryCacheSavedAt=payload.savedAt;
 return payload;
}
function scheduleRegistryCacheSave_(){
 clearTimeout(registryCacheTimer);
 registryCacheTimer=setTimeout(()=>{if(registryData)registryCacheWrite_(registryData).catch(()=>{});},1200);
}
function applyRegistryData_(emails,savedAt){
 registryData=(emails||[]).filter(keepMailInReport_).slice().sort((a,b)=>mailDate(b).localeCompare(mailDate(a)));
 registryCacheSavedAt=savedAt||registryCacheSavedAt||'';
 for(const key of ['mail','news']){
  const el=document.getElementById(key+'Product'),prev=el.value;
  const products=[...new Set(registryData.filter(x=>key==='news'?isNewsMail(x):!isNewsMail(x)).map(x=>x.product).filter(Boolean))].sort();
  el.innerHTML='<option value="">Все продукты</option>'+products.map(p=>`<option value="${esc(p)}">${esc(p)}</option>`).join('');
  el.value=products.includes(prev)?prev:'';
 }
 populateMailWeeks_();
 renderRegistries();
 scheduleMailDemoCheck_();
 scheduleNewsBodyPreload_();
}
function registryCacheNote_(){
 return registryCacheSavedAt?' · кэш браузера '+dateRu(registryCacheSavedAt):'';
}
async function fetchFullRegistryPaged_(){
 ['mail','news'].forEach(k=>document.getElementById(k+'Status').textContent=
   'Загружаю архив писем порциями…');

 const all=[];
 let offset=0;
 let readAt='';
 let guard=0;

 while(guard++<100){
   const page=await rpc('getMailRegistryPageUi',offset);
   const part=Array.isArray(page&&page.emails)?page.emails:[];
   all.push(...part);
   readAt=page&&page.readAt?String(page.readAt):readAt;

   const total=Number(page&&page.totalRows)||0;
   const next=Number(page&&page.nextOffset);
   ['mail','news'].forEach(k=>document.getElementById(k+'Status').textContent=
     'Загружаю архив писем… '+fmt(Math.min(next||offset,total||next||offset))+
     (total?' из '+fmt(total):''));

   if(page&&page.done)break;
   if(!Number.isFinite(next)||next<=offset)throw new Error('Сервер вернул некорректную страницу писем.');
   offset=next;
 }

 applyRegistryData_(all,readAt||new Date().toISOString());
 await registryCacheWrite_(registryData);
 return registryData;
}

// Keep the DEMO/NEWS cache for immediate display, but reconcile the last seven
// days with the server whenever the archive is opened. A cached view is not truth.
let registryRecentSync_=null,registryRecentCheckedAt_=0;
async function refreshRecentRegistry_(force=false){
 if(registryRecentSync_)return registryRecentSync_;
 if(!registryData||!registryData.length)return;
 if(!force&&Date.now()-registryRecentCheckedAt_<15*60*1000)return;
 registryRecentCheckedAt_=Date.now();
 registryRecentSync_=(async()=>{
  const last=await rpc('getMailRegistryRecentUi',7);
  if(!last||!Array.isArray(last.emails))throw new Error('Сервер не вернул семидневный срез');
  await mergeRegistryRecent_(last);
  if(document.getElementById('page-news').classList.contains('active')){
    loadNewsMaterialSnapshot_(true).catch(()=>{});
    startMaterialMatching().catch(()=>{});
  }
  return last;
 })().catch(e=>{
  const node=document.getElementById('newsStatus');
  if(node)node.textContent+=' · свежие письма не проверены: '+String(e.message||e);
  // Do not suppress the retry after a temporary failure.
  registryRecentCheckedAt_=0;
  return null;
 }).finally(()=>{registryRecentSync_=null;});
 return registryRecentSync_;
}

async function loadRegistry(){
 if(registryPromise)return registryPromise;
 if(registryData){renderRegistries();refreshRecentRegistry_().catch(()=>{});return registryData;}
 ['mail','news'].forEach(k=>document.getElementById(k+'Status').textContent='Открываю сохранённые письма…');

 registryPromise=(async()=>{try{
   try{
     const cached=await registryCacheRead_();
     if(cached&&Array.isArray(cached.emails)&&cached.emails.length){
       applyRegistryData_(cached.emails,cached.savedAt);
       if(cached._fallbackKey&&cached._fallbackKey!==REGISTRY_CACHE_KEY){
         registryCacheWrite_(registryData).catch(()=>{});
       }
       refreshRecentRegistry_().catch(()=>{});
       return registryData;
     }
   }catch(cacheError){}

   ['mail','news'].forEach(k=>document.getElementById(k+'Status').textContent='Первичная загрузка всей истории. Один раз сохраняю её в этом браузере…');
   return await fetchFullRegistryPaged_();
 }catch(e){
   ['mail','news'].forEach(k=>document.getElementById(k+'Status').textContent='Не удалось загрузить письма: '+e.message);
   throw e;
 }finally{registryPromise=null;}})();
 return registryPromise;
}
async function mergeRegistryRecent_(recent){
 const payload=recent||{},from=String(payload.from||''),to=String(payload.to||'');
 const current=(Array.isArray(registryData)?registryData:[]).filter(keepMailInReport_);
 const previous=new Map(current.map(item=>[item.id,item]));
 const fresh=(payload.emails||[]).filter(keepMailInReport_).map(item=>{
   const old=previous.get(item.id);
   if(old&&old.materialData&&!item.materialData)item.materialData=old.materialData;
   if(old&&old.bodyPreview&&!item.bodyPreview)item.bodyPreview=old.bodyPreview;
   return item;
 });
 const kept=current.filter(item=>!from||!to||item.date<from||item.date>to);
 const merged=new Map();
 kept.concat(fresh).forEach(item=>{if(item&&item.id)merged.set(item.id,item);});
 applyRegistryData_([...merged.values()],payload.readAt||new Date().toISOString());
 try{await registryCacheWrite_(registryData);}catch(cacheError){}
 return registryData;
}
function logicalMailRows_(rows){
 const groups=new Map();
 const subjectKey=value=>String(value||'').trim().toLowerCase().replace(/\s+/g,' ');
 const minute=value=>String(value||'').trim().slice(0,5);

 (rows||[]).forEach(mail=>{
   const key=[mail.date,minute(mail.time),mail.product,mail.type,subjectKey(mail.subject)].join('|');
   let group=groups.get(key);
   if(!group){
     group={...mail,_members:[mail],campaignCount:1};
     groups.set(key,group);
     return;
   }
   group._members.push(mail);
   group.campaignCount=group._members.length;
 });

 return [...groups.values()].map(group=>{
   if(group._members.length===1){delete group._members;return group;}

   const members=group._members;
   const sum=field=>members.reduce((total,item)=>total+n(item[field]),0);
   const sent=sum('sent'),delivered=sum('delivered'),opened=sum('uniqueOpened'),clicks=sum('clicks');
   const red=sum('red'),yellow=sum('yellow'),green=sum('green');
   const campaigns=[...new Set(members.map(item=>item.campaign).filter(Boolean))];
   const segments=[...new Set(members.map(item=>item.segment).filter(Boolean))];
   const links=members.map(item=>({campaign:item.campaign,url:item.sendsay})).filter(item=>item.url);
   const bodyRefs=[...new Set(members.map(item=>mailBodyRef_(item)).filter(Boolean))];

   group.id='logical:'+members.map(item=>item.id).join(',');
   group.bodyRef=bodyRefs[0]||'';
   group.sent=sent;
   group.delivered=delivered;
   group.uniqueOpened=opened;
   group.clicks=clicks;
   group.openRate=delivered?opened/delivered*100:null;
   group.clickRate=delivered?clicks/delivered*100:null;
   group.ctor=opened?clicks/opened*100:null;
   const demo=mailDemoTotals_(members);
   group.red=demo.red;group.yellow=demo.yellow;group.green=demo.green;
   group.demoEvidence=demo.evidence;
   group.demoVerifiedBuild=members.every(m=>m.demoVerifiedBuild===MAIL_DEMO_BUILD_)?MAIL_DEMO_BUILD_:'';
   group.potential=demo.yellow+demo.green;
   group.hasDemoData=demo.evidence.length>0;
   group.campaign=campaigns.join(' · ');
   group.segment=segments.length===1?segments[0]:'Несколько сегментов';
   group.campaignLinks=links;
   delete group._members;
   return group;
 });
}
function renderRegistries(){for(const key of ['mail','news']){
 if(key==='news'){renderNewsLetters();renderNewsMaterials();continue;}
 const query=document.getElementById(key+'Search').value.trim().toLowerCase(),product=document.getElementById(key+'Product').value;
 const weekEl=document.getElementById('mailWeek'),selectedWeek=weekEl?Number(weekEl.value)||0:0;
 const sourceRows=(registryData||[]).filter(x=>(key==='news'?isNewsMail(x):!isNewsMail(x))&&(!selectedWeek||mailWeek_(x)===selectedWeek)&&(!product||x.product===product)&&(!query||[x.subject,x.campaign,x.segment].join(' ').toLowerCase().includes(query)));
 const rows=key==='mail'?logicalMailRows_(sourceRows):sourceRows;
 const summary=document.getElementById('mailWeekSummary');if(summary)summary.innerHTML=mailWeekSummaryHtml_(sourceRows,selectedWeek);
 document.getElementById(key+'Status').textContent='Писем в кэше: '+fmt(rows.length)+' · показано '+fmt(Math.min(rows.length,registryLimits[key]))+' · от новых к старым'+registryCacheNote_()+(key==='news'?' · Новости сопоставлены: '+(registryData||[]).filter(m=>isNewsMail(m)&&m.materialData).length+'/'+(registryData||[]).filter(isNewsMail).length:'');
 document.getElementById(key+'Rows').innerHTML=rows.length?`<table><thead><tr><th>Отправлено</th><th>Продукт / тип</th><th>Письмо</th><th>Доставлено</th><th>Открыли</th><th>Кликнули</th><th>DEMO: R / Y / G</th></tr></thead><tbody>${rows.slice(0,registryLimits[key]).map(x=>`<tr><td>${esc(x.date)}<br>${esc(x.time||'')}</td><td>${esc(x.product)}<small>${isNewsMail(x)?'Новости':/activdemo/i.test(x.campaign||'')?'Дожим демо':esc(x.segment||'Демо')}${x.campaignCount>1?' · '+fmt(x.campaignCount)+' сегмента Sendsay':''}</small></td><td>${key==='mail'?mailLetterHtml_(x):`<b>${esc(x.subject)}</b><details><summary>Подробности</summary><p>${esc(x.campaign)}</p>${safeLink(x.sendsay,'Открыть Sendsay')}<p>${esc(isNewsMail(x)?(x.materialData?.note||'Автоматически сопоставляем ссылки материалов с Content / Term.'):x.note||x.maturity||'')}</p>${(isNewsMail(x)?[]:x.demoEvidence||[]).map(d=>`<p>${safeLink(d.sourceUrl,d.source)} · ${esc(d.product)}<br>${esc(d.campaign)}<br>R ${fmt(d.red)} / Y ${fmt(d.yellow)} / G ${fmt(d.green)}</p>`).join('')}${isNewsMail(x)?materialDetails(x):`<button class="material-demo" data-mail-id="${esc(x.id)}">Сопоставить материалы по Content / Term</button><div class="material-result"></div>`}</details>`}</td><td>${fmt(x.delivered)}</td><td>${x.openRate==null?"—":pct(x.openRate)}</td><td>${x.clickRate==null?"—":pct(x.clickRate)}</td><td>${isNewsMail(x)?materialSummary(x):mailDirectDemoHtml_(x)}</td></tr>`).join('')}</tbody></table>`:'<div class="placeholder">Нет писем по выбранным условиям.</div>';
 document.getElementById(key+'More').classList.toggle('hidden',rows.length<=registryLimits[key]);
 document.getElementById(key+'Rows').querySelectorAll('.material-demo').forEach(button=>button.onclick=()=>loadMaterialDemo(button));
 if(key==='mail')bindMailBodyPreviews_();
}}

let newsRecentData_=null,newsRecentBusy_=null,newsRecentFetchedAt_=0,newsMaterialFetchError_='';
let newsArchiveIssues_=null,newsArchiveIssuesRequest_=null;
async function loadNewsAllIssues_(){
 if(newsArchiveIssues_)return newsArchiveIssues_;
 if(newsArchiveIssuesRequest_)return newsArchiveIssuesRequest_;
 newsArchiveIssuesRequest_=(async()=>{
  const response=await fetch('news-demo-inventory.json?ts='+Date.now(),{cache:'no-store'});
  if(!response.ok)throw new Error('Не удалось открыть историю новостных рассылок: HTTP '+response.status);
  const json=await response.json();
  if(!Array.isArray(json.emails))throw new Error('История новостных рассылок повреждена.');
  newsArchiveIssues_=json.emails.map(x=>({...x,type:'news'}));
  newsRecentProductOptions_();
  renderNewsLetters();
  return newsArchiveIssues_;
 })().finally(()=>{newsArchiveIssuesRequest_=null;});
 return newsArchiveIssuesRequest_;
}
const NEWS_RECENT_CACHE_KEY_='news-latest-v1';
let newsRecentSaveTimer_=null;
async function newsRecentReadCache_(){
 const db=await registryDb_();
 try{return await new Promise(resolve=>{
  const tx=db.transaction(REGISTRY_CACHE_STORE,'readonly');
  const req=tx.objectStore(REGISTRY_CACHE_STORE).get(NEWS_RECENT_CACHE_KEY_);
  req.onsuccess=()=>resolve(req.result||null);
  req.onerror=()=>resolve(null);
 });}finally{db.close();}
}
async function newsRecentSaveCache_(){
 if(!Array.isArray(newsRecentData_))return;
 const db=await registryDb_();
 try{await new Promise((resolve,reject)=>{
  const tx=db.transaction(REGISTRY_CACHE_STORE,'readwrite');
  tx.objectStore(REGISTRY_CACHE_STORE).put({savedAt:new Date().toISOString(),items:newsRecentData_},NEWS_RECENT_CACHE_KEY_);
  tx.oncomplete=resolve;
  tx.onerror=()=>reject(tx.error||new Error('Новостной кэш не записан'));
 });}finally{db.close();}
}
function newsRecentScheduleCache_(){
 clearTimeout(newsRecentSaveTimer_);
 if(newsRecentData_)newsRecentSaveTimer_=setTimeout(()=>newsRecentSaveCache_().catch(()=>{}),900);
}
function newsRecentProductOptions_(){
 const select=document.getElementById('newsProduct');
 if(!select)return;
 const chosen=select.value;
 const products=[...new Set(newsRowsCurrent_().map(x=>x.product).filter(Boolean))].sort();
 select.innerHTML='<option value="">Все продукты</option>'+
   products.map(p=>'<option value="'+esc(p)+'">'+esc(p)+'</option>').join('');
 select.value=products.includes(chosen)?chosen:'';
}
function newsRowsCurrent_(){
 // Full W27+ issue archive loads from a compact static index; do not gate
 // the NEWS tab behind loading the complete 27k-row DEMO archive.
 const rows=new Map((newsArchiveIssues_||[]).filter(isNewsMail).map(mail=>[String(mail.id),mail]));
 (registryData||[]).filter(isNewsMail).forEach(mail=>{
  const key=String(mail.id);
  rows.set(key,{...(rows.get(key)||{}),...mail});
 });
 (newsRecentData_||[]).forEach(mail=>{
  const key=String(mail.id);
  rows.set(key,{...(rows.get(key)||{}),...mail});
 });
 return [...rows.values()].sort((a,b)=>mailDate(b).localeCompare(mailDate(a)));
}
/** NEWS must open immediately from recent Sendsay data rather than wait for 27k archived DEMO rows. */
async function loadNewsRecent_(force=false){
 if(newsRecentBusy_)return newsRecentBusy_;
 if(!force&&newsRecentFetchedAt_&&Date.now()-newsRecentFetchedAt_<15*60*1000){
  renderNewsLetters();return newsRecentData_;
 }
 const label=document.getElementById('newsStatus');
 if(label)label.textContent='Проверяю свежие новостные отправки из Sendsay…';
 newsRecentBusy_=(async()=>{
  try{
   if(!newsRecentData_){
     try{
       const cached=await newsRecentReadCache_();
       if(cached&&Array.isArray(cached.items)&&cached.items.length){
         newsRecentData_=cached.items;
         newsRecentProductOptions_();
         renderNewsLetters();
       }
     }catch(_cacheError){}
   }
   const r=await rpc('getMailRegistryRecentUi',7);
   if(!r||!Array.isArray(r.emails))throw new Error('Сервер не вернул письма за семь дней');
   const oldById=new Map((newsRecentData_||[]).map(x=>[String(x.id),x]));
   newsRecentData_=r.emails.filter(isNewsMail).map(x=>{
     const old=oldById.get(String(x.id));
     if(old?.bodyPreview&&!x.bodyPreview)x.bodyPreview=old.bodyPreview;
     if(old?.materialData&&!x.materialData)x.materialData=old.materialData;
     return x;
   });
   newsRecentFetchedAt_=Date.now();
   newsRecentProductOptions_();
   renderNewsLetters();
   newsRecentScheduleCache_();
   scheduleNewsBodyPreload_();
   if(document.getElementById('newsMaterialsPanel').classList.contains('hidden')===false)renderNewsMaterials();
   // The backend may not yet have the corrected materials parser deployed.
   startMaterialMatching().catch(()=>{});
   return newsRecentData_;
  }catch(e){
   newsRecentFetchedAt_=0;
   const note='Не удалось проверить последние семь дней: '+String(e&&e.message||e);
   if(label)label.textContent=note+(newsRowsCurrent_().length?' · сохранённые письма оставлены':'');
   return null;
  }
 })().finally(()=>{newsRecentBusy_=null;});
 return newsRecentBusy_;
}

function renderNewsLetters(){
 const openPreviews=new Set([...document.querySelectorAll('#newsRows .mail-body-preview[open]')].map(d=>d.dataset.bodyRef));
 const query=document.getElementById('newsSearch').value.trim().toLowerCase(),product=document.getElementById('newsProduct').value;
 const rows=newsRowsCurrent_().filter(x=>(!product||x.product===product)&&(!query||[x.subject,x.campaign].join(' ').toLowerCase().includes(query)));
 const latest=rows.length?String(rows[0].date||''):'';
 document.getElementById('newsStatus').textContent='Новостных писем: '+fmt(rows.length)+
   ' · последнее '+(latest||'—')+
   (newsArchiveIssues_?' · доступный реестр рассылок с W27: '+fmt(newsArchiveIssues_.length)+' выпусков (первые записи с W31)':'')+
   (newsRecentFetchedAt_?' · последние 7 дней сверены с Sendsay':' · просмотр сохранённого архива')+
   (latest&&latest<new Date(Date.now()-8*86400000).toISOString().slice(0,10)?' · последняя неделя ещё не проверена':'')+
   (newsMaterialFetchError_?' · '+newsMaterialFetchError_:'')+
   '. Аналитика DEMO по новостям — в соседнем разделе.';
 document.getElementById('newsRows').innerHTML=rows.length?`<table><thead><tr><th>Дата</th><th>Продукт</th><th>Письмо в Sendsay</th><th>Отправлено</th><th>Доставлено</th><th>Открытия, %</th><th>Клики</th><th>Клики, %</th><th>CTOR, %</th></tr></thead><tbody>${rows.slice(0,registryLimits.news).map(x=>`<tr><td>${esc(x.date)}<small>${esc(x.time||'')}</small></td><td>${esc(x.product)}</td><td><b>${safeLink(x.sendsay,x.subject)||esc(x.subject)}</b>${mailBodyPreviewHtml_(x)}</td><td>${x.sent==null?'—':fmt(x.sent)}</td><td>${fmt(x.delivered)}</td><td>${x.openRate==null?'—':pct(x.openRate)}</td><td>${x.clicks==null?'—':fmt(x.clicks)}</td><td>${x.clickRate==null?'—':pct(x.clickRate)}</td><td>${x.ctor==null?'—':pct(x.ctor)}</td></tr>`).join('')}</tbody></table><p>«—» — показатель не передан источником.</p>`:'<p>Нет писем по выбранным условиям.</p>';
 document.getElementById('newsMore').classList.toggle('hidden',rows.length<=registryLimits.news);
 bindMailBodyPreviews_('#newsRows');
 document.querySelectorAll('#newsRows .mail-body-preview').forEach(d=>{if(openPreviews.has(d.dataset.bodyRef))d.open=true;});
}
function newsMaterialTopics(emails,week){
 const topics=new Map();
 const identity=url=>String(url||'').replace(/^https?:\/\/(?:www\.)?/i,'').split(/[?#]/)[0].replace(/\/$/,'');
 for(const mail of emails.filter(isNewsMail)){
  if(!mail.materialData)continue;
  for(const material of mail.materialData.materials||[]){
   const key=identity(material.url);if(!key)continue;
   let t=topics.get(key);if(!t){t={title:material.title,url:material.url,kind:material.kind,group:String(mail.product||'').split(' ')[0],red:0,yellow:0,green:0,letters:new Map(),evidence:new Set()};topics.set(key,t);}
   if((material.title||'').length>(t.title||'').length)t.title=material.title;
   t.letters.set(mail.id,{subject:mail.subject,url:mail.sendsay});
   for(const r of mail.materialData.rows||[]){
    if(identity(r.url)!==key)continue;
    const factKey=r.product+'|'+r.sourceUrl;if(t.evidence.has(factKey))continue;t.evidence.add(factKey);
    const values=week?(r.weeks||[]).filter(w=>String(w.week)===String(week)):r.weeks||[r.values];
    for(const w of values)for(const metric of ['red','yellow','green'])t[metric]+=n(w[metric]);
   }
  }
 }
 return [...topics.values()].map(t=>({...t,total:t.red+t.yellow+t.green}));
}
let newsMaterialSnapshot=null,newsMaterialSnapshotLoading=false,newsMaterialSnapshotStale_=false;
(function installNewsArchiveProgress_(){
 const status=document.getElementById('newsMaterialStatus');
 if(!status||document.getElementById('newsArchiveCoverage'))return;
 const box=document.createElement('div');box.id='newsArchiveCoverage';
 status.after(box);
 const controls=document.querySelector('#newsMaterialsPanel .tab-tools');
 const demoWeek=document.getElementById('newsMaterialWeek');
 if(controls&&demoWeek){
  const label=document.createElement('label');
  label.className='news-send-week-filter';
  label.textContent='Неделя рассылки';
  const select=document.createElement('select');
  select.id='newsMailSendWeek';
  select.setAttribute('aria-label','Неделя отправки новостных писем');
  select.innerHTML='<option value="">Все недели отправки с W27</option>';
  label.appendChild(select);
  controls.insertBefore(label,demoWeek);
  demoWeek.setAttribute('aria-label','Неделя полученного DEMO по материалам');
  select.addEventListener('change',renderNewsMaterials);
 }
})();
async function loadNewsMaterialSnapshot_(force=false){
 if(newsMaterialSnapshotLoading)return;
 if(newsMaterialSnapshot&&!force){renderNewsMaterials();return;}
 newsMaterialSnapshotLoading=true;
 try{
   const response=await fetch('news-demo-current.json?ts='+Date.now(),{cache:'no-store'});
   if(response.ok){
     const data=await response.json();
     if(data&&Array.isArray(data.topics)){
     newsMaterialSnapshot=data;
     newsMaterialSnapshotStale_=!data.generatedAt||Date.now()-Date.parse(data.generatedAt)>7*86400000;
   }
   }
 }catch(_){}
 finally{newsMaterialSnapshotLoading=false;renderNewsMaterials();}
}
function newsArchiveCoverageHtml_(data){
 if(!data||Number(data.schemaVersion)<2)return '';
 const coverage=Array.isArray(data.weeklyCoverage)?data.weeklyCoverage:[];
 const processed=n(data.mailsChecked),total=n(data.mailsTotal);
 const percent=total?Math.round(processed/total*100):0;
 return '<section class="news-archive-coverage">'+
  '<div class="news-archive-header"><b>История новостных писем с W27</b>'+
  '<span>Проверено '+fmt(processed)+' из '+fmt(total)+' выпусков · '+percent+'%'+
  (data.archiveComplete?' · архив обработан':' · исторические письма ещё обрабатываются')+'</span></div>'+
  '<div class="news-archive-progress"><i style="width:'+Math.min(100,Math.max(0,percent))+'%"></i></div>'+
  '<div class="news-archive-weeks">'+coverage.map(entry=>
   '<span class="'+(entry.complete?'complete':'pending')+'" title="Отправки за W'+entry.week+
   ': проверено '+fmt(entry.processed)+' из '+fmt(entry.expected)+'">'+
   'W'+entry.week+' <b>'+(entry.expected?fmt(entry.processed)+'/'+fmt(entry.expected):'нет данных')+'</b></span>'
  ).join('')+'</div>'+
  (Array.isArray(data.sourceMissingWeeks)&&data.sourceMissingWeeks.length?
   '<p>По неделям '+data.sourceMissingWeeks.map(w=>'W'+w).join(', ')+
   ' в доступном реестре Sendsay выпусков не найдено. Это не подтверждение нулевого спроса.</p>':'')+
  '</section>';
}
function newsArchiveDisplayStatus_(data,demoWeek,sendWeek){
 const total=n(data.mailsTotal||data.mailsChecked),checked=n(data.mailsChecked);
 const selected=(data.weeklyCoverage||[]).find(x=>String(x.week)===String(sendWeek));
 let result='История новостных рассылок с W27 · обработано '+fmt(checked)+
  ' из '+fmt(total)+' выпусков · '+fmt((data.topics||[]).length)+' материалов'+
  ' · обновлено '+dateRu(data.generatedAt||'')+
  (sendWeek?' · отправки W'+sendWeek:' · все недели отправок')+
  (demoWeek?' · DEMO за W'+demoWeek:' · DEMO за доступный период')+'.';
 result+=' DEMO по материалам учтены из всех источников, не приписываются конкретному письму.';
 if(!data.archiveComplete)result+=' Исторический архив пока неполный.';
 if(selected)result+=' Отправки W'+sendWeek+': обработано '+fmt(selected.processed)+' из '+fmt(selected.expected)+'.';
 if(Array.isArray(data.errors)&&data.errors.length)result+=' Ошибок обработки: '+data.errors.length+'.';
 return result;
}
function renderNewsTermSnapshot_(){
  const data=newsMaterialSnapshot||{};
  const weekSelect=document.getElementById('newsMaterialWeek');
  const previous=weekSelect.value;
  const weeks=(data.weeks||[]).slice().sort((a,b)=>b-a);
  weekSelect.innerHTML='<option value="">Все недели DEMO с 27-й</option>'+
    weeks.map(w=>'<option value="'+w+'">Неделя '+w+'</option>').join('');
  weekSelect.value=weeks.some(w=>String(w)===String(previous))?previous:'';
  const sendSelect=document.getElementById('newsMailSendWeek');
  if(sendSelect){const label=sendSelect.closest('.news-send-week-filter');if(label)label.classList.add('hidden');}
  const query=document.getElementById('newsMaterialSearch').value.trim().toLowerCase();
  const group=document.getElementById('newsMaterialGroup').value;
  const filter=document.getElementById('newsMaterialFilter').value;
  const sort=document.getElementById('newsMaterialSort').value;
  const selected=weekSelect.value;
  const all=(data.topics||[]).map(t=>{
    const values=selected?(t.byWeek?.[selected]||{red:0,yellow:0,green:0}):t;
    const red=n(values.red),yellow=n(values.yellow),green=n(values.green);
    return {...t,red,yellow,green,total:red+yellow+green};
  }).filter(t=>(!group||t.group===group)&&
    (!query||[t.title,t.term,t.url].join(' ').toLowerCase().includes(query)));
  const rows=all.filter(t=>filter==='zero'?t.total===0:filter==='green'?t.green>0:true)
    .sort((a,b)=>sort==='total'?b.total-a.total||b.green-a.green:b.green-a.green||b.total-a.total||String(a.term).localeCompare(String(b.term)));
  const source=document.getElementById('newsMaterialStatus');
  const checkedAt=String(data.generatedAt||'');
  source.textContent='Проверенный источник: лист «Новостные ДЕМО пер» · UTM Content = news, UTM Term = ID материала. '+
    'Статистика рассчитана непосредственно по строкам таблицы, без анализа рассылок. '+
    fmt(data.termsTotal||0)+' новостей (ГЗ '+fmt(data.groups?.['ГЗ']?.count||0)+
    ', ГФ '+fmt(data.groups?.['ГФ']?.count||0)+
    ') · DEMO '+(selected?'за неделю '+selected:'за все недели '+String(data.weeks?.[0]||27)+'–'+String(data.weeks?.at(-1)||47))+
    ' · данные считаны '+dateRu(checkedAt)+
    (newsMaterialSnapshotStale_?' · источник требует нового считывания':'')+
    '. Заголовки без подтверждения показываются по номеру Term.';
  const coverage=document.getElementById('newsArchiveCoverage');
  if(coverage){
    const totals=(data.weekTotals||[]);
    coverage.innerHTML='<section class="news-archive-coverage"><div class="news-archive-header">'+
      '<b>Динамика DEMO по новостным Term, с 27-й недели</b>'+
      '<span>Источник: '+esc(data.sourceSheet||'Новостные ДЕМО пер')+
      ' · '+fmt(data.termsTotal||0)+' Term</span></div>'+
      '<div class="news-archive-weeks">'+totals.map(x=>
        '<span class="complete" title="Демо за W'+x.week+
        '"><b>W'+x.week+'</b> '+fmt(n(x.red)+n(x.yellow)+n(x.green))+
        ' · G '+fmt(x.green)+'</span>').join('')+'</div>'+
      '<p>Показатели R/Y/G принадлежат конкретному Term и неделе исходного листа. '+
      'Рассылки Sendsay не участвуют в расчёте. '+(data.invalidTerms?.length?
      fmt(data.invalidTerms.length)+' строки без числового Term не приписаны новостям.':'')+
      '</p></section>';
  }
  document.getElementById('newsMaterialSummary').innerHTML=
    '<div><b>'+fmt(all.length)+'</b><span>новостей по Term</span></div>'+
    '<div><b>'+fmt(all.filter(t=>t.total>0).length)+'</b><span>с DEMO</span></div>'+
    '<div><b>'+fmt(all.filter(t=>!t.total).length)+'</b><span>без DEMO в источнике</span></div>'+
    '<div><b>'+fmt(all.reduce((sum,t)=>sum+t.green,0))+'</b><span>зелёных DEMO</span></div>';
  document.getElementById('newsMaterialRows').innerHTML=rows.length?
    '<table><thead><tr><th>Новость по UTM Term</th><th>Всего DEMO</th><th>Зелёные</th>'+
    '<th>Жёлтые</th><th>Красные</th></tr></thead><tbody>'+
    rows.map(t=>'<tr><td><b>'+safeLink(t.url,t.title||('Новость № '+t.term))+'</b>'+
      '<small>'+esc(t.group||'')+' · Term '+esc(t.term||'')+
      (t.titleStatus==='id-only'?' · заголовок страницы не проверен':'')+
      '</small></td><td>'+fmt(t.total)+'</td><td><b>'+fmt(t.green)+
      '</b></td><td>'+fmt(t.yellow)+'</td><td>'+fmt(t.red)+
      '</td></tr>').join('')+'</tbody></table>':
    '<p>Новостей по выбранным фильтрам не найдено.</p>';
}
function renderNewsMaterialSnapshot_(){
 if(Number(newsMaterialSnapshot?.schemaVersion)>=3&&newsMaterialSnapshot?.sourceType==='pivot-term')return renderNewsTermSnapshot_();
 const data=newsMaterialSnapshot||{},select=document.getElementById('newsMaterialWeek'),previous=select.value;
 const weeks=(data.weeks||[]).slice().sort((a,b)=>b-a);
 const coverage=new Map((data.weeklyCoverage||[]).map(x=>[Number(x.week),x]));
 const sendSelect=document.getElementById('newsMailSendWeek');
 if(sendSelect){
  const prior=sendSelect.value;
  const options=[...coverage.values()].sort((a,b)=>b.week-a.week);
  sendSelect.innerHTML='<option value="">Все недели рассылок с W27</option>'+
   options.map(e=>'<option value="'+e.week+'">W'+e.week+' · '+(e.expected
    ?fmt(e.processed)+'/'+fmt(e.expected)+' выпусков'
    :'нет данных об отправках')+'</option>').join('');
  sendSelect.value=options.some(x=>String(x.week)===prior)?prior:'';
 }
 select.innerHTML='<option value="">Все недели DEMO с 27-й</option>'+weeks.map(w=>{
  const progress=coverage.get(Number(w));
  const desc=progress?' · писем обработано '+progress.processed+'/'+progress.expected:'';
  return '<option value="'+w+'">Неделя '+w+esc(desc)+'</option>';
 }).join('');
 select.value=weeks.some(w=>String(w)===previous)?previous:'';
 const query=document.getElementById('newsMaterialSearch').value.trim().toLowerCase(),group=document.getElementById('newsMaterialGroup').value,filter=document.getElementById('newsMaterialFilter').value,sort=document.getElementById('newsMaterialSort').value;
 const week=select.value,sendWeek=sendSelect?.value||'';
 const all=(data.topics||[]).map(t=>{
   const letters=sendWeek?(t.letters||[]).filter(m=>String(mailWeek_(m))===sendWeek):(t.letters||[]);
   const values=week?(t.byWeek&&t.byWeek[week]||{red:0,yellow:0,green:0}):{red:n(t.red),yellow:n(t.yellow),green:n(t.green)};
   return {...t,letters,...values,total:n(values.red)+n(values.yellow)+n(values.green)};
 }).filter(t=>(!sendWeek||t.letters.length>0)&&(!group||t.group===group)&&
   (!query||[t.title,t.url,t.term].join(' ').toLowerCase().includes(query)));
 const rows=all.filter(t=>filter==='zero'?t.total===0:filter==='green'?t.green>0:true).sort((a,b)=>sort==='total'?b.total-a.total||b.green-a.green:b.green-a.green||b.total-a.total);
 const complete=Number(data.schemaVersion)>=2;
 document.getElementById('newsMaterialStatus').textContent=complete
  ?newsArchiveDisplayStatus_(data,week,sendWeek)
  :(newsMaterialSnapshotStale_?'АРХИВНЫЙ СРЕЗ — НЕ ТЕКУЩАЯ АНАЛИТИКА. ':'')+
   'Только недельный срез: '+fmt(data.mailsChecked||0)+' писем · '+(data.periodLabel||'последние дни')+
   '. Полный архив с 27-й недели ещё не рассчитан.';
 const coverageBox=document.getElementById('newsArchiveCoverage');
 if(coverageBox)coverageBox.innerHTML=newsArchiveCoverageHtml_(data);
 document.getElementById('newsMaterialSummary').innerHTML=`<div><b>${fmt(all.length)}</b><span>материалов</span></div><div><b>${fmt(all.filter(t=>t.total>0).length)}</b><span>приносят демо</span></div><div><b>${fmt(all.filter(t=>!t.total).length)}</b><span>без демо</span></div><div><b>${fmt(all.reduce((s,t)=>s+t.green,0))}</b><span>зелёных демо</span></div>`;
 document.getElementById('newsMaterialRows').innerHTML=rows.length?`<table><thead><tr><th>Новость / статья</th><th>Всего демо</th><th>Зелёные</th><th>Жёлтые</th><th>Красные</th><th>Письма</th></tr></thead><tbody>${rows.map(t=>`<tr><td><b>${safeLink(t.url,t.title)||esc(t.title||t.term||'Материал')}</b><small>${esc(t.group||'')} · ${t.kind==='news'?'Новость':'Статья'}</small></td><td>${fmt(t.total)}</td><td><b>${fmt(t.green)}</b></td><td>${fmt(t.yellow)}</td><td>${fmt(t.red)}</td><td><details><summary>${fmt((t.letters||[]).length)}</summary>${(t.letters||[]).map(m=>`<p>${safeLink(m.url,m.subject)||esc(m.subject||'Письмо')}</p>`).join('')}</details></td></tr>`).join('')}</tbody></table>`:'<p>Материалов по выбранным условиям пока нет.</p>';
}
function renderNewsMaterials(){
  if(newsMaterialSnapshot){renderNewsMaterialSnapshot_();return;}
  document.getElementById('newsMaterialStatus').textContent=
    'Ожидаю аналитический срез новостей по UTM Term из листа «Новостные ДЕМО пер». '+
    'Тексты и ссылки из рассылок не используются для подсчёта DEMO.';
  document.getElementById('newsMaterialRows').innerHTML=
    '<p>Текущая аналитика не загружена. Проверьте новостной источник.</p>';
  document.getElementById('newsMaterialSummary').innerHTML='';
  document.getElementById('newsArchiveCoverage').innerHTML='';
}
for(const mode of ['Letters','Materials'])document.getElementById('news'+mode+'Tab').onclick=()=>{for(const name of ['Letters','Materials']){document.getElementById('news'+name+'Panel').classList.toggle('hidden',name!==mode);document.getElementById('news'+name+'Tab').setAttribute('aria-pressed',String(name===mode));}if(mode==='Materials')loadNewsMaterialSnapshot_();};
for(const name of ['Search','Group','Week','Filter','Sort'])document.getElementById('newsMaterial'+name).addEventListener(name==='Search'?'input':'change',renderNewsMaterials);
function materialSummary(x){if(x.materialError)return 'Ошибка сопоставления: '+esc(x.materialError);if(!x.materialData)return 'Сопоставляем Content / Term…';if(!x.materialData.rows.length)return 'Нет совпадений Content / Term';const t={red:0,yellow:0,green:0};x.materialData.rows.forEach(r=>{for(const k of Object.keys(t))t[k]+=n(r.values[k]);});return `Материалы: R ${fmt(t.red)} / Y ${fmt(t.yellow)} / G ${fmt(t.green)}<small>Все доступные недели, все реферы</small>`;}
function materialDetails(x){return x.materialData?`<p>Материалов: ${x.materialData.materials.length}; совпадений: ${x.materialData.rows.length}</p>`+x.materialData.rows.map(r=>`<p>${safeLink(r.url,r.title)} · Term ${esc(r.term)} · ${esc(r.product)}<br>${safeLink(r.sourceUrl,r.source)} · R ${fmt(r.values.red)} / Y ${fmt(r.values.yellow)} / G ${fmt(r.values.green)}</p>`).join(''):materialSummary(x);}
async function startMaterialMatching(){
 const current=registryData;
 // Process the newest issues first; an old archive must not block November.
 const recentNews=newsRowsCurrent_().slice(0,45);
 for(const mail of recentNews){
  if(current!==registryData)return;
  if(mail.materialData||mail.materialLoading)continue;
  mail.materialLoading=true;
  try{mail.materialData=await rpc('getMailDemoDetailsUi',mail.id);delete mail.materialError;}catch(e){
    mail.materialError=e.message;
    if(/Не найдены заголовки Новостные демо Школа/.test(String(e.message||''))){
      newsMaterialFetchError_='На сервере Apps Script пока не обновлён разборщик новостной статистики. Сами свежие письма доступны.';
      mail.materialLoading=false;
      break;
    }
  }finally{mail.materialLoading=false;}
  if(current!==registryData)return;
  // Preserve expanded evidence while automatic results arrive.
  const opened=[];for(const key of ['mail','news'])document.querySelectorAll('#'+key+'Rows tbody tr').forEach((r,i)=>{if(r.querySelector('details[open]'))opened.push([key,i]);});
  renderRegistries();opened.forEach(([key,i])=>{const d=document.querySelectorAll('#'+key+'Rows tbody tr')[i]?.querySelector('details');if(d)d.open=true;});renderDemand();scheduleRegistryCacheSave_();
 }
}
async function loadMaterialDemo(button){
 const box=button.nextElementSibling;if(!box)return;
 button.disabled=true;box.textContent='Читаю ссылки отправок и Content / Term в статистике…';
 try{
  const ids=mailMaterialIds_(button.dataset.mailId),materials=new Map(),rows=new Map(),errors=[];
  for(const id of ids){
   try{
    const data=await rpc('getMailDemoDetailsUi',id);
    if(!data||!Array.isArray(data.materials)||!Array.isArray(data.rows))throw new Error('Сервер вернул неполный результат.');
    data.materials.forEach(m=>materials.set(JSON.stringify([m.rootDomain||m.domain||'',m.kind||'',m.id||m.url]),m));
    data.rows.forEach(r=>rows.set(JSON.stringify([r.sourceUrl||r.source||'',r.product,r.content,r.term]),r));
    const original=(registryData||[]).find(m=>m.id===id);if(original){original.materialData=data;delete original.materialError;}
   }catch(e){errors.push(String(e&&e.message||e));}
  }
  const matches=[...rows.values()];
  box.innerHTML='<p><b>DEMO материалов, не прямой результат письма.</b> Все доступные недели и источники переходов. Повторы между сегментами учтены один раз.</p>'+
   '<p>Проверено отправок: '+fmt(ids.length-errors.length)+' из '+fmt(ids.length)+'. Материалов: '+fmt(materials.size)+'. Совпадений Content / Term: '+fmt(matches.length)+'.</p>'+
   (errors.length?'<p>Результат неполный: '+esc([...new Set(errors)].join('; '))+'</p>':'')+
   matches.map(r=>'<p>'+safeLink(r.url,String(r.content||'')+' / '+String(r.term||''))+' · '+esc(r.product)+'<br>'+safeLink(r.sourceUrl,r.source)+'<br>'+(r.values?'R '+fmt(r.values.red)+' / Y '+fmt(r.values.yellow)+' / G '+fmt(r.values.green):'Данные недели не получены')+'</p>').join('')+
   (!matches.length&&!errors.length?'<p>Пары Content / Term для найденных ссылок в доступной статистике не найдены.</p>':'');
  if(ids.length>errors.length)scheduleRegistryCacheSave_();
 }catch(e){box.textContent='Не удалось сопоставить: '+String(e&&e.message||e);}
 finally{button.disabled=false;}
}
for(const key of ['mail','news']){
 for(const suffix of ['Search','Product'])document.getElementById(key+suffix).addEventListener(suffix==='Search'?'input':'change',()=>{registryLimits[key]=100;renderRegistries();});
 if(key==='mail'){const week=document.getElementById('mailWeek');if(week)week.addEventListener('change',()=>{registryLimits.mail=100;renderRegistries();});}
 document.getElementById(key+'Reload').onclick=()=>refreshLast3Days();
 const allBtn=document.getElementById(key+'ReloadAll');
 if(allBtn)allBtn.onclick=()=>refreshAllMailRegistry();
 document.getElementById(key+'More').onclick=()=>{registryLimits[key]+=100;renderRegistries();};
}

  function normHead(v){return String(v||'').toLowerCase().replace(/ё/g,'е').replace(/[_–—-]+/g,' ').replace(/[^a-zа-я0-9]+/gi,' ').replace(/\s+/g,' ').trim()}
  function detectHeaders(headers){const h=headers.map(normHead),has=x=>h.includes(normHead(x)),trans=h.some(x=>x==='анализ расшифровка звонков'||x.includes('расшифровка звонков')),action=has('номер действия'),sl=h.some(x=>x==='sl api nr');if(!trans||!action||!sl)return null;if(h.some(x=>x==='кол во продаж'||x.includes('кол во продаж')))return'sales';if(has('год')||has('полугодие'))return'all';return'all'}
  function getVal(row,map,aliases){for(const a of aliases){const k=normHead(a);if(map[k]!=null)return row[map[k]]}return''}
  function parseSheet(sheet){const matrix=XLSX.utils.sheet_to_json(sheet,{header:1,defval:'',raw:false});let headerRow=-1,type=null;for(let i=0;i<Math.min(25,matrix.length);i++){type=detectHeaders(matrix[i]||[]);if(type){headerRow=i;break}}if(headerRow<0)return null;const headers=(matrix[headerRow]||[]).map(normHead),map={};headers.forEach((h,i)=>{if(h&&!Object.prototype.hasOwnProperty.call(map,h))map[h]=i});const records=[];for(let i=headerRow+1;i<matrix.length;i++){const r=matrix[i]||[],action=getVal(r,map,['Номер действия']),sl=getVal(r,map,['sl_api_nr']);if(!String(action).trim()&&!String(sl).trim())continue;const sales=getVal(r,map,['Кол-во продаж','Количество продаж']);records.push({year:getVal(r,map,['Год']),half:getVal(r,map,['Полугодие']),month:getVal(r,map,['Месяц']),product:getVal(r,map,['Тип головного продукта']),group:getVal(r,map,['Издательская группа']),actionNo:action,slApiNr:sl,salesCount:sales,sale:type==='sales'?(String(sales).trim()?Number(String(sales).replace(',','.'))>0:true):false,transcript:getVal(r,map,['Анализ - Расшифровка звонков','Анализ Расшифровка звонков']),sourceError:getVal(r,map,['Ошибка'])})}return{type,records,headers:matrix[headerRow]}}
  async function parseFile(file){await loadXlsx();const buf=await file.arrayBuffer(),wb=XLSX.read(buf,{type:'array'}),parts=[];for(const name of wb.SheetNames){const p=parseSheet(wb.Sheets[name]);if(p)parts.push(p)}if(!parts.length){const first=wb.Sheets[wb.SheetNames[0]],rows=XLSX.utils.sheet_to_json(first,{header:1,defval:'',raw:false}),found=(rows.slice(0,10).find(r=>r.some(Boolean))||[]).map(String);throw new Error('Структура не распознана. Найдены колонки: '+found.join(' | ')+'. Нужны минимум: Номер действия, sl_api_nr, Анализ - Расшифровка звонков; для файла продаж также Кол-во продаж.')}const type=parts.some(x=>x.type==='sales')?'sales':'all';return{type,records:parts.flatMap(x=>x.records)}}


let callsData=null,callsBusy=false,callsLoading=false,stopCalls=false,xlsxPromise=null;
function loadXlsx(){if(window.XLSX)return Promise.resolve();if(!xlsxPromise)xlsxPromise=new Promise((resolve,reject)=>{const el=document.createElement('script');el.src='https://emmadivaeva-creator.github.io/analytics-center/vendor/xlsx.full.min.js';el.onload=resolve;el.onerror=()=>{xlsxPromise=null;reject(new Error('Не удалось загрузить чтение Excel. Повторите попытку.'));};document.head.appendChild(el);});return xlsxPromise;}
function callState(text){document.getElementById('callsStatus').textContent=text;}
function setCallsBusy(busy){callsBusy=busy;document.getElementById('callFiles').disabled=busy;document.getElementById('callsAnalyze').disabled=busy||!callsData?.meta?.gptConfigured||!callsData?.meta?.pending;document.getElementById('callsReload').disabled=busy;}
async function loadCalls(){if(callsBusy||callsLoading)return;callsLoading=true;callState('Загружаю анализ звонков…');try{callsData=await rpc('getCallsDataUi',{});if(!callsData)throw new Error('Сервер вернул пустой ответ.');renderCalls();}catch(e){callState('Не удалось загрузить звонки: '+e.message);}finally{callsLoading=false;}}
function renderCalls(){
 const meta=callsData.meta||{};callState(meta.gptConfigured?'Ожидают анализа: '+fmt(meta.pending):'Загрузка доступна. Для смыслового анализа нужно настроить API-ключ на сервере.');
 document.getElementById('callsAnalyze').disabled=callsBusy||!meta.gptConfigured||!meta.pending;
 const setup=document.getElementById('callsSetup');if(setup)setup.classList.toggle('hidden',Boolean(meta.gptConfigured));
 document.getElementById('callsMetrics').textContent=`Звонков: ${fmt(meta.total)} · Проанализировано: ${fmt(meta.analyzed)} · С продажей: ${fmt(meta.sales)}`;
 const topics=callsData.allTopics||[];
 document.getElementById('callsTopics').innerHTML=topics.length?`<table><thead><tr><th>Тема разговора</th><th>Звонков</th><th>С продажей</th><th>Надёжность</th></tr></thead><tbody>${topics.map((x,i)=>`<tr><td><button data-topic="${i}">${esc(x.name)}</button></td><td>${fmt(x.calls)}</td><td>${fmt(x.sales)}</td><td>${x.lowSample?'Мало наблюдений':'Достаточно для сравнения'}</td></tr>`).join('')}</tbody></table>`:'<div class="calls-box">Пока нет результатов анализа. Загрузите расшифровки и запустите обработку.</div>';
 document.getElementById('callsImports').innerHTML=(callsData.imports||[]).map(x=>`<p><b>${esc(x.fileName)}</b> · ${esc(x.status)} · новых ${fmt(x.added)} · обновлено ${fmt(x.updated)} · ошибок ${fmt(x.errors)}</p>`).join('')||'Загрузок пока нет.';
 document.querySelectorAll('[data-topic]').forEach(el=>el.onclick=()=>openCallTopic(topics[Number(el.dataset.topic)].name));
}
async function openCallTopic(name){const box=document.getElementById('callsDetail');box.classList.remove('hidden');box.textContent='Читаю фрагменты…';try{
 const d=await rpc('getCallTopicDetailUi',name,'Тема',{});
 const list=(title,items)=>`<h3>${title}</h3>${(items||[]).length?items.map(x=>`<p>${esc(x.name)} · ${fmt(x.count)}</p>`).join(''):'<p>Нет подтверждённых данных.</p>'}`;
 const quotes=(title,items)=>`<h3>${title}</h3>${(items||[]).length?items.map(x=>`<blockquote>${esc(x)}</blockquote>`).join(''):'<p>Фрагменты пока не выделены.</p>'}`;
 box.innerHTML=`<h2>${esc(d.name)}</h2><p>${esc(d.recommendation||'')}</p>${list('Потребности и затруднения клиентов',d.pains)}${list('Возражения и ответы клиентов',d.objections)}${list('Аргументы в разговоре',d.arguments)}${list('Что предлагали в разговоре',d.coMaterials)}${quotes('Фрагменты звонков с продажей',d.successfulFragments)}${quotes('Фрагменты звонков без продажи',d.unsuccessfulFragments)}`;
 }catch(e){box.textContent='Не удалось загрузить детали: '+e.message;}}
async function txtRecord(file){const transcript=(await file.text()).trim();if(!transcript)throw new Error('Пустой файл');if(transcript.length>45000)throw new Error('Разделите расшифровку на отдельные звонки: файл превышает 45 000 символов.');const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(transcript)))].map(x=>x.toString(16).padStart(2,'0')).join('');return{type:'all',records:[{actionNo:'txt-'+hash,slApiNr:'text-'+hash,transcript}]};}
async function uploadCalls(files){if(callsBusy)return;setCallsBusy(true);const label=document.getElementById('callImportStatus');let failed=false;
 try{for(const file of files){if(!/\.(xlsx|csv|txt)$/i.test(file.name))throw new Error('Поддерживаются XLSX, CSV и TXT.');label.textContent='Читаю '+file.name+'…';const parsed=/\.txt$/i.test(file.name)?await txtRecord(file):await parseFile(file);if(!parsed.records.length)throw new Error('В файле нет разговоров.');const invalid=parsed.records.filter(r=>!String(r.actionNo||'').trim()||!String(r.slApiNr||'').trim()||!String(r.transcript||'').trim()||String(r.transcript).length>45000);if(invalid.length)throw new Error('Строк без идентификаторов, без текста или длиннее 45 000 символов: '+invalid.length+'. Исправьте файл и повторите загрузку.');
 const batch=await rpc('beginCallsImport',{fileName:file.name,fileSize:file.size,fileType:parsed.type,rowsRead:parsed.records.length});let count=0,errors=0;
 try{for(let pos=0;pos<parsed.records.length;pos+=50){const r=await rpc('importCallsBatch',{batchId:batch.batchId,fileName:file.name,records:parsed.records.slice(pos,pos+50)});count+=n(r.added)+n(r.updated);errors+=n(r.errors);label.textContent=file.name+': обработано '+Math.min(pos+50,parsed.records.length)+' из '+parsed.records.length;}
 await rpc('finishCallsImport',{batchId:batch.batchId,rowsRead:parsed.records.length,status:errors?'Частично':'Готово',message:errors?'Ошибок: '+errors:''});
 }catch(e){try{await rpc('finishCallsImport',{batchId:batch.batchId,status:'Ошибка',message:e.message});}catch(_){}throw e;}
 label.textContent=file.name+': сохранено новых/обновлённых '+count+', ошибок '+errors+'.';if(errors)failed=true;
 }}catch(e){failed=true;label.textContent='Ошибка загрузки: '+e.message;}finally{setCallsBusy(false);document.getElementById('callFiles').value='';await loadCalls();}
}
async function analyzeCalls(){if(callsBusy||!callsData?.meta?.gptConfigured)return;stopCalls=false;setCallsBusy(true);document.getElementById('callsStop').classList.remove('hidden');let total=0,message='';try{while(!stopCalls){const r=await rpc('analyzeCallsBatch',4);if(!r.configured)throw new Error('На сервере не настроен API-ключ.');total+=n(r.analyzed);callState('Разобрано '+total+' · осталось '+n(r.pending));if(r.errors)throw new Error('Сервер не смог обработать '+r.errors+' звонков. Проверьте настройки анализа.');if(!r.pending)break;if(!r.analyzed)throw new Error('Обработка не продвигается.');}message=stopCalls?'Обработка остановлена. Готово: '+total:'Обработка завершена. Разобрано: '+total;}catch(e){message='Обработка остановлена: '+e.message;}finally{setCallsBusy(false);document.getElementById('callsStop').classList.add('hidden');await loadCalls();callState(message);}}

const callsSetup=document.createElement('details');callsSetup.id='callsSetup';callsSetup.className='calls-box hidden';callsSetup.innerHTML='<summary>Подключить анализ звонков</summary><p>Введите API-ключ OpenAI. Он сохранится на сервере и не будет отображаться в результатах.</p><input id="callsKey" type="password" autocomplete="off" placeholder="API-ключ"><button id="callsSaveKey">Сохранить ключ</button>';
document.getElementById('callsStatus').after(callsSetup);
document.getElementById('callsSaveKey').onclick=async()=>{const input=document.getElementById('callsKey'),key=input.value.trim();if(!key||callsBusy)return;setCallsBusy(true);try{await rpc('saveCallsOpenAIKey',key);input.value='';setCallsBusy(false);await loadCalls();}catch(e){callState('Не удалось сохранить ключ: '+e.message);}finally{setCallsBusy(false);}};

document.getElementById('callFiles').onchange=e=>uploadCalls([...e.target.files]);
document.getElementById('callsReload').onclick=loadCalls;
document.getElementById('callsAnalyze').onclick=analyzeCalls;
document.getElementById('callsStop').onclick=()=>{stopCalls=true;callState('Останавливаемся после текущей партии…');};


let demandBusy=false,demandShowAll=false,demandData=null;
let demandPlanRows=null,demandPlanPromise=null,demandPlanError='',demandPlanLoaded=false,demandPlanLoadedCount=0;
let demandTempRows=null,demandTempPromise=null,demandTempError='',demandTempLoaded=false;
const DEMAND_TEMPPLAN_ID='12FtI2gu4lv3x8azRYu8F8aGEFzwi8ESUpUzFlPuipFo';
const DEMAND_TEMPPLAN_SHEETS=[
 {gid:'0',product:'ГФ Периодика',name:'ТемыГФ_Периодика'},
 {gid:'917101292',product:'ГФ Система',name:'ТемыГФ_СС'},
 {gid:'1427980339',product:'ГЗ Периодика',name:'Тема ГЗ Периодика'},
 {gid:'1889426479',product:'ГЗ Система',name:'Темы ГЗ СС'}
];

function demandNormText(v){
 return String(v||'').toLowerCase().replace(/ё/g,'е').replace(/[«»"“”„'’]/g,'').replace(/[^a-zа-я0-9]+/gi,' ').replace(/\s+/g,' ').trim();
}
function demandDraftId(v){
 const m=String(v||'').match(/(?:campaigns\/issues\/draft-|content\/drafts\/email\/)(\d+)/i);
 return m?m[1]:'';
}
function demandReportId(v){
 const m=String(v||'').match(/\/reports\/campaigns\/(\d+)/i);
 return m?m[1]:'';
}
function demandUrls(v){
 return (String(v||'').match(/https?:\/\/[^\s<>"'\])}]+/gi)||[]).map(x=>x.replace(/[.,;:]+$/,''));
}
function demandIsMaterialUrl(url){
 return /^https?:\/\/(?:[^/]+\.)?(?:budgetnik\.ru|zpbudgetnik\.ru|gosfinansy\.ru|goszakupkiru\.ru|goszakaz-vo\.ru|faspraktika\.ru|1gzakaz\.ru|gzakypki\.ru|pro-goszakaz\.ru)\//i.test(String(url||''));
}
function demandGviz(spec){
 return new Promise((resolve,reject)=>{
  const cb='analyticsTempplan_'+Date.now()+'_'+Math.random().toString(36).slice(2);
  const script=document.createElement('script');
  const timer=setTimeout(()=>finish(new Error('Темплан не ответил')),30000);
  function cleanup(){clearTimeout(timer);delete window[cb];script.remove();}
  function finish(error,data){cleanup();error?reject(error):resolve(data);}
  window[cb]=response=>{
   if(!response||response.status!=='ok')return finish(new Error((response?.errors||[]).map(e=>e.detailed_message||e.message).filter(Boolean).join('; ')||'Ошибка чтения темплана'));
   finish(null,response.table||{rows:[]});
  };
  const url=new URL('https://docs.google.com/spreadsheets/d/'+DEMAND_TEMPPLAN_ID+'/gviz/tq');
  url.searchParams.set('gid',spec.gid);
  url.searchParams.set('headers','0');
  url.searchParams.set('tq','select A,B,C,D,E,F,G,H,I,J');
  url.searchParams.set('tqx','out:json;responseHandler:'+cb);
  url.searchParams.set('_',Date.now());
  script.onerror=()=>finish(new Error('Не удалось открыть лист темплана '+spec.name));
  script.src=url.href;document.head.append(script);
 });
}
function demandTempRowsFrom(table,spec){
 const rows=table?.rows||[],out=[];
 rows.forEach((row,index)=>{
  const cells=(row.c||[]).map(cell=>cell==null?'':String(cell.f??cell.v??''));
  while(cells.length<10)cells.push('');
  const subjects=[cells[2],cells[3]].map(v=>String(v||'').trim()).filter(v=>v&&!/^тема письма$|^заг внутри рассылки$|^заголовок$/i.test(v)&&!/^https?:\/\//i.test(v));
  const text=cells.join('\n'),urls=demandUrls(text);
  const drafts=[...new Set(urls.map(demandDraftId).filter(Boolean))];
  const reports=[...new Set(urls.map(demandReportId).filter(Boolean))];
  const materials=[...new Set(urls.filter(demandIsMaterialUrl))];
  if(!subjects.length||(!drafts.length&&!reports.length&&!materials.length))return;
  out.push({product:spec.product,sheet:spec.name,row:index+1,subjects,subjectNorms:subjects.map(demandNormText),draftIds:drafts,reportIds:reports,materialUrls:materials});
 });
 return out;
}
async function loadDemandTempRows(force=false){
 if(demandTempPromise)return demandTempPromise;
 if(demandTempLoaded&&!force)return demandTempRows||[];
 demandTempPromise=(async()=>{
  if(force){demandTempRows=[];demandTempLoaded=false;demandTempError='';}
  const results=await Promise.allSettled(DEMAND_TEMPPLAN_SHEETS.map(async spec=>demandTempRowsFrom(await demandGviz(spec),spec)));
  demandTempRows=[];const errors=[];
  results.forEach((result,i)=>{if(result.status==='fulfilled')demandTempRows.push(...result.value);else errors.push(DEMAND_TEMPPLAN_SHEETS[i].name+': '+(result.reason?.message||result.reason));});
  demandTempError=errors.join(' · ');demandTempLoaded=true;
  if(registryData)renderDemand();
  return demandTempRows;
 })().finally(()=>{demandTempPromise=null;});
 return demandTempPromise;
}
function demandTempRowsForMail(mail){
 if(!Array.isArray(demandTempRows)||!mail)return[];
 const product=demandProductKey(mail.product||mail.productFlow);
 let candidates=demandTempRows.filter(r=>r.product===product);
 if(!candidates.length)return[];
 const report=demandReportId(mail.sendsay);
 if(report){
  const exact=candidates.filter(r=>r.reportIds.includes(report));
  if(exact.length)return exact;
 }
 const subject=demandNormText(mail.subject);
 if(!subject)return[];
 const exactSubject=candidates.filter(r=>r.subjectNorms.includes(subject));
 if(exactSubject.length===1)return exactSubject;
 if(exactSubject.length>1){
  const withMaterial=exactSubject.filter(r=>r.materialUrls.length);
  if(withMaterial.length===1)return withMaterial;
 }
 return[];
}
function demandDateKey(v){
 const s=String(v||'').trim();let m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
 if(m)return m[1]+'-'+String(Number(m[2])).padStart(2,'0')+'-'+String(Number(m[3])).padStart(2,'0');
 m=s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/);
 if(m)return m[3]+'-'+String(Number(m[2])).padStart(2,'0')+'-'+String(Number(m[1])).padStart(2,'0');
 return s;
}
function demandProductKey(v){
 const s=demandNormText(v);
 const group=/(?:^| )гф(?: |$)|госфинанс/.test(s)?'ГФ':/(?:^| )гз(?: |$)|госзаказ/.test(s)?'ГЗ':'';
 let family='';
 if(/период|гзру|госзакупки ru|убу|збу|апфас|гзвио|(?:^| )вио(?: |$)/.test(s))family='Периодика';
 else if(/система|(?:^| )сс(?: |$)/.test(s))family='Система';
 else if(/школ/.test(s))family='Школа';
 return group&&family?group+' '+family:'';
}
function demandFlowKey(v){
 const s=demandNormText(v);
 if(/апфас/.test(s))return'apfas';
 if(/гзвио|(?:^| )вио(?: |$)/.test(s))return'vio';
 if(/(?:^| )збу(?: |$)/.test(s))return'zbu';
 if(/(?:^| )убу(?: |$)/.test(s))return'ubu';
 if(/гзру|госзакупки ru/.test(s))return'gzru';
 return'';
}
function demandMailSlot(mail){
 const raw=String(mail?.campaign||'').toLowerCase(),s=demandNormText((mail?.segment||'')+' '+raw);
 if(/activdemo/i.test(raw)){
  if(/activdemo[^a-zа-я0-9]*d(?:[^a-zа-я0-9]|$)/i.test(raw)||/_activdemo_d_/i.test(raw))return'active-day';
  return'active';
 }
 if(/клик|open/.test(s)||/_open_/i.test(raw))return'warm';
 if(/_d(?:_|\.|$)/i.test(raw)||/досыл|дожим/.test(s))return'dosyl';
 if(/_1(?:_|\.|$)/i.test(raw)||/все доступ|дополнитель/.test(s))return'extra';
 return'main';
}
function demandPlanSlot(v){
 const s=demandNormText(v);
 if(/активдемо/.test(s))return /день|(?:^| )4(?: |$)/.test(s)?'active-day':'active';
 if(/клик|open/.test(s))return'warm';
 if(/досыл|дожим/.test(s))return'dosyl';
 if(/все доступ|дополнитель/.test(s))return'extra';
 if(/живые|main|основн/.test(s))return'main';
 return'';
}
function demandPlanRowsFrom(data){
 const headers=data?.headers||[],rows=data?.rows||[],idx=name=>headers.indexOf(name);
 const dateI=idx('Дата'),productI=idx('Продукт / поток'),segmentI=idx('Сегмент'),subjectI=idx('Тема письма'),urlI=idx('Ссылка на материал'),sourceI=idx('Основание: DEMO / клики / источник');
 if([dateI,productI,segmentI,subjectI,urlI].some(i=>i<0))return[];
 return rows.flatMap(r=>{
  const url=String(r[urlI]||'').trim(),product=demandProductKey(r[productI]);
  if(!/^https?:\/\//i.test(url)||!/^(?:ГФ|ГЗ) (?:Периодика|Система)$/.test(product))return[];
  return [{
   date:demandDateKey(r[dateI]),product,flow:demandFlowKey(r[productI]),slot:demandPlanSlot(r[segmentI]),
   subject:String(r[subjectI]||'').trim(),subjectNorm:demandNormText(r[subjectI]),url,
   draftId:sourceI>=0?demandDraftId(r[sourceI]):''
  }];
 });
}
async function loadDemandPlanRows(force=false){
 if(demandPlanPromise)return demandPlanPromise;
 if(demandPlanLoaded&&!force)return demandPlanRows||[];
 demandPlanPromise=(async()=>{
  if(force){demandPlanRows=[];demandPlanLoaded=false;demandPlanLoadedCount=0;demandPlanError='';}
  if(!Array.isArray(demandPlanRows))demandPlanRows=[];
  const first=await rpc('getVikaPlanUi',null),seen=new Set();
  const ingest=data=>{
   const rows=demandPlanRowsFrom(data);
   const existing=new Set(demandPlanRows.map(r=>[r.date,r.product,r.flow,r.slot,r.url].join('|')));
   for(const row of rows){const key=[row.date,row.product,row.flow,row.slot,row.url].join('|');if(!existing.has(key)){demandPlanRows.push(row);existing.add(key);}}
   demandPlanLoadedCount++;
   if(registryData)renderDemand();
  };
  ingest(first);seen.add(String(first?.selected?.id||''));
  const plans=(first?.plans||[]).slice().sort((a,b)=>Number(b.week||0)-Number(a.week||0));
  for(const plan of plans){
   if(seen.has(String(plan.id)))continue;
   seen.add(String(plan.id));
   try{ingest(await rpc('getVikaPlanUi',plan.id));}catch(e){demandPlanError=e.message||String(e);}
  }
  demandPlanLoaded=true;
  return demandPlanRows;
 })().catch(e=>{demandPlanError=e.message||String(e);demandPlanLoaded=true;throw e;}).finally(()=>{demandPlanPromise=null;if(registryData)renderDemand();});
 return demandPlanPromise;
}
function demandPlanLinksForMail(mail){
 if(!Array.isArray(demandPlanRows)||!mail)return[];
 const date=demandDateKey(mail.date),product=demandProductKey(mail.product||mail.productFlow);
 if(!/^(?:ГФ|ГЗ) (?:Периодика|Система)$/.test(product))return[];
 const tempDrafts=new Set(demandTempRowsForMail(mail).flatMap(r=>r.draftIds||[]));
 if(tempDrafts.size){
  const byDraft=demandPlanRows.filter(r=>r.product===product&&r.draftId&&tempDrafts.has(r.draftId));
  if(byDraft.length)return byDraft;
 }
 let candidates=demandPlanRows.filter(r=>r.date===date&&r.product===product);
 if(!candidates.length)return[];
 const subject=demandNormText(mail.subject),exact=candidates.filter(r=>r.subjectNorm&&r.subjectNorm===subject);
 if(exact.length===1)return exact;
 const mailFlow=demandFlowKey((mail.productFlow||'')+' '+(mail.product||'')+' '+(mail.campaign||''));
 if(mailFlow){
  const byFlow=candidates.filter(r=>r.flow===mailFlow);
  if(byFlow.length)candidates=byFlow;
 }
 const slot=demandMailSlot(mail),bySlot=candidates.filter(r=>r.slot===slot);
 if(bySlot.length===1)return bySlot;
 if(candidates.length===1)return candidates;
 return[];
}
function demandPlanLinksForTopic(topic){
 const links=new Map();
 for(const letter of topic.letters||[]){
  const mail=(registryData||[]).find(m=>m.id===letter.id);
  for(const row of demandPlanLinksForMail(mail))if(!links.has(row.url))links.set(row.url,row);
 }
 return [...links.values()];
}
function demandResolvedLinksForTopic(topic){
 const links=new Map();
 if(topic.materialUrl)links.set(topic.materialUrl,{url:topic.materialUrl,source:'DEMO'});
 for(const letter of topic.letters||[]){
  const mail=(registryData||[]).find(m=>m.id===letter.id);if(!mail)continue;
  for(const row of demandTempRowsForMail(mail))for(const url of row.materialUrls||[])if(!links.has(url))links.set(url,{url,source:'Темплан',row});
  for(const row of demandPlanLinksForMail(mail))if(!links.has(row.url))links.set(row.url,{url:row.url,source:'План Вики',row});
 }
 return [...links.values()];
}
function demandMailTopics(emails){
 const seen=new Set(),groups=new Map();
 for(const mail of emails){
  if(mail.materialData){for(const r of mail.materialData.rows){const key=r.sourceUrl;if(seen.has(key))continue;seen.add(key);const groupKey=r.product+'|'+r.url;if(!groups.has(groupKey))groups.set(groupKey,{title:r.title,materialUrl:r.url,product:r.product,red:0,yellow:0,green:0,letters:[],lastDate:mail.date});const item=groups.get(groupKey);for(const k of ['red','yellow','green'])item[k]+=n(r.values[k]);item.letters.push({date:'Все доступные недели',campaign:'Content '+r.content+' / Term '+r.term,url:r.sourceUrl,sendsay:r.url,material:true});}}
  if(/^Gosfinansi_letter_news_GF_digest|^letter_news_goszakaz_regular_news_digest/i.test(mail.campaign||'')||!mail.hasDemoData)continue;
  for(const evidence of mail.demoEvidence||[]){
   const key=evidence.sourceUrl||evidence.source+'|'+evidence.product+'|'+evidence.campaign;
   if(seen.has(key))continue;seen.add(key);
   const title=String(mail.subject||'Без темы').trim();
   if(/деактиваци|доступ.{0,25}(?:сгор|закрыт|заблок)|(?:сгор|заблок).{0,25}доступ|зарегистрирован доступ|доступ подписчика|открыли для вас доступ|уйдет в архив/i.test(title))continue;
   const groupKey=evidence.product+'|'+title.toLowerCase();
   if(!groups.has(groupKey))groups.set(groupKey,{title,product:evidence.product,red:0,yellow:0,green:0,letters:[],lastDate:mail.date});
   const item=groups.get(groupKey);for(const metric of ['red','yellow','green'])item[metric]+=n(evidence[metric]);
   item.letters.push({id:mail.id,date:mail.date,campaign:mail.campaign,url:evidence.sourceUrl,sendsay:mail.sendsay});
  }
 }
 return [...groups.values()].sort((a,b)=>b.green-a.green||b.yellow-a.yellow||b.lastDate.localeCompare(a.lastDate));
}
function demandEvidenceTopics_(rows){
 const groups=new Map();
 (rows||[]).forEach(e=>{
  const subject=String(e.subject||'Без темы').trim();
  const key=String(e.product||'')+'|'+demandNormText(subject);
  if(!groups.has(key)){
   groups.set(key,{
    title:subject,product:e.product||'',red:0,yellow:0,green:0,
    evidence:[],sendingIds:new Set(),kinds:new Set(),lastDate:''
   });
  }
  const item=groups.get(key);
  item.red+=n(e.red);item.yellow+=n(e.yellow);item.green+=n(e.green);
  item.evidence.push(e);
  item.kinds.add(e.kind||'demo');
  (e.sendings||[]).forEach(m=>item.sendingIds.add(String(m.id||m.sendsay||m.date+'|'+m.time+'|'+m.campaign)));
  const dates=(e.sendings||[]).map(m=>m.date).filter(Boolean).concat(e.factDate||[]);
  dates.forEach(d=>{if(String(d)>item.lastDate)item.lastDate=String(d);});
 });
 return [...groups.values()].map(item=>({
  ...item,
  mailCount:item.sendingIds.size,
  kinds:[...item.kinds]
 })).sort((a,b)=>b.green-a.green||b.yellow-a.yellow||b.red-a.red||b.lastDate.localeCompare(a.lastDate));
}
function demandKindLabel_(kinds){
 const set=new Set(kinds||[]);
 if(set.has('trigger')&&set.has('demo'))return'DEMO + триггер';
 if(set.has('trigger'))return'Триггер';
 return'DEMO-письмо';
}
function demandProofHtml_(e){
 const kind=e.kind==='trigger'?'Триггер':'DEMO-письмо';
 const sends=(e.sendings||[]).map((m,i)=>{
   const stats=[
     n(m.delivered)?'доставлено '+fmt(m.delivered):'',
     n(m.openRate)?'OR '+pct(m.openRate):'',
     n(m.clicks)?'клики '+fmt(m.clicks):''
   ].filter(Boolean).join(' · ');
   return '<div class="demand-proof-mail"><b>'+esc(m.date||e.factDate||'')+(m.time?' · '+esc(m.time):'')+'</b> · '+
     safeLink(m.sendsay,'Sendsay')+
     '<br><span>'+esc(m.subject||e.subject||'')+'</span>'+
     '<br><small>'+esc(m.campaign||e.campaign||'')+(stats?' · '+esc(stats):'')+'</small></div>';
 }).join('');
 const activeWeeks=(e.weeks||[]).filter(w=>n(w.red)+n(w.yellow)+n(w.green)>0)
   .map(w=>'W'+w.week+': G '+fmt(w.green)+' / Y '+fmt(w.yellow)+' / R '+fmt(w.red)).join(' · ');
 return '<div class="demand-proof"><p><b>'+kind+'</b> · DEMO: <b>G '+fmt(e.green)+'</b> / Y '+fmt(e.yellow)+' / R '+fmt(e.red)+
   ' · '+safeLink(e.demoSourceUrl,'строка DEMO')+'</p>'+
   (activeWeeks?'<small>'+esc(activeWeeks)+'</small>':'')+
   sends+'</div>';
}
async function loadDemandSnapshot_(){
 try{
   const response=await fetch('demand-current.json?ts='+Date.now(),{cache:'no-store'});
   if(!response.ok)return null;
   const data=await response.json();
   return data&&Array.isArray(data.evidence)?data:null;
 }catch(_){return null;}
}
async function loadDemand(force=false){
 if(demandBusy)return;
 if(demandData&&!force){renderDemand();return;}
 demandBusy=true;
 const button=document.getElementById('demandReload');
 button.disabled=true;
 const status=document.getElementById('demandStatus');
 if(demandData)renderDemand();
 else status.textContent='Проверяю свежий DEMO-факт и письма Sendsay…';
 try{
  if(!demandData){
    const snapshot=await loadDemandSnapshot_();
    if(snapshot){
      demandData=snapshot;
      renderDemand();
      const stamp=snapshot.generatedAt||snapshot.readAt||'';
      if(stamp&&Date.now()-Date.parse(stamp)>7*86400000)
        status.textContent+=' · сохранённый срез старше недели, обновляю с сервера…';
    }
  }
  // A failed live calculation must never empty or overwrite the saved results.
  const fresh=await rpc('getDemandEvidenceUi',force?1:null);
  if(!fresh||!Array.isArray(fresh.evidence))throw new Error('Сервер вернул неполный срез DEMO');
  demandData=fresh;
  renderDemand();
 }catch(e){
  const error='Обновление спроса не завершено: '+String(e&&e.message||e);
  if(demandData){
    renderDemand();
    status.textContent+=' · '+error+' · сохранённые данные оставлены';
  }else status.textContent=error;
 }finally{
  demandBusy=false;
  button.disabled=false;
 }
}
function renderDemand(){
 if(!demandData)return;
 const q=document.getElementById('demandSearch').value.trim().toLowerCase();
 const group=document.getElementById('demandGroup').value;
 const evidence=(demandData.evidence||[]).filter(e=>
   (!group||String(e.product||'').startsWith(group))&&
   (!q||[e.subject,e.product,e.campaign,e.factCampaign].join(' ').toLowerCase().includes(q))
 );
 const topics=demandEvidenceTopics_(evidence);
 const meta=demandData.meta||{};
 const sourceStamp=demandData.sourceUpdatedAt?dateRu(demandData.sourceUpdatedAt):dateRu(demandData.readAt);
 const sendingCount=new Set(evidence.flatMap(e=>(e.sendings||[]).map(m=>m.id||m.sendsay))).size;
 document.getElementById('demandStatus').textContent=
   'Фактических DEMO-связок: '+fmt(evidence.length)+
   ' · отправок Sendsay: '+fmt(sendingCount)+
   ' · триггерных связок: '+fmt(evidence.filter(e=>e.kind==='trigger').length)+
   ' · данные DEMO обновлены '+sourceStamp;
 document.getElementById('demandSummary').innerHTML=
   '<div><b>'+fmt(topics.filter(t=>t.green>0).length)+'</b><span>тем с зелёными DEMO</span></div>'+
   '<div><b>'+fmt(topics.reduce((sum,t)=>sum+t.green,0))+'</b><span>зелёных DEMO по темам</span></div>'+
   '<div><b>'+fmt(topics.length)+'</b><span>фактических тем</span></div>'+
   '<div><b>'+fmt(meta.triggerEvidence||0)+'</b><span>триггерных DEMO-меток</span></div>';
 const visible=topics.slice(0,demandShowAll?topics.length:20);
 document.getElementById('demandDemo').innerHTML=topics.length?
   '<table><thead><tr><th>Тема / продукт</th><th>Тип</th><th>Писем</th><th>Зелёные</th><th>Жёлтые</th><th>Красные</th><th>Доказательства</th></tr></thead><tbody>'+
   visible.map(t=>'<tr><td><b>'+esc(t.title)+'</b><small>'+esc(t.product)+'</small></td>'+
     '<td>'+esc(demandKindLabel_(t.kinds))+'</td>'+
     '<td>'+fmt(t.mailCount)+'</td>'+
     '<td><b>'+fmt(t.green)+'</b></td><td>'+fmt(t.yellow)+'</td><td>'+fmt(t.red)+'</td>'+
     '<td><details><summary>'+fmt(t.evidence.length)+' DEMO-связок · '+fmt(t.mailCount)+' отправок</summary>'+
       t.evidence.map(demandProofHtml_).join('')+
     '</details></td></tr>').join('')+
   '</tbody></table>'+
   (topics.length>20?'<button id="demandMore">'+(demandShowAll?'Показать первые 20':'Показать все темы: '+topics.length)+'</button>':'')
   :'<p>Нет фактических писем с DEMO по выбранному фильтру.</p>';
 const more=document.getElementById('demandMore');
 if(more)more.onclick=()=>{demandShowAll=!demandShowAll;renderDemand();};
}
document.getElementById('demandReload').onclick=()=>loadDemand(true);
document.getElementById('demandSearch').oninput=renderDemand;
document.getElementById('demandGroup').onchange=()=>{demandShowAll=false;renderDemand();};

let vikaData=null,vikaLoading=false,vikaOwnerMode=Boolean(window.analyticsOwnerMode);

async function loadVikaWorkingPlan_(id){
 const requested=Number(id)||0;
 try{
   const response=await fetch('vika-plan-current.json?ts='+Date.now(),{cache:'no-store'});
   if(!response.ok)return null;
   const data=await response.json();
   if(!data||!Array.isArray(data.rows)||!data.selected)return null;
   if(requested&&Number(data.selected.week)!==requested)return null;
   return data;
 }catch(_){
   return null;
 }
}

async function loadVika(id){
 if(vikaLoading)return;
 vikaLoading=true;
 const status=document.getElementById('vikaStatus');
 status.textContent='Собираю план напрямую из Темплана по демкам…';
 try{
   const working=await loadVikaWorkingPlan_(id);
   if(working){
     vikaData=working;
     try{
       const catalog=await rpc('getVikaPlanUi',null);
       const merged=[...(working.plans||[]),...(catalog&&Array.isArray(catalog.plans)?catalog.plans:[])];
       const seen=new Set();
       vikaData.plans=merged.filter(p=>{const key=String(p.id);if(seen.has(key))return false;seen.add(key);return true;});
     }catch(_){}
   }else{
     vikaData=await rpc('getVikaPlanUi',id||null);
   }
   const plans=Array.isArray(vikaData.plans)?vikaData.plans:[];
   document.getElementById('vikaPeriod').innerHTML=plans
     .slice()
     .sort((a,b)=>b.week-a.week)
     .map(p=>'<option value="'+esc(p.id)+'" '+(String(p.id)===String(vikaData.selected?.id)?'selected':'')+'>'+esc(p.name)+'</option>')
     .join('');
   document.getElementById('vikaSource').innerHTML=safeLink(vikaData.sourceUrl,'Открыть '+(vikaData.sourceName||'источник плана'));
   renderVika();
 }catch(e){
   status.textContent='Не удалось собрать план: '+(e&&e.message?e.message:String(e));
 }finally{
   vikaLoading=false;
 }
}

function vikaEditorialParts(i){
 const e=vikaData?.editorial?.rows?.[i];
 if(!e?.text)return {body:'',notes:[]};
 const body=String(e.text||'').split(/\n\s*рассылка\s+(?:по|для)\s+открыто[йм]/i)[0];
 const notes=[];
 const lines=body.split('\n').filter(line=>{
   if(/^\s*(?:\(?Вик(?:а)?(?=[\s,.:()]|$)|Для Юры|Можешь добавить|зага в верстке нет|\(кнопка)/i.test(line)){
     notes.push(line.trim());
     return false;
   }
   return true;
 });
 return {body:lines.join('\n').trim(),notes};
}

function vikaEditorialNotes(i){
 const notes=vikaEditorialParts(i).notes;
 return notes.length?'<div class="vika-field"><h4>Примечания редакции</h4><p>'+esc(notes.join('\n'))+'</p></div>':'';
}

function vikaEditorialHtml(i){
 const e=vikaData?.editorial?.rows?.[i];
 if(!e)return '';
 const parts=vikaEditorialParts(i);
 const label=String(e.sourceLabel||'Темплан по демкам');
 const sourceLink=safeLink(e.sourceUrl,label+(e.tabTitle?' · '+e.tabTitle:''));
 const subject=e.subject?'<p><b>Тема редакции:</b> '+esc(e.subject)+'</p>':'';
 const title=e.title&&e.title!==e.subject?'<p><b>Заголовок:</b> '+esc(e.title)+'</p>':'';
 const material=e.materialUrl?safeLink(e.materialUrl,'Открыть материал редакции'):'';
 if(e.error){
   return '<div class="vika-editorial"><p>'+(sourceLink||esc(label))+'</p><p class="vika-source-missing">'+esc(e.error)+'</p></div>';
 }
 return '<div class="vika-editorial">'+
   '<p>'+(sourceLink||esc(label))+'</p>'+
   subject+title+
   '<details open><summary>Текст редакции из Темплана</summary><p class="editorial-original">'+esc(parts.body)+'</p></details>'+
   (material?'<p>'+material+'</p>':'')+
 '</div>';
}

function vikaActiveEditorHtml_(r,i){
 const meta=vikaData?.rowMeta?.[i];
 if(!meta||meta.source!=='active-demo')return '';
 if(!vikaOwnerMode){
   const empty=![r[3],r[5],r[7]].some(Boolean);
   return empty
     ?'<button type="button" class="vika-owner-edit" data-vika-owner-login="1">Войти владельцу и заполнить АКТИВДЕМО</button>'
     :'';
 }
 return '<details class="vika-active-editor" data-vika-index="'+i+'">'+
   '<summary>Редактировать АКТИВДЕМО</summary>'+
   '<div class="vika-editor-grid">'+
     '<label><span>Тема письма</span><input data-field="subject" value="'+esc(r[3]||'')+'"></label>'+
     '<label><span>Заголовок</span><input data-field="title" value="'+esc(r[4]||'')+'"></label>'+
     '<label class="wide"><span>Полный текст письма</span><textarea data-field="body">'+esc(r[5]||'')+'</textarea></label>'+
     '<label><span>Кнопка</span><input data-field="button" value="'+esc(r[6]||'')+'"></label>'+
     '<label><span>Ссылка на материал</span><input data-field="materialUrl" value="'+esc(r[7]||'')+'"></label>'+
   '</div>'+
   '<div class="vika-editor-actions"><button type="button" data-vika-save="1">Сохранить в Analytics Center</button><span class="vika-save-status"></span></div>'+
 '</details>';
}

async function saveVikaActiveDemo_(button){
 const editor=button.closest('.vika-active-editor');
 if(!editor)return;
 const i=Number(editor.dataset.vikaIndex);
 const meta=vikaData?.rowMeta?.[i];
 if(!meta||meta.source!=='active-demo')return;
 const field=name=>{
   const el=editor.querySelector('[data-field="'+name+'"]');
   return el?el.value:'';
 };
 const status=editor.querySelector('.vika-save-status');
 button.disabled=true;
 if(status)status.textContent='Сохраняю…';
 try{
   await rpc('saveVikaActiveDemoUi',{
     date:meta.date,
     product:meta.product,
     slot:meta.slot,
     subject:field('subject'),
     title:field('title'),
     body:field('body'),
     button:field('button'),
     materialUrl:field('materialUrl')
   });
   if(status)status.textContent='Сохранено';
   const selected=String(vikaData?.selected?.id||'');
   vikaData=null;
   await loadVika(selected);
 }catch(e){
   if(status)status.textContent='Ошибка: '+(e&&e.message?e.message:String(e));
 }finally{
   button.disabled=false;
 }
}

function renderVika(){
 if(!vikaData)return;
 const dateSelect=document.getElementById('vikaDate'),previousDate=dateSelect.value;
 const dates=[...new Set((vikaData.rows||[]).map(r=>String(r[0]||'').trim()).filter(Boolean))];
 dateSelect.innerHTML='<option value="">Все даты</option>'+dates.map(d=>'<option value="'+esc(d)+'">'+esc(d)+'</option>').join('');
 dateSelect.value=dates.includes(previousDate)?previousDate:'';

 const selectedDate=dateSelect.value;
 const q=document.getElementById('vikaSearch').value.toLowerCase().trim();
 const rows=(vikaData.rows||[]).map((r,i)=>({r,i})).filter(({r,i})=>{
   const e=vikaData.editorial?.rows?.[i]||{};
   const hay=[...r,e.text,e.subject,e.title].join(' ').toLowerCase();
   return (!selectedDate||String(r[0]||'').trim()===selectedDate)&&(!q||hay.includes(q));
 });

 const activeRows=(vikaData.rows||[]).filter(r=>/АКТИВДЕМО/i.test(String(r[2]||''))).length;
 const activeFilled=(vikaData.rows||[]).filter(r=>
   /АКТИВДЕМО/i.test(String(r[2]||''))&&Boolean(r[3]&&r[5]&&r[7])
 ).length;
 document.getElementById('vikaStatus').textContent=
   vikaData.title+' · строк: '+rows.length+
   ' · источник: '+(vikaData.sourceName||'Темплан по демкам')+
   ' · АКТИВДЕМО: '+activeFilled+'/'+activeRows+' заполнено'+
   ' · прочитано '+dateRu(vikaData.readAt);

 const fields=(r,indices)=>indices.map(i=>r[i]
   ?'<div class="vika-field"><h4>'+esc(vikaData.headers[i]||'Дополнительно')+'</h4><p>'+(i===7?safeLink(r[i],'Открыть материал')||esc(r[i]):esc(r[i]))+'</p></div>'
   :'').join('');

 const planText=(r,i)=>{
   const meta=vikaData.rowMeta?.[i];
   if(meta?.source==='active-demo'||/АКТИВДЕМО/i.test(String(r[2]||''))){
     const content=fields(r,[4,5,6,7]);
     return '<details class="vika-plan-text" open><summary>Наш текст АКТИВДЕМО</summary>'+
       (content||'<p class="vika-missing-active">Наш текст АКТИВДЕМО на этот слот пока не заполнен.</p>')+
       '</details>'+vikaActiveEditorHtml_(r,i);
   }
   const content=fields(r,[4,5,6,7]);
   return content?'<details class="vika-plan-text"><summary>Текст в итоговом плане</summary>'+content+'</details>':'';
 };

 document.getElementById('vikaRows').innerHTML=rows.length
   ?'<table class="vika-table"><thead><tr><th>Дата / продукт</th><th>Тема и полный текст</th><th>Комментарии и основания</th><th>Готовность</th></tr></thead><tbody>'+
    rows.map(({r,i})=>{
      const e=vikaData.editorial?.rows?.[i];
      const meta=vikaData.rowMeta?.[i];
      const fallback=meta?.source==='active-demo'?'АКТИВДЕМО пока не заполнено':'Тема редакции не заполнена';
      const subject=String(r[3]||e?.subject||fallback);
      return '<tr>'+
        '<td>'+esc(r[0])+'<p>'+esc(r[1])+'</p><small>'+esc(r[2])+'</small></td>'+
        '<td class="vika-letter"><b>'+esc(subject)+'</b>'+vikaEditorialHtml(i)+planText(r,i)+'</td>'+
        '<td class="vika-comments">'+vikaEditorialNotes(i)+(fields(r,[9,10,11,12,13,14])||'—')+'</td>'+
        '<td>'+esc(r[8])+'</td>'+
      '</tr>';
    }).join('')+
    '</tbody></table>'
   :'<div class="calls-box">Строки не найдены.</div>';

 document.querySelectorAll('[data-vika-save="1"]').forEach(button=>{
   button.onclick=()=>saveVikaActiveDemo_(button);
 });
 document.querySelectorAll('[data-vika-owner-login="1"]').forEach(button=>{
   button.onclick=()=>{if(window.analyticsRequestOwnerLogin)window.analyticsRequestOwnerLogin();};
 });
}

async function loadSources(){
 const status=document.getElementById('sourcesStatus');
 if(!status)return;
 status.textContent='Загружаю срез источников…';
 try{
  const response=await fetch('demo-sources.json?v='+Date.now(),{cache:'no-store'});
  if(!response.ok)throw new Error('HTTP '+response.status);
  sourceData=await response.json();
  setupSourceFilters();
  renderSources();
 }catch(err){
  status.textContent='Не удалось загрузить источники демо: '+(err&&err.message?err.message:String(err));
 }
}
function sourcePct(part,total){return total?part/total*100:0}
function sourceMetricTotal(x){return n(x&&x.r)+n(x&&x.y)+n(x&&x.g)}
function sourceById(group,id){
 const rows=group&&Array.isArray(group.sources)?group.sources:[];
 return rows.find(function(x){return x.id===id})||{id:id,label:id,total:0,green:0};
}
function sourceScope(){
 return sourceProduct||sourceGroup||'Все';
}
function sourceProductOptions(){
 const select=document.getElementById('sourcesProduct');
 if(!select||!sourceData)return;
 const all=['ГФ Периодика','ГФ Система','ГФ Школа','ГЗ Периодика','ГЗ Система','ГЗ Школа'];
 const allowed=sourceGroup==='ГФ'?all.filter(x=>x.indexOf('ГФ ')===0):sourceGroup==='ГЗ'?all.filter(x=>x.indexOf('ГЗ ')===0):all;
 if(sourceProduct&&!allowed.includes(sourceProduct))sourceProduct='';
 select.innerHTML='<option value="">Все продукты '+(sourceGroup==='Все'?'ГФ и ГЗ':sourceGroup)+'</option>'+allowed.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
 select.value=sourceProduct;
}
function setupSourceFilters(){
 if(!sourceData)return;
 const meta=sourceData.meta||{};
 const current=currentIsoWeekClient_();
 const loaded=[...new Set((sourceData.weekly?.['Все']||[]).map(x=>Number(x.week)).filter(w=>w>=27&&w<=53))].sort((a,b)=>b-a);
 const latest=loaded[0]||0;
 const fullLabel=loaded.length?'27–'+Math.min(latest,Math.max(27,current-1)):'нет данных';
 meta.calendarWeek=current;
 meta.latestWeek=latest;
 meta.fullWeeks=fullLabel;
 meta.weeks=loaded.length?'27–'+latest:'нет данных';
 if(!sourceWeek||sourceWeek!=='all'&&!loaded.includes(Number(sourceWeek)))
  sourceWeek='all';
 sourceProductOptions();
 const select=document.getElementById('sourcesWeek');
 if(select){
  select.innerHTML='<option value="all">Все полные недели '+esc(fullLabel)+'</option>'+
   loaded.map(w=>'<option value="'+w+'">Неделя '+w+(w===current?' · текущая, неполная':'')+'</option>').join('');
  select.value=sourceWeek;
 }
}
function sourceWeeklyRows(scope){
 return sourceData&&sourceData.weekly&&Array.isArray(sourceData.weekly[scope])?sourceData.weekly[scope]:[];
}
function sourceRowGroup(row){
 const labels=sourceData&&sourceData.labels||{};
 const sourceLabels=labels.sources||{letter:'Letter',trigger:'Trigger',landing:'Landing',refer:'Refer / сайт'};
 const siteLabels=labels.site||{unmarked:'Не размечено',paywall:'Пейволы',news:'Новости',blocks:'Блоки и кнопки сайта',articles:'Статьи',vio:'ВиО / QA',other:'Прочее'};
 const sources=Object.keys(sourceLabels).map(function(id){
  const v=row&&row.sources&&row.sources[id]||{};
  return{id:id,label:sourceLabels[id],total:sourceMetricTotal(v),green:n(v.g)};
 });
 const site=Object.keys(siteLabels).map(function(id){
  const v=row&&row.site&&row.site[id]||{};
  return{id:id,label:siteLabels[id],total:sourceMetricTotal(v),green:n(v.g)};
 });
 return{
  total:sources.reduce((sum,x)=>sum+n(x.total),0),
  green:sources.reduce((sum,x)=>sum+n(x.green),0),
  sources:sources,
  site:site
 };
}
function sourceAggregateScope(scope){
 const current=currentIsoWeekClient_();
 const rows=sourceWeeklyRows(scope).filter(x=>Number(x.week)>=27&&Number(x.week)<current);
 const sourceIds=['letter','trigger','landing','refer'],siteIds=['unmarked','paywall','news','blocks','articles','vio','other'];
 const sourceLabels=(sourceData.labels&&sourceData.labels.sources)||{},siteLabels=(sourceData.labels&&sourceData.labels.site)||{};
 const acc={
  sources:Object.fromEntries(sourceIds.map(id=>[id,{r:0,y:0,g:0}])),
  site:Object.fromEntries(siteIds.map(id=>[id,{r:0,y:0,g:0}]))
 };
 rows.forEach(function(row){
  sourceIds.forEach(function(id){const v=row.sources&&row.sources[id]||{};acc.sources[id].r+=n(v.r);acc.sources[id].y+=n(v.y);acc.sources[id].g+=n(v.g);});
  siteIds.forEach(function(id){const v=row.site&&row.site[id]||{};acc.site[id].r+=n(v.r);acc.site[id].y+=n(v.y);acc.site[id].g+=n(v.g);});
 });
 return sourceRowGroup(acc);
}
function selectedSourceGroup(scope){
 if(sourceWeek==='all')return sourceAggregateScope(scope);
 const week=Number(sourceWeek);
 const row=sourceWeeklyRows(scope).find(x=>Number(x.week)===week);
 return sourceRowGroup(row||{});
}
function sourceCardHtml(x,total,green,leaderId){
 const share=sourcePct(n(x.total),total);
 const greenRate=sourcePct(n(x.green),n(x.total));
 const greenContribution=sourcePct(n(x.green),green);
 const featured=x.id===leaderId?' featured':'';
 return '<article class="source-card'+featured+'">'+
   '<div class="source-card-head"><div><span>'+esc(x.label)+'</span><small>'+pct(share)+' всех демо</small></div><strong>'+fmt(x.total)+'</strong></div>'+
   '<div class="source-card-metrics"><div><span>Зелёных</span><b>'+fmt(x.green)+'</b></div><div><span>Доля зелёных</span><b>'+pct(greenRate)+'</b></div></div>'+
   '<div class="source-card-bottom"><span>'+pct(greenContribution)+' всех зелёных</span><div class="source-sharebar"><i style="width:'+Math.min(100,share)+'%"></i></div></div>'+
  '</article>';
}
function sourceSiteHtml(rows,referTotal){
 if(!Array.isArray(rows)||!rows.some(x=>n(x.total)))return '<div class="vio-empty">В выбранной неделе Refer / сайт не дал DEMO.</div>';
 return rows.filter(x=>n(x.total)>0).sort((a,b)=>n(b.total)-n(a.total)).map(function(x){
  const greenRate=sourcePct(n(x.green),n(x.total));
  const share=sourcePct(n(x.total),referTotal);
  const warn=x.id==='unmarked'?' warning':'';
  return '<div class="site-source-row'+warn+'">'+
   '<div class="site-source-name"><b>'+esc(x.label)+'</b><span>'+fmt(x.total)+' демо · '+fmt(x.green)+' зелёных</span></div>'+
   '<div class="site-source-rate"><b>'+pct(greenRate)+'</b><span>зелёных</span></div>'+
   '<div class="site-source-share"><b>'+pct(share)+'</b><span>от Refer</span></div>'+
   '<div class="source-sharebar"><i style="width:'+Math.min(100,share)+'%"></i></div>'+
  '</div>';
 }).join('');
}
function sourceAnswerHtml(group,scope){
 const sources=(group.sources||[]).slice().sort((a,b)=>n(b.green)-n(a.green)||n(b.total)-n(a.total));
 const green=n(group.green);
 const top=sources.filter(x=>n(x.green)>0).slice(0,4);
 const label=sourceWeek==='all'?'за полные недели '+String((sourceData.meta||{}).fullWeeks||('27–'+Math.max(27,currentIsoWeekClient_()-1))):'за неделю '+sourceWeek;
 if(!green)return '<b>'+esc(scope)+'</b>: '+esc(label)+' зелёных DEMO пока нет.';
 return '<b>'+esc(scope)+' · '+esc(label)+':</b> '+top.map(function(x){return esc(x.label)+' — <strong>'+fmt(x.green)+'</strong> зелёных ('+pct(sourcePct(n(x.green),green))+')';}).join(' · ')+'.';
}
function sourceInsightsHtml(group){
 const sources=(group.sources||[]).slice();
 const total=n(group.total),green=n(group.green);
 const byVolume=sources.slice().sort((a,b)=>n(b.total)-n(a.total))[0]||{};
 const byContribution=sources.slice().sort((a,b)=>n(b.green)-n(a.green))[0]||{};
 const byGreen=sources.filter(x=>n(x.total)>0).slice().sort((a,b)=>sourcePct(n(b.green),n(b.total))-sourcePct(n(a.green),n(a.total)))[0]||{};
 const refer=sourceById(group,'refer');
 const unmarked=(group.site||[]).find(function(x){return x.id==='unmarked'})||{total:0,green:0};
 return [
  '<div class="source-insight"><span>Главный источник объёма</span><b>'+esc(byVolume.label||'—')+' · '+pct(sourcePct(n(byVolume.total),total))+'</b><p>'+fmt(byVolume.total||0)+' DEMO.</p></div>',
  '<div class="source-insight"><span>Главный вклад в зелёные</span><b>'+esc(byContribution.label||'—')+' · '+fmt(byContribution.green||0)+'</b><p>'+pct(sourcePct(n(byContribution.green),green))+' всех зелёных выбранного среза.</p></div>',
  '<div class="source-insight"><span>Самая высокая доля зелёных</span><b>'+esc(byGreen.label||'—')+' · '+pct(sourcePct(n(byGreen.green),n(byGreen.total)))+'</b><p>Зелёных '+fmt(byGreen.green||0)+' из '+fmt(byGreen.total||0)+' DEMO.</p></div>',
  '<div class="source-insight warning"><span>Не размечено на сайте</span><b>'+pct(sourcePct(n(unmarked.total),n(refer.total)))+' Refer</b><p>'+fmt(unmarked.total)+' DEMO нельзя предметно отнести к точке входа.</p></div>'
 ].join('');
}
function sourcesWeeklyHtml(scope){
 const meta=sourceData.meta||{},current=currentIsoWeekClient_();
 const rows=sourceWeeklyRows(scope).slice();
 // Never invent an empty current week. Wait until the source pivot contains it.
 rows.sort((a,b)=>Number(b.week)-Number(a.week));
 if(!rows.length)return '<div class="vio-empty">Нет недельной истории.</div>';
 const labels=(sourceData.labels&&sourceData.labels.sources)||{letter:'Letter',trigger:'Trigger',landing:'Landing',refer:'Refer / сайт'};
 const ids=['letter','trigger','landing','refer'];
 const body=rows.map(function(row){
  const greens=ids.map(id=>n(row.sources&&row.sources[id]&&row.sources[id].g));
  const max=Math.max.apply(null,[0].concat(greens));
  const cells=ids.map(function(id){
   const v=row.sources&&row.sources[id]||{},g=n(v.g),total=sourceMetricTotal(v),lead=max>0&&g===max?' lead':'';
   return '<td class="source-week-cell'+lead+'"><b>'+fmt(g)+'</b><span>из '+fmt(total)+'</span></td>';
  }).join('');
  const totalG=greens.reduce((a,b)=>a+b,0);
  const totalAll=ids.reduce((sum,id)=>sum+sourceMetricTotal(row.sources&&row.sources[id]||{}),0);
  return '<tr'+(Number(row.week)===current?' class="current"':'')+'><td><b>W'+row.week+'</b>'+(Number(row.week)===current?'<span class="source-current">текущая</span>':'')+'</td>'+cells+'<td class="source-week-total"><b>'+fmt(totalG)+'</b><span>из '+fmt(totalAll)+'</span></td></tr>';
 }).join('');
 return '<table class="sources-weekly-table"><thead><tr><th>Неделя</th>'+ids.map(id=>'<th>'+esc(labels[id])+'</th>').join('')+'<th>Всего</th></tr></thead><tbody>'+body+'</tbody></table>';
}
function sourcesCompareHtml(){
 if(!sourceData)return'';
 const gf=selectedSourceGroup('ГФ'),gz=selectedSourceGroup('ГЗ');
 const ids=['letter','trigger','landing','refer'];
 const labels=(sourceData.labels&&sourceData.labels.sources)||{letter:'Letter',trigger:'Trigger',landing:'Landing',refer:'Refer / сайт'};
 const rows=ids.map(function(id){
  const a=sourceById(gf,id),b=sourceById(gz,id);
  return '<tr><td><b>'+esc(labels[id])+'</b></td>'+
   '<td>'+fmt(a.green)+' / '+fmt(a.total)+'</td><td class="source-green-cell">'+pct(sourcePct(n(a.green),n(a.total)))+'</td>'+
   '<td>'+fmt(b.green)+' / '+fmt(b.total)+'</td><td class="source-green-cell">'+pct(sourcePct(n(b.green),n(b.total)))+'</td></tr>';
 }).join('');
 return '<table class="sources-compare-table"><thead><tr><th>Источник</th><th>ГФ · зелёных / всего</th><th>ГФ · доля зелёных</th><th>ГЗ · зелёных / всего</th><th>ГЗ · доля зелёных</th></tr></thead><tbody>'+rows+'</tbody></table>';
}
function renderSources(){
 if(!sourceData)return;
 const scope=sourceScope(),group=selectedSourceGroup(scope),meta=sourceData.meta||{};
 document.getElementById('sourcesAll').setAttribute('aria-pressed',String(sourceGroup==='Все'));
 document.getElementById('sourcesGf').setAttribute('aria-pressed',String(sourceGroup==='ГФ'));
 document.getElementById('sourcesGz').setAttribute('aria-pressed',String(sourceGroup==='ГЗ'));
 document.getElementById('sourcesPeriod').textContent=sourceWeek==='all'?'Полные недели '+String(meta.fullWeeks||('27–'+Math.max(27,currentIsoWeekClient_()-1))):'Неделя '+sourceWeek+(Number(sourceWeek)===Number(meta.currentWeek)?' · текущая':'');
 const status=document.getElementById('sourcesStatus');
 status.textContent=scope+' · '+(sourceWeek==='all'?'полные недели '+String(meta.fullWeeks||''): 'неделя '+sourceWeek+(Number(sourceWeek)===Number(meta.calendarWeek)?' · неполная':''))+' · последнее подтверждённое наблюдение W'+String(meta.latestWeek||'?')+' · снимок '+dateRu(meta.updatedAt||'')+(Number(meta.latestWeek)<Number(meta.calendarWeek)?' · текущая неделя ещё не поступила в исходные таблицы':'')+
  (sourceWeek==='47'&&meta.week47Audit?' · W47 проверена: G '+fmt(meta.week47Audit.green)+' / Y '+fmt(meta.week47Audit.yellow)+' / R '+fmt(meta.week47Audit.red)+' · детали Refer классифицированы по UTM Campaign':'');
 const total=n(group.total),green=n(group.green),refer=sourceById(group,'refer');
 const leader=(group.sources||[]).slice().sort((a,b)=>n(b.green)-n(a.green))[0]||{};
 document.getElementById('sourcesSummary').innerHTML=
  '<div><b>'+fmt(total)+'</b><span>всего DEMO</span></div>'+
  '<div><b>'+fmt(green)+'</b><span>зелёных DEMO</span></div>'+
  '<div><b>'+pct(sourcePct(green,total))+'</b><span>доля зелёных</span></div>'+
  '<div><b>'+pct(sourcePct(n(leader.green),green))+'</b><span>зелёных дал '+esc(leader.label||'главный источник')+'</span></div>';
 document.getElementById('sourceAnswer').innerHTML=sourceAnswerHtml(group,scope);
 document.getElementById('sourceCards').innerHTML=(group.sources||[]).map(function(x){return sourceCardHtml(x,total,green,leader.id)}).join('');
 document.getElementById('sourcesWeekly').innerHTML=sourcesWeeklyHtml(scope);
 document.getElementById('siteBreakdown').innerHTML=sourceSiteHtml(group.site||[],n(refer.total));
 document.getElementById('sourceInsights').innerHTML=sourceInsightsHtml(group);
 document.getElementById('sourcesCompare').innerHTML=sourcesCompareHtml();
}
document.getElementById('sourcesAll').onclick=function(){sourceGroup='Все';sourceProduct='';sourceProductOptions();renderSources();};
document.getElementById('sourcesGf').onclick=function(){sourceGroup='ГФ';sourceProduct='';sourceProductOptions();renderSources();};
document.getElementById('sourcesGz').onclick=function(){sourceGroup='ГЗ';sourceProduct='';sourceProductOptions();renderSources();};
document.getElementById('sourcesProduct').onchange=function(e){sourceProduct=e.target.value;renderSources();};
document.getElementById('sourcesWeek').onchange=function(e){sourceWeek=e.target.value;renderSources();};

async function loadVio(force=false){
 const status=document.getElementById('vioStatus');
 status.textContent='Загружаю общий архив ВИО и динамику тем…';
 let snapshotError='';
 try{
  const response=await fetch('vio-trends.json?v='+Date.now(),{cache:'no-store'});
  if(!response.ok)throw new Error('HTTP '+response.status);
  const snapshot=await response.json();
  if(!snapshot||!snapshot.monthly||!snapshot.monthly['ГФ']||!snapshot.monthly['ГЗ'])
   throw new Error('Общий месячный срез не найден');
  vioData=snapshot;
  renderVio();
  const meta=vioData.meta||{};
  status.textContent='Объединённый архив · '+fmt(meta.totalRows||0)+' уникальных вопросов · по '+String(meta.latestDataDate||'18.11.2026')+
   ' · данные CSV от 18 ноября и старого архива';
  return;
 }catch(err){snapshotError=String(err&&err.message||err);}
 try{
  const fresh=await rpc('getVioTrendsUi',force?1:null);
  if(!fresh)throw new Error('Сервер вернул пустой ответ');
  vioData=fresh;renderVio();
  status.textContent='Данные из Apps Script · '+String(fresh.meta?.latestLabel||'')+
    (fresh.monthly?' · все месяцы':' · серверная версия ещё без общей динамики');
 }catch(err){
  status.textContent='Не удалось загрузить ВИО: '+snapshotError+
   ' · сервер: '+String(err&&err.message||err);
 }
}
function vioSigned(v,suffix){
 const x=n(v);
 return (x>0?'+':'')+new Intl.NumberFormat('ru-RU',{maximumFractionDigits:1}).format(x)+(suffix||'');
}
function vioList(items,mode){
 const rows=Array.isArray(items)?items:[];
 if(!rows.length)return '<div class="vio-empty">Пока недостаточно данных.</div>';
 const max=Math.max.apply(null,[1].concat(rows.map(x=>mode==='rise'?Math.abs(n(x.deltaPp)):n(x.count))));
 return rows.map((x,i)=>{
  const value=mode==='rise'?Math.abs(n(x.deltaPp)):n(x.count);
  const width=Math.max(4,Math.round(value/max*100));
  let meta='';
  if(mode==='topic')meta=fmt(x.count)+' вопросов · '+pct(x.share)+(n(x.deltaPp)?' · '+vioSigned(x.deltaPp,' п.п.'):'');
  else if(mode==='rise')meta=vioSigned(x.deltaPp,' п.п.')+' · '+fmt(x.count)+' вопросов';
  else meta=fmt(x.count)+' · '+pct(x.share);
  return '<div class="vio-row"><div class="vio-rank">'+(i+1)+'</div><div class="vio-rowmain"><div><b>'+esc(x.name)+'</b><span>'+esc(meta)+'</span></div><div class="vio-bar"><i style="width:'+width+'%"></i></div></div></div>';
 }).join('');
}
function vioObjectHuman(v){
 const s=String(v||'').trim();
 const map={
  'контракт / договор':'контракт',
  'строительство / ремонт':'строительство и ремонт',
  'заявки участников':'заявки участников',
  'ПО / лицензии / ИТ':'ПО, лицензии и ИТ',
  'лекарства / медизделия':'лекарства и медизделия',
  'зарплата / премии':'зарплата и премии',
  'субсидии / гранты / госзадание':'субсидии, гранты и госзадание',
  'налоги / взносы':'налоги и взносы',
  'автомобили / транспорт / ГСМ':'транспорт и ГСМ',
  'дебиторская / кредиторская задолженность':'дебиторская и кредиторская задолженность',
  'здания / помещения / недвижимость':'здания, помещения и недвижимость',
  'компьютеры / оргтехника / картриджи':'компьютеры, оргтехника и картриджи',
  'стройматериалы / элементы ремонта':'стройматериалы и элементы ремонта'
 };
 return map[s]||s;
}
function vioIntentHuman(v){
 const s=String(v||'').trim();
 if(/Проверить/i.test(s))return 'Проверить, можно ли так сделать и обязательно ли это';
 if(/Разобраться/i.test(s))return 'Понять порядок действий в конкретной ситуации';
 if(/Рассчитать/i.test(s))return 'Рассчитать сумму, цену или другой показатель';
 if(/Исправить/i.test(s))return 'Исправить ошибку или решить проблему';
 if(/Отразить/i.test(s))return 'Понять отражение в учёте и проводки';
 if(/Оформить/i.test(s))return 'Понять, какие документы оформить';
 if(/Выбрать код/i.test(s))return 'Выбрать код, счёт или классификацию';
 return s||'Разобраться в рабочей ситуации';
}
function vioEditorialTitle(x,group){
 const a=String(x.action||'').trim();
 const o=vioObjectHuman(x.object);
 const t=String(x.topic||'').trim();

 if(group==='ГЗ'){
  if(a==='Расчёт НМЦК')return /строитель|ремонт/i.test(o)?'Как рассчитать НМЦК для строительства и ремонта':'Как рассчитать НМЦК и обосновать цену';
  if(a==='Заявка: допуск / отклонение')return 'Когда допустить или отклонить заявку участника';
  if(a==='Описание объекта / ТЗ')return 'Как описать объект закупки и составить техническое задание';
  if(a==='Нацрежим')return /товар/i.test(o)?'Как применить нацрежим при закупке товара':'Как применить нацрежим: '+o;
  if(a==='Изменение контракта')return /строитель|ремонт/i.test(o)?'Можно ли изменить условия контракта на строительство или ремонт':'Можно ли изменить условия уже заключённого контракта';
  if(a==='Расторжение')return 'Как расторгнуть контракт и что оформить';
  if(a==='Приёмка / экспертиза')return 'Как провести приёмку и экспертизу по контракту';
  if(a==='Оплата / неустойка')return 'Как оплатить исполнение и применить неустойку по контракту';
  if(a==='ЕИС / реестр')return 'Что и когда размещать в ЕИС по контракту';
  if(a==='Единственный поставщик')return 'Когда можно провести закупку у единственного поставщика';
  if(a==='Проведение закупки'){
   if(/строитель|ремонт/i.test(o))return 'Как провести закупку строительных и ремонтных работ';
   if(/ПО|лиценз/i.test(o))return 'Как провести закупку ПО и лицензий';
   if(/заявк/i.test(o))return 'Как установить требования к участникам и заявкам';
   if(/контракт/i.test(o))return 'Как провести закупку и заключить контракт';
   if(/товар/i.test(o))return 'Как провести закупку товара';
   return 'Как провести закупку: '+o;
  }
  if(a==='Контракт / договор'){
   if(/контроль|наруш/i.test(t))return 'Можно ли так поступить по контракту и не нарушить 44-ФЗ';
   if(/заключ/i.test(t))return 'Как заключить контракт и проверить его условия';
   if(/исполн|прием|оплат|неустой/i.test(t))return 'Как исполнить контракт, принять и оплатить результат';
   return 'Как действовать по контракту в конкретной ситуации';
  }
  return a&&a!=='Разобрать'?(a+': '+o):('Как действовать: '+o);
 }

 if(a==='Списание')return /задолж/i.test(o)?'Как списать дебиторскую или кредиторскую задолженность':'Как оформить списание: '+o;
 if(a==='Принятие к учёту')return 'Как принять к учёту: '+o;
 if(a==='Передача')return 'Как оформить передачу: '+o;
 if(a==='Инвентаризация')return 'Как провести инвентаризацию: '+o;
 if(a==='Возврат / возмещение'){
  if(/субсид|грант|госзадан/i.test(o))return 'Как вернуть или возместить средства субсидии, гранта или госзадания';
  if(/задолж/i.test(o))return 'Как вернуть или возместить задолженность';
  return 'Как оформить возврат или возмещение: '+o;
 }
 if(a==='Амортизация')return 'Как начислять амортизацию: '+o;
 if(a==='Ремонт / модернизация')return 'Как учесть ремонт или модернизацию: '+o;
 if(a==='Начисление / расчёт'){
  if(/зарплат|прем/i.test(o))return 'Как рассчитать зарплату, премии и другие выплаты';
  return 'Как рассчитать: '+o;
 }
 if(a==='Оформление документов')return 'Какие документы оформить по теме: '+o;
 if(a==='Учёт / проводки')return 'Как учесть '+o+' и какие сделать проводки';
 if(a==='Разобрать'){
  if(/зарплат|прем/i.test(o))return 'Что делать с зарплатой и премиями в конкретной ситуации';
  if(/субсид|грант|госзадан/i.test(o))return 'Как работать с субсидиями, грантами и госзаданием';
  if(/налог|взнос/i.test(o))return 'Как поступить с налогами и взносами в конкретной ситуации';
  if(/транспорт|ГСМ/i.test(o))return 'Как учитывать и оформлять операции с транспортом и ГСМ';
  return 'Как поступить в ситуации с '+o;
 }
 return a? (a+': '+o) : ('Как поступить: '+o);
}
function vioConcreteHtml(items){
 const rows=Array.isArray(items)?items:[];
 if(!rows.length)return '<div class="vio-empty">Пока недостаточно предметной классификации.</div>';
 return rows.slice(0,16).map((x,i)=>{
  const object=vioObjectHuman(x.object);
  const action=String(x.action||'').trim();
  const topic=String(x.topic||'').trim();
  const title=vioEditorialTitle(x,vioGroup);
  const examples=Array.isArray(x.examples)?x.examples.slice(0,3):[];
  const chips=[];
  if(object)chips.push('<span class="vio-chip"><small>Предмет</small><b>'+esc(object)+'</b></span>');
  if(action&&action!=='Разобрать'&&action.toLowerCase()!==String(x.object||'').toLowerCase())chips.push('<span class="vio-chip"><small>Действие</small><b>'+esc(action)+'</b></span>');
  return '<article class="vio-question-card">'+
   '<div class="vio-question-head"><span class="vio-question-rank">'+String(i+1).padStart(2,'0')+'</span><span class="vio-question-count"><b>'+fmt(x.count)+'</b> вопросов</span></div>'+
   (topic?'<div class="vio-question-topic">'+esc(topic)+'</div>':'')+
   '<h3>'+esc(title)+'</h3>'+
   (chips.length?'<div class="vio-question-tags">'+chips.join('')+'</div>':'')+
   '<div class="vio-question-intent"><span>Чаще хотят</span><b>'+esc(vioIntentHuman(x.topIntent))+'</b></div>'+
   (examples.length?'<details class="vio-examples"><summary>Примеры ВИО</summary><ul>'+examples.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul></details>':'')+
  '</article>';
 }).join('');
}
function vioTrendMarkup_(data){
 const block=data||{},periods=block.periods||[],topics=block.topics||[];
 if(!periods.length)return '<p>История ВИО ещё не загружена.</p>';
 const last=periods[periods.length-1],prev=periods[periods.length-2]||null;
 const mkeys=periods.map(p=>p.month);
 const maxPace=Math.max(1,...periods.map(x=>n(x.pace)));
 document.getElementById('vioMonthCards').innerHTML=periods.map(p=>
  '<div class="vio-month-card"><small>'+esc(p.label)+(p.month===last.month?' · неполный месяц':'')+'</small>'+
   '<b>'+fmt(p.count)+'</b><span>вопросов · '+esc(String(p.days))+' дней</span>'+
   '<div class="vio-month-rate"><i style="width:'+Math.max(2,Math.min(100,n(p.pace)/maxPace*100))+'%"></i></div>'+
   '<strong>'+esc(String(p.pace))+' в день</strong></div>').join('');
 const query=String(document.getElementById('vioTrendSearch').value||'').trim().toLowerCase();
 const order=document.getElementById('vioTrendSort').value;
 const countOf=(t,m)=>n(t.counts&&t.counts[m]);
 const shareOf=(t,m)=>n(t.shares&&t.shares[m]);
 let filtered=topics.filter(t=>!query||String(t.name).toLowerCase().includes(query));
 filtered.sort((a,b)=>{
  if(order==='total')return n(b.total)-n(a.total);
  if(order==='growth'&&prev){
   const diff=(shareOf(b,last.month)-shareOf(b,prev.month))-
      (shareOf(a,last.month)-shareOf(a,prev.month));
   if(diff)return diff;
  }
  return countOf(b,last.month)-countOf(a,last.month)||n(b.total)-n(a.total);
 });
 const headings=periods.map(p=>'<th><span>'+esc(p.label)+'</span><small>'+esc(String(p.days))+' дн.</small></th>').join('');
 const body=filtered.map(topic=>{
  const cells=periods.map(p=>{
   const count=countOf(topic,p.month),share=shareOf(topic,p.month);
   return '<td class="vio-trend-cell"><b>'+fmt(count)+'</b><small>'+pct(share)+' от месяца</small>'+
    '<div class="vio-trend-share"><i style="width:'+Math.min(100,Math.max(0,share))+'%"></i></div></td>';
  }).join('');
  const delta=prev?shareOf(topic,last.month)-shareOf(topic,prev.month):0;
  return '<tr><td class="vio-trend-name"><b>'+esc(topic.name)+'</b></td>'+cells+
   '<td class="vio-trend-change '+(delta>0?'growing':delta<0?'falling':'')+'">'+
   (prev?'<b>'+(delta>0?'+':'')+new Intl.NumberFormat('ru-RU',{maximumFractionDigits:1}).format(delta)+' п.п.</b>':'—')+'</td></tr>';
 }).join('');
 return '<table class="vio-trend-table"><thead><tr><th>Тема</th>'+headings+
  '<th>Изменение доли<br>к прошлому месяцу</th></tr></thead><tbody>'+
  (body||'<tr><td colspan="'+String(periods.length+2)+'">Поиск ничего не нашёл.</td></tr>')+
  '</tbody></table>';
}

function vioDrilldownHtml_(value){
 const data=value||{},topics=Array.isArray(data.topics)?data.topics:[],months=Array.isArray(data.months)?data.months:[];
 if(!topics.length)return '<p class="vio-drill-empty">Детализация появится после обновления набора данных ВИО.</p>';
 const latest=months[months.length-1],previous=months[months.length-2];
 const numberFormat=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:1});
 const monthName=function(month){
   if(!month||month.length<7)return month||'';
   return ['янв.','фев.','мар.','апр.','май','июн.','июл.','авг.','сен.','окт.','ноя.','дек.'][Number(month.slice(5,7))-1]||month;
 };
 const isDiagnostic=function(x){return /прочные|прочие|проверь|проверить рубрику/i.test(String(x.name||''));};
 return topics.map(function(topic,index){
   const list=Array.isArray(topic.subtopics)?topic.subtopics:[];
   const good=list.filter(x=>!isDiagnostic(x)).sort((a,b)=>n(b.latestCount)-n(a.latestCount));
   const diagnostics=list.filter(isDiagnostic);
   const all=good.concat(diagnostics);
   const examples=good.slice(0,3).map(x=>esc(x.name)+' · '+fmt(x.latestCount)).join(' · ');
   const latestCount=n(topic.counts&&topic.counts[latest]||topic.latestCount);
   const quality=list.find(x=>/проверить рубрику/.test(String(x.name||'')));
   const trend=months.map(function(month){
     const count=n(topic.counts&&topic.counts[month]);
     return '<span><small>'+esc(monthName(month))+'</small><b>'+fmt(count)+'</b></span>';
   }).join('');
   const heading='<tr><th>Что спрашивают</th>'+months.map(month=>'<th>'+esc(monthName(month))+'</th>').join('')+
     '<th>Доля в теме</th><th>Изм. доли</th></tr>';
   const cells=all.map(function(row){
     const currShare=n(row.shares&&row.shares[latest]);
     const prevShare=n(row.shares&&row.shares[previous]);
     const delta=currShare-prevShare;
     const special=/проверить рубрику/.test(String(row.name||''));
     const monthCells=months.map(m=>'<td class="vio-drill-num">'+fmt(row.counts&&row.counts[m])+'</td>').join('');
     return '<tr'+(special?' class="vio-drill-check"':'')+'><td><b>'+esc(row.name)+'</b></td>'+monthCells+
       '<td class="vio-drill-share">'+numberFormat.format(currShare)+'%<div class="vio-drill-bar"><i style="width:'+Math.min(100,Math.max(0,currShare))+'%"></i></div></td>'+
       '<td class="vio-drill-delta '+(delta>0?'up':delta<0?'down':'')+'">'+
       (previous?(delta>0?'+':'')+numberFormat.format(delta)+' п.п.':'—')+'</td></tr>';
   }).join('');
   return '<details class="vio-drill-card"'+(index===0?' open':'')+'>'+
     '<summary><span class="vio-drill-rank">0'+(index+1)+'</span><span class="vio-drill-title"><b>'+
      esc(topic.name)+'</b><small>'+esc(examples||'Нет детальной классификации')+'</small></span>'+
     '<span class="vio-drill-total"><b>'+fmt(latestCount)+'</b><small>вопросов '+esc(monthName(latest))+'</small></span>'+
     '<span class="vio-drill-arrow">▾</span></summary>'+
     '<div class="vio-drill-body">'+
      '<div class="vio-drill-months">'+trend+'</div>'+
      '<div class="vio-drill-tablewrap"><table class="vio-drill-table"><thead>'+heading+'</thead><tbody>'+cells+'</tbody></table></div>'+
      (quality?'<p class="vio-drill-warning">Проверка рубрикации: '+fmt(quality.latestCount)+' вопросов упоминают 44-ФЗ без явного упоминания 223-ФЗ. Их не удаляем из исходного массива, а показываем отдельной строкой.</p>':'')+
      '<p class="vio-drill-foot">Каждый вопрос учитывается только в одной подтеме. Доли рассчитаны внутри выбранной крупной темы, а не от всех ВИО.</p>'+
     '</div></details>';
 }).join('');
}
function renderVio(){
 if(!vioData)return;
 const groups=vioData.groups||{};
 const data=groups[vioGroup]||{};
 const meta=vioData.meta||{};
 const monthly=(vioData.monthly||{})[vioGroup]||{};
 const periods=monthly.periods||[];
 const last=periods.at(-1),previous=periods.at(-2);
 const latest=String(meta.latestMonth||meta.currentMonth||'');
 const freshness=document.getElementById('vioFreshness');
 freshness.textContent=periods.length?
  'Данные за '+periods.length+' месяца: '+periods[0].label+' — '+last.label+
  ' · последний месяц не завершён':
  'Доступен только последний месяц; нужен обновлённый источник';
 freshness.classList.remove('stale');
 document.getElementById('vioGz').setAttribute('aria-pressed',String(vioGroup==='ГЗ'));
 document.getElementById('vioGf').setAttribute('aria-pressed',String(vioGroup==='ГФ'));
 const total=periods.length?periods.reduce((sum,x)=>sum+n(x.count),0):n(data.currentTotal);
 const pace=n(data.paceChangePct);
 document.getElementById('vioSummary').innerHTML=
  '<div><b>'+fmt(total)+'</b><span>вопросов за все месяцы</span></div>'+
  '<div><b>'+fmt(last?last.count:data.currentTotal)+'</b><span>вопросов · '+esc(meta.currentLabel||'последний месяц')+'</span></div>'+
  '<div><b>'+esc(String(last?last.pace:data.currentPace||0))+'</b><span>вопросов в день · последний месяц</span></div>'+
  '<div><b>'+esc(vioSigned(pace,'%'))+'</b><span>темп к '+esc(meta.previousLabel||'предыдущему месяцу')+'</span></div>';
 document.getElementById('vioTrendTable').innerHTML=vioTrendMarkup_(monthly);
 document.getElementById('vioDrilldown').innerHTML=vioDrilldownHtml_((vioData.drilldown||{})[vioGroup]);
 document.getElementById('vioTopics').innerHTML=vioList((data.topTopics||[]).filter(x=>x.name!=='Другие вопросы').slice(0,10),'topic');
 document.getElementById('vioRising').innerHTML=vioList((data.risingTopics||[]).slice(0,8),'rise');
 document.getElementById('vioIntents').innerHTML=vioList((data.intents||[]).slice(0,8),'intent');
 document.getElementById('vioConcrete').innerHTML=vioConcreteHtml(data.concreteTopics||[]);
 document.getElementById('vioRubrics').innerHTML=(data.rubrics||[]).filter(x=>x.name!=='Без рубрики').map(x=>'<span><b>'+esc(x.name)+'</b><small>'+fmt(x.count)+' · '+pct(x.share)+'</small></span>').join('');
}
document.getElementById('vioGz').onclick=()=>{vioGroup='ГЗ';renderVio();};
document.getElementById('vioGf').onclick=()=>{vioGroup='ГФ';renderVio();};
document.getElementById('vioReload').onclick=()=>loadVio(true);
document.getElementById('vioTrendSearch').oninput=renderVio;
document.getElementById('vioTrendSort').onchange=renderVio;


function prepareTradeMailLayout_(){
 const page=document.getElementById('page-trade');
 if(!page||page.dataset.mailLayout==='1')return;
 const filter=page.querySelector('.trade-filters'),actions=page.querySelector('.trade-actions');
 page.insertBefore(filter,actions);
 // Separate daily schedules for DEMO and Trade. Installation runs only after an owner click.
 const schedule=document.createElement('button');
 schedule.id='tradeEnableDaily';schedule.type='button';
 schedule.textContent='Включить ежедневное обновление';
 schedule.title='Настроить ежедневный запуск DEMO и торговых писем без открытия сайта';
 if(actions)actions.appendChild(schedule);
 const inspect=document.createElement('button');
 inspect.id='tradeCheckDaily';inspect.type='button';
 inspect.textContent='Проверить расписание';
 inspect.title='Проверить триггеры и последнюю фактическую синхронизацию в Apps Script';
 if(actions)actions.appendChild(inspect);
 filter.classList.add('trade-mail-filters');
 const summary=document.createElement('div');
 summary.id='tradeWeekSummary';summary.className='mail-week-summary';
 filter.after(summary);
 const table=page.querySelector('.trade-table');
 const wrap=table&&table.parentElement;
 if(wrap)wrap.classList.add('registry','trade-mail-registry');
 if(table)table.querySelector('thead').innerHTML='<tr><th>Отправлено</th><th>Продукт / тип</th><th>Письмо</th><th>Доставлено</th><th>Открыли</th><th>Кликнули</th><th>CTOR</th></tr>';
 const more=document.createElement('button');
 more.id='tradeMore';more.type='button';more.className='hidden';
 more.textContent='Показать ещё';
 if(wrap)wrap.after(more);
 const hint=page.querySelector('.trade-hint');
 if(hint)hint.textContent='Факт рассылок Sendsay по меткам Market / Project / Event. Показатели R / Y / G здесь не рассчитываются и не смешиваются с DEMO.';
 page.dataset.mailLayout='1';
}
prepareTradeMailLayout_();
let tradeRowsLimit_=100;
function tradeWeekSummaryHtml_(rows,selectedWeek){
 if(!rows.length)return '<div class="mail-week-note">Писем по выбранным условиям нет.</div>';
 const labels=['Market','Project','Event'],directions=['ГФ','ГЗ'],names={'ГФ':'Госфинансы','ГЗ':'Госзаказ'};
 const by=(dir,week)=>rows.filter(x=>x.direction===dir&&(!week||tradeWeekKey_(x)===week));
 const header=cols=>'<thead><tr>'+cols.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead>';
 if(selectedWeek){
  const cells=directions.map(dir=>{
   const part=by(dir,selectedWeek),segments=labels.map(label=>part.filter(x=>(x.labels||[]).includes(label)));
   return '<tr><td><b>'+esc(names[dir])+'</b></td>'+
     segments.map(xs=>'<td><b>'+fmt(xs.length)+'</b><small>'+fmt(xs.reduce((sum,x)=>sum+n(x.delivered),0))+' доставлено</small></td>').join('')+
     '<td><b>'+fmt(part.length)+'</b><small>'+fmt(part.reduce((sum,x)=>sum+n(x.delivered),0))+' доставлено</small></td></tr>';
  }).join('');
  return '<div class="mail-week-head"><div><b>Отправки за '+esc(selectedWeek)+'</b><span>По строкам направления, по столбцам метки. В итоге уникальные выпуски, даже если меток несколько.</span></div></div>'+
   '<div class="registry mail-week-table trade-week-table"><table>'+header(['Направление',...labels,'Итого без повторов'])+'<tbody>'+cells+'</tbody></table></div>';
 }
 const weeks=[...new Set(rows.map(tradeWeekKey_).filter(Boolean))].sort();
 const body=directions.map(dir=>{
  const sums=weeks.map(week=>by(dir,week).reduce((total,x)=>total+n(x.delivered),0));
  return '<tr><td><b>'+esc(names[dir])+'</b></td>'+sums.map(x=>'<td>'+fmt(x)+'</td>').join('')+
    '<td><b>'+fmt(sums.reduce((a,b)=>a+b,0))+'</b></td></tr>';
 }).join('');
 const weekly=weeks.map(week=>rows.filter(x=>tradeWeekKey_(x)===week).reduce((sum,x)=>sum+n(x.delivered),0));
 return '<div class="mail-week-head"><div><b>Доставлено по неделям</b>'+
  '<span>По строкам направления, по столбцам недели, как в DEMO-рассылках.</span></div></div>'+
  '<div class="registry mail-week-table trade-week-table"><table>'+
  header(['Направление',...weeks.map(x=>'W'+x.split('-W').pop()),'Итого'])+
  '<tbody>'+body+'</tbody><tfoot><tr><td><b>ГФ и ГЗ</b></td>'+
  weekly.map(x=>'<td><b>'+fmt(x)+'</b></td>').join('')+
  '<td><b>'+fmt(weekly.reduce((a,b)=>a+b,0))+'</b></td></tr></tfoot></table></div>';
}
function tradeLetterHtml_(mail){
 const x={...mail,bodyRef:(mail.direction==='ГФ'?'52':'61')+':'+String(mail.issueId||'')};
 return '<b class="mail-letter-subject">'+esc(mail.subject||'Без темы')+'</b>'+
   '<div class="mail-letter-actions">'+mailBodyPreviewHtml_(x)+
   (mail.sendsay?safeLink(mail.sendsay,'Открыть Sendsay'):'')+'</div>'+
   '<details class="trade-letter-details"><summary>Подробности</summary>'+
   '<p><b>Campaign:</b> '+esc(mail.campaign||'—')+'</p>'+
   '<p><b>Метки Sendsay:</b> '+esc((mail.labels||[]).join(', '))+'</p>'+
   '<p><b>Выпуск:</b> '+esc(mail.issueId||'—')+' · <b>Отправлено:</b> '+fmt(mail.sent)+'</p>'+
   '<p><b>Отписались:</b> '+fmt(mail.unsubscribed)+'</p>'+
   '</details>';
}

function tradeWeekKey_(mail){
  return String(mail.year||String(mail.date||'').slice(0,4))+'-W'+String(mail.week||'').padStart(2,'0');
}
function tradeFilteredRows_(){
  if(!tradeData || !Array.isArray(tradeData.items))return [];
  const group=document.getElementById('tradeGroup').value;
  const label=document.getElementById('tradeTag').value;
  const week=document.getElementById('tradeWeek').value;
  const query=document.getElementById('tradeSearch').value.trim().toLowerCase();
  return tradeData.items.filter(mail=>
    (!group||mail.direction===group)&&
    (!label||(mail.labels||[]).includes(label))&&
    (!week||tradeWeekKey_(mail)===week)&&
    (!query||String(mail.subject||'').toLowerCase().includes(query)||String(mail.campaign||'').toLowerCase().includes(query))
  ).sort((a,b)=>String(b.date+' '+b.time).localeCompare(String(a.date+' '+a.time)));
}
function tradeTotals_(rows){
  const delivered=rows.reduce((s,m)=>s+n(m.delivered),0);
  const opened=rows.reduce((s,m)=>s+n(m.opened),0);
  const clicked=rows.reduce((s,m)=>s+n(m.clicked),0);
  return {delivered,opened,clicked,or:delivered?opened/delivered*100:0,
    ctr:delivered?clicked/delivered*100:0,
    ctor:opened?clicked/opened*100:0};
}
function renderTrade(){
 const rows=tradeFilteredRows_(),totals=tradeTotals_(rows),selected=document.getElementById('tradeWeek').value;
 const cards=[
   ['Отправок',fmt(rows.length)],['Доставлено',fmt(totals.delivered)],
   ['Открываемость',pct(totals.or)],['Кликабельность',pct(totals.ctr)],
   ['Кликнули из открывших',pct(totals.ctor)]
 ];
 document.getElementById('tradeMetrics').innerHTML=cards.map(([title,value])=>
  '<div class="trade-metric"><small>'+esc(title)+'</small><b>'+esc(value)+'</b></div>').join('');
 document.getElementById('tradeLabelTotals').innerHTML=['Market','Project','Event'].map(label=>
  '<span>'+label+': <b>'+fmt(rows.filter(mail=>(mail.labels||[]).includes(label)).length)+'</b></span>').join('');
 document.getElementById('tradeWeekSummary').innerHTML=tradeWeekSummaryHtml_(rows,selected);
 const visible=rows.slice(0,tradeRowsLimit_);
 document.getElementById('tradeRows').innerHTML=visible.length?visible.map(mail=>
  '<tr><td>'+esc(mail.date||'')+'<br><small>'+esc(mail.time||'—')+'</small></td>'+
  '<td><b>'+esc(mail.direction==='ГФ'?'Госфинансы':'Госзаказ')+'</b>'+
  '<small>'+esc((mail.labels||[]).join(', '))+'</small></td>'+
  '<td class="mail-letter">'+tradeLetterHtml_(mail)+'</td>'+
  '<td class="num">'+fmt(mail.delivered)+'</td>'+
  '<td class="num"><b>'+fmt(mail.opened)+'</b><small>'+pct(mail.openRate)+'</small></td>'+
  '<td class="num"><b>'+fmt(mail.clicked)+'</b><small>'+pct(mail.clickRate)+'</small></td>'+
  '<td class="num">'+pct(mail.ctor)+'</td></tr>').join('')
  :'<tr><td colspan="7" class="empty">Писем по выбранным условиям не найдено.</td></tr>';
 const more=document.getElementById('tradeMore');
 if(more){more.classList.toggle('hidden',rows.length<=tradeRowsLimit_);more.textContent='Показать ещё · '+fmt(Math.min(tradeRowsLimit_,rows.length))+' из '+fmt(rows.length);}
 bindMailBodyPreviews_('#tradeRows');
}
function tradeWeeks_(){
  const control=document.getElementById('tradeWeek');
  const previous=control.value;
  const keys=[...new Set((tradeData?.items||[]).map(tradeWeekKey_).filter(x=>/^\d{4}-W\d{2}$/.test(x)))].sort().reverse();
  control.innerHTML='<option value="">Все недели</option>'+keys.map(key=>'<option value="'+esc(key)+'">'+esc(key)+'</option>').join('');
  if(keys.includes(previous))control.value=previous;
  else if(keys.length)control.value=keys[0];
}
function tradeStatus_(text){
  const status=document.getElementById('tradeStatus');if(status)status.textContent=text;
}
// The Trade archive stays on the server. This IndexedDB copy only makes
// reopening the tab instant; it is not a replacement for source data.
async function tradeCacheRead_(){
 const db=await registryDb_();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(REGISTRY_CACHE_STORE,'readonly');
  const req=tx.objectStore(REGISTRY_CACHE_STORE).get(TRADE_CACHE_KEY_);
  req.onsuccess=()=>{db.close();resolve(req.result||null);};
  req.onerror=()=>{db.close();reject(req.error||new Error('Не удалось прочитать локальный кеш торговых писем'));};
 });
}
async function tradeCacheWrite_(result){
 if(!result||!Array.isArray(result.items))throw new Error('Пустой ответ торговых писем нельзя сохранять в кеш.');
 const savedAt=new Date().toISOString(),db=await registryDb_();
 await new Promise((resolve,reject)=>{
  const tx=db.transaction(REGISTRY_CACHE_STORE,'readwrite');
  tx.objectStore(REGISTRY_CACHE_STORE).put({savedAt,result},TRADE_CACHE_KEY_);
  tx.oncomplete=()=>resolve();
  tx.onerror=()=>reject(tx.error||new Error('Не удалось сохранить кеш торговых писем'));
  tx.onabort=()=>reject(tx.error||new Error('Сохранение кеша отменено'));
 });
 db.close();
 tradeCacheSavedAt_=savedAt;
 return savedAt;
}
function tradeApplyData_(result,source){
 if(!result||!Array.isArray(result.items))throw new Error('Сервер не вернул список торговых писем.');
 tradeData=result;tradeWeeks_();renderTrade();
 const meta=result.meta||{};
 document.getElementById('tradeSyncRecent').disabled=!meta.historyReady;
 document.getElementById('tradeSyncRecent').textContent='Обновить пропущенные дни';
 document.getElementById('tradeSyncHistory').textContent=meta.syncing
  ? 'Незавершённый исторический импорт'
  : 'Загрузить историю с 27-й недели';
 const newest=String(meta.latestDate||result.items.reduce((max,x)=>String(x.date||'')>max?String(x.date||''):max,''));
 const scanned=String(meta.scannedThrough||'');
 const coverage=scanned>newest?scanned:newest;
 const lagDays=coverage?Math.max(0,Math.floor((Date.now()-Date.parse(coverage+'T12:00:00Z'))/86400000)):0;
 tradeStatus_('Период с 29.06.2026 · сохранено '+fmt(result.items.length)+
  ' отправок · последнее обращение к Sendsay '+(meta.lastSync?dateRu(meta.lastSync):'не подтверждено')+
  ' · дата последней отправки '+(newest||'не указана')+
  (scanned?' · сверено по '+scanned:'')+
  (lagDays>3?' · отставание '+lagDays+' дн.: нажмите «Обновить пропущенные дни»':'')+
  (source==='cache'?' · показан локальный кеш от '+dateRu(tradeCacheSavedAt_)+
   ' (если он старше 10 мин, запрос к Google Sheets выполняется автоматически)':'')+
  (!meta.historyReady?' · сначала нужен полный импорт':'')+
  (meta.syncing?(meta.historyReady
   ?' · незавершённый старый staging; рабочее обновление не должно от него зависеть'
   :' · первоначальный импорт не завершён'):''));
}
async function loadTrade(force=false){
 if(tradeLoading)return;
 tradeLoading=true;
 try{
  if(!force){
   if(tradeData){
    tradeApplyData_(tradeData,'memory');
    if(Date.now()-tradeLastServerReadAt_<TRADE_CACHE_RECHECK_MS_)return;
   }else{
    try{
     const cached=await tradeCacheRead_();
     if(cached?.result&&Array.isArray(cached.result.items)&&cached.result.items.length){
      tradeCacheSavedAt_=String(cached.savedAt||'');
      tradeApplyData_(cached.result,'cache');
      const age=Date.now()-Date.parse(tradeCacheSavedAt_);
      if(Number.isFinite(age)&&age>=0&&age<TRADE_CACHE_RECHECK_MS_)return;
     }
    }catch(_ignored){/* Cached view is optional; the server remains authoritative. */}
   }
  }
  tradeStatus_('Проверяю актуальные торговые письма в Google Sheets…');
  const result=await rpc('getTradeMailUi');
  tradeLastServerReadAt_=Date.now();
  tradeApplyData_(result,'server');
  // IndexedDB is a performance cache, not the source of truth.
  tradeCacheWrite_(result).catch(()=>{});
 }catch(e){
  if(tradeData){
   tradeApplyData_(tradeData,'memory');
   tradeStatus_('Последний сохранённый снимок показан, но проверить сервер не удалось: '+
    String(e&&e.message||e)+'. Повторите «Перечитать».');
  }else{
   tradeStatus_('Не удалось прочитать торговые письма: '+String(e&&e.message||e));
  }
 }finally{tradeLoading=false;}
}
async function syncTradeHistory_(){
  if(tradeSyncing)return;
  if(!window.analyticsOwnerMode){
    tradeStatus_('Для синхронизации необходим вход владельца.');
    if(window.analyticsRequestOwnerLogin)window.analyticsRequestOwnerLogin();
    return;
  }
  tradeSyncing=true;
  const button=document.getElementById('tradeSyncHistory');
  button.disabled=true;
  let processed=0,matched=0,complete=false;
  const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const isTransient=e=>/load failed|failed to fetch|fetch failed|networkerror|network request failed|ERR_NETWORK|timed out|timeout|429|500|502|503|504|too many requests|too many times in a short time/i.test(String(e&&e.message||e));
  try{
    // Resume from a saved server cursor; NEVER reset staging after a lost response.
    const remote=await rpc('getTradeMailUi');
    if(!remote||!remote.meta)throw new Error('Не удалось прочитать состояние импорта на сервере.');
    const resume=Boolean(remote.meta.syncing);
    if(resume)tradeStatus_('Продолжаю сохранённый импорт без удаления уже загруженных писем…');
    for(let page=0;page<1000;page++){
      let result;
      const first=page===0&&!resume;
      // The first request may have succeeded server-side even when the network
      // dropped its response. Never send first=true a second time automatically.
      let nextFirst=first;
      for(let attempt=0;attempt<5;attempt++){
        try{
          result=await rpc('syncTradeMailBatch',nextFirst);
          break;
        }catch(error){
          if(!isTransient(error)||attempt===4){
            throw new Error(isTransient(error)
              ? 'Соединение с Google прервалось после пяти попыток ('+String(error.message||error)+')'
              : String(error.message||error));
          }
          nextFirst=false;
          const pause=[1800,3500,7000,12000][attempt];
          tradeStatus_('Временный сбой связи с Google. Пытаюсь продолжить ('+(attempt+1)+'/4), без очистки данных…');
          await sleep(pause);
          // If the previous final packet succeeded but its HTTP response
          // was lost, historyReady is true and the cursor no longer exists.
          try{
            const check=await rpc('getTradeMailUi');
            if(check?.meta?.historyReady&&!check.meta.syncing){
              result={remaining:false,readTotal:processed,selectedTotal:matched,direction:''};
              break;
            }
          }catch(_ignored){}
        }
      }
      if(!result)throw new Error('Не получено подтверждение сохранения пакета.');
      processed=n(result.readTotal);
      matched=n(result.selectedTotal);
      tradeStatus_('Сверяю Sendsay: '+fmt(processed)+' выпусков · торговых '+fmt(matched)+
        ' · '+(result.direction||'')+' · с 29 июня 2026 года…');
      if(!result.remaining){complete=true;break;}
      // Avoid hammering the Apps Script Execution API with back-to-back calls.
      await sleep(650);
    }
    if(!complete)throw new Error('Достигнут лимит пакетов: нажмите «Продолжить загрузку» ещё раз.');
    tradeData=null;
    await loadTrade(true);
  }catch(e){
    tradeStatus_('Загрузка остановилась: '+String(e&&e.message||e)+
      '. Прогресс на сервере не сброшен. Повторно нажмите «Продолжить загрузку».');
    button.textContent='Продолжить загрузку с места остановки';
  }
  finally{tradeSyncing=false;button.disabled=false;}
}
async function syncTradeRecent_(){
 if(tradeSyncing)return;
 if(!window.analyticsOwnerMode){
  tradeStatus_('Для синхронизации нужен вход владельца Google.');
  if(window.analyticsRequestOwnerLogin)window.analyticsRequestOwnerLogin();
  return;
 }
 tradeSyncing=true;
 const button=document.getElementById('tradeSyncRecent');
 button.disabled=true;
 const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const transient=e=>/load failed|failed to fetch|network|timeout|timed out|429|500|502|503|504/i.test(String(e&&e.message||e));
 try{
  let complete=false,updated=0,last;
  // Each server call scans a bounded seven-day window with a two-day overlap.
  // Already read pages and progress are durable in the main Google Sheet.
  for(let i=0;i<48;i++){
   let step;
   for(let retry=0;retry<4;retry++){
    try{step=await rpc('syncTradeMailLast3Days');break;}
    catch(error){
     if(retry===3||!transient(error))throw error;
     tradeStatus_('Связь с Google прервалась, проверяю сохранённый прогресс…');
     await sleep([1800,3500,6500][retry]);
    }
   }
   if(!step||step.ok!==true)throw new Error('Сервер не подтвердил обновление торгового архива.');
   last=step;
   updated+=Number(step.changed)||0;
   tradeStatus_('Догружено до '+String(step.to||'?')+
     ' · сверено выпусков: '+fmt(updated)+
     (step.remaining?' · продолжаю пропущенные дни…':' · интервал завершён'));
   if(!step.remaining){complete=true;break;}
   await sleep(600);
  }
  if(!complete)throw new Error('Достигнут предел одной операции. Нажмите обновление повторно, чтобы продолжить.');
  await loadTrade(true);
  if(last?.pausedHistoricalImport){
   tradeStatus_('Данные за пропущенные дни обновлены, но старый исторический staging пока не завершён. '+
    'Основной архив сохранён. Последняя проверка: '+String(last.to||''));
  }
 }catch(e){
  tradeStatus_('Не удалось догрузить торговые письма: '+String(e&&e.message||e)+
   '. Уже сохранённые выпуски не удалены.');
 }finally{tradeSyncing=false;button.disabled=false;button.textContent='Обновить пропущенные дни';}
}
document.getElementById('tradeReload').onclick=()=>loadTrade(true);
document.getElementById('tradeSyncHistory').onclick=syncTradeHistory_;
document.getElementById('tradeSyncRecent').onclick=syncTradeRecent_;
document.getElementById('tradeCheckDaily').onclick=async()=>{
 if(!window.analyticsOwnerMode){
  tradeStatus_('Проверить триггеры может только владелец. Войдите в Google.');
  if(window.analyticsRequestOwnerLogin)window.analyticsRequestOwnerLogin();
  return;
 }
 const button=document.getElementById('tradeCheckDaily');
 button.disabled=true;
 try{
  const result=await rpc('getTradeMailRefreshStatusUi');
  if(!result||!result.ok)throw new Error('Сервер не вернул статус расписаний.');
  tradeStatus_('Расписание Apps Script: торговые '+(result.tradeScheduled?'включено':'НЕ установлено')+
   ', DEMO '+(result.demoScheduled?'включено':'НЕ установлено')+
   ' · последний запуск торговых '+(result.lastSync?dateRu(result.lastSync):'не зарегистрирован')+
   ' · проверен период до '+(result.scannedThrough||'неизвестно')+
   (result.historicalStagingPending?' · старый staging остался незавершённым':'')+
   (result.tradeScheduled?'':' · нажмите «Включить ежедневное обновление»'));
 }catch(e){tradeStatus_('Не удалось проверить расписание Apps Script: '+String(e&&e.message||e)+
  '. Проверьте обновление серверного TradeEmails.gs и доступ владельца.');}
 finally{button.disabled=false;}
};
document.getElementById('tradeEnableDaily').onclick=async()=>{
 if(!window.analyticsOwnerMode){
  tradeStatus_('Расписание может установить только владелец. Войдите через Google.');
  if(window.analyticsRequestOwnerLogin)window.analyticsRequestOwnerLogin();
  return;
 }
 const button=document.getElementById('tradeEnableDaily');
 button.disabled=true;
 tradeStatus_('Настраиваю ежедневное обновление DEMO и торговых писем…');
 try{
  const demo=await rpc('installDailySendsayApiTrigger');
  if(!demo?.ok)throw new Error('DEMO-триггер не подтвердил установку.');
  const trade=await rpc('installTradeMailDailyTrigger');
  if(!trade?.ok)throw new Error('Торговый триггер не подтвердил установку.');
  tradeStatus_('Расписание подтверждено: DEMO около 09:00 МСК, торговые письма около 08:35 МСК. Сайт открывать не требуется.');
  button.textContent='Ежедневное обновление включено';
 }catch(e){
  tradeStatus_('Не удалось подтвердить оба триггера: '+String(e&&e.message||e)+
   '. Проверьте разрешение Google на управление триггерами и выполненные запуски Apps Script.');
 }finally{button.disabled=false;}
};
['tradeGroup','tradeTag','tradeWeek'].forEach(id=>
  document.getElementById(id).onchange=()=>{tradeRowsLimit_=100;renderTrade();}
);
document.getElementById('tradeSearch').oninput=()=>{tradeRowsLimit_=100;renderTrade();};
document.getElementById('tradeMore').onclick=()=>{tradeRowsLimit_+=100;renderTrade();};
document.getElementById('tradeReset').onclick=()=>{
  ['tradeGroup','tradeTag','tradeWeek','tradeSearch'].forEach(id=>
    document.getElementById(id).value=''
  );tradeRowsLimit_=100;renderTrade();
};


document.getElementById('vikaPeriod').onchange=e=>loadVika(e.target.value);
document.getElementById('vikaSearch').oninput=renderVika;
document.getElementById('vikaDate').onchange=renderVika;
document.getElementById('vikaReload').onclick=()=>loadVika(vikaData?.selected?.id);

document.getElementById('healthBtn').addEventListener('click',checkServer);
const ownerLoginBtn=document.getElementById('ownerLoginBtn');if(ownerLoginBtn)ownerLoginBtn.addEventListener('click',()=>{if(window.analyticsRequestOwnerLogin)window.analyticsRequestOwnerLogin();});
document.getElementById('refreshBtn').addEventListener('click',refreshLast3Days);
const refreshAllMailBtn=document.getElementById('refreshAllMailBtn');if(refreshAllMailBtn)refreshAllMailBtn.addEventListener('click',refreshAllMailRegistry);
window.addEventListener('hashchange',()=>openPage(rememberedPage(),false));

let thematicPage_=null;
let thematicRows_=[];
let thematicBusy_=false;
async function loadThematicReports_(reset) {
 if(thematicBusy_)return;
 const status=document.getElementById('thematicStatus');
 const summary=document.getElementById('thematicSummary');
 const table=document.getElementById('thematicRows');
 const more=document.getElementById('thematicMore');
 if(!status||!summary||!table||!more)return;
 if(reset){thematicPage_=null;thematicRows_=[];table.innerHTML='';}
 thematicBusy_=true;
 more.disabled=true;
 status.textContent='Читаю тематические рассылки Sendsay…';
 try{
   const p=document.getElementById('thematicProduct').value;
   const w=document.getElementById('thematicWeek').value;
   const q=document.getElementById('thematicSearch').value;
   const data=await rpc('getThematicTriggerReportsUi',reset?0:(thematicPage_?thematicPage_.nextOffset:0),p,w,q);
   if(!data||!data.ok)throw new Error('Сервер не вернул статистику триггеров');
   thematicPage_=data;
   thematicRows_.push(...(data.rows||[]));
   const sums=(data.totals||[]).reduce((a,x)=>{a.campaigns+=n(x.campaigns);a.opens+=n(x.opens);a.demo+=n(x.demo);return a;},{campaigns:0,opens:0,demo:0});
   summary.innerHTML='<b>Писем: '+fmt(sums.campaigns)+'</b> · уникальных открытий по кампаниям: '+fmt(sums.opens)+' · связанных DEMO: '+fmt(sums.demo)+(sums.opens?' · DEMO/открытия: '+(100*sums.demo/sums.opens).toFixed(3).replace('.',',')+'%':'');
   table.innerHTML='<table><thead><tr><th>Неделя</th><th>Дата</th><th>Продукт</th><th>Campaign / тема</th><th>Отправлено</th><th>Открытия</th><th>Клики</th><th>DEMO</th></tr></thead><tbody>'+thematicRows_.map(x=>'<tr><td>'+esc(x.week)+'</td><td>'+esc(x.date)+'</td><td>'+esc(x.product)+'</td><td><b>'+esc(x.subject)+'</b><div>'+esc(x.campaign)+'</div>'+(x.sendsay?'<a href="'+esc(x.sendsay)+'" target="_blank" rel="noopener noreferrer">Отчёт Sendsay</a>':'')+'</td><td>'+fmt(x.sent)+'</td><td>'+fmt(x.opens)+'</td><td>'+fmt(x.clicks)+'</td><td>'+fmt(x.demo)+'</td></tr>').join('')+'</tbody></table>';
   status.textContent='Показано '+fmt(thematicRows_.length)+' из '+fmt(data.total)+' кампаний. DEMO привязаны по текущему импорту.';
   more.classList.toggle('hidden',Boolean(data.done));
   const weekSelect=document.getElementById('thematicWeek');
   if(weekSelect.options.length===1){
     [...new Set((data.totals||[]).map(x=>n(x.week)).filter(Boolean))].sort((a,b)=>a-b).forEach(w=>{
       const opt=document.createElement('option');opt.value=w;opt.textContent='Неделя '+w;weekSelect.appendChild(opt);
     });
   }
 }catch(err){status.textContent='Не удалось получить триггеры: '+String(err&&err.message||err);}
 finally{thematicBusy_=false;more.disabled=false;}
}
['thematicProduct','thematicWeek'].forEach(id=>document.getElementById(id).addEventListener('change',()=>loadThematicReports_(true)));
document.getElementById('thematicReload').addEventListener('click',()=>loadThematicReports_(true));
document.getElementById('thematicSearch').addEventListener('change',()=>loadThematicReports_(true));
document.getElementById('thematicMore').addEventListener('click',()=>loadThematicReports_(false));

openPage(rememberedPage());
checkServer();loadData();
})();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startAnalyticsApp,{once:true});else startAnalyticsApp();
