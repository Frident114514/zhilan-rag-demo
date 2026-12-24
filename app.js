/* ==========================================================================
   知澜 · 个人知识管理平台 — Frontend Application (v2)
   纯 ES Modules · 无外部依赖
   ========================================================================== */

const ICONS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  library: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
  pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  settings: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  chevronDown: '<polyline points="6 9 12 15 18 9"/>',
  chevronLeft: '<polyline points="15 18 9 12 15 6"/>',
  chevronRight: '<polyline points="9 18 15 12 9 6"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  refresh: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
  info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
  folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
  shirt: '<path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h1a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  car: '<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M5 12h14"/>',
  activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  notebook: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="13" y2="11"/>',
  lightbulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  play: '<polygon points="5 3 19 12 5 21 5 3"/>',
  archive: '<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>',
  folderPlus: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/>',
};

function icon(name, cls = '') {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.info}</svg>`;
}

const BRAND_MARK = `
<svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="bmGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
      <stop stop-color="#5EEAD4"/><stop offset=".52" stop-color="#60A5FA"/><stop offset="1" stop-color="#A78BFA"/>
    </linearGradient>
  </defs>
  <circle cx="16" cy="16" r="11.5" stroke="url(#bmGrad)" stroke-width="1.8"/>
  <ellipse cx="16" cy="16" rx="11.5" ry="4.6" stroke="rgba(148,200,255,.45)" stroke-width="1" transform="rotate(-28 16 16)"/>
  <circle cx="16" cy="16" r="3.4" fill="url(#bmGrad)"/>
  <circle cx="26.2" cy="8.6" r="1.5" fill="#5EEAD4"/>
</svg>`;

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

async function api(path, options = {}) {
  let resp;
  try {
    resp = await fetch(path, options);
  } catch (err) {
    throw new Error('无法连接本地服务，请确认知澜仍在运行');
  }
  let data;
  try {
    data = await resp.json();
  } catch (err) {
    throw new Error(`服务返回了无法解析的响应（HTTP ${resp.status}）`);
  }
  if (!resp.ok || data.ok === false) {
    throw new Error(data.error || `请求失败（HTTP ${resp.status}）`);
  }
  return data.data;
}

async function apiJSON(path, method, body) {
  return api(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  });
}

function pad2(n) { return String(n).padStart(2, '0'); }

function fmtDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return `${d.getMonth() + 1}月${d.getDate()}日 ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function fmtDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso).slice(0, 10);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function timeAgo(iso) {
  if (!iso) return '—';
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return fmtDate(iso);
  const diff = Math.max(0, Date.now() - t);
  const min = Math.floor(diff / 60000);
  if (min < 1) return '刚刚';
  if (min < 60) return `${min} 分钟前`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} 小时前`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day} 天前`;
  return fmtDateTime(iso);
}

function fmtMs(ms) {
  const value = Number(ms) || 0;
  if (value >= 10000) return `${(value / 1000).toFixed(1)} s`;
  if (value >= 1000) return `${(value / 1000).toFixed(2)} s`;
  return `${Math.round(value)} ms`;
}

function fmtBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

function baseName(p) {
  if (!p) return '';
  return String(p).split('/').pop().split('\\').pop();
}

