import { art, dayKey, daysBetween, deadlineDay, filterRows, isRecord, localize, phase, singleCalendar } from './catalog.js';
import { initFilms, initPreviews } from './films.js';
import { translate } from './words.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const html = text => String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const icon = name => `<svg class="i" aria-hidden="true"><use href="./assets/site/icons/symbols.svg#${name}"></use></svg>`;
const names = {all:'squares-four', video:'film-slate', image:'image', audio:'music-notes', text:'pen-nib', app:'cube'};
const dataDir = new URL('./data/', document.baseURI);
const site = new URL('./', document.baseURI);
const coreURL = new URL('contests.json',dataDir);
const storage = {
  get(key) { try { return JSON.parse(localStorage.getItem('aigc-contests.'+key)); } catch { return null; } },
  set(key,value) { try { localStorage.setItem('aigc-contests.'+key, JSON.stringify(value)); return true; } catch { return false; } },
};
const params = new URLSearchParams(location.search);
let lang = (params.get('lang') || storage.get('lang')) === 'en' ? 'en' : 'zh';
const t = key => translate(lang,key);
const locale = () => lang === 'zh' ? 'zh-CN' : 'en-US';
const format = (day,opts={year:'numeric',month:'short',day:'numeric'}) =>
  new Date(day+'T12:00:00Z').toLocaleDateString(locale(),{timeZone:'UTC',...opts});
const countLabel = n => lang === 'zh' ? `${n} 场赛事` : `${n} contest${n===1?'':'s'}`;
const savedKeys = storage.get('saved');
const saved = new Set(Array.isArray(savedKeys) ? savedKeys : []);
const defaults = () => ({category:'all', free:false, onlyOpen:false, search:'', order:'featured'});
const filters = defaults();
let mode = 'explore', core = [], extended = [], includeExtra = false, fetchedExtras = false;
let firstLoad = true, failed = false;
let month = dayKey().slice(0,7), dateSelected = '';
const modal = $('#modal');
const hero = $('.hero');
hero.hidden = !params.has('contest') && ['#calendar','#saved'].includes(location.hash);
const motionLabel = initFilms(icon,t);
const stopPreview = initPreviews($('#grid'));
const menus = ['sort','filter','nav'];
const toggleFor = key => $('#'+key+'-toggle');
function closeMenus(except) {
  for (const key of menus) {
    if (key === except) continue;
    toggleFor(key).setAttribute('aria-expanded','false');
    if (key!=='nav') $('#'+key+'-menu').hidden = true;
  }
}
for (const key of menus) {
  const button = toggleFor(key);
  button.addEventListener('click', event => {
    const next = button.getAttribute('aria-expanded') === 'false';
    closeMenus();
    button.setAttribute('aria-expanded',String(next));
    if (key!=='nav') $('#'+key+'-menu').hidden = !next;
    if (key==='nav' && next && event.detail===0) $('#nav [aria-current]')?.focus();
  });
}