function parseTags(text) {
  return String(text || '').split(/[,，、\s]+/).map((t) => t.trim()).filter(Boolean).slice(0, 12);
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function shiftDate(dateStr, delta) {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + delta);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function greetingText() {
  const h = new Date().getHours();
  if (h < 6) return '夜深了';
  if (h < 11) return '早上好';
  if (h < 14) return '中午好';
  if (h < 18) return '下午好';
  return '晚上好';
}

function inlineMd(text, citations = true) {
  let s = esc(text);
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
  if (citations) s = s.replace(/\[(\d{1,2})\]/g, '<span class="cite">[$1]</span>');
  return s;
}

function renderMarkdownLite(raw, options = {}) {
  const citations = options.citations !== false;
  const lines = esc(raw || '').split('\n');
  let html = '';
  let listType = null;
  const closeList = () => {
    if (listType === 'ul') html += '</ul>';
    if (listType === 'ol') html += '</ol>';
    listType = null;
  };
  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();
    if (!trimmed) { closeList(); continue; }
    const h = trimmed.match(/^#{2,4}\s+(.*)$/);
    if (h) { closeList(); html += `<h2>${inlineMd(h[1], false)}</h2>`; continue; }
    const ul = trimmed.match(/^[-*•]\s+(.*)$/);
    if (ul) {
      if (listType !== 'ul') { closeList(); html += '<ul>'; listType = 'ul'; }
      html += `<li>${inlineMd(ul[1], citations)}</li>`;
      continue;
    }
    const ol = trimmed.match(/^\d+[.、]\s+(.*)$/);
    if (ol) {
      if (listType !== 'ol') { closeList(); html += '<ol>'; listType = 'ol'; }
      html += `<li>${inlineMd(ol[1], citations)}</li>`;
      continue;
    }
    closeList();
    html += `<p>${inlineMd(trimmed, citations)}</p>`;
  }
  closeList();
  return html || '<p></p>';
}

function toast(message, type = 'success') {
  const root = $('#toast-root');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const ic = type === 'error' ? 'alert' : type === 'info' ? 'info' : 'check';
  el.innerHTML = `${icon(ic)}<span>${esc(message)}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all .25s ease';
    setTimeout(() => el.remove(), 280);
  }, 3200);
}

/* --------------------------------------------------------------------------
   State & routes
   -------------------------------------------------------------------------- */

const state = {
  route: 'today',
  token: 0,
  overview: null,
  engineOnline: null,
  categories: { tree: [], flat: [], total: 0, loaded: false },
  today: { date: '', data: null, draft: null, saving: false, loading: false },
  inbox: { entries: [], q: '', loading: false, error: null, loaded: false },
  library: {
    categoryId: '', type: 'all', q: '', tag: '', items: [], tags: [], loading: false,
    loaded: false, error: null, categoriesMap: {},
  },
  ask: {
    messages: [], loading: false, scope: 'all', topK: 6, usePersonal: true,
    thinkingText: '正在理解你的问题…', msgSeq: 0,
  },
  profile: {
    data: null, loading: false, tab: 'info', diaries: null, diariesLoading: false,
    templates: null, insight: null, insightLoaded: false, insightLoading: false,
    saving: false, generating: false, periodDays: 30,
  },
  traces: { type: 'all', list: [], loading: false, error: null, activeId: null },
  templates: null,
};

const ROUTES = {
  today: { label: '今日', eyebrow: 'TODAY', title: '今日', sub: '记录今天，也看见自己的轨迹', icon: 'sun', render: renderToday },
  inbox: { label: '收集箱', eyebrow: 'INBOX', title: '收集箱', sub: '先收下碎片灵感，再慢慢整理进知识库', icon: 'inbox', render: renderInbox },
  library: { label: '知识库', eyebrow: 'LIBRARY', title: '知识库', sub: '用分类、标签和文档管理你的第二大脑', icon: 'library', render: renderLibrary },
  ask: { label: '问知', eyebrow: 'ASK ZHILAN', title: '问知', sub: '向你的全部知识提问，也能让 AI 更懂你', icon: 'sparkles', render: renderAsk },
  profile: { label: '我的档案', eyebrow: 'PROFILE', title: '我的档案', sub: '个人资料、日记回顾与“AI 眼中的我”', icon: 'user', render: renderProfile },
  traces: { label: '链路追踪', eyebrow: 'OBSERVABILITY', title: '链路追踪', sub: '白盒化查看每一次检索与摄取的完整过程', icon: 'pulse', render: renderTraces },
  settings: { label: '系统配置', eyebrow: 'SYSTEM', title: '系统配置', sub: '模型引擎、日记模板与接口说明', icon: 'settings', render: renderSettings },
};
const NAV_MAIN = ['today', 'inbox', 'library', 'ask', 'profile'];
const NAV_SYS = ['traces', 'settings'];
const CAT_ICON = {
  inbox: 'inbox', heart: 'heart', shirt: 'shirt', utensils: 'utensils', home: 'home', car: 'car',
  activity: 'activity', smile: 'smile', calendar: 'calendar', compass: 'compass', briefcase: 'briefcase',
  book: 'book', lightbulb: 'lightbulb', layers: 'layers', tool: 'tool', quote: 'quote',
  notebook: 'notebook', idea: 'lightbulb', flag: 'flag', play: 'play', check: 'check', archive: 'archive',
  folder: 'folder', user: 'user', sparkles: 'sparkles',
};
function catIcon(name) { return icon(CAT_ICON[name] || 'folder'); }

const STAGE_NAME_MAP = {
  integrity: '完整性校验', load: '文档解析', split: '文本分块', transform: '精炼与增强', embed: '向量编码',
  upsert: '写入存储', query_processing: '查询预处理', dense_retrieval: '稠密语义召回',
  sparse_retrieval: '稀疏关键词召回', fusion: 'RRF 融合排序', rerank: '精排重排序',
  answer_generation: '答案生成', answer_generation_error: '答案生成失败', error: '异常',
};
function stageLabel(name) { return STAGE_NAME_MAP[name] || name || '未命名阶段'; }

/* --------------------------------------------------------------------------
   Overlay / modal helpers
   -------------------------------------------------------------------------- */

function closeOverlay() {
  const root = $('#overlay-root');
  if (root) root.innerHTML = '';
  document.body.style.overflow = '';
}

function showModal(innerHTML) {
  const root = $('#overlay-root');
  document.body.style.overflow = 'hidden';
  root.innerHTML = innerHTML;
  root.querySelectorAll('[data-close-overlay]').forEach((el) => el.addEventListener('click', closeOverlay));
}

function confirmDialog({ title, message, confirmText = '确认', danger = true, onConfirm }) {
  showModal(`
    <div class="modal-layer">
      <div class="overlay-backdrop" data-close-overlay></div>
      <div class="modal modal-sm" role="dialog" aria-modal="true">
        <div class="modal-head">
          <div><h3>${esc(title)}</h3><p>${esc(message || '')}</p></div>
          <button class="modal-close" type="button" data-close-overlay>${icon('close')}</button>
        </div>
        <div class="modal-actions">
          <button class="btn" type="button" data-close-overlay>取消</button>
          <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" type="button" id="confirm-modal-btn">${esc(confirmText)}</button>
        </div>
      </div>
    </div>`);
  $('#confirm-modal-btn')?.addEventListener('click', async () => {
    const btn = $('#confirm-modal-btn');
    btn.disabled = true;
    try {
      await onConfirm();
    } catch (err) {
      toast(err.message || '操作失败', 'error');
      btn.disabled = false;
    }
  });
}

/* --------------------------------------------------------------------------
   Categories
   -------------------------------------------------------------------------- */

async function loadCategories(force = false) {
  if (state.categories.loaded && !force) return state.categories;
  const data = await api('/api/categories');
  state.categories = { tree: data.tree || [], flat: data.flat || [], total: data.total_items || 0, loaded: true };
  state.library.categoriesMap = {};
  (data.flat || []).forEach((c) => { state.library.categoriesMap[c.id] = c; });
  const inbox = (data.flat || []).find((c) => c.id === 'inbox');
  setInboxBadge(inbox ? inbox.total_count : 0);
  return state.categories;
}

function setInboxBadge(count) {
  const el = $('#inbox-badge');
  if (!el) return;
  if (count > 0) {
    el.textContent = String(count);
    el.style.display = 'inline-flex';
  } else {
    el.style.display = 'none';
  }
}

function categoryOptionsHTML(selected = '', placeholder = null) {
  let html = '';
  if (placeholder !== null) html += `<option value="">${esc(placeholder)}</option>`;
  for (const c of state.categories.flat) {
    const indent = '　'.repeat(c.depth || 0);
    html += `<option value="${esc(c.id)}" ${c.id === selected ? 'selected' : ''}>${indent}${esc(c.name)}</option>`;
  }
  return html;
}

function categoryName(id) {
  const c = state.library.categoriesMap[id] || state.categories.flat.find((x) => x.id === id);
  return c ? c.name : '';
}

function findCategoryNode(id, nodes = state.categories.tree) {
  for (const n of nodes) {
    if (n.id === id) return n;
    const found = findCategoryNode(id, n.children || []);
    if (found) return found;
  }
  return null;
}

function categoryTrail(id) {
  const parts = [];
  let cur = state.library.categoriesMap[id];
  let guard = 0;
  while (cur && guard < 8) {
    parts.unshift(cur.name);
    cur = cur.parent_id ? state.library.categoriesMap[cur.parent_id] : null;
    guard += 1;
  }
  return parts;
}

function openCategoryModal({ cat = null, defaultParent = null, onDone } = {}) {
  const isEdit = !!cat;
  const parentOptions = categoryOptionsHTML(cat?.parent_id || defaultParent || '', '作为顶级分类');
  showModal(`
    <div class="modal-layer">
      <div class="overlay-backdrop" data-close-overlay></div>
      <div class="modal modal-sm" role="dialog" aria-modal="true">
        <div class="modal-head">
          <div>
            <h3>${isEdit ? '编辑分类' : '新建知识分类'}</h3>
            <p>${isEdit ? '修改分类名称' : '可以创建顶级分类，也可以挂在已有分类下作为子分类'}</p>
          </div>
          <button class="modal-close" type="button" data-close-overlay>${icon('close')}</button>
        </div>
        <div class="form-row">
          <label>分类名称 <span class="req">*</span></label>
          <input class="input" id="cat-name-input" maxlength="20" placeholder="例如：旅行计划、读书笔记" value="${esc(cat?.name || '')}" />
        </div>
        ${isEdit ? '' : `<div class="form-row"><label>所属父分类</label><select class="input" id="cat-parent-select">${parentOptions}</select></div>`}
        <div class="modal-actions">
          ${isEdit && !cat.is_system ? `<button class="btn btn-danger" type="button" id="cat-delete-btn" style="margin-right:auto">${icon('trash')}删除分类</button>` : ''}
          <button class="btn" type="button" data-close-overlay>取消</button>
          <button class="btn btn-primary" type="button" id="cat-save-btn">${icon('save')}保存</button>
        </div>
      </div>
    </div>`);

  const save = async () => {
    const name = ($('#cat-name-input')?.value || '').trim();
    if (!name) { toast('请输入分类名称', 'info'); return; }
    const btn = $('#cat-save-btn');
    btn.disabled = true;
    try {
      let res;
      if (isEdit) {
        res = await apiJSON('/api/categories', 'PATCH', { id: cat.id, name });
      } else {
        const parent = $('#cat-parent-select')?.value || null;
        res = await apiJSON('/api/categories', 'POST', { name, parent_id: parent });
      }
      closeOverlay();
      toast(isEdit ? '分类已更新' : '分类已创建');
      if (onDone) await onDone(res);
    } catch (err) {
      toast(err.message || '保存失败', 'error');
      btn.disabled = false;
    }
  };
  $('#cat-save-btn')?.addEventListener('click', save);
  $('#cat-name-input')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') save(); });
  $('#cat-delete-btn')?.addEventListener('click', async () => {
    try {
      const res = await apiJSON('/api/categories', 'DELETE', { id: cat.id });
      closeOverlay();
      toast('分类已删除');
      if (onDone) await onDone(res);
    } catch (err) {
      toast(err.message || '删除失败', 'error');
    }
  });
  setTimeout(() => $('#cat-name-input')?.focus(), 60);
}

/* --------------------------------------------------------------------------
   Quick capture widget
   -------------------------------------------------------------------------- */

function quickCaptureHTML({ id = 'quick', defaultCategory = 'inbox', placeholder = '随手记下此刻的想法、待办或生活碎片…' } = {}) {
  return `
    <div class="quick-capture" data-quick-capture id="${id}">
      <textarea data-quick-input placeholder="${esc(placeholder)}" rows="2"></textarea>
      <div class="quick-bar">
        <div class="quick-bar-left">
          <span class="mini-select">${icon('folder')}
            <select data-quick-category aria-label="归属分类">${categoryOptionsHTML(defaultCategory)}</select>
          </span>
          <span class="mini-select">${icon('tag')}
            <input data-quick-tags placeholder="标签（可选，空格分隔）" maxlength="60" />
          </span>
        </div>
        <div class="quick-bar-right">
          <span class="tiny-note">${icon('zap')}保存后自动写入知识库索引</span>
          <button class="btn btn-primary btn-sm" type="button" data-quick-submit>${icon('plus')}记录</button>
        </div>
      </div>
    </div>`;
}

function wireQuickCapture(root, { onCreated } = {}) {
  if (!root) return;
  const input = root.querySelector('[data-quick-input]');
  const catSel = root.querySelector('[data-quick-category]');
  const tagInp = root.querySelector('[data-quick-tags]');
  const btn = root.querySelector('[data-quick-submit]');
  if (!input || !btn) return;
  const submit = async () => {
    const content = input.value.trim();
    if (!content) { toast('先写下点什么吧', 'info'); input.focus(); return; }
    btn.disabled = true;
    btn.innerHTML = `${icon('refresh', 'spin')}记录中…`;
    try {
      const res = await apiJSON('/api/quick-capture', 'POST', {
        content,
        category_id: catSel?.value || 'inbox',
        tags: parseTags(tagInp?.value || ''),
      });
      input.value = '';
      if (tagInp) tagInp.value = '';
      const idx = res.index || {};
      toast(idx.indexed ? '已记录并写入知识库' : '已记录（索引稍后重试）');
      if (onCreated) await onCreated(res);
    } catch (err) {
      toast(err.message || '记录失败', 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = `${icon('plus')}记录`;
    }
  };
  btn.addEventListener('click', submit);
  input.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); submit(); }
  });
}

/* --------------------------------------------------------------------------
   Shell / navigation
   -------------------------------------------------------------------------- */

function renderSidebar() {
  const sidebar = $('#sidebar');
  const navBtn = (key) => {
    const r = ROUTES[key];
    const badge = key === 'inbox' ? `<span class="nav-badge warn" id="inbox-badge" style="display:none">0</span>` : '';
    return `<button class="nav-item" data-nav="${key}" type="button">${icon(r.icon)}<span class="nav-label">${r.label}</span>${badge}</button>`;
  };
  sidebar.innerHTML = `
    <div class="brand">
      <div class="brand-mark">${BRAND_MARK}</div>
      <div class="brand-text">
        <span class="brand-name">知澜</span>
        <span class="brand-sub">ZHILAN · KNOWLEDGE OS</span>
      </div>
    </div>
    <div class="nav-group-label">个人知识</div>
    <nav class="nav-list" aria-label="主导航">
      ${NAV_MAIN.map(navBtn).join('')}
    </nav>
    <button class="btn quick-btn" id="sidebar-quick-btn" type="button">${icon('plus')}<span class="btn-label">快速记录</span></button>
    <div class="nav-group-label" style="margin-top:16px">系统</div>
    <nav class="nav-list" aria-label="系统导航">
      ${NAV_SYS.map(navBtn).join('')}
    </nav>
    <div class="sidebar-foot">
      <div class="engine-card">
        <div class="engine-head">
          <span class="engine-title">本地推理引擎</span>
          <span class="engine-state" id="engine-state"><span class="pulse-dot"></span><span id="engine-state-text">连接中</span></span>
        </div>
        <div class="engine-model" id="engine-model">Ollama</div>
        <div class="engine-meta" id="engine-meta">正在检测本地服务…</div>
      </div>
      <div class="sidebar-copy">ZHILAN · v2.0</div>
    </div>`;

  sidebar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-nav]');
    if (btn) {
      if (btn.dataset.nav === 'today') state.today.date = '';
      navigate(btn.dataset.nav);
      return;
    }
    if (e.target.closest('#sidebar-quick-btn')) {
      navigate('inbox');
      setTimeout(() => $('#inbox-quick [data-quick-input]')?.focus(), 450);
    }
  });
}

function syncNav() {
  $$('.nav-item').forEach((el) => el.classList.toggle('active', el.dataset.nav === state.route));
}

function updateEngineUI() {
  const data = state.overview;
  const topStatus = $('#top-status');
  if (!data) {
    if (topStatus) topStatus.innerHTML = `<span class="pulse-dot"></span><span>正在连接引擎…</span>`;
    return;
  }
  const ollama = data.ollama || { online: false, model_count: 0 };
  const settings = data.settings || {};
  state.engineOnline = !!ollama.online;
  const es = $('#engine-state');
  if (es) es.innerHTML = `<span class="pulse-dot ${ollama.online ? '' : 'offline'}"></span><span>${ollama.online ? '在线' : '离线'}</span>`;
  const em = $('#engine-model');
  if (em) em.textContent = settings.llm?.model || '未配置';
  const emeta = $('#engine-meta');
  if (emeta) emeta.textContent = ollama.online ? `Ollama · 本地 ${ollama.model_count} 个模型可用` : '未检测到 Ollama 服务';
  if (topStatus) {
    topStatus.innerHTML = ollama.online
      ? `<span class="dot-online"></span><span>引擎在线 · ${ollama.model_count} 个模型</span>`
      : `<span class="dot-offline"></span><span>引擎离线</span>`;
  }
}

function renderTopbar() {
  const cfg = ROUTES[state.route];
  $('#topbar').innerHTML = `
    <div class="topbar-title">
      <div class="topbar-eyebrow">${cfg.eyebrow}</div>
      <h1>${cfg.title}</h1>
      <div class="topbar-sub">${cfg.sub}</div>
    </div>
    <div class="topbar-right">
      <div class="status-pill" id="top-status"><span class="pulse-dot"></span><span>正在连接引擎…</span></div>
      <div class="clock-chip" id="clock-chip"></div>
    </div>`;
  updateClock();
  updateEngineUI();
}

function updateClock() {
  const el = $('#clock-chip');
  if (!el) return;
  const d = new Date();
  const wd = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  el.textContent = `${d.getMonth() + 1}月${d.getDate()}日 ${wd[d.getDay()]} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function getRouteFromHash() {
  const raw = location.hash.replace(/^#\/?/, '').trim();
  return ROUTES[raw] ? raw : 'today';
}

function navigate(route) {
  if (!ROUTES[route]) route = 'today';
  const target = `#/${route}`;
  if (location.hash === target) handleRoute();
  else location.hash = target;
}

let overviewPending = null;

async function ensureOverviewQuietly() {
  if (state.overview || overviewPending) return overviewPending;
  overviewPending = api('/api/overview')
    .then((data) => { state.overview = data; updateEngineUI(); return data; })
    .catch(() => null)
    .finally(() => { overviewPending = null; });
  return overviewPending;
}

async function handleRoute() {
  state.route = getRouteFromHash();
  document.body.dataset.route = state.route;
  syncNav();
  renderTopbar();
  if (!state.overview) ensureOverviewQuietly();
  const token = ++state.token;
  const view = $('#view');
  view.innerHTML = `
    <div class="panel panel-pad">
      <div class="skeleton" style="height:14px;width:160px;margin-bottom:16px"></div>
      <div class="skeleton" style="height:38px;width:52%;margin-bottom:10px"></div>
      <div class="skeleton" style="height:14px;width:76%;margin-bottom:26px"></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
        <div class="skeleton" style="height:110px"></div><div class="skeleton" style="height:110px"></div><div class="skeleton" style="height:110px"></div>
      </div>
    </div>`;
  try {
    await ROUTES[state.route].render(token);
  } catch (err) {
    if (token !== state.token) return;
    view.innerHTML = `
      <div class="panel panel-pad" style="text-align:center;padding:44px 24px">
        <div class="empty-icon" style="margin:0 auto 16px;color:var(--rose)">${icon('alert')}</div>
        <h3 style="margin:0 0 6px">页面加载失败</h3>
        <p class="muted" style="margin:0 0 18px">${esc(err.message || err)}</p>
        <button class="btn btn-primary" id="btn-retry-page" type="button">${icon('refresh')}重新加载</button>
      </div>`;
    $('#btn-retry-page')?.addEventListener('click', () => handleRoute());
  }
}

/* --------------------------------------------------------------------------
   Note editor / move / delete
   -------------------------------------------------------------------------- */

async function openNoteEditor(entry = null, { defaultCategory = 'inbox', onSaved } = {}) {
  let full = entry;
  if (entry && entry.id && entry.content === undefined) {
    try {
      full = (await api(`/api/entries/${encodeURIComponent(entry.id)}`)).entry;
    } catch (err) {
      toast(err.message || '读取笔记失败', 'error');
      return;
    }
  }
  await loadCategories().catch(() => {});
  const isEdit = !!full;
  const selectedCat = full?.category_id || defaultCategory || 'inbox';
  showModal(`
    <div class="modal-layer">
      <div class="overlay-backdrop" data-close-overlay></div>
      <div class="modal editor-modal" role="dialog" aria-modal="true">
        <div class="modal-head">
          <div>
            <h3>${isEdit ? '编辑笔记' : '新建笔记'}</h3>
            <p>保存后会自动切分并写入知识库索引，可在「问知」中被检索到</p>
          </div>
          <button class="modal-close" type="button" data-close-overlay>${icon('close')}</button>
        </div>
        <div class="form-row">
          <label>标题</label>
          <input class="input" id="note-title-input" maxlength="120" placeholder="留空将自动取正文第一行" value="${esc(full?.title || '')}" />
        </div>
        <div class="editor-row" style="margin-top:12px">
          <div class="form-row" style="margin-top:0">
            <label>知识分类</label>
            <select class="input" id="note-cat-select">${categoryOptionsHTML(selectedCat)}</select>
          </div>
          <div class="form-row" style="margin-top:0">
            <label>标签</label>
            <input class="input" id="note-tags-input" placeholder="空格或逗号分隔" value="${esc((full?.tags || []).join(' '))}" />
          </div>
        </div>
        <div class="form-row">
          <label>正文内容 <span class="req">*</span></label>
          <textarea class="input" id="note-content-input" placeholder="写点什么…（支持 Markdown 风格文本）">${esc(full?.content || '')}</textarea>
        </div>
        <div class="modal-actions">
          <button class="btn" type="button" data-close-overlay>取消</button>
          <button class="btn btn-primary" type="button" id="note-save-btn">${icon('save')}${isEdit ? '保存修改' : '保存并入库'}</button>
        </div>
      </div>
    </div>`);

  $('#note-save-btn')?.addEventListener('click', async () => {
    const title = ($('#note-title-input')?.value || '').trim();
    const content = ($('#note-content-input')?.value || '').trim();
    if (!content) { toast('正文内容不能为空', 'info'); return; }
    const payload = {
      title,
      content,
      category_id: $('#note-cat-select')?.value || 'inbox',
      tags: parseTags($('#note-tags-input')?.value || ''),
    };
    const btn = $('#note-save-btn');
    btn.disabled = true;
    btn.innerHTML = `${icon('refresh', 'spin')}保存中…`;
    try {
      const data = isEdit
        ? await apiJSON(`/api/entries/${encodeURIComponent(full.id)}`, 'PUT', payload)
        : await apiJSON('/api/entries', 'POST', payload);
      closeOverlay();
      const idx = data.index || {};
      toast(idx.indexed ? '笔记已保存并写入知识库' : '笔记已保存');
      state.overview = null;
      if (onSaved) await onSaved(data);
    } catch (err) {
      toast(err.message || '保存失败', 'error');
      btn.disabled = false;
      btn.innerHTML = `${icon('save')}${isEdit ? '保存修改' : '保存并入库'}`;
    }
  });
  setTimeout(() => $('#note-title-input')?.focus(), 60);
}

function openMoveModal(entry, { onDone } = {}) {
  showModal(`
    <div class="modal-layer">
      <div class="overlay-backdrop" data-close-overlay></div>
      <div class="modal modal-sm" role="dialog" aria-modal="true">
        <div class="modal-head">
          <div><h3>归类整理</h3><p>把这条记录放进合适的知识分类，并补充标签</p></div>
          <button class="modal-close" type="button" data-close-overlay>${icon('close')}</button>
        </div>
        <div class="meta-box" style="margin-bottom:12px">
          <div class="k">当前内容</div>
          <div style="font-size:13px;color:var(--text);margin-top:3px;line-height:1.7">${esc(entry.title || '未命名笔记')}</div>
        </div>
        <div class="form-row" style="margin-top:0">
          <label>归入分类</label>
          <select class="input" id="move-cat-select">${categoryOptionsHTML(entry.category_id || 'inbox')}</select>
        </div>
        <div class="form-row">
          <label>标签</label>
          <input class="input" id="move-tags-input" placeholder="空格或逗号分隔" value="${esc((entry.tags || []).join(' '))}" />
        </div>
        <div class="modal-actions">
          <button class="btn" type="button" data-close-overlay>取消</button>
          <button class="btn btn-primary" type="button" id="move-save-btn">${icon('check')}确认归类</button>
        </div>
      </div>
    </div>`);
  $('#move-save-btn')?.addEventListener('click', async () => {
    const btn = $('#move-save-btn');
    btn.disabled = true;
    btn.innerHTML = `${icon('refresh', 'spin')}保存中…`;
    try {
      const data = await apiJSON(`/api/entries/${encodeURIComponent(entry.id)}`, 'PUT', {
        category_id: $('#move-cat-select')?.value || 'inbox',
        tags: parseTags($('#move-tags-input')?.value || ''),
      });
      closeOverlay();
      toast('已归类并更新索引');
      state.overview = null;
      if (onDone) await onDone(data);
    } catch (err) {
      toast(err.message || '保存失败', 'error');
      btn.disabled = false;
      btn.innerHTML = `${icon('check')}确认归类`;
    }
  });
}

/* --------------------------------------------------------------------------
   TODAY
   -------------------------------------------------------------------------- */

async function loadTodayData(date = null) {
  const params = date ? `?date=${encodeURIComponent(date)}` : '';
  const data = await api(`/api/today${params}`);
  state.today.data = data;
  state.today.date = data.date;
  state.today.draft = {
    date: data.date,
    cells: [...(data.diary.cells || ['', '', '', '', '', ''])],
    mood: data.diary.mood || '',
    reflection_answers: (data.diary.reflections || []).map((r) => r.answer || ''),
  };
  return data;
}

function todayFilledCount() {
  const d = state.today.draft;
  if (!d) return 0;
  return (d.cells || []).filter((c) => String(c || '').trim()).length + (d.mood ? 1 : 0);
}

function renderTodayHeroHTML(data) {
  const stats = data.stats || {};
  const heat = data.heatmap || [];
  return `
    <section class="panel today-hero">
      <div class="today-greet">
        <div class="eyebrow">${esc(state.today.date === todayISO() ? 'TODAY · ' + todayISO() : 'JOURNAL · ' + state.today.date)}</div>
        <h2>${greetingText()}，<span class="grad-text">今天也留一点痕迹。</span></h2>
        <p>写下六格日记、做一次简短的反思，或者把碎片灵感交给收集箱——每一次记录，都会让「问知」更懂你。</p>
        <div class="today-stats">
          <span class="stat-chip amber"><b>${stats.streak ?? 0}</b><span>连续记录</span></span>
          <span class="stat-chip mint"><b>${stats.diary_days ?? 0}</b><span>篇日记</span></span>
          <span class="stat-chip sky"><b>${stats.notes_count ?? 0}</b><span>条笔记</span></span>
          <span class="stat-chip violet"><b>${stats.inbox_count ?? 0}</b><span>待整理</span></span>
        </div>
        ${quickCaptureHTML({ id: 'today-quick', defaultCategory: 'inbox', placeholder: '随手记：今天想到的一句话、一个灵感、一件待办…' })}
      </div>
      <div class="today-heat">
        <div class="heat-title"><span>近两周记录</span><b>${stats.diary_days ?? 0} 天已记录</b></div>
        <div class="heat-row">
          ${heat.map((h) => `<div class="heat-cell ${h.has_diary ? 'has' : ''} ${h.is_today ? 'today' : ''}" title="${esc(h.date)}${h.has_diary ? ' · 已写日记' : ' · 未记录'}">${h.day}</div>`).join('')}
        </div>
        <div class="heat-legend"><i></i><span>高亮为已写下六格日记的日期，连续记录 ${stats.streak ?? 0} 天</span></div>
      </div>
    </section>`;
}

function renderTodayPanelsHTML(data, draft) {
  const prompts = data.templates?.diary_prompts || [];
  const questions = (draft.reflection_answers || []).map((answer, i) => ({
    question: data.diary?.reflections?.[i]?.question || data.templates?.reflection_questions?.[i] || `问题 ${i + 1}`,
    answer,
  }));
  const moods = data.moods || [];
  const today = todayISO();
  const isFuture = state.today.date >= today;

  return `
    <div class="today-grid">
      <section class="panel diary-panel">
        <div class="panel-head">
          <div>
            <div class="eyebrow">SIX-GRID DIARY</div>
            <h2>六格日记</h2>
            <div class="sub">六个小格子，装下今天的高光、要事与期待</div>
          </div>
          <div class="panel-head-actions">
            <span class="diary-progress">${icon('calendar')}<span>已填写</span><b id="diary-count">${(draft.cells || []).filter((c) => c.trim()).length}</b><span>/ 6</span></span>
            <div class="date-nav">
              <button class="icon-btn-sm" type="button" id="diary-prev-btn" title="前一天">${icon('chevronLeft')}</button>
              <span class="date-label" id="diary-date-label">${esc(state.today.date)}${state.today.date === today ? ' · 今天' : ''}</span>
              <button class="icon-btn-sm" type="button" id="diary-next-btn" title="后一天" ${isFuture ? 'disabled' : ''}>${icon('chevronRight')}</button>
            </div>
          </div>
        </div>
        <div class="mood-row" id="mood-row">
          <span class="tiny-note" style="margin-right:4px">${icon('smile')}今日心情</span>
          ${moods.map((m) => `<button class="mood-chip ${draft.mood === m ? 'active' : ''}" type="button" data-mood="${esc(m)}">${esc(m)}</button>`).join('')}
        </div>
        <div class="cell-grid">
          ${prompts.map((prompt, i) => `
            <div class="diary-cell">
              <div class="cell-label"><span class="cell-no">0${i + 1}</span><span>${esc(prompt)}</span></div>
              <textarea data-cell-idx="${i}" placeholder="写点什么…">${esc(draft.cells?.[i] || '')}</textarea>
            </div>`).join('')}
        </div>
        <div class="diary-foot">
          <span class="tiny-note" id="diary-index-note">${icon('info')}保存后自动写入知识库；一天一篇，可随时回来补充或修改</span>
          <button class="btn btn-primary save-diary-btn" type="button" data-save-diary>${icon('save')}保存今日记录</button>
        </div>
      </section>

      <section class="panel reflection-panel">
        <div class="panel-head">
          <div>
            <div class="eyebrow">DAILY REFLECTION</div>
            <h2>今日反思</h2>
            <div class="sub">不求突飞猛进，但求日进一寸</div>
          </div>
        </div>
        <div class="reflection-list">
          ${questions.map((r, i) => `
            <div class="reflection-item">
              <div class="reflection-q"><span class="q-no">Q${i + 1}</span><span>${esc(r.question)}</span></div>
              <textarea data-reflect-idx="${i}" placeholder="写下此刻的回答…">${esc(r.answer || '')}</textarea>
            </div>`).join('')}
        </div>
        <div class="diary-foot" style="margin-top:14px">
          <span class="tiny-note">${icon('sparkles')}日记与反思都会进入知识库，成为“更懂你”的依据</span>
          <button class="btn save-diary-btn" type="button" data-save-diary>${icon('save')}一并保存</button>
        </div>
      </section>
    </div>

    <div class="today-bottom-grid">
      <section class="panel mini-card">
        <div class="panel-head">
          <div><div class="eyebrow">RECENT NOTES</div><h2>最近笔记</h2></div>
          <button class="btn btn-sm btn-ghost" type="button" id="today-new-note-btn">${icon('plus')}写笔记</button>
        </div>
        ${(data.recent_notes || []).length ? `<div class="mini-entry-list">
            ${(data.recent_notes || []).map((n) => `
              <button class="mini-entry" type="button" data-open-note-cat="${esc(n.category_id || 'inbox')}">
                <span class="mini-entry-ic">${icon('notebook')}</span>
                <span class="mini-entry-main">
                  <div class="mini-entry-title">${esc(n.title)}</div>
                  <div class="mini-entry-sub">${esc(n.excerpt || '')}</div>
                </span>
                <span class="mini-entry-time">${timeAgo(n.updated_at)}</span>
              </button>`).join('')}
          </div>` : `<div class="empty-state" style="padding:26px 14px;border-style:solid;background:rgba(255,255,255,.015)">
            <div class="empty-icon" style="margin-bottom:10px">${icon('notebook')}</div>
            <p style="margin:0;font-size:12.5px">还没有网页笔记，点右上角「写笔记」记录第一条。</p>
          </div>`}
      </section>

      <section class="panel mini-card">
        <div class="panel-head">
          <div><div class="eyebrow">INBOX</div><h2>收集箱待整理</h2></div>
          <button class="btn btn-sm btn-ghost" type="button" id="today-to-inbox-btn">${icon('arrowRight')}去整理</button>
        </div>
        ${(data.inbox_preview || []).length ? `<div class="mini-entry-list">
            ${(data.inbox_preview || []).map((n) => `
              <button class="mini-entry" type="button" data-open-note-cat="inbox">
                <span class="mini-entry-ic amber">${icon('inbox')}</span>
                <span class="mini-entry-main">
                  <div class="mini-entry-title">${esc(n.title)}</div>
                  <div class="mini-entry-sub">${esc(n.excerpt || '')}</div>
                </span>
                <span class="mini-entry-time">${timeAgo(n.updated_at)}</span>
              </button>`).join('')}
          </div>` : `<div class="empty-state" style="padding:26px 14px;border-style:solid;background:rgba(255,255,255,.015)">
            <div class="empty-icon" style="margin-bottom:10px">${icon('check')}</div>
            <p style="margin:0;font-size:12.5px">收集箱已经清空，所有记录都归类好啦。</p>
          </div>`}
      </section>
    </div>`;
}

function paintToday(data) {
  const draft = state.today.draft;
  $('#view').innerHTML = renderTodayHeroHTML(data) + renderTodayPanelsHTML(data, draft);
}

function updateDiaryProgress() {
  const draft = state.today.draft;
  const cnt = (draft.cells || []).filter((c) => c.trim()).length;
  const el = $('#diary-count');
  if (el) el.textContent = String(cnt);
}

async function renderToday(token, date = null) {
  const data = await loadTodayData(date || state.today.date || null);
  await loadCategories().catch(() => {});
  if (token !== state.token) return;
  paintToday(data);
  bindTodayEvents(token);
}

function bindTodayEvents(token) {
  const view = $('#view');
  wireQuickCapture($('#today-quick'), {
    onCreated: async () => {
      await loadCategories(true).catch(() => {});
      state.overview = null;
      await renderToday(token);
    },
  });
  // Six cells
  view.querySelectorAll('[data-cell-idx]').forEach((ta) => {
    ta.addEventListener('input', () => {
      const i = Number(ta.dataset.cellIdx);
      state.today.draft.cells[i] = ta.value;
      updateDiaryProgress();
    });
  });
  view.querySelectorAll('[data-reflect-idx]').forEach((ta) => {
    ta.addEventListener('input', () => {
      const i = Number(ta.dataset.reflectIdx);
      state.today.draft.reflection_answers[i] = ta.value;
    });
  });
  // Mood
  $('#mood-row')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mood]');
    if (!btn) return;
    state.today.draft.mood = state.today.draft.mood === btn.dataset.mood ? '' : btn.dataset.mood;
    $$('#mood-row .mood-chip').forEach((c) => c.classList.toggle('active', c.dataset.mood === state.today.draft.mood));
  });
  // Date nav
  $('#diary-prev-btn')?.addEventListener('click', async () => {
    await saveTodayDraftSilently();
    state.today.date = shiftDate(state.today.date, -1);
    await renderToday(token, state.today.date);
  });
  $('#diary-next-btn')?.addEventListener('click', async () => {
    if (state.today.date >= todayISO()) return;
    await saveTodayDraftSilently();
    state.today.date = shiftDate(state.today.date, 1);
    await renderToday(token, state.today.date);
  });
  // Save buttons
  view.querySelectorAll('[data-save-diary]').forEach((btn) => btn.addEventListener('click', () => saveToday(token)));
  $('#today-new-note-btn')?.addEventListener('click', () => openNoteEditor(null, {
    defaultCategory: 'inbox',
    onSaved: async () => { await loadCategories(true).catch(() => {}); await renderToday(token); },
  }));
  view.querySelectorAll('[data-open-note-cat]').forEach((el) => el.addEventListener('click', () => {
    state.library.categoryId = el.dataset.openNoteCat || '';
    state.library.loaded = false;
    navigate('library');
  }));
  $('#today-to-inbox-btn')?.addEventListener('click', () => navigate('inbox'));
}

async function saveTodayDraftSilently() {
  const draft = state.today.draft;
  if (!draft) return;
  const hasContent = (draft.cells || []).some((c) => c.trim()) || (draft.reflection_answers || []).some((a) => a.trim()) || draft.mood;
  if (!hasContent) return;
  try {
    await apiJSON('/api/diary', 'PUT', {
      date: draft.date,
      cells: draft.cells,
      mood: draft.mood,
      reflection_answers: draft.reflection_answers,
    });
  } catch (_) { /* local save on navigation failure is non-blocking */ }
}

async function saveToday(token) {
  const draft = state.today.draft;
  if (!draft || state.today.saving) return;
  const hasContent = (draft.cells || []).some((c) => c.trim()) || (draft.reflection_answers || []).some((a) => a.trim()) || draft.mood;
  if (!hasContent) { toast('还没有填写内容，先写一点吧', 'info'); return; }
  const btns = $$('[data-save-diary]');
  state.today.saving = true;
  btns.forEach((b) => { b.disabled = true; b.innerHTML = `${icon('refresh', 'spin')}保存中…`; });
  try {
    const res = await apiJSON('/api/diary', 'PUT', {
      date: draft.date,
      cells: draft.cells,
      mood: draft.mood,
      reflection_answers: draft.reflection_answers,
    });
    const idx = res.index || {};
    toast(idx.indexed ? '今日记录已保存，并写入知识库索引' : '今日记录已保存');
    state.today.saving = false;
    state.overview = null;
    await loadCategories(true).catch(() => {});
    await renderToday(token, draft.date);
  } catch (err) {
    toast(err.message || '保存失败', 'error');
    state.today.saving = false;
    btns.forEach((b) => { b.disabled = false; b.innerHTML = `${icon('save')}保存今日记录`; });
  }
}

/* --------------------------------------------------------------------------
   INBOX
   -------------------------------------------------------------------------- */

function inboxEntryCardHTML(e) {
  return `
    <article class="entry-card" data-entry-id="${esc(e.id)}">
      <div class="entry-ic">${icon('notebook')}</div>
      <div class="entry-main">
        <div class="entry-title">${esc(e.title || '未命名笔记')}</div>
        <div class="entry-excerpt">${esc(e.excerpt || '')}</div>
        <div class="entry-meta">
          <span class="chip amber">收集箱</span>
          ${(e.tags || []).map((t) => `<span class="item-tag">#${esc(t)}</span>`).join('')}
          <span class="tiny-note" style="margin-left:2px">${icon('clock')}${timeAgo(e.updated_at)}</span>
          ${e.indexed ? `<span class="chip mint">${icon('zap')}已入库</span>` : ''}
        </div>
      </div>
      <div class="entry-actions">
        <button class="btn btn-sm" type="button" data-entry-move>${icon('folderPlus')}归类整理</button>
        <button class="icon-btn" type="button" data-entry-edit title="编辑笔记">${icon('edit')}</button>
        <button class="icon-btn danger" type="button" data-entry-delete title="删除笔记">${icon('trash')}</button>
      </div>
    </article>`;
}

function renderInboxListHTML() {
  const q = (state.inbox.q || '').trim().toLowerCase();
  const entries = state.inbox.entries.filter((e) => !q || (e.title || '').toLowerCase().includes(q) || (e.excerpt || '').toLowerCase().includes(q));
  if (!entries.length) {
    return `<div class="empty-state">
      <div class="empty-icon">${icon(state.inbox.entries.length ? 'search' : 'check')}</div>
      <h3>${state.inbox.entries.length ? '没有找到匹配的记录' : '收集箱是空的'}</h3>
      <p>${state.inbox.entries.length ? '换个关键词试试，或清空搜索框。' : '在上面快速记下任何碎片想法；整理时选个分类和标签，就能把它们收进知识库。'}</p>
    </div>`;
  }
  return `<div class="entry-list">${entries.map(inboxEntryCardHTML).join('')}</div>`;
}

function paintInboxList() {
  const el = $('#inbox-list');
  if (!el) return;
  el.innerHTML = renderInboxListHTML();
  const cnt = $('#inbox-count-label');
  if (cnt) cnt.textContent = String(state.inbox.entries.length);
}

async function renderInbox(token) {
  await loadCategories().catch(() => {});
  state.inbox.loading = true;
  try {
    state.inbox.entries = await api('/api/entries?kind=note&category_id=inbox');
    state.inbox.error = null;
  } catch (err) {
    state.inbox.error = err.message || String(err);
  }
  state.inbox.loading = false;
  if (token !== state.token) return;

  $('#view').innerHTML = `
    <section class="panel panel-pad" style="margin-bottom:18px">
      <div class="panel-head">
        <div>
          <div class="eyebrow">QUICK CAPTURE</div>
          <h2>随手记一条</h2>
          <div class="sub">先收下，不急着完美分类；默认进入收集箱，也可以直接归到某个分类</div>
        </div>
      </div>
      ${quickCaptureHTML({ id: 'inbox-quick', defaultCategory: 'inbox', placeholder: '想到什么就写什么：一句话灵感、待办、读书摘录、生活小事…' })}
    </section>

    <div class="panel-head" style="margin:2px 2px 14px">
      <div>
        <div class="eyebrow">TO ORGANIZE</div>
        <h2 style="font-size:18px">待整理记录 · <span id="inbox-count-label">${state.inbox.entries.length}</span></h2>
        <div class="sub">整理时选择分类和标签，它们就会进入知识库并被 AI 检索</div>
      </div>
      <div class="panel-head-actions">
        <div class="search-box">${icon('search')}<input id="inbox-search" placeholder="筛选标题或内容…" value="${esc(state.inbox.q)}" /></div>
        <button class="btn btn-primary" type="button" id="inbox-new-note-btn">${icon('plus')}新建完整笔记</button>
      </div>
    </div>

    <div id="inbox-list">${state.inbox.error
      ? `<div class="empty-state"><div class="empty-icon" style="color:var(--rose)">${icon('alert')}</div><h3>读取失败</h3><p>${esc(state.inbox.error)}</p></div>`
      : (state.inbox.loading && !state.inbox.entries.length
        ? `<div class="entry-list">${'<div class="skeleton" style="height:98px"></div>'.repeat(3)}</div>`
        : renderInboxListHTML())}</div>`;

  wireQuickCapture($('#inbox-quick'), {
    onCreated: async () => {
      await loadCategories(true).catch(() => {});
      state.overview = null;
      await renderInbox(token);
    },
  });

  $('#inbox-search')?.addEventListener('input', (e) => {
    state.inbox.q = e.target.value;
    paintInboxList();
  });
  $('#inbox-new-note-btn')?.addEventListener('click', () => openNoteEditor(null, {
    defaultCategory: 'inbox',
    onSaved: async () => { await loadCategories(true).catch(() => {}); await renderInbox(token); },
  }));

  const list = $('#inbox-list');
  list?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-entry-id]');
    if (!card) return;
    const id = card.dataset.entryId;
    const entry = state.inbox.entries.find((x) => x.id === id);
    if (!entry) return;
    if (e.target.closest('[data-entry-edit]')) {
      openNoteEditor(entry, { onSaved: async () => { await loadCategories(true).catch(() => {}); await renderInbox(token); } });
      return;
    }
    if (e.target.closest('[data-entry-delete]')) {
      confirmDialog({
        title: '删除这条记录？',
        message: '删除后将从收集箱与知识库索引中一并移除，无法恢复。',
        confirmText: '删除',
        onConfirm: async () => {
          await api(`/api/entries/${encodeURIComponent(id)}`, { method: 'DELETE' });
          closeOverlay();
          toast('记录已删除');
          await loadCategories(true).catch(() => {});
          await renderInbox(token);
        },
      });
      return;
    }
    if (e.target.closest('[data-entry-move]')) {
      openMoveModal(entry, {
        onDone: async () => { await loadCategories(true).catch(() => {}); await renderInbox(token); },
      });
      return;
    }
    openNoteEditor(entry, { onSaved: async () => { await loadCategories(true).catch(() => {}); await renderInbox(token); } });
  });
}

/* --------------------------------------------------------------------------
   LIBRARY
   -------------------------------------------------------------------------- */

function catTreeHTML() {
  const cats = state.categories;
  const totalRoot = cats.tree.reduce((s, n) => s + (n.total_count || 0), 0);
  const activeId = state.library.categoryId || '';
  const nodeHTML = (node) => {
    const active = node.id === activeId;
    const actions = node.is_system ? '' : `
      <span class="cat-node-actions">
        <button type="button" data-cat-edit="${esc(node.id)}" title="编辑分类">${icon('edit')}</button>
        <button type="button" class="danger" data-cat-delete="${esc(node.id)}" title="删除分类">${icon('trash')}</button>
      </span>`;
    return `
      <div class="cat-node-row ${active ? 'active' : ''}" style="padding-left:${(node.depth || 0) * 12}px">
        <button class="cat-node" type="button" data-cat-id="${esc(node.id)}">
          <span class="cat-dot" style="color:${esc(node.color || '#94a3b8')}">${catIcon(node.icon)}</span>
          <span class="name">${esc(node.name)}</span>
          <span class="cat-count">${node.total_count ?? 0}</span>
        </button>
        ${actions}
      </div>`;
  };
  const flatNodes = [];
  const walk = (nodes) => nodes.forEach((n) => { flatNodes.push(n); walk(n.children || []); });
  walk(cats.tree);
  return `
    <div class="cat-panel-head">
      <span class="t">知识分类</span>
      <button class="icon-btn" type="button" id="btn-new-category" title="新建分类">${icon('folderPlus')}</button>
    </div>
    <button class="cat-root ${!activeId ? 'active' : ''}" type="button" data-cat-id="">
      ${icon('layers')}<span>全部知识</span><span class="cat-count">${totalRoot}</span>
    </button>
    <div class="cat-tree">${flatNodes.map(nodeHTML).join('')}</div>
    <div class="cat-panel-foot">
      <span class="tiny-note">${icon('info')}点击分类筛选；非系统分类可编辑或删除</span>
    </div>`;
}

function libraryItemHTML(item) {
  if (item.type === 'pdf') {
    const tags = (item.tags || []).map((t) => `<span class="item-tag">#${esc(t)}</span>`).join('');
    return `
      <article class="item-card" data-item-uid="${esc(item.uid)}" tabindex="0">
        <div class="item-top">
          <div class="item-type-ic pdf">${icon('file')}</div>
          <div class="item-main">
            <div class="item-title">${esc(item.title)}</div>
            <div class="item-sub"><span class="badge-type pdf">PDF</span><span>${esc(item.category_name || '收集箱')}</span></div>
          </div>
        </div>
        <div class="item-excerpt">${esc(item.chunk_count ?? 0)} 个知识切片 · ${esc(item.image_count ?? 0)} 张图片描述 · 支持混合检索</div>
        <div class="item-tags">${tags || '<span class="tiny-note">暂无标签</span>'}</div>
        <div class="item-foot">
          <span class="cat-pill">${icon('folder')}${esc(item.category_name || '收集箱')}</span>
          <span>${timeAgo(item.processed_at)}</span>
        </div>
      </article>`;
  }
  const tags = (item.tags || []).map((t) => `<span class="item-tag">#${esc(t)}</span>`).join('');
  return `
    <article class="item-card" data-item-uid="${esc(item.uid)}" tabindex="0">
      <div class="item-top">
        <div class="item-type-ic note">${icon('notebook')}</div>
        <div class="item-main">
          <div class="item-title">${esc(item.title || '未命名笔记')}</div>
          <div class="item-sub"><span class="badge-type note">NOTE</span><span>${esc(item.category_name || '收集箱')}</span></div>
        </div>
      </div>
      <div class="item-excerpt">${esc(item.excerpt || '（暂无正文摘要）')}</div>
      <div class="item-tags">${tags || '<span class="tiny-note">暂无标签</span>'}</div>
      <div class="item-foot">
        <span class="cat-pill">${icon('folder')}${esc(item.category_name || '收集箱')}</span>
        <span>${timeAgo(item.updated_at)}</span>
      </div>
    </article>`;
}