let noticeTimer;
function notice(text) {
  const el = $('#toast');
  const parent = modal.open ? modal : document.body;
  parent.append(el);
  el.textContent = text;
  el.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { el.hidden = true; }, 2500);
}
function resetToast() {
  const toast = $('#toast');
  toast.hidden = true;
  document.body.append(toast);
}
async function copy(value) {
  try {
    await navigator.clipboard.writeText(value);
    notice(t('copied'));
  } catch {
    const box = document.createElement('input');
    box.className='fallback-copy';
    box.value=value;
    box.readOnly=true;
    box.setAttribute('aria-label',t('showUrl'));
    modal.querySelector('.dialog-body').append(box);
    box.focus();
    box.select();
  }
}
const allRows = () => includeExtra ? core.concat(extended) : core;
const available = () => allRows().filter(row => phase(row)!=='closed');
const lookup = id => core.find(x=>x.id===id) || extended.find(x=>x.id===id);
function saveButton(row) {
  const active = saved.has(row.id);
  const label = t(active ? 'unsave' : 'save')+' · '+localize(row,lang).title;
  return `<button type="button" class="circle save" aria-label="${html(label)}" title="${t(active?'unsave':'save')}" aria-pressed="${active}" data-save="${row.id}">${icon(active?'bookmark-simple-fill':'bookmark-simple')}</button>`;
}
function badge(row) {
  const status = phase(row);
  const days = daysBetween(dayKey(), deadlineDay(row));
  let label = t(status);
  if (status === 'soon' && days >= 0) {
    label = days === 0 ? t('dueToday') : days === 1 ? t('dueTomorrow') :
      lang === 'zh' ? `${days} 天后截止` : `${days} days left`;
  }
  return `<span class="badge ${status}"><span class="dot"></span>${label}</span>`;
}
function tags(row) {
  return row.categories.filter(cat => names[cat]).map(cat => t(cat)).join(' / ') || t('other');
}
function rowURL(row) {
  const url = new URL(site);
  url.searchParams.set('contest',row.id);
  if (lang==='en') url.searchParams.set('lang','en');
  if (row.extra) url.searchParams.set('extra','1');
  return url;
}
function dateLabel(day) {
  return lang==='zh' ? day.replaceAll('-','.')+' 截止' : 'Due '+format(day);
}
function pendingCover(row) {
  return `<div class="cover-pending"><span>${t('coverPending')}</span><small>${tags(row)}</small></div>`;
}
function card(row,i) {
  const text = localize(row,lang);
  return `<article class="card">
    <a class="card-link" href="${html(rowURL(row))}" data-open="${row.id}" aria-haspopup="dialog">
      <div class="cover">
        ${art(row) ? `<div class="art"><img src="${art(row)}" width="960" height="548" loading="${i<4?'eager':'lazy'}" decoding="async" alt=""></div>` : pendingCover(row)}
        ${badge(row)}
      </div>
      <h3>${html(text.title)}</h3>
      <div class="info">
        <span>${icon('calendar-blank')}<time datetime="${row.deadline}">${dateLabel(row.deadline)}</time></span>
        <span>${tags(row)}</span>${row.extra?`<span class="extra">${t('extra')}</span>`:''}
      </div>
    </a>
    ${saveButton(row)}
  </article>`;
}
function renderSavedCount() {
  const n = available().filter(row => saved.has(row.id)).length;
  $('#saved-count').textContent = n;
  $('#saved-count').hidden = !n;
}
function toggleSaved(id) {
  if (saved.has(id)) saved.delete(id); else saved.add(id);
  const stored = storage.set('saved',[...saved]);
  renderSavedCount();
  const el = document.activeElement;
  const modalFocus = modal.contains(el);
  for (const b of $$(`[data-save="${id}"]`)) b.outerHTML = saveButton(lookup(id));
  if (mode==='saved' || mode==='calendar') render();
  if (el?.dataset.save) (modalFocus ? modal : document).querySelector(`[data-save="${id}"]`)?.focus({preventScroll:true});
  notice(t(stored ? (saved.has(id) ? 'savedOk':'removed') : 'temp'));
}
function renderMenus(total) {
  const focusCat = document.activeElement?.dataset.cat;
  const categoryBar = $('#categories');
  const scroll = categoryBar.scrollLeft;
  categoryBar.innerHTML = Object.keys(names).map(key => `<button type="button" class="category" data-cat="${key}" aria-pressed="${filters.category===key}">${key==='all'?'':icon(names[key])}${t(key)}${key==='all'?`<span>${total}</span>`:''}</button>`).join('');
  categoryBar.scrollLeft = scroll;
  if (focusCat) $(`[data-cat="${focusCat}"]`)?.focus({preventScroll:true});
  $('#query').placeholder = lang==='en' && matchMedia('(max-width: 425px)').matches ? 'Search' : t('search');
  $('#query').value = filters.search;
  $('#clear-query').hidden = !filters.search;
  $('#sort-name').textContent = t(filters.order);
  $('#sort-toggle').setAttribute('aria-label',t('sort')+' · '+t(filters.order));
  $('#sort-menu').innerHTML = ['featured','deadline','newest','opening'].map(key =>
    `<button type="button" data-order="${key}" aria-pressed="${filters.order===key}">${t(key)}${filters.order===key?icon('check'):''}</button>`).join('');
  $('#free').checked=filters.free;
  $('#open-now').checked=filters.onlyOpen;
  $('#extras').checked=includeExtra;
  const flags = {onlyFree:filters.free, onlyOpen:filters.onlyOpen, extras:includeExtra};
  $('#filter-toggle').classList.toggle('active',Object.values(flags).some(Boolean));
  const active = Object.keys(flags).filter(key=>flags[key]);
  const chips = $('#active-filters');
  chips.hidden = $('#toolbar').hidden || (!active.length && !filters.search);
  chips.innerHTML = active.map(key=>`<button type="button" data-remove="${key}">${t(key)}${icon('x')}</button>`).join('');
}
function emptyState(symbol,title,note,action,button) {
  return `${icon(symbol)}<h3>${t(title)}</h3><p>${t(note)}</p><button type="button" data-empty="${action}" class="btn glass">${t(button)}</button>`;
}
function render() {
  stopPreview();
  const calendar = mode==='calendar', favorites = mode==='saved';
  hero.hidden = mode!=='explore';
  document.body.classList.toggle('secondary',hero.hidden);
  updateHeader();
  for (const link of $$('[data-mode]')) {
    if (link.dataset.mode===mode) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
  }
  $('#page-intro').hidden = !hero.hidden;
  $('#section-title').textContent = t(mode);
  $('#section-note').textContent = t(calendar?'calendarNote':'savedNote');
  $('#page-sub').hidden = !calendar;
  const all = available();
  const pool = favorites ? all.filter(r=>saved.has(r.id)) : all;
  const rows = calendar ? filterRows(pool,{order:'deadline'}) : filterRows(pool,filters);
  $('#toolbar').hidden = calendar || (favorites && !pool.length);
  renderMenus(pool.length);
  renderSavedCount();
  $('#grid').hidden = calendar;
  $('#grid').innerHTML = calendar ? '' : rows.map(card).join('');
  $('#date-view').hidden = !calendar;
  if (calendar) drawCalendar(rows);
  $('#results').textContent = countLabel(rows.length);
  if (!$('#active-filters').hidden) $('#active-filters').insertAdjacentHTML('beforeend',`<span>${countLabel(rows.length)}</span>`);
  $('#empty').hidden = !!rows.length || calendar || firstLoad || failed;
  if (!$('#empty').hidden) {
    if (favorites && !pool.length) $('#empty').innerHTML = emptyState('bookmark-simple','emptySaved','howSave','explore','discover');
    else if (!pool.length) $('#empty').innerHTML = emptyState('calendar-blank','emptyAll','comeBack','subscribe','subscribe');
    else {
      const more = !includeExtra && !favorites && !filters.search && !pool.some(row=>row.categories.includes(filters.category)) && filters.category!=='all';
      $('#empty').innerHTML = emptyState('magnifying-glass','noResults',more?'emptyCategory':'tryAgain',more?'extras':'reset',more?'more':'clearFilters');
    }
  }
  lastDay=dayKey();
  lastPhase=allRows().map(row=>phase(row)).join();
  const last = core.map(r=>r.verified_on).sort().at(-1);
  $('#verify-note').textContent = last ? t('verified')+' · '+format(last) : '';
  if (failed) $('#load').innerHTML = `<p>${t('problem')}</p><button type="button" class="btn glass" id="retry">${t('retry')}</button>`;
}