function paintLibList() {
  const wrap = $('#lib-items');
  if (!wrap) return;
  const lib = state.library;
  const countEl = $('#lib-title-count');
  const metaEl = $('#lib-sub-count');
  if (countEl) countEl.textContent = String(lib.items.length);
  if (metaEl) metaEl.textContent = lib.items.length ? `共 ${lib.items.length} 条知识内容` : '';
  if (lib.loading && !lib.items.length) {
    wrap.innerHTML = `<div class="item-grid">${'<div class="skeleton" style="height:168px;border-radius:19px"></div>'.repeat(3)}</div>`;
    return;
  }
  if (lib.error) {
    wrap.innerHTML = `<div class="empty-state"><div class="empty-icon" style="color:var(--rose)">${icon('alert')}</div><h3>读取知识库失败</h3><p>${esc(lib.error)}</p></div>`;
    return;
  }
  if (!lib.items.length) {
    const hasFilter = lib.q || lib.tag || lib.type !== 'all' || lib.categoryId;
    wrap.innerHTML = `<div class="empty-state">
      <div class="empty-icon">${icon(hasFilter ? 'search' : 'library')}</div>
      <h3>${hasFilter ? '没有符合条件的内容' : '这个分类还是空的'}</h3>
      <p>${hasFilter ? '试试清除筛选条件，或切换到「全部知识」。' : '上传 PDF 或新建一条笔记，开始填充你的知识库。'}</p>
      ${hasFilter ? `<button class="btn" type="button" id="lib-clear-filter-btn">${icon('refresh')}清除筛选</button>` : `<button class="btn btn-primary" type="button" id="lib-empty-upload-btn">${icon('upload')}上传第一份文档</button>`}
    </div>`;
    $('#lib-clear-filter-btn')?.addEventListener('click', () => {
      lib.categoryId = ''; lib.q = ''; lib.tag = ''; lib.type = 'all';
      $('#lib-search-input').value = ''; $('#lib-tag-select').value = ''; $('#lib-cat-tree').innerHTML = catTreeHTML();
      $$('#lib-type-tabs .type-tab').forEach((b) => b.classList.toggle('active', b.dataset.libType === 'all'));
      refreshLibraryData();
    });
    $('#lib-empty-upload-btn')?.addEventListener('click', openUploadModal);
    return;
  }
  wrap.innerHTML = `<div class="item-grid">${lib.items.map(libraryItemHTML).join('')}</div>`;
}

async function fetchLibraryItems() {
  const lib = state.library;
  const params = new URLSearchParams();
  if (lib.categoryId) params.set('category_id', lib.categoryId);
  if (lib.type && lib.type !== 'all') params.set('type', lib.type);
  if (lib.q) params.set('q', lib.q);
  if (lib.tag) params.set('tag', lib.tag);
  const data = await api(`/api/library?${params.toString()}`);
  lib.items = data.items || [];
  return data;
}

async function refreshLibraryData({ reloadMeta = false } = {}) {
  const lib = state.library;
  lib.loading = true;
  lib.error = null;
  paintLibList();
  try {
    if (reloadMeta) {
      const [cats, tags] = await Promise.all([api('/api/categories'), api('/api/library/tags')]);
      state.categories = { tree: cats.tree || [], flat: cats.flat || [], total: cats.total_items || 0, loaded: true };
      state.library.categoriesMap = {};
      (cats.flat || []).forEach((c) => { state.library.categoriesMap[c.id] = c; });
      const inbox = (cats.flat || []).find((c) => c.id === 'inbox');
      setInboxBadge(inbox ? inbox.total_count : 0);
      lib.tags = tags || [];
      $('#lib-cat-tree').innerHTML = catTreeHTML();
      paintLibTagSelect();
    }
    await fetchLibraryItems();
  } catch (err) {
    lib.error = err.message || String(err);
  }
  lib.loading = false;
  const cat = lib.categoryId ? categoryName(lib.categoryId) : '';
  const titleEl = $('#lib-title-name');
  if (titleEl) titleEl.textContent = lib.categoryId ? (categoryTrail(lib.categoryId).join(' / ') || cat || '分类') : '全部知识';
  paintLibList();
}

function paintLibTagSelect() {
  const sel = $('#lib-tag-select');
  if (!sel) return;
  const current = state.library.tag || '';
  const tags = state.library.tags || [];
  sel.innerHTML = `<option value="">全部标签</option>` + tags.map((t) => `<option value="${esc(t.name)}" ${t.name === current ? 'selected' : ''}>#${esc(t.name)} (${t.count})</option>`).join('');
}

async function renderLibrary(token) {
  await loadCategories().catch(() => {});
  try {
    state.library.tags = await api('/api/library/tags');
  } catch (_) { state.library.tags = []; }
  state.library.loading = true;
  let data = null;
  try {
    data = await fetchLibraryItems();
    state.library.error = null;
  } catch (err) {
    state.library.error = err.message || String(err);
  }
  state.library.loading = false;
  if (token !== state.token) return;

  const lib = state.library;
  const catName = lib.categoryId ? categoryTrail(lib.categoryId).join(' / ') : '全部知识';
  $('#view').innerHTML = `
    <div class="lib-layout">
      <aside class="panel cat-panel" id="lib-cat-tree">${catTreeHTML()}</aside>
      <section class="lib-main">
        <div class="lib-topbar">
          <div class="lib-title-wrap">
            <div class="lib-title"><span id="lib-title-name">${esc(catName)}</span><span class="pill"><span id="lib-title-count">${lib.items.length}</span> 条</span></div>
            <div class="lib-sub"><span id="lib-sub-count">共 ${lib.items.length} 条知识内容</span> · 文档与笔记统一检索</div>
          </div>
          <div class="lib-actions">
            <button class="btn" type="button" id="lib-new-note-btn">${icon('notebook')}新建笔记</button>
            <button class="btn btn-primary" type="button" id="lib-upload-btn">${icon('upload')}上传 PDF</button>
          </div>
        </div>
        <div class="lib-filters">
          <div class="collection-tabs" id="lib-type-tabs">
            ${[['all', '全部'], ['pdf', 'PDF 文档'], ['note', '网页笔记']].map(([k, label]) => `
              <button class="type-tab ${lib.type === k ? 'active' : ''}" type="button" data-lib-type="${k}">${label}</button>`).join('')}
          </div>
          <div class="search-box" style="min-width:190px">${icon('search')}<input id="lib-search-input" placeholder="搜索标题或内容…" value="${esc(lib.q)}" /></div>
          <select class="input" id="lib-tag-select" style="width:auto;min-width:130px;padding:8px 30px 8px 11px;font-size:12.5px">
            <option value="">全部标签</option>
            ${(lib.tags || []).map((t) => `<option value="${esc(t.name)}" ${t.name === lib.tag ? 'selected' : ''}>#${esc(t.name)} (${t.count})</option>`).join('')}
          </select>
        </div>
        <div id="lib-items">${renderLibBodyPlaceholder(lib)}</div>
      </section>
    </div>`;

  function renderLibBodyPlaceholder(l) {
    if (l.error) return `<div class="empty-state"><div class="empty-icon" style="color:var(--rose)">${icon('alert')}</div><h3>读取失败</h3><p>${esc(l.error)}</p></div>`;
    if (!l.items.length) return `<div class="empty-state"><div class="empty-icon">${icon('library')}</div><h3>这个分类还是空的</h3><p>上传 PDF 或新建一条笔记，开始填充你的知识库。</p></div>`;
    return `<div class="item-grid">${l.items.map(libraryItemHTML).join('')}</div>`;
  }

  bindLibraryEvents(token);
  paintLibList();
}

function bindLibraryEvents(token) {
  const view = $('#view');
  // Category tree interactions (delegated on sticky panel; panel content replaced on refresh)
  const catPanel = $('#lib-cat-tree');
  catPanel?.addEventListener('click', async (e) => {
    const editBtn = e.target.closest('[data-cat-edit]');
    if (editBtn) {
      e.stopPropagation();
      const cat = state.library.categoriesMap[editBtn.dataset.catEdit];
      if (cat) openCategoryModal({ cat, onDone: async () => { await loadCategories(true); await refreshLibraryData({ reloadMeta: true }); } });
      return;
    }
    const delBtn = e.target.closest('[data-cat-delete]');
    if (delBtn) {
      e.stopPropagation();
      const cat = state.library.categoriesMap[delBtn.dataset.catDelete];
      if (cat) {
        confirmDialog({
          title: `删除分类「${cat.name}」？`,
          message: '仅可删除没有子分类、且没有文档/笔记的非系统分类。',
          confirmText: '删除分类',
          onConfirm: async () => {
            await apiJSON('/api/categories', 'DELETE', { id: cat.id });
            closeOverlay();
            toast('分类已删除');
            await loadCategories(true);
            await refreshLibraryData({ reloadMeta: true });
          },
        });
      }
      return;
    }
    if (e.target.closest('#btn-new-category')) {
      openCategoryModal({ defaultParent: state.library.categoryId || null, onDone: async () => { await loadCategories(true); await refreshLibraryData({ reloadMeta: true }); } });
      return;
    }
    const node = e.target.closest('[data-cat-id]');
    if (node) {
      state.library.categoryId = node.dataset.catId || '';
      $$('#lib-cat-tree .cat-root, #lib-cat-tree .cat-node-row').forEach((row) => row.classList.remove('active'));
      $('#lib-cat-tree').innerHTML = catTreeHTML();
      await refreshLibraryData();
    }
  });

  // Type tabs
  $('#lib-type-tabs')?.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-lib-type]');
    if (!btn) return;
    state.library.type = btn.dataset.libType;
    $$('#lib-type-tabs .type-tab').forEach((b) => b.classList.toggle('active', b.dataset.libType === state.library.type));
    await refreshLibraryData();
  });

  // Search debounce
  let searchTimer = null;
  $('#lib-search-input')?.addEventListener('input', (e) => {
    state.library.q = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => refreshLibraryData(), 260);
  });
  $('#lib-search-input')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { clearTimeout(searchTimer); refreshLibraryData(); } });
  $('#lib-tag-select')?.addEventListener('change', async (e) => {
    state.library.tag = e.target.value;
    await refreshLibraryData();
  });

  $('#lib-new-note-btn')?.addEventListener('click', () => openNoteEditor(null, {
    defaultCategory: state.library.categoryId || 'inbox',
    onSaved: async () => { await loadCategories(true).catch(() => {}); await refreshLibraryData({ reloadMeta: true }); },
  }));
  $('#lib-upload-btn')?.addEventListener('click', openUploadModal);

  const itemsWrap = $('#lib-items');
  if (!itemsWrap) return;
  itemsWrap.addEventListener('click', (e) => {
    const card = e.target.closest('.item-card');
    if (!card) return;
    const uid = card.dataset.itemUid;
    const item = state.library.items.find((x) => x.uid === uid);
    if (!item) return;
    if (item.type === 'pdf') openPdfDrawer(item);
    else openNoteDrawer(item.id);
  });
}

/* PDF upload modal ------------------------------------------------------- */

function openUploadModal() {
  const defaultCat = state.library.categoryId || 'inbox';
  showModal(`
    <div class="modal-layer">
      <div class="overlay-backdrop" data-close-overlay></div>
      <div class="modal" role="dialog" aria-modal="true" aria-label="上传 PDF 文档">
        <div class="modal-head">
          <div>
            <h3>上传 PDF 文档</h3>
            <p>解析、分块增强、向量编码后写入知识库，并归入所选分类</p>
          </div>
          <button class="modal-close" type="button" data-close-overlay>${icon('close')}</button>
        </div>
        <div id="upload-stage">
          <label class="dropzone" id="dropzone">
            <input type="file" id="file-input" accept=".pdf,application/pdf" />
            <div class="dropzone-icon">${icon('upload')}</div>
            <div class="dropzone-title" id="drop-title">拖拽 PDF 到这里，或点击选择文件</div>
            <div class="dropzone-sub" id="drop-sub">支持 .pdf 文档，单个文件不超过 50MB</div>
          </label>
          <div class="editor-row" style="margin-top:16px">
            <div class="form-row" style="margin-top:0">
              <label>归入知识分类</label>
              <select class="input" id="upload-category">${categoryOptionsHTML(defaultCat)}</select>
            </div>
            <div class="form-row" style="margin-top:0">
              <label>标签（可选）</label>
              <input class="input" id="upload-tags" placeholder="空格或逗号分隔，如：工作 参考" />
            </div>
          </div>
          <div class="modal-actions">
            <button class="btn" type="button" data-close-overlay>取消</button>
            <button class="btn btn-primary" type="button" id="upload-submit" disabled>${icon('upload')}开始摄取</button>
          </div>
        </div>
      </div>
    </div>`);

  const dropzone = $('#dropzone');
  const fileInput = $('#file-input');
  const submitBtn = $('#upload-submit');
  const dropTitle = $('#drop-title');
  const dropSub = $('#drop-sub');
  let selectedFile = null;

  function setFile(file) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.pdf')) { toast('当前仅支持 PDF 文档', 'error'); return; }
    if (file.size > 50 * 1024 * 1024) { toast('文件不能超过 50MB', 'error'); return; }
    selectedFile = file;
    dropzone.classList.add('has-file');
    dropTitle.innerHTML = `<span class="file-name">${esc(file.name)}</span>`;
    dropSub.textContent = `${fmtBytes(file.size)} · 点击可重新选择`;
    submitBtn.disabled = false;
  }
  fileInput.addEventListener('change', (e) => setFile(e.target.files?.[0]));
  ['dragenter', 'dragover'].forEach((evt) => dropzone.addEventListener(evt, (e) => { e.preventDefault(); dropzone.classList.add('dragover'); }));
  ['dragleave', 'drop'].forEach((evt) => dropzone.addEventListener(evt, (e) => { e.preventDefault(); dropzone.classList.remove('dragover'); }));
  dropzone.addEventListener('drop', (e) => setFile(e.dataTransfer?.files?.[0]));

  submitBtn.addEventListener('click', async () => {
    if (!selectedFile) return;
    const category = $('#upload-category')?.value || 'inbox';
    const tags = ($('#upload-tags')?.value || '').trim();
    await startUpload(selectedFile, category, tags);
  });
}

async function startUpload(file, categoryId, tags) {
  const stage = $('#upload-stage');
  stage.innerHTML = `
    <div class="progress-panel">
      <div class="progress-track"><div class="progress-fill" id="upload-progress" style="width:4%"></div></div>
      <div class="progress-message"><span id="upload-message">正在上传文件…</span><span class="mono" id="upload-percent">0%</span></div>
      <div class="stage-steps" id="upload-steps"></div>
      <div style="margin-top:16px;font-size:11.5px;color:var(--faint);display:flex;align-items:center;gap:7px">${icon('info')}本地模型需要一些时间解析与生成摘要，请保持页面打开。</div>
      <div class="modal-actions"><button class="btn" type="button" id="upload-cancel-btn">收起窗口（后台继续）</button></div>
    </div>`;
  $('#upload-cancel-btn')?.addEventListener('click', closeOverlay);

  const form = new FormData();
  form.append('file', file, file.name);
  form.append('collection', 'default');
  form.append('category_id', categoryId || 'inbox');
  form.append('tags', tags || '');
  let jobId;
  try {
    const resp = await fetch('/api/ingest', { method: 'POST', body: form });
    const json = await resp.json();
    if (!resp.ok || json.ok === false) throw new Error(json.error || '上传失败');
    jobId = json.data.job_id;
  } catch (err) {
    renderUploadError(err.message || String(err));
    return;
  }

  let tries = 0;
  const timer = setInterval(async () => {
    tries += 1;
    try {
      const job = await api(`/api/jobs/${encodeURIComponent(jobId)}`);
      if (!$('#upload-progress')) { clearInterval(timer); return; }
      const pct = Math.max(4, Number(job.progress) || 0);
      $('#upload-progress').style.width = `${pct}%`;
      $('#upload-percent').textContent = `${Math.round(pct)}%`;
      $('#upload-message').textContent = job.message || '处理中…';
      const stepsEl = $('#upload-steps');
      if (stepsEl && job.stages) {
        stepsEl.innerHTML = job.stages.map((s) => `<div class="stage-step ${esc(s.state)}"><span class="dot"></span><span>${esc(s.label)}</span></div>`).join('');
      }
      if (job.status === 'done') { clearInterval(timer); showUploadDone(job, categoryId); }
      else if (job.status === 'error') { clearInterval(timer); renderUploadError(job.error || job.message || '摄取失败'); }
    } catch (err) {
      if (tries > 6) { clearInterval(timer); renderUploadError(err.message || String(err)); }
    }
  }, 900);
}

function renderUploadError(message) {
  const stage = $('#upload-stage');
  if (!stage) return;
  stage.innerHTML = `
    <div class="result-box error"><h4>${icon('alert')}摄取失败</h4><p>${esc(message)}</p></div>
    <div class="modal-actions">
      <button class="btn" type="button" data-close-overlay>关闭</button>
      <button class="btn btn-primary" type="button" id="retry-upload-btn">${icon('refresh')}重新上传</button>
    </div>`;
  stage.querySelectorAll('[data-close-overlay]').forEach((el) => el.addEventListener('click', closeOverlay));
  $('#retry-upload-btn')?.addEventListener('click', () => { closeOverlay(); openUploadModal(); });
}

function showUploadDone(job, categoryId) {
  const r = job.result || {};
  const stage = $('#upload-stage');
  if (!stage) return;
  stage.innerHTML = `
    <div class="result-box">
      <h4>${icon('check')}摄取完成</h4>
      <p>${esc(job.file_name || '文档')} 已写入分类 <b>${esc(categoryName(categoryId) || '收集箱')}</b>，现在可以在「问知」中检索它。</p>
      <div class="result-metrics">
        <span><b>${r.chunk_count ?? 0}</b> 知识切片</span>
        <span><b>${r.image_count ?? 0}</b> 图片</span>
        <span><b>${fmtMs(job.elapsed_ms || 0)}</b> 总耗时</span>
      </div>
    </div>
    <div class="modal-actions">
      <button class="btn" type="button" id="upload-another-btn">${icon('upload')}继续上传</button>
      <button class="btn btn-primary" type="button" id="upload-view-btn">${icon('arrowRight')}查看知识库</button>
    </div>`;
  $('#upload-another-btn')?.addEventListener('click', () => { closeOverlay(); openUploadModal(); });
  $('#upload-view-btn')?.addEventListener('click', async () => {
    closeOverlay();
    state.overview = null;
    state.library.categoryId = '';
    if (state.route === 'library') { await loadCategories(true); await refreshLibraryData({ reloadMeta: true }); }
    else navigate('library');
  });
}

/* Drawer: PDF ------------------------------------------------------------- */

async function openPdfDrawer(item) {
  const root = $('#overlay-root');
  document.body.style.overflow = 'hidden';
  root.innerHTML = `
    <div class="overlay-layer">
      <div class="overlay-backdrop" data-close-overlay></div>
      <aside class="drawer" role="dialog" aria-modal="true" aria-label="文档详情">
        <div class="drawer-head">
          <div class="doc-file-icon">${icon('file')}</div>
          <div class="drawer-head-main">
            <div class="eyebrow" style="letter-spacing:1.6px">DOCUMENT DETAIL</div>
            <h2>${esc(item.title || '未命名文档')}</h2>
          </div>
          <button class="modal-close" type="button" data-close-overlay aria-label="关闭">${icon('close')}</button>
        </div>
        <div class="drawer-body" id="drawer-body">
          <div class="skeleton" style="height:76px;margin-bottom:14px"></div>
          <div class="skeleton" style="height:120px"></div>
        </div>
      </aside>
    </div>`;
  root.querySelectorAll('[data-close-overlay]').forEach((el) => el.addEventListener('click', closeOverlay));

  try {
    const data = await api(`/api/documents/${encodeURIComponent(item.doc_hash)}?collection=${encodeURIComponent(item.collection)}`);
    const body = $('#drawer-body');
    if (!body) return;
    const chunks = data.chunks || [];
    const images = data.images || [];
    const meta = data.meta || {};

    const chunkHTML = chunks.length
      ? chunks.map((c, i) => {
          const cm = c.metadata || {};
          const page = cm.page_num ? `<span class="chip mono">第 ${esc(cm.page_num)} 页</span>` : '';
          const idx = cm.chunk_index !== undefined ? `<span class="chip mono">片段 #${esc(cm.chunk_index)}</span>` : '';
          const chars = (c.text || '').length;
          return `
            <div class="chunk-card">
              <div class="chunk-head"><span class="chunk-index">#${String(i + 1).padStart(2, '0')}</span>${page}${idx}<span style="margin-left:auto">${chars} 字</span></div>
              <div class="chunk-text ${chars > 260 ? 'collapsed' : ''}">${esc(c.text || '')}</div>
              ${chars > 260 ? `<button class="chunk-toggle" type="button" data-toggle-chunk>展开全文</button>` : ''}
            </div>`;
        }).join('')
      : `<div class="empty-state" style="padding:26px 14px"><p style="margin:0">该文档暂无切片记录。</p></div>`;

    const imageHTML = images.length
      ? `<div class="drawer-section-title">图片与视觉描述 <span class="n">${images.length}</span></div>
         <div class="image-grid">${images.map((img) => img.url
           ? `<a class="image-thumb" href="${esc(img.url)}" target="_blank" rel="noopener"><img src="${esc(img.url)}" alt="${esc(img.image_id || '图片')}" loading="lazy" /></a>`
           : `<div class="image-thumb" style="display:grid;place-items:center;color:var(--faint)">${icon('image')}</div>`).join('')}</div>`
      : '';

    body.innerHTML = `
      <div class="drawer-meta-grid">
        <div class="meta-box"><div class="k">原始文件名</div><div class="v">${esc(baseName(item.source_path) || item.title)}</div></div>
        <div class="meta-box"><div class="k">文档指纹</div><div class="v">${esc(item.doc_hash.slice(0, 16))}</div></div>
        <div class="meta-box"><div class="k">知识切片</div><div class="v">${item.chunk_count ?? chunks.length} 个</div></div>
        <div class="meta-box"><div class="k">摄取时间</div><div class="v">${esc(fmtDateTime(item.processed_at))}</div></div>
      </div>

      <div class="classify-box">
        <div class="title">${icon('folderPlus')}分类与标签</div>
        <div class="classify-grid">
          <select class="input" id="pdf-class-cat">${categoryOptionsHTML(meta.category_id || item.category_id || 'inbox')}</select>
          <input class="input" id="pdf-class-tags" placeholder="标签，空格或逗号分隔" value="${esc((meta.tags || item.tags || []).join(' '))}" />
        </div>
        <div class="inline-actions"><button class="btn btn-sm btn-primary" type="button" id="pdf-class-save">${icon('save')}保存分类</button></div>
      </div>

      <div class="drawer-section-title">知识切片 <span class="n">${chunks.length}</span></div>
      ${chunkHTML}
      ${imageHTML}
      <div style="margin-top:24px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
        <button class="btn btn-danger btn-sm" id="drawer-delete-pdf" type="button">${icon('trash')}删除这份文档</button>
        <button class="btn btn-sm" type="button" data-close-overlay>${icon('close')}关闭</button>
      </div>`;

    body.querySelectorAll('[data-close-overlay]').forEach((el) => el.addEventListener('click', closeOverlay));
    body.querySelectorAll('[data-toggle-chunk]').forEach((btn) => btn.addEventListener('click', () => {
      const t = btn.previousElementSibling;
      t.classList.toggle('collapsed');
      btn.textContent = t.classList.contains('collapsed') ? '展开全文' : '收起';
    }));
    $('#pdf-class-save')?.addEventListener('click', async () => {
      const btn = $('#pdf-class-save');
      btn.disabled = true;
      try {
        await apiJSON('/api/library/document', 'PATCH', {
          collection: item.collection, doc_hash: item.doc_hash, title: item.title,
          category_id: $('#pdf-class-cat')?.value || 'inbox',
          tags: parseTags($('#pdf-class-tags')?.value || ''),
        });
        toast('分类与标签已保存');
        await loadCategories(true).catch(() => {});
        await refreshLibraryData({ reloadMeta: true });
      } catch (err) {
        toast(err.message || '保存失败', 'error');
      } finally { btn.disabled = false; }
    });
    $('#drawer-delete-pdf')?.addEventListener('click', () => {
      confirmDialog({
        title: '删除这份文档？',
        message: '将从向量库、BM25 索引、图片索引与摄取记录中移除，且不可恢复。',
        confirmText: '确认删除',
        onConfirm: async () => {
          await api(`/api/documents/${encodeURIComponent(item.doc_hash)}?collection=${encodeURIComponent(item.collection)}&source_path=${encodeURIComponent(item.source_path)}`, { method: 'DELETE' });
          closeOverlay();
          toast('文档已删除');
          state.overview = null;
          await loadCategories(true).catch(() => {});
          await refreshLibraryData({ reloadMeta: true });
        },
      });
    });
  } catch (err) {
    const body = $('#drawer-body');
    if (body) body.innerHTML = `<div class="empty-state" style="border:none"><div class="empty-icon" style="color:var(--rose)">${icon('alert')}</div><h3>读取失败</h3><p>${esc(err.message)}</p></div>`;
  }
}

/* Drawer: note -------------------------------------------------------------- */