function changeMonth(delta) {
  const day = new Date(month+'-01T00:00:00Z');
  day.setUTCMonth(day.getUTCMonth()+delta);
  month = day.toISOString().slice(0,7);
  dateSelected = '';
}
function drawCalendar(rows) {
  const starts = new Date(month+'-01T00:00:00Z');
  const shift = (starts.getUTCDay()+6)%7;
  const first = starts.getTime()-shift*86400000;
  const last = new Date(starts.getTime());
  last.setUTCMonth(last.getUTCMonth()+1);
  const days = Math.ceil((last-first)/86400000/7)*7;
  const monthRows = rows.filter(row=>row.deadline.startsWith(month));
  const selected = dateSelected ? monthRows.filter(row=>row.deadline===dateSelected) : monthRows;
  const weekdays = lang==='en'?['Mo','Tu','We','Th','Fr','Sa','Su']:Array.from('一二三四五六日');
  let cells = weekdays.map(d=>`<div class="weekday">${d}</div>`).join('');
  for (let i=0; i<days; i++) {
    const day = new Date(first+i*86400000).toISOString().slice(0,10);
    const n = monthRows.filter(r=>r.deadline===day).length;
    const current = day.startsWith(month);
    const label = format(day)+' · '+countLabel(n);
    const cls = ['day',day===dayKey()?'today':'',current?'':'outside'].join(' ');
    const number = Number(day.slice(8));
    cells += n ? `<button class="${cls}" data-day="${day}" aria-label="${label}" title="${label}" aria-pressed="${dateSelected===day}">${number}<span>${'<i></i>'.repeat(Math.min(n,3))}</span></button>`
      : `<span class="${cls}">${number}</span>`;
  }
  const m = format(month+'-01',{month:'long',year:'numeric'});
  $('#date-view').innerHTML = `<div class="month-picker">
      <div class="month-head">
        <h3>${m}</h3>
        <button class="text-btn" data-month="today">${t('thisMonth')}</button>
        <button class="circle" data-month="-1" aria-label="${t('prevMonth')}">${icon('caret-left')}</button>
        <button class="circle" data-month="1" aria-label="${t('nextMonth')}">${icon('caret-right')}</button>
      </div>
      <div class="month-grid">${cells}</div>
    </div>
    <div class="agenda">
      <div class="agenda-head">
        <h3>${dateSelected ? format(dateSelected) : m} <span>· ${countLabel(selected.length)}</span></h3>
        ${dateSelected ? `<button data-day="" class="text-btn">${t('showMonth')}</button>`:''}
      </div>
      ${selected.map(row=>`<article class="event">
          <a href="${html(rowURL(row))}" data-open="${row.id}" aria-haspopup="dialog">
            <time datetime="${row.deadline}">${row.deadline.slice(8)}<small>${format(row.deadline,{weekday:'short'})}</small></time>
            ${art(row) ? `<img src="${art(row)}" alt="" width="110" height="68">` : ''}
            <div><h4>${html(localize(row,lang).title)}</h4><p>${tags(row)} · ${html(localize(row,lang).region)}</p></div>
          </a>${saveButton(row)}
        </article>`).join('')}
      ${selected.length ? '' : `<div class="no-event"><p>${t('noEvents')}</p>${rows.length?`<button data-month="first" class="btn glass">${t('nextDeadline')}</button>`:''}</div>`}
    </div>`;
}