async function openNoteDrawer(entryId) {
  const root = $('#overlay-root');
  document.body.style.overflow = 'hidden';
  root.innerHTML = `
    <div class="overlay-layer">
      <div class="overlay-backdrop" data-close-overlay></div>
      <aside class="drawer" role="dialog" aria-modal="true" aria-label="笔记详情">
        <div class="drawer-head">
          <div class="entry-ic">${icon('notebook')}</div>
          <div class="drawer-head-main"><div class="eyebrow" style="letter-spacing:1.6px">NOTE DETAIL</div><h2>正在读取…</h2></div>
          <button class="modal-close" type="button" data-close-overlay aria-label="关闭">${icon('close')}</button>
        </div>
        <div class="drawer-body" id="drawer-body"><div class="skeleton" style="height:80px;margin-bottom:14px"></div><div class="skeleton" style="height:180px"></div></div>
      </aside>
    </div>`;
  root.querySelectorAll('[data-close-overlay]').forEach((el) => el.addEventListener('click', closeOverlay));
  try {
    const data = await api(`/api/entries/${encodeURIComponent(entryId)}`);
    const entry = data.entry;
    const headH2 = $('.drawer .drawer-head-main h2');
    if (headH2) headH2.textContent = entry.title || '未命名笔记';
    const body = $('#drawer-body');
    if (!body) return;
    body.innerHTML = `
      <div class="drawer-meta-grid">
        <div class="meta-box"><div class="k">知识分类</div><div class="v">${esc(data.category_name || '未分类')}</div></div>
        <div class="meta-box"><div class="k">来源</div><div class="v">${entry.source === 'quick' ? '快速记录' : '网页笔记'}</div></div>
        <div class="meta-box"><div class="k">索引状态</div><div class="v">${entry.indexed ? `已入库 · ${entry.index_chunks || 0} 片段` : '未索引'}</div></div>
        <div class="meta-box"><div class="k">最近更新</div><div class="v">${esc(fmtDateTime(entry.updated_at))}</div></div>
      </div>
      <div class="drawer-section-title">标签 ${(entry.tags || []).length ? `<span class="n">${entry.tags.length}</span>` : ''}</div>
      <div class="item-tags" style="margin-bottom:18px">${(entry.tags || []).length ? entry.tags.map((t) => `<span class="item-tag">#${esc(t)}</span>`).join('') : '<span class="tiny-note">暂无标签</span>'}</div>
      <div class="drawer-section-title">笔记正文</div>
      <div class="note-content">${esc(entry.content || '（空白）')}</div>
      <div style="margin-top:22px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
        <button class="btn btn-danger btn-sm" type="button" id="drawer-delete-note">${icon('trash')}删除笔记</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm" type="button" id="drawer-move-note">${icon('folderPlus')}归类整理</button>
          <button class="btn btn-primary btn-sm" type="button" id="drawer-edit-note">${icon('edit')}编辑笔记</button>
        </div>
      </div>`;
    body.querySelectorAll('[data-close-overlay]').forEach((el) => el.addEventListener('click', closeOverlay));
    $('#drawer-edit-note')?.addEventListener('click', () => openNoteEditor(entry, {
      onSaved: async () => { await loadCategories(true).catch(() => {}); await refreshLibraryData({ reloadMeta: true }); },
    }));
    $('#drawer-move-note')?.addEventListener('click', () => openMoveModal(entry, {
      onDone: async () => { await loadCategories(true).catch(() => {}); await refreshLibraryData({ reloadMeta: true }); },
    }));
    $('#drawer-delete-note')?.addEventListener('click', () => {
      confirmDialog({
        title: '删除这条笔记？',
        message: '笔记与其知识库索引会被一并移除，无法恢复。',
        confirmText: '确认删除',
        onConfirm: async () => {
          await api(`/api/entries/${encodeURIComponent(entryId)}`, { method: 'DELETE' });
          closeOverlay();
          toast('笔记已删除');
          state.overview = null;
          await loadCategories(true).catch(() => {});
          await refreshLibraryData({ reloadMeta: true });
        },
      });
    });
  } catch (err) {
    const body = $('#drawer-body');
    if (body) body.innerHTML = `<div class="empty-state" style="border:none"><div class="empty-icon" style="color:var(--rose)">${icon('alert')}</div><h3>读取失败</h3><p>${esc(err.message)}</p></div>`;
  }
}

/* --------------------------------------------------------------------------
   ASK (问知)
   -------------------------------------------------------------------------- */

const ASK_SUGGESTIONS = [
  '我的穿衣尺码和风格偏好是什么？',
  '最近日记里，我的状态怎么样？',
  '根据我的个人资料，给我三条生活建议',
  '我最近记录了哪些值得坚持的小习惯？',
];
const ASK_THINKING = ['正在理解你的问题…', '在笔记、日记与文档中检索…', 'RRF 融合并整理引用来源…', '调用本地大模型组织回答…'];

function scopeOptionsHTML(selected = 'all') {
  const opts = [
    ['all', '全部知识'], ['personal', '个人知识（笔记+日记+资料）'], ['notes', '网页笔记'],
    ['diary', '日记与反思'], ['profile', '个人资料'],
  ];
  let html = opts.map(([v, label]) => `<option value="${v}" ${selected === v ? 'selected' : ''}>${label}</option>`).join('');
  const roots = state.categories.tree || [];
  if (roots.length) {
    let group = '<optgroup label="按知识分类检索">';
    for (const c of state.categories.flat || []) {
      const val = `category:${c.id}`;
      group += `<option value="${esc(val)}" ${selected === val ? 'selected' : ''}>${'　'.repeat(c.depth || 0)}${esc(c.name)}</option>`;
    }
    group += '</optgroup>';
    html += group;
  }
  return html;
}

function askScopeLabel(scope) {
  const simple = { all: '全部知识', personal: '个人知识', notes: '网页笔记', diary: '日记与反思', profile: '个人资料' };
  if (simple[scope]) return simple[scope];
  if (scope.startsWith('category:')) {
    const id = scope.split(':')[1];
    return categoryTrail(id).join(' / ') || categoryName(id) || '指定分类';
  }
  return '全部知识';
}

function sourceCardHTML(r) {
  const src = r.source || {};
  const stype = src.type || 'pdf';
  const labelMap = { pdf: '文档', note: '笔记', diary: '日记', profile: '资料' };
  const name = src.title || '未知来源';
  const metaChips = [];
  if (src.category_name) metaChips.push(`<span class="chip">${esc(src.category_name)}</span>`);
  if (src.date) metaChips.push(`<span class="chip mono">${esc(src.date)}</span>`);
  if (src.page_num !== undefined && src.page_num !== null && src.page_num !== '') metaChips.push(`<span class="chip mono">第 ${esc(src.page_num)} 页</span>`);
  if (src.chunk_index !== undefined && src.chunk_index !== null && src.chunk_index !== '') metaChips.push(`<span class="chip mono">片段 #${esc(src.chunk_index)}</span>`);
  for (const t of (src.tags || []).slice(0, 2)) metaChips.push(`<span class="item-tag">#${esc(t)}</span>`);
  return `
    <div class="source-card">
      <div class="source-head">
        <span class="source-rank">[${esc(r.rank ?? '')}]</span>
        <span class="source-type ${esc(stype)}">${esc(labelMap[stype] || stype)}</span>
        <span class="source-name" title="${esc(name)}">${esc(name)}</span>
        <span class="source-score">${Number(r.score || 0).toFixed(3)}</span>
      </div>
      <div class="source-snippet">${esc(r.text || '')}</div>
      <button class="source-more" type="button" data-expand-source>展开全文</button>
      <div class="source-meta">${metaChips.join('')}</div>
    </div>`;
}

function renderAskAssistant(msg) {
  if (msg.loading) {
    return `
      <div class="msg">
        <div class="msg-avatar">${icon('sparkles')}</div>
        <div class="msg-assistant-body">
          <div class="msg-card">
            <div class="msg-author"><b>知澜助手</b><span class="tag">RAG · 本地推理</span></div>
            <div class="thinking"><span class="thinking-dots"><i></i><i></i><i></i></span><span id="ask-thinking-text">${esc(state.ask.thinkingText)}</span></div>
          </div>
        </div>
      </div>`;
  }
  const details = msg.details || {};
  const results = msg.results || [];
  const answer = msg.answer || '';
  const err = msg.answer_error || msg.error;
  const answerBlock = answer
    ? `<div class="answer-prose">${renderMarkdownLite(answer, { citations: true })}</div>`
    : `<div class="answer-prose"><p>${results.length
        ? '已完成检索，但生成文字回答失败。你可以在下方查看证据来源。'
        : '没有检索到相关内容。可以换个问法，或先去知识库记录/上传一些内容。'}</p></div>`;
  const warning = err
    ? `<div class="answer-warning">${icon('alert')}<span>${esc(msg.answer_error ? `答案生成失败：${err}` : `请求失败：${err}`)}</span></div>` : '';
  const sources = results.length
    ? `<div class="answer-section">
         <div class="answer-section-head">
           <div class="answer-section-title">${icon('book')}证据来源</div>
           <div class="answer-section-sub">命中 ${results.length} 条 · 可展开查看完整片段</div>
         </div>
         <div class="source-grid">${results.map(sourceCardHTML).join('')}</div>
       </div>` : '';
  const rerankLabel = details.rerank?.enabled
    ? (details.rerank.used_fallback ? '重排回退' : `重排 ${details.rerank.reranker_type || ''}`) : '未启用重排';
  const searched = (details.searched || []).map((s) => `<span class="chip sky">${esc(s)}</span>`).join('');
  const insight = results.length || details.dense_count !== undefined
    ? `<div class="answer-section">
         <div class="answer-section-head">
           <div class="answer-section-title">${icon('target')}检索洞察</div>
           <div class="answer-section-sub">${esc(details.scope_label || askScopeLabel(details.scope || 'all'))} · ${esc(rerankLabel)}</div>
         </div>
         <div class="insight-grid">
           <div class="insight-cell"><b>${details.dense_count ?? 0}</b><span>语义召回</span></div>
           <div class="insight-cell"><b>${details.sparse_count ?? 0}</b><span>关键词召回</span></div>
           <div class="insight-cell"><b>${details.fused_count ?? results.length}</b><span>RRF 融合后</span></div>
           <div class="insight-cell"><b>${fmtMs(details.retrieval_ms || 0)}</b><span>检索耗时</span></div>
         </div>
         ${searched ? `<div class="keyword-row" style="margin-bottom:8px">${searched}</div>` : ''}
         ${(details.keywords || []).length ? `<div class="keyword-row">${details.keywords.map((k) => `<span class="chip mint">${esc(k)}</span>`).join('')}</div>` : ''}
         <div class="insight-foot">
           <span>总耗时 ${fmtMs(msg.total_ms || 0)}</span><span>·</span>
           <span>Trace <span class="mono">${esc(String(msg.trace_id || '').slice(0, 8))}</span></span>
           <button class="link-btn" type="button" data-open-trace="${esc(msg.trace_id || '')}" data-trace-type="query">查看完整链路 ${icon('arrowRight')}</button>
         </div>
       </div>` : '';
  const actions = msg.role === 'assistant' && !msg.loading && answer
    ? `<div class="answer-actions">
         <button class="btn btn-sm" type="button" data-save-answer="${esc(msg.uid || '')}" ${msg.saved_note_id ? 'disabled' : ''}>
           ${msg.saved_note_id ? `${icon('check')}已保存到知识库` : `${icon('save')}保存为笔记`}
         </button>
         <span class="tiny-note">${icon('info')}保存在「资源 / 概念」，可继续编辑归类</span>
       </div>` : '';
  return `
    <div class="msg">
      <div class="msg-avatar">${icon('sparkles')}</div>
      <div class="msg-assistant-body">
        <div class="msg-card">
          <div class="msg-author"><b>知澜助手</b><span class="tag">RAG · 本地推理</span></div>
          ${answerBlock}${warning}${actions}${sources}${insight}
        </div>
      </div>
    </div>`;
}

function askScrollHTML() {
  const msgs = state.ask.messages;
  if (!msgs.length) {
    return `
      <div class="ask-welcome">
        <div class="chat-orb">${icon('sparkles')}</div>
        <h2>问问我，关于你的<span class="grad-text">知识与生活</span></h2>
        <p>知澜会检索你的 PDF 文档、网页笔记、六格日记与个人资料，先找到证据，再带引用回答；也可以结合你的资料与近期日记，让回答更懂你。</p>
        <div class="scope-note">${icon('target')}当前检索范围：<b style="color:var(--mint);font-weight:600">${esc(askScopeLabel(state.ask.scope))}</b></div>
        <div class="suggestion-grid">
          ${ASK_SUGGESTIONS.map((s) => `<button class="suggestion" type="button" data-ask-suggestion="${esc(s)}">${icon('message')}<span>${esc(s)}</span></button>`).join('')}
        </div>
      </div>`;
  }
  return `<div class="chat-messages">${msgs.map((m) => {
    if (m.role === 'user') return `<div class="msg user"><div class="msg-bubble-user">${esc(m.content)}</div></div>`;
    return renderAskAssistant(m);
  }).join('')}</div>`;
}

function paintAskScroll() {
  const el = $('#ask-scroll');
  if (!el) return;
  el.innerHTML = askScrollHTML();
  el.scrollTop = el.scrollHeight;
}

function askComposerHTML() {
  return `
    <div class="chat-composer ask-composer">
      <textarea class="composer-input" id="ask-input" rows="1" placeholder="问点什么…例如：我的穿衣尺码和风格偏好是什么？"></textarea>
      <div class="composer-bar">
        <div class="ask-controls">
          <span class="mini-select">${icon('target')}<select id="ask-scope" aria-label="检索范围">${scopeOptionsHTML(state.ask.scope)}</select></span>
          <span class="mini-select">${icon('layers')}<select id="ask-topk" aria-label="召回数量">
            <option value="4" ${state.ask.topK === 4 ? 'selected' : ''}>召回 4 条</option>
            <option value="6" ${state.ask.topK === 6 ? 'selected' : ''}>召回 6 条</option>
            <option value="8" ${state.ask.topK === 8 ? 'selected' : ''}>召回 8 条</option>
            <option value="10" ${state.ask.topK === 10 ? 'selected' : ''}>召回 10 条</option>
          </select></span>
          <label class="check-toggle"><input type="checkbox" id="ask-personal" ${state.ask.usePersonal ? 'checked' : ''} />${icon('user')}结合个人资料与近期日记</label>
        </div>
        <div class="composer-right">
          <button class="btn btn-sm btn-ghost ask-clear-btn" type="button" id="ask-clear-btn" title="清空对话">${icon('refresh')}清空</button>
          <span class="composer-hint">Enter 发送 · Shift + Enter 换行</span>
          <button class="send-btn" id="ask-send" type="button" aria-label="发送问题">${icon('send')}<span>发送</span></button>
        </div>
      </div>
    </div>`;
}

async function renderAsk(token) {
  await loadCategories().catch(() => {});
  if (token !== state.token) return;
  $('#view').innerHTML = `
    <div class="ask-shell">
      <div class="ask-scroll" id="ask-scroll"></div>
      ${askComposerHTML()}
    </div>`;
  paintAskScroll();

  const input = $('#ask-input');
  const scroll = $('#ask-scroll');

  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 140)}px`;
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); askSubmit(); }
  });
  $('#ask-send')?.addEventListener('click', askSubmit);
  $('#ask-scope')?.addEventListener('change', (e) => {
    state.ask.scope = e.target.value;
    if (!state.ask.messages.length) paintAskScroll();
  });
  $('#ask-topk')?.addEventListener('change', (e) => { state.ask.topK = Number(e.target.value) || 6; });
  $('#ask-personal')?.addEventListener('change', (e) => { state.ask.usePersonal = e.target.checked; });
  $('#ask-clear-btn')?.addEventListener('click', () => {
    state.ask.messages = [];
    paintAskScroll();
    toast('对话已清空', 'info');
  });

  scroll.addEventListener('click', (e) => {
    const sug = e.target.closest('[data-ask-suggestion]');
    if (sug) {
      if (input) input.value = sug.dataset.askSuggestion;
      askSubmit();
      return;
    }
    const expand = e.target.closest('[data-expand-source]');
    if (expand) {
      const snippet = expand.previousElementSibling;
      if (snippet) {
        const expanded = snippet.classList.toggle('expanded');
        expand.textContent = expanded ? '收起' : '展开全文';
      }
      return;
    }
    const saveBtn = e.target.closest('[data-save-answer]');
    if (saveBtn) {
      const msg = state.ask.messages.find((m) => m.role === 'assistant' && m.uid === saveBtn.dataset.saveAnswer);
      if (msg) saveAnswerAsNote(msg, saveBtn);
      return;
    }
    const traceBtn = e.target.closest('[data-open-trace]');
    if (traceBtn) {
      state.traces.type = 'query';
      state.traces.activeId = traceBtn.dataset.openTrace;
      navigate('traces');
    }
  });
}

async function saveAnswerAsNote(msg, btn) {
  if (!msg || msg.saved_note_id) return;
  btn.disabled = true;
  btn.innerHTML = `${icon('refresh', 'spin')}保存中…`;
  const lines = [`## 问题`, msg.prompt || '', '', `## 回答`, msg.answer || ''];
  if ((msg.results || []).length) {
    lines.push('', '## 参考来源');
    (msg.results || []).forEach((r, i) => {
      const src = r.source || {};
      lines.push(`- [${i + 1}] ${src.title || '未命名来源'}${src.date ? `（${src.date}）` : ''}`);
    });
  }
  const title = (msg.prompt || '问答记录').slice(0, 30) + ((msg.prompt || '').length > 30 ? '…' : '');
  try {
    const data = await apiJSON('/api/entries', 'POST', {
      title: `问答 · ${title}`,
      content: lines.join('\n'),
      category_id: 'concept',
      tags: ['AI回答'],
      source: 'ask',
    });
    msg.saved_note_id = data.entry?.id || 'saved';
    await loadCategories(true).catch(() => {});
    paintAskScroll();
    toast('已保存到知识库（资源 / 概念）');
  } catch (err) {
    toast(err.message || '保存失败', 'error');
    btn.disabled = false;
    btn.innerHTML = `${icon('save')}保存为笔记`;
  }
}

async function askSubmit() {
  const input = $('#ask-input');
  if (!input || state.ask.loading) return;
  const query = input.value.trim();
  if (!query) { toast('先输入你的问题吧', 'info'); input.focus(); return; }
  const scope = $('#ask-scope')?.value || state.ask.scope || 'all';
  const topK = Number($('#ask-topk')?.value || state.ask.topK || 6);
  const usePersonal = $('#ask-personal') ? $('#ask-personal').checked : true;
  state.ask.scope = scope;
  state.ask.topK = topK;
  state.ask.usePersonal = usePersonal;

  input.value = '';
  input.style.height = 'auto';

  const uid = `m${++state.ask.msgSeq}`;
  const assistant = { role: 'assistant', loading: true, uid, prompt: query };
  state.ask.messages.push({ role: 'user', content: query }, assistant);
  state.ask.loading = true;
  state.ask.thinkingText = ASK_THINKING[0];
  paintAskScroll();
  const sendBtn = $('#ask-send');
  if (sendBtn) sendBtn.disabled = true;

  let step = 0;
  const timer = setInterval(() => {
    step = (step + 1) % ASK_THINKING.length;
    state.ask.thinkingText = ASK_THINKING[step];
    const el = $('#ask-thinking-text');
    if (el) el.textContent = state.ask.thinkingText;
  }, 2800);

  try {
    const data = await apiJSON('/api/query', 'POST', {
      query, scope, top_k: topK, generate_answer: true, use_personal_context: usePersonal,
    });
    delete assistant.loading;
    Object.assign(assistant, {
      answer: data.answer || '',
      answer_error: data.answer_error,
      results: data.results || [],
      details: data.details || {},
      trace_id: data.trace_id,
      total_ms: data.total_ms,
      scope,
    });
    state.overview = null;
  } catch (err) {
    delete assistant.loading;
    assistant.error = err.message || String(err);
    assistant.results = [];
    assistant.details = {};
  } finally {
    clearInterval(timer);
    state.ask.loading = false;
    if (sendBtn) sendBtn.disabled = false;
    paintAskScroll();
  }
}