const sub = () => {
  const calendar = new URL('deadlines.ics',site).href;
  const rss = new URL('feed.xml',site).href;
  return `<div class="subscription dialog-body">
    <span class="sub-icon">${icon('calendar-plus')}</span>
    <h2 id="modal-title">${t('subscribeTitle')}</h2><p>${t('subscribeNote')}</p>
    ${[
      ['calendar-blank','webcal',calendar.replace(/^https?:/,'webcal:'),'copyCalendar',calendar],
      ['download-simple','download',calendar],
      ['rss-simple','rss',rss,'copyRSS',rss],
    ].map(([glyph,key,url,label,target])=>`<div class="sub-row">
      <a href="${html(url)}" ${key==='download'?'download="AIGC-deadlines.ics"':key==='rss'?'target="_blank" rel="noopener noreferrer"':''}>
        ${icon(glyph)}<div><strong>${t(key)}</strong><small>${t(key+'Help')}</small></div>
      </a>
      ${target ? `<button aria-label="${t(label)}" title="${t(label)}" data-copy="${html(target)}" class="circle">${icon('copy')}</button>`:''}
    </div>`).join('')}
  </div>`;
};
function detail(row) {
  const text = localize(row,lang);
  const dates = format(row.start_date)+' – '+format(row.deadline);
  const field = (key,value) => `<div><dt>${t(key)}</dt><dd>${html(value)}</dd></div>`;
  const fields = [
    ['region',text.region],['organizer',text.organizer],
    ['eligibility',text.eligibility],['prize',text.prize],['fee',text.fee],
  ];
  if (row.extra) fields.push(['policy',t(['required','allowed','restricted','prohibited'].includes(row.ai_policy)?row.ai_policy:'unknown')]);
  return `<div class="detail">
    <div class="poster">${art(row) ? `<img alt="" src="${art(row)}">` : pendingCover(row)}${badge(row)}</div>
    <div class="dialog-body">
      <div class="detail-label">${tags(row)} ${row.extra?' · '+t('extra'):''}</div>
      <h2 id="modal-title">${html(text.title)}</h2>
      <div class="time-block">
        ${icon('calendar-blank')}<div><strong>${dates}</strong><p>${html(text.timezone)}</p></div>
        <button class="text-btn" aria-label="${t('addDate')}" title="${t('addDate')}" data-ics="${row.id}">${icon('calendar-plus')}<span>${t('addDate')}</span></button>
      </div>
      <dl>${fields.map(pair=>field(...pair)).join('')}</dl>
      <div class="verification">${icon('seal-check')} ${t('data')} · ${format(row.verified_on)}</div>
      <p class="fine">${t('notice')}</p>
    </div>
    <div class="actions">
      ${saveButton(row)}
      <button class="circle" title="${t('copy')}" aria-label="${t('copy')}" data-copy="${html(rowURL(row))}">${icon('link-simple')}</button>
      ${row.rules_url!==row.official_url?`<a class="btn glass" href="${html(row.rules_url)}" target="_blank" rel="noopener noreferrer">${t('rules')}${icon('arrow-up-right')}</a>`:''}
      <a class="btn primary" href="${html(row.official_url)}" target="_blank" rel="noopener noreferrer">${t('official')}${icon('arrow-up-right-bold')}</a>
    </div>
  </div>`;
}
function displayDialog(content) {
  stopPreview();
  resetToast();
  modal.innerHTML = `<button class="dialog-close circle" aria-label="${t('close')}" data-close autofocus>${icon('x-bold')}</button><div class="dialog-scroll">${content}</div>`;
  if (!modal.open) modal.showModal();
}
function viewContest(id,push=true) {
  const row=lookup(id);
  if (!row) { notice(t('unavailable')); return; }
  if (push) history.pushState({detail:true},'',rowURL(row));
  displayDialog(detail(row));
  document.title = localize(row,lang).title+' · AIGC Contests';
}
function dismiss() {
  if (new URLSearchParams(location.search).has('contest')) {
    if (history.state?.detail) { history.back(); return; }
    history.replaceState(null,'',baseURL());
  }
  modal.close();
  document.title=t('title');
}
modal.addEventListener('cancel',event => { event.preventDefault(); dismiss(); });
modal.addEventListener('close',() => {
  if (modal.open) return;
  resetToast();
  modal.replaceChildren();
});
modal.addEventListener('click',event => {
  if (event.target === modal || event.target.closest('[data-close]')) dismiss();
  const link=event.target.closest('[data-copy]');
  if (link) copy(link.dataset.copy);
  const dl=event.target.closest('[data-ics]');
  if (dl) {
    const row=lookup(dl.dataset.ics);
    const url=URL.createObjectURL(new Blob([singleCalendar(row,lang)],{type:'text/calendar;charset=utf-8'}));
    const a = document.createElement('a');
    a.href=url;
    a.download=row.id+'.ics';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),3000);
  }
});


function updateHeader() {
  $('.masthead').classList.toggle('solid',window.scrollY>22 || hero.hidden);
}
function applyLocale() {
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';
  document.title=t('title');
  for (const el of $$('[data-i]')) el.textContent=t(el.dataset.i);
  for (const el of $$('[data-label]')) el.setAttribute('aria-label',t(el.dataset.label));
  $('#previous').innerHTML=icon('caret-left');
  $('#next').innerHTML=icon('caret-right');
  $('#clear-query').innerHTML=icon('x');
  motionLabel();
}
function baseURL() {
  const url = new URL(site);
  if (lang==='en') url.searchParams.set('lang','en');
  return url;
}
function go(section,push=true) {
  closeMenus();
  const next=['calendar','saved'].includes(section)?section:'explore';
  if (next!==mode || section==='home') {
    Object.assign(filters,defaults());
    if (next==='calendar') {
      const list=filterRows(allRows(),{order:'deadline'});
      month=(list[0]?.deadline || dayKey()).slice(0,7);
      dateSelected='';
    }
  }
  mode=next;
  if (push) {
    const url=baseURL();
    if (section!=='home') url.hash=section;
    if (url.href!==location.href) history.pushState(null,'',url);
  }
  render();
  const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches || !push ? 'instant':'smooth';
  if (section==='explore') {
    $('#explore').scrollIntoView({behavior});
    $('#explore').focus({preventScroll:true});
  } else window.scrollTo({top:0,behavior});
}
window.addEventListener('popstate',() => {
  const id=new URLSearchParams(location.search).get('contest');
  if (id) { viewContest(id,false); return; }
  document.title=t('title');
  if (modal.open) { modal.close(); return; }
  go(location.hash.slice(1),false);
});
window.addEventListener('scroll',updateHeader,{passive:true});
document.addEventListener('keydown',event => {
  if (modal.open || event.isComposing) return;
  if (event.key==='Escape') {
    const open=$('button[aria-expanded=true]');
    closeMenus();
    open?.focus();
    if (!open && document.activeElement===$('#query') && !filters.search) $('#query').blur();
  }
  if (event.key==='/' && !event.metaKey && !event.ctrlKey && !event.altKey && event.target.tagName!=='INPUT' && !$('#toolbar').hidden) {
    event.preventDefault();
    closeMenus();
    $('#query').focus();
  }
});
$('#lang').addEventListener('click',() => {
  lang=lang==='zh'?'en':'zh';
  storage.set('lang',lang);
  const url=baseURL();
  url.hash=location.hash;
  history.replaceState(history.state,'',url);
  applyLocale();
  render();
});
function resetFilters() {
  Object.assign(filters,defaults());
  includeExtra=false;
  storage.set('extra',false);
  render();
}
$('#query').addEventListener('input',event=>{ filters.search=event.target.value; render(); });
$('#clear-query').addEventListener('click',()=>{ filters.search=''; render(); $('#query').focus(); });
$('#free').addEventListener('change',event=>{ filters.free=event.target.checked; render(); });
$('#open-now').addEventListener('change',event=>{ filters.onlyOpen=event.target.checked; render(); });
$('#extras').addEventListener('change',event=>{ setExtra(event.target.checked); });
$('#reset').addEventListener('click',resetFilters);
document.addEventListener('click',event => {
  const el=event.target;
  if (!el.closest('.pop, #nav-toggle')) closeMenus();
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button!==0) return;
  const section=el.closest('a[href^="#"]');
  if (section) { event.preventDefault(); go(section.hash.slice(1)); return; }
  const contest=el.closest('[data-open]');
  if (contest) { event.preventDefault(); viewContest(contest.dataset.open); return; }
  const button=el.closest('button');
  if (!button) return;
  const {cat,order,save,empty,remove,day,month:delta}=button.dataset;
  if (save) { toggleSaved(save); return; }
  if (button.hasAttribute('data-subscribe') || empty==='subscribe') displayDialog(sub());
  if (cat) {
    filters.category=cat;
    render();
    $(`[data-cat="${cat}"]`).scrollIntoView({block:'nearest',inline:'nearest'});
  }
  if (order) {
    filters.order=order;
    closeMenus(); render(); $('#sort-toggle').focus();
  }
  if (remove==='onlyOpen') { filters.onlyOpen=false; render(); }
  if (remove==='onlyFree') { filters.free=false; render(); }
  if (remove==='extras') setExtra(false);
  if (empty==='explore') go('explore');
  if (empty==='reset') resetFilters();
  if (empty==='extras') setExtra(true);
  if (button.id==='retry') load();
  if (day!=null || delta) {
    if (day!=null) dateSelected=dateSelected===day?'':day;
    else if (delta==='first' || delta==='today') {
      const earliest = filterRows(allRows(),{order:'deadline'})[0]?.deadline;
      month = (delta==='first' && earliest ? earliest : dayKey()).slice(0,7);
      dateSelected='';
    } else changeMonth(Number(delta));
    render();
    const focus=day ? $(`[data-day="${day}"]`) : $(`[data-month="${delta==='first'?'today':delta}"]`);
    focus?.focus({preventScroll:true});
  }
});
document.addEventListener('focusin',e=>{
  if (!e.target.closest('.pop, #nav-toggle, #nav')) closeMenus();
});