/* --------------------------------------------------------------------------
   PROFILE (我的档案)
   -------------------------------------------------------------------------- */

function collectProfileForm() {
  const data = state.profile.data;
  if (!data) return null;
  const inputs = $$('#profile-info-body [data-pf-section][data-pf-key]');
  if (!inputs.length) return data.sections;
  const sections = data.sections.map((sec) => ({
    key: sec.key, title: sec.title, icon: sec.icon,
    items: sec.items.map((it) => {
      const input = inputs.find((el) => el.dataset.pfSection === sec.key && el.dataset.pfKey === it.key);
      return { key: it.key, label: it.label, value: input ? input.value : (it.value || '') };
    }),
  }));
  data.sections = sections;
  return sections;
}

function profileInfoHTML() {
  const data = state.profile.data;
  if (!data) return '';
  const sections = data.sections || [];
  return `
    <div class="panel panel-pad" style="margin-bottom:16px">
      <div class="panel-head" style="margin-bottom:0">
        <div>
          <div class="eyebrow">ABOUT ME</div>
          <h2>让 AI 更懂你的个人资料</h2>
          <div class="sub">把穿衣尺码、饮食习惯、居住作息、兴趣目标记在这里；保存后会自动写入知识库，在「问知」里被检索并结合回答。</div>
        </div>
      </div>
    </div>
    <div class="profile-grid" id="profile-info-body">
      ${sections.map((sec) => `
        <section class="panel profile-card" data-profile-section="${esc(sec.key)}">
          <div class="profile-card-head">
            <span class="ic">${catIcon(sec.icon || 'user')}</span>
            <h3>${esc(sec.title)}</h3>
          </div>
          <div class="profile-fields">
            ${(sec.items || []).map((it) => `
              <div class="profile-field ${['bio', 'style', 'goals', 'focus', 'avoid', 'avoid_food', 'taste', 'hobbies'].includes(it.key) ? 'full' : ''}">
                <label>${esc(it.label)}${sec.key === 'custom' ? `<button class="field-remove" type="button" data-remove-custom="${esc(it.key)}" title="移除这一项">${icon('close')}</button>` : ''}</label>
                <input data-pf-section="${esc(sec.key)}" data-pf-key="${esc(it.key)}" data-pf-label="${esc(it.label)}" data-pf-custom="${sec.key === 'custom' ? '1' : '0'}" value="${esc(it.value || '')}" placeholder="点击填写…" />
              </div>`).join('')}
          </div>
        </section>`).join('')}
    </div>
    <div class="panel panel-pad" style="margin-bottom:16px">
      <div class="panel-head" style="margin-bottom:10px">
        <div><div class="eyebrow">CUSTOM</div><h2 style="font-size:16px">添加自定义资料项</h2><div class="sub">例如：咖啡口味、常用尺码品牌、健身目标等，让档案更贴近你</div></div>
      </div>
      <div class="custom-add-row">
        <input class="input" id="custom-label-input" placeholder="资料名称，如：咖啡口味" maxlength="30" />
        <input class="input" id="custom-value-input" placeholder="内容，如：冰美式、少糖、不加奶" maxlength="160" />
        <button class="btn btn-primary" type="button" id="add-custom-item-btn">${icon('plus')}添加资料项</button>
      </div>
    </div>
    <div class="profile-footer-bar">
      <div class="status">
        ${icon('database')}
        <span>已填写 <b>${data.item_count ?? 0}</b> 项资料</span>
        <span>·</span>
        <span>${data.indexed ? `已同步到知识库（${data.index_chunks || 0} 个索引片段）` : '尚未同步到知识库'}</span>
        ${data.updated_at ? `<span>· 上次保存 ${timeAgo(data.updated_at)}</span>` : ''}
      </div>
      <button class="btn btn-primary" type="button" id="profile-save-btn">${icon('save')}保存并同步知识库</button>
    </div>`;
}

function diaryHistoryHTML() {
  const diaries = state.profile.diaries || [];
  const prompts = state.profile.templates?.diary_prompts || [];
  if (state.profile.diariesLoading) {
    return `<div class="diary-history-list">${'<div class="skeleton" style="height:170px;border-radius:18px"></div>'.repeat(2)}</div>`;
  }
  if (!diaries.length) {
    return `<div class="empty-state">
      <div class="empty-icon">${icon('calendar')}</div>
      <h3>还没有写下日记</h3>
      <p>去「今日」写下第一篇六格日记与今日反思，它们会出现在这里，也会进入知识库。</p>
      <button class="btn btn-primary" type="button" id="diary-history-go-today">${icon('sun')}去写今日日记</button>
    </div>`;
  }
  return `<div class="diary-history-list">${diaries.map((d) => {
    const filledCells = (d.cells || []).map((c, i) => ({ c: String(c || '').trim(), q: prompts[i] || `第 ${i + 1} 格` })).filter((x) => x.c);
    const filledRefs = (d.reflections || []).filter((r) => String(r.answer || '').trim());
    return `
      <article class="diary-history-card">
        <div class="dh-head">
          <span class="dh-date">${esc(d.date)}</span>
          ${d.mood ? `<span class="chip mint">${esc(d.mood)}</span>` : ''}
          ${d.indexed ? `<span class="chip">${icon('zap')}已入库</span>` : ''}
          <button class="link-btn" style="margin-left:auto" type="button" data-diary-date="${esc(d.date)}">在今日中查看 ${icon('arrowRight')}</button>
        </div>
        <div class="dh-cells">
          ${filledCells.map((x) => `<div class="dh-cell"><div class="q">${esc(x.q)}</div><div class="a">${esc(x.c)}</div></div>`).join('')}
        </div>
        ${filledRefs.length ? `<div class="dh-reflect">
          ${filledRefs.map((r) => `<div class="dh-reflect-item"><span class="q">${esc(r.question)}</span><span class="a">${esc(r.answer)}</span></div>`).join('')}
        </div>` : ''}
      </article>`;
  }).join('')}</div>`;
}

function insightTabHTML() {
  const p = state.profile;
  if (p.insightLoading || p.generating) {
    return `<div class="panel insight-card"><div class="insight-loading">
      <div class="chat-orb" style="margin:0">${icon('sparkles')}</div>
      <div class="thinking"><span class="thinking-dots"><i></i><i></i><i></i></span><span>正在阅读你的个人资料、近期日记与笔记，生成洞察…</span></div>
      <div class="tiny-note">本地大模型生成大约需要 10–30 秒，请不要关闭页面</div>
    </div></div>`;
  }
  const ins = p.insight;
  if (!ins) {
    return `<div class="panel insight-card"><div class="insight-empty">
      <div class="orb">${icon('sparkles')}</div>
      <h3>让 AI 慢慢读懂你</h3>
      <p>基于你的个人资料、最近的六格日记、今日反思与网页笔记，生成一份只属于你的「AI 眼中的我」洞察：近期关键词、状态观察和三条具体建议。</p>
      <div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap">
        <select class="input" id="insight-days" style="width:auto;padding:9px 30px 9px 12px">
          ${[[7, '近 7 天'], [30, '近 30 天'], [90, '近 90 天']].map(([v, l]) => `<option value="${v}" ${p.periodDays === v ? 'selected' : ''}>${l}</option>`).join('')}
        </select>
        <button class="btn btn-primary" type="button" id="generate-insight-btn">${icon('sparkles')}生成 AI 洞察</button>
      </div>
    </div></div>`;
  }
  const sourceChips = (ins.sources || []).map((s) => `<span class="chip">${icon(s.type === 'diary' ? 'calendar' : 'notebook')}${esc(s.title)}${s.date ? ` · ${esc(s.date)}` : ''}</span>`).join('');
  return `<div class="panel insight-card">
    <div class="panel-head">
      <div>
        <div class="eyebrow">AI MIRROR · ${esc(String(ins.period_days || 30))} DAYS</div>
        <h2>AI 眼中的你</h2>
        <div class="sub">基于 ${ins.diary_count ?? 0} 篇日记、${ins.note_count ?? 0} 条笔记与个人资料生成</div>
      </div>
      <div class="panel-head-actions">
        <select class="input" id="insight-days" style="width:auto;padding:8px 30px 8px 11px;font-size:12.5px">
          ${[[7, '近 7 天'], [30, '近 30 天'], [90, '近 90 天']].map(([v, l]) => `<option value="${v}" ${(ins.period_days || 30) === v ? 'selected' : ''}>${l}</option>`).join('')}
        </select>
        <button class="btn" type="button" id="generate-insight-btn">${icon('refresh')}重新生成</button>
      </div>
    </div>
    <div class="insight-prose">${renderMarkdownLite(ins.content || '', { citations: false })}</div>
    <div class="insight-sources">${sourceChips}</div>
    <div class="insight-meta">
      <span>${icon('cpu')}${esc(ins.model || '本地大模型')}</span>
      <span>·</span>
      <span>生成于 ${esc(fmtDateTime(ins.generated_at))}</span>
      <span>·</span>
      <span>共参考 ${ins.item_count ?? 0} 条记录</span>
    </div>
  </div>`;
}

function profileTabBodyHTML() {
  const tab = state.profile.tab;
  if (tab === 'info') return profileInfoHTML();
  if (tab === 'diaries') {
    return `
      <div class="panel-head" style="margin:0 2px 14px">
        <div><div class="eyebrow">JOURNAL TIMELINE</div><h2>我的日记与反思</h2><div class="sub">回看每一天的六格日记和反思，也是 AI 了解你的素材</div></div>
      </div>
      ${diaryHistoryHTML()}`;
  }
  return insightTabHTML();
}

function paintProfileTab() {
  const body = $('#profile-tab-body');
  if (!body) return;
  body.innerHTML = profileTabBodyHTML();
  bindProfileBody();
}

function bindProfileBody() {
  const body = $('#profile-tab-body');
  if (!body) return;
  if (state.profile.tab === 'info') {
    $('#profile-save-btn')?.addEventListener('click', saveProfile);
    $('#add-custom-item-btn')?.addEventListener('click', async () => {
      const label = ($('#custom-label-input')?.value || '').trim();
      const value = ($('#custom-value-input')?.value || '').trim();
      if (!label) { toast('请填写资料名称', 'info'); return; }
      const sections = collectProfileForm();
      let custom = sections.find((s) => s.key === 'custom');
      if (!custom) {
        custom = { key: 'custom', title: '自定义资料', icon: 'sparkles', items: [] };
        sections.push(custom);
      }
      custom.items.push({ key: `custom_${Date.now()}`, label, value });
      state.profile.data.sections = sections;
      paintProfileTab();
      toast('已添加到表单，记得点击保存', 'info');
    });
    body.querySelectorAll('[data-remove-custom]').forEach((btn) => btn.addEventListener('click', () => {
      const sections = collectProfileForm();
      const custom = sections.find((s) => s.key === 'custom');
      if (custom) custom.items = custom.items.filter((it) => it.key !== btn.dataset.removeCustom);
      state.profile.data.sections = sections;
      paintProfileTab();
    }));
  } else if (state.profile.tab === 'diaries') {
    $('#diary-history-go-today')?.addEventListener('click', () => navigate('today'));
    body.querySelectorAll('[data-diary-date]').forEach((btn) => btn.addEventListener('click', () => {
      state.today.date = btn.dataset.diaryDate;
      navigate('today');
    }));
  } else {
    $('#generate-insight-btn')?.addEventListener('click', async () => {
      const days = Number($('#insight-days')?.value || state.profile.periodDays || 30);
      state.profile.periodDays = days;
      state.profile.generating = true;
      paintProfileTab();
      try {
        const data = await apiJSON('/api/insights', 'POST', { days });
        state.profile.insight = data.insight;
        state.profile.generating = false;
        paintProfileTab();
        toast('AI 洞察已生成');
      } catch (err) {
        state.profile.generating = false;
        paintProfileTab();
        toast(err.message || '生成失败', 'error');
      }
    });
    $('#insight-days')?.addEventListener('change', (e) => {
      state.profile.periodDays = Number(e.target.value) || 30;
    });
  }
}

async function saveProfile() {
  if (state.profile.saving) return;
  const sections = collectProfileForm();
  const btn = $('#profile-save-btn');
  state.profile.saving = true;
  if (btn) { btn.disabled = true; btn.innerHTML = `${icon('refresh', 'spin')}保存中…`; }
  try {
    const data = await apiJSON('/api/profile', 'PUT', { sections });
    state.profile.data = data;
    state.profile.saving = false;
    paintProfileTab();
    toast(data.indexed ? '个人资料已保存并同步到知识库' : '个人资料已保存');
    state.overview = null;
    await loadCategories(true).catch(() => {});
  } catch (err) {
    state.profile.saving = false;
    paintProfileTab();
    toast(err.message || '保存失败', 'error');
  }
}

async function renderProfile(token) {
  await loadCategories().catch(() => {});
  try {
    const [profile, insightRes, tpl, diariesRes] = await Promise.all([
      api('/api/profile'),
      api('/api/insights'),
      api('/api/templates'),
      api('/api/diaries?limit=60'),
    ]);
    if (!state.profile.data) state.profile.tab = state.profile.tab || 'info';
    state.profile.data = profile;
    state.profile.insight = insightRes.insight || state.profile.insight || null;
    state.profile.templates = tpl;
    state.profile.diaries = diariesRes.items || [];
  } catch (err) {
    if (token === state.token) throw err;
    return;
  }
  if (token !== state.token) return;

  const tab = state.profile.tab;
  $('#view').innerHTML = `
    <div class="seg-tabs" id="profile-tabs">
      ${[['info', 'user', '个人资料'], ['diaries', 'calendar', '日记回顾'], ['insight', 'sparkles', 'AI 洞察']].map(([k, ic, label]) => `
        <button class="seg-tab ${tab === k ? 'active' : ''}" type="button" data-ptab="${k}">${icon(ic)}${label}</button>`).join('')}
    </div>
    <div id="profile-tab-body"></div>`;

  $('#profile-tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ptab]');
    if (!btn) return;
    if (state.profile.tab === 'info') collectProfileForm();
    state.profile.tab = btn.dataset.ptab;
    $$('#profile-tabs .seg-tab').forEach((b) => b.classList.toggle('active', b.dataset.ptab === state.profile.tab));
    paintProfileTab();
  });
  paintProfileTab();
}

/* --------------------------------------------------------------------------
   TRACES
   -------------------------------------------------------------------------- */

function traceTitle(t) {
  if (t.trace_type === 'query') return t.metadata?.query || '知识提问';
  return baseName(t.metadata?.source_path || '文档摄取') || '文档摄取';
}

function renderTraceList() {
  const wrap = $('#trace-list');
  if (!wrap) return;
  const list = state.traces.list || [];
  if (state.traces.loading) {
    wrap.innerHTML = `<div class="skeleton" style="height:62px;margin-bottom:8px"></div>`.repeat(4);
    return;
  }
  if (state.traces.error) {
    wrap.innerHTML = `<div class="empty-state" style="padding:26px 12px"><p style="margin:0">${esc(state.traces.error)}</p></div>`;
    return;
  }
  if (!list.length) {
    wrap.innerHTML = `<div class="empty-state" style="padding:32px 12px;border:none;background:transparent">
      <div class="empty-icon" style="margin-bottom:12px">${icon('pulse')}</div>
      <h3>暂无链路记录</h3><p style="font-size:12px">去「问知」提一个问题，或上传一份文档，链路会自动记录在这里。</p>
    </div>`;
    return;
  }
  wrap.innerHTML = list.map((t) => {
    const active = t.trace_id === state.traces.activeId;
    const isQuery = t.trace_type === 'query';
    return `
      <button class="trace-item ${active ? 'active' : ''}" type="button" data-trace-id="${esc(t.trace_id)}">
        <div class="trace-item-top">
          <span class="trace-type-dot ${isQuery ? '' : 'ingestion'}">${icon(isQuery ? 'sparkles' : 'upload')}</span>
          <span class="trace-item-title">${esc(traceTitle(t))}</span>
        </div>
        <div class="trace-item-meta">
          <span>${isQuery ? '问答' : '摄取'} · ${esc(t.metadata?.scope || t.metadata?.collection || 'default')}</span>
          <span class="ms">${fmtMs(t.total_elapsed_ms)}</span>
        </div>
      </button>`;
  }).join('');
}

function prettyStageData(data) {
  let text;
  try { text = JSON.stringify(data ?? {}, null, 2); } catch (_) { text = String(data); }
  if (text.length > 2600) text = `${text.slice(0, 2600)}\n…（已截断）`;
  return text;
}