async function read(url) {
  const response=await fetch(url);
  if (!response.ok) throw new Error(`${url.pathname}: ${response.status}`);
  return response.json();
}
async function setExtra(enabled,persist=true) {
  if (enabled && !fetchedExtras) {
    $('#extras').disabled=true;
    try {
      const base=new URL('opportunities/',dataDir);
      const manifest=await read(new URL('manifest.json',base));
      const jobs=manifest.datasets.filter(s=>s.record_count>0 && /^[a-z0-9-]+\.json$/.test(s.path))
        .map(s=>read(new URL(s.path,base)));
      const rows=(await Promise.all(jobs)).flat();
      extended=rows.filter(isRecord).map(row=>({...row,extra:true}));
      fetchedExtras=true;
    } catch {
      notice(t('failedExtra'));
      enabled=false;
    } finally { $('#extras').disabled=false; }
  }
  includeExtra=enabled;
  if (persist) storage.set('extra',includeExtra);
  render();
}
async function load() {
  firstLoad=true;
  failed=false;
  $('#load').hidden=false;
  $('#load').textContent=t('loading');
  try {
    const data=await read(coreURL);
    core=data.filter(isRecord).map(row=>({...row,extra:false}));
    if (data.length && !core.length) throw new Error('Invalid contest data');
    if (storage.get('extra')===true || params.get('extra')==='1') await setExtra(true,false);
    $('#load').hidden=true;
  } catch (error) {
    failed=true;
    console.error(error);
  }
  firstLoad=false;
  const id=new URLSearchParams(location.search).get('contest');
  if (location.hash && !id) go(location.hash.slice(1),false);
  else render();
  if (id && !failed) viewContest(id,false);
}
let lastDay=dayKey();
let lastPhase='';
function refresh() {
  if (firstLoad || document.hidden) return;
  const statuses = allRows().map(row=>phase(row)).join();
  if (dayKey()!==lastDay || statuses!==lastPhase) {
    render();
    const row=lookup(new URLSearchParams(location.search).get('contest'));
    const marker=modal.querySelector('.badge');
    if (marker && row) marker.outerHTML=badge(row);
  }
}
setInterval(refresh,60000);
document.addEventListener('visibilitychange',refresh);
applyLocale();
load();