function stageResultCount(stages) {
  for (const name of ['dense_retrieval', 'sparse_retrieval']) {
    const stage = stages.find((s) => s.stage === name);
    const data = stage?.data || {};
    if (typeof data.result_count === 'number') return data.result_count;
    if (Array.isArray(data.chunks)) return data.chunks.length;
  }
  const fusion = stages.find((s) => s.stage === 'fusion');
  const fd = fusion?.data || {};
  const results = fd.result_count ?? fd.results ?? fd.fused ?? fd.count;
  if (Array.isArray(results)) return results.length;
  if (typeof results === 'number') return results;
  return null;
}

function traceDetailHTML(t) {
  if (!t) {
    return `<div class="detail-empty"><div class="empty-icon" style="margin:0">${icon('pulse')}</div><div>从左侧选择一条链路查看详情</div></div>`;
  }
  const stages = t.stages || [];
  const maxElapsed = Math.max(...stages.map((s) => Number(s.elapsed_ms) || 0), 1);
  const isQuery = t.trace_type === 'query';
  const waterfall = stages.length
    ? `<div class="waterfall">${stages.map((s) => {
        const ms = Number(s.elapsed_ms) || 0;
        const width = Math.max(5, Math.min(100, (ms / maxElapsed) * 100));
        return `<div class="wf-row"><div class="wf-name" title="${esc(stageLabel(s.stage))}">${esc(stageLabel(s.stage))}</div>
          <div class="wf-track"><div class="wf-bar" style="width:${width}%"></div></div><div class="wf-ms">${fmtMs(ms)}</div></div>`;
      }).join('')}</div>`
    : `<div class="empty-state" style="padding:22px"><p style="margin:0">这条链路没有记录到阶段耗时。</p></div>`;
  const accordions = stages.length
    ? `<div class="drawer-section-title">阶段明细 <span class="n">${stages.length}</span></div>
       ${stages.map((s, idx) => `
         <details class="stage-accordion" ${idx === 0 ? 'open' : ''}>
           <summary><span class="stage-index">${String(idx + 1).padStart(2, '0')}</span><span>${esc(stageLabel(s.stage))}</span>
             <span class="chip mono" style="margin-left:auto">${fmtMs(s.elapsed_ms || 0)}</span><span class="chev">${icon('chevronDown')}</span></summary>
           <div class="stage-body"><pre class="stage-pre">${esc(prettyStageData(s.data))}</pre></div>
         </details>`).join('')}` : '';
  const meta = t.metadata || {};
  const bits = [];
  if (meta.collection) bits.push(`集合 ${esc(meta.collection)}`);
  if (meta.scope) bits.push(`范围 ${esc(meta.scope)}`);
  if (meta.top_k) bits.push(`top_k=${esc(meta.top_k)}`);
  if (meta.source) bits.push(`来源 ${esc(meta.source)}`);
  const count = stageResultCount(stages);
  return `
    <div class="trace-detail-head">
      <div class="trace-detail-title">
        <div class="eyebrow">${isQuery ? 'QUERY TRACE' : 'INGESTION TRACE'}</div>
        <h2>${esc(traceTitle(t))}</h2>
        <div class="trace-detail-sub">${esc(t.trace_id)}${bits.length ? ' · ' + bits.join(' · ') : ''}</div>
      </div>
      <span class="chip ${isQuery ? 'sky' : 'mint'}">${isQuery ? '知识问答' : '文档摄取'}</span>
    </div>
    <div class="trace-kpis">
      <div class="kpi"><div class="k">总耗时</div><div class="v">${fmtMs(t.total_elapsed_ms)}</div></div>
      <div class="kpi"><div class="k">阶段数量</div><div class="v">${stages.length}</div></div>
      <div class="kpi"><div class="k">开始时间</div><div class="v" style="font-size:14px;font-family:var(--font-mono)">${fmtDateTime(t.started_at)}</div></div>
      <div class="kpi"><div class="k">${isQuery ? '命中片段' : '文档集合'}</div><div class="v" style="font-size:14px">${isQuery ? (count ?? '—') : esc(meta.collection || '—')}</div></div>
    </div>
    <div class="drawer-section-title" style="margin-top:0">阶段耗时瀑布</div>
    ${waterfall}${accordions}`;
}

function paintTracesLayout() {
  renderTraceList();
  const detail = $('#trace-detail');
  if (detail) {
    const active = (state.traces.list || []).find((t) => t.trace_id === state.traces.activeId) || null;
    detail.innerHTML = traceDetailHTML(active);
  }
}

async function loadTraces() {
  state.traces.loading = true;
  state.traces.error = null;
  renderTraceList();
  try {
    const params = new URLSearchParams();
    if (state.traces.type !== 'all') params.set('type', state.traces.type);
    params.set('limit', '80');
    const list = await api(`/api/traces?${params.toString()}`);
    state.traces.list = list || [];
    if (!state.traces.list.find((t) => t.trace_id === state.traces.activeId)) {
      state.traces.activeId = state.traces.list[0]?.trace_id || null;
    }
  } catch (err) {
    state.traces.error = err.message || String(err);
    state.traces.list = [];
    state.traces.activeId = null;
  } finally {
    state.traces.loading = false;
    paintTracesLayout();
  }
}

async function renderTraces(token) {
  if (!$('#trace-tabs')) {
    $('#view').innerHTML = `
      <div class="toolbar">
        <div class="collection-tabs" id="trace-tabs">
          ${[['all', '全部链路'], ['query', '知识问答'], ['ingestion', '文档摄取']].map(([k, label]) => `
            <button class="collection-tab ${state.traces.type === k ? 'active' : ''}" type="button" data-trace-tab="${k}">${icon(k === 'ingestion' ? 'upload' : k === 'query' ? 'sparkles' : 'pulse')}<span>${label}</span></button>`).join('')}
        </div>
        <div class="toolbar-right"><button class="btn" id="traces-refresh-btn" type="button">${icon('refresh')}刷新记录</button></div>
      </div>
      <div class="traces-layout">
        <div class="panel trace-list-panel" id="trace-list"></div>
        <div class="panel trace-detail-panel" id="trace-detail"></div>
      </div>`;
  }
  const view = $('#view');
  if (view.dataset.tracesBound !== '1') {
    view.dataset.tracesBound = '1';
    view.addEventListener('click', (e) => {
      if (state.route !== 'traces') return;
      const tab = e.target.closest('[data-trace-tab]');
      if (tab) {
        state.traces.type = tab.dataset.traceTab;
        $$('#trace-tabs .collection-tab').forEach((el) => el.classList.toggle('active', el.dataset.traceTab === state.traces.type));
        state.traces.activeId = null;
        loadTraces();
        return;
      }
      const item = e.target.closest('[data-trace-id]');
      if (item) { state.traces.activeId = item.dataset.traceId; paintTracesLayout(); return; }
      if (e.target.closest('#traces-refresh-btn')) loadTraces();
    });
  } else {
    $$('#trace-tabs .collection-tab').forEach((el) => el.classList.toggle('active', el.dataset.traceTab === state.traces.type));
  }
  if (token !== state.token) return;
  await loadTraces();
}

/* --------------------------------------------------------------------------
   SETTINGS
   -------------------------------------------------------------------------- */

function kvRow(k, v) {
  return `<div class="kv-row"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`;
}

function settingsTemplatesHTML(tpl) {
  return `
    <div class="panel settings-card" style="margin-bottom:18px">
      <div class="panel-head" style="margin-bottom:14px">
        <div>
          <div class="eyebrow">DAILY TEMPLATES</div>
          <h2 style="font-size:17px">日记与反思模板</h2>
          <div class="sub">修改后会作为之后每天「今日」页的默认提示；已保存的历史日记保持不变</div>
        </div>
      </div>
      <div class="tpl-grid">
        <div>
          <div class="drawer-section-title" style="margin-top:0">六格日记提示（固定 6 条）</div>
          <div class="tpl-list" id="tpl-prompts-list">
            ${(tpl?.diary_prompts || []).map((p, i) => `
              <div class="tpl-row"><span class="no">0${i + 1}</span><input class="input" data-tpl-prompt="${i}" value="${esc(p)}" maxlength="60" /></div>`).join('')}
          </div>
        </div>
        <div>
          <div class="drawer-section-title" style="margin-top:0">今日反思问题</div>
          <div class="tpl-list" id="tpl-questions-list">
            ${(tpl?.reflection_questions || []).map((q, i) => `
              <div class="tpl-row"><span class="no">Q${i + 1}</span><input class="input" data-tpl-question="${i}" value="${esc(q)}" maxlength="80" />
                <button class="icon-btn danger" type="button" data-remove-question="${i}" title="移除问题">${icon('close')}</button></div>`).join('')}
          </div>
          <button class="btn btn-sm" type="button" id="add-tpl-question-btn" style="margin-top:10px">${icon('plus')}添加一个问题</button>
        </div>
      </div>
      <div class="profile-footer-bar" style="margin-top:16px">
        <div class="status">${icon('info')}当前模板保存在本地 SQLite，重启后仍然有效</div>
        <button class="btn btn-primary" type="button" id="save-templates-btn">${icon('save')}保存模板</button>
      </div>
    </div>`;
}

function bindSettingsTemplates() {
  const list = $('#tpl-questions-list');
  if (list) {
    list.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-question]');
      if (!btn) return;
      const rows = $$('.tpl-row', list);
      if (rows.length <= 1) { toast('至少保留一个反思问题', 'info'); return; }
      const row = btn.closest('.tpl-row');
      row?.remove();
      renumberQuestions();
    });
  }
  $('#add-tpl-question-btn')?.addEventListener('click', () => {
    const row = document.createElement('div');
    row.className = 'tpl-row';
    row.innerHTML = `<span class="no">Q</span><input class="input" data-tpl-question="new" value="" maxlength="80" placeholder="写下新的反思问题" />
      <button class="icon-btn danger" type="button" data-remove-question="new" title="移除问题">${icon('close')}</button>`;
    list?.appendChild(row);
    renumberQuestions();
    row.querySelector('input')?.focus();
  });
  function renumberQuestions() {
    $$('#tpl-questions-list .tpl-row').forEach((row, i) => {
      const no = row.querySelector('.no');
      if (no) no.textContent = `Q${i + 1}`;
    });
  }
  $('#save-templates-btn')?.addEventListener('click', async () => {
    const prompts = $$('[data-tpl-prompt]').map((el) => el.value.trim());
    const questions = $$('#tpl-questions-list [data-tpl-question]').map((el) => el.value.trim()).filter(Boolean);
    if (prompts.length !== 6 || prompts.some((p) => !p)) { toast('六格日记需要完整填写 6 条提示', 'info'); return; }
    if (!questions.length) { toast('至少保留一个反思问题', 'info'); return; }
    const btn = $('#save-templates-btn');
    btn.disabled = true;
    try {
      const data = await apiJSON('/api/templates', 'PUT', { diary_prompts: prompts, reflection_questions: questions });
      state.templates = data;
      state.profile.templates = data;
      toast('日记模板已保存');
    } catch (err) {
      toast(err.message || '保存失败', 'error');
    } finally { btn.disabled = false; }
  });
}

async function renderSettings(token) {
  const [data, tpl] = await Promise.all([api('/api/overview'), api('/api/templates')]);
  state.overview = data;
  state.templates = tpl;
  state.profile.templates = tpl;
  updateEngineUI();
  if (token !== state.token) return;

  const settings = data.settings || {};
  const comps = data.components || [];
  const comp = (name) => comps.find((c) => c.name === name) || {};
  const ollama = data.ollama || { online: false, models: [] };
  const retrieval = comp('Retrieval').extra || {};
  const ingestion = comp('Ingestion').extra || {};
  const totals = data.totals || {};

  $('#view').innerHTML = `
    <div class="settings-grid">
      <div class="panel settings-card">
        <h3>${icon('cpu')}模型与推理</h3>
        <div class="kv-list">
          ${kvRow('大语言模型', `${settings.llm?.provider || '—'} / ${settings.llm?.model || '—'}`)}
          ${kvRow('视觉模型', settings.vision?.enabled ? `${settings.vision.provider} / ${settings.vision.model}` : '未启用')}
          ${kvRow('向量编码', `${settings.embedding?.provider || '—'} / ${settings.embedding?.model || '—'}`)}
          ${kvRow('向量维度', `${settings.embedding?.dimensions ?? '—'} 维`)}
          ${kvRow('重排模型', settings.rerank?.enabled ? `${settings.rerank.provider}` : '未启用（RRF 融合后返回）')}
        </div>
      </div>
      <div class="panel settings-card">
        <h3>${icon('database')}知识库与检索</h3>
        <div class="kv-list">
          ${kvRow('向量存储', `${comp('Vector Store').provider || '—'} / ${comp('Vector Store').model || '—'}`)}
          ${kvRow('召回配置', `Dense ${retrieval.dense_top_k ?? '—'} · Sparse ${retrieval.sparse_top_k ?? '—'} · 融合 ${retrieval.fusion_top_k ?? '—'}`)}
          ${kvRow('分块参数', `chunk_size ${ingestion.chunk_size ?? '—'} / overlap ${ingestion.chunk_overlap ?? '—'}`)}
          ${kvRow('分块策略', `${comp('Ingestion').provider || '—'} · batch ${ingestion.batch_size ?? '—'}`)}
          ${kvRow('知识资产', `${totals.documents ?? 0} 份文档 · ${totals.notes ?? 0} 条笔记 · ${totals.diaries ?? 0} 天日记`)}
        </div>
      </div>
      <div class="panel settings-card">
        <h3>${icon('zap')}本地 Ollama 引擎</h3>
        <div class="kv-list">
          ${kvRow('服务状态', ollama.online ? `在线 · ${ollama.model_count} 个模型可用` : '离线（请先启动 Ollama）')}
          ${kvRow('服务地址', ollama.base_url || 'http://localhost:11434')}
        </div>
        <div style="margin-top:14px">
          <div class="muted" style="font-size:11.5px;margin-bottom:6px">已下载模型</div>
          <div class="model-chip-list">${(ollama.models || []).length ? ollama.models.map((m) => `<span class="chip mono mint">${esc(m)}</span>`).join('') : '<span class="chip">暂无模型</span>'}</div>
        </div>
      </div>
    </div>

    ${settingsTemplatesHTML(tpl)}

    <div class="panel settings-card">
      <h3>${icon('link')}开放接口一览</h3>
      <table class="api-table">
        <thead><tr><th>方法</th><th>路径</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td>GET</td><td>/api/today</td><td>今日日记、反思、统计与近两周轨迹</td></tr>
          <tr><td>PUT</td><td>/api/diary</td><td>保存今日六格日记与反思并写入索引</td></tr>
          <tr><td>POST</td><td>/api/quick-capture</td><td>快速记录一条笔记（默认进入收集箱）</td></tr>
          <tr><td>GET / POST / PATCH / DELETE</td><td>/api/categories</td><td>知识分类树的读取与维护</td></tr>
          <tr><td>GET / POST</td><td>/api/entries</td><td>列出 / 新建网页笔记</td></tr>
          <tr><td>GET / PUT / DELETE</td><td>/api/entries/{id}</td><td>笔记详情、编辑与删除（自动维护索引）</td></tr>
          <tr><td>GET / PATCH</td><td>/api/library、/api/library/document</td><td>统一知识库列表与文档分类</td></tr>
          <tr><td>POST</td><td>/api/ingest</td><td>上传 PDF 并创建摄取任务</td></tr>
          <tr><td>POST</td><td>/api/query</td><td>多来源混合检索 + 本地大模型回答</td></tr>
          <tr><td>GET / PUT</td><td>/api/profile</td><td>个人资料读取与保存（同步索引）</td></tr>
          <tr><td>GET / POST</td><td>/api/insights</td><td>「AI 眼中的我」洞察读取与生成</td></tr>
          <tr><td>GET</td><td>/api/traces</td><td>读取摄取 / 问答链路追踪</td></tr>
        </tbody>
      </table>
    </div>`;

  bindSettingsTemplates();
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */

async function boot() {
  renderSidebar();
  syncNav();
  setInterval(updateClock, 30000);
  window.addEventListener('hashchange', handleRoute);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('#overlay-root')?.innerHTML) closeOverlay();
  });

  if (!location.hash) location.hash = '#/today';
  else await handleRoute();
  if (!state.overview) ensureOverviewQuietly();
}

boot();
