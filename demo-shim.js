/*
 * 知澜 · 在线演示版（离线快照模式）
 * ---------------------------------------------------------------------------
 * 部署到静态托管时没有 Python 后端与本地大模型，因此本脚本在浏览器内接管
 * 所有 `/api/*` 请求，用构建时从真实实例导出的快照数据（demo-data.js）作答。
 *  - 所有页面、分类、笔记、日记、个人资料、AI 洞察、链路追踪均可浏览与操作；
 *  - 新增 / 编辑 / 删除类操作在浏览器内存中生效（刷新页面后恢复为演示初始数据）；
 *  - 预置 8 个高频问题展示本地 qwen2.5:7b 的真实回答；其他问题在快照内容上做
 *    本地关键词检索并自动摘录，未调用大模型（页面上会显著标注）。
 */
(function () {
  'use strict';

  const DATA = window.__ZHILAN_DEMO__;
  if (!DATA || !DATA.snapshot) {
    console.error('[知澜演示版] 未找到演示快照数据 demo-data.js');
    return;
  }

  const SNAP = DATA.snapshot;
  const PIN_DATE = DATA.pinnedDate || '2026-12-23';
  const STAGE_LABELS = {
    integrity: '文件完整性校验',
    load: '文档解析与图片提取',
    split: '语义分块',
    transform: '智能精炼与元数据增强',
    embed: '向量与稀疏编码',
    upsert: '写入向量库与索引',
  };

  const clone = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
  const nowISO = () => new Date().toISOString();
  const pad2 = (n) => String(n).padStart(2, '0');
  const delay = (ms) => new Promise((r) => setTimeout(r, ms));
  function randHex(len) {
    let s = '';
    while (s.length < len) s += Math.floor(Math.random() * 16).toString(16);
    return s.slice(0, len);
  }
  function newId(prefix, len) {
    return prefix + randHex(len || 8);
  }
  function dateToISO(d) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }
  function parseISO(s) {
    const p = String(s || '').split('-').map(Number);
    return new Date(p[0] || 2026, (p[1] || 1) - 1, p[2] || 1, 12, 0, 0);
  }
  function excerpt(text, limit) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    return clean.slice(0, limit) + (clean.length > limit ? '…' : '');
  }
  class ApiError extends Error {
    constructor(message, status) {
      super(message);
      this.status = status || 400;
    }
  }

  /* ------------------------------------------------------------------ 状态 */
  const state = {
    templates: clone(SNAP.templates),
    categories: [],
    notes: {},
    docs: [],
    docDetails: clone(SNAP.documentDetails || {}),
    diaries: {},
    profile: clone(SNAP.profile),
    traces: clone(SNAP.traces || []),
    insight: DATA.insight || null,
    queries: DATA.queries || {},
    jobs: {},
  };
  (function walkTree(nodes) {
    (nodes || []).forEach((n) => {
      state.categories.push({
        id: n.id, name: n.name, parent_id: n.parent_id || null,
        icon: n.icon || 'folder', color: n.color || '#94a3b8',
        sort_order: n.sort_order || 0, is_system: !!n.is_system,
      });
      walkTree(n.children || []);
    });
  })(SNAP.categories.tree);

  Object.values(SNAP.entryDetails || {}).forEach((d) => {
    if (d && d.entry) state.notes[d.entry.id] = clone(d.entry);
  });
  (SNAP.library.items || []).forEach((it) => {
    if (it.type === 'note' && !state.notes[it.id]) {
      state.notes[it.id] = {
        id: it.id, kind: 'note', title: it.title || '未命名笔记', content: it.excerpt || '',
        category_id: it.category_id, tags: it.tags || [], entry_date: '', extra: {},
        source: it.source || 'web', created_at: it.created_at, updated_at: it.updated_at,
        indexed: true, index_chunks: it.index_chunks || 1, index_error: '',
      };
    }
  });
  (SNAP.library.items || []).forEach((it) => {
    if (it.type === 'pdf') {
      state.docs.push({
        uid: it.uid, collection: it.collection, doc_hash: it.doc_hash, title: it.title,
        source_path: it.source_path, chunk_count: it.chunk_count, image_count: it.image_count,
        processed_at: it.processed_at, category_id: it.category_id,
        tags: it.tags || [], updated_at: it.updated_at,
      });
    }
  });
  (SNAP.diaries.items || []).forEach((d) => {
    state.diaries[d.date] = clone(d);
  });

  /* ------------------------------------------------------- 分类与标签工具 */
  function catById(id) {
    return state.categories.find((c) => c.id === id) || null;
  }
  function childrenOf(pid) {
    return state.categories
      .filter((c) => (c.parent_id || null) === (pid || null))
      .sort((a, b) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0) || String(a.name).localeCompare(String(b.name), 'zh'));
  }
  function descendants(id) {
    const out = [id];
    (function walk(pid) {
      childrenOf(pid).forEach((c) => { out.push(c.id); walk(c.id); });
    })(id);
    return out;
  }
  function labelsMap() {
    const map = {};
    (function walk(pid, prefix) {
      childrenOf(pid).forEach((c) => {
        const label = prefix ? `${prefix} / ${c.name}` : c.name;
        map[c.id] = label;
        walk(c.id, label);
      });
    })(null, '');
    return map;
  }
  function noteCounts() {
    const m = {};
    Object.values(state.notes).forEach((n) => { m[n.category_id] = (m[n.category_id] || 0) + 1; });
    return m;
  }
  function docCounts() {
    const m = {};
    state.docs.forEach((d) => { m[d.category_id] = (m[d.category_id] || 0) + 1; });
    return m;
  }
  function categoriesPayload() {
    const notes = noteCounts();
    const docs = docCounts();
    const direct = {};
    state.categories.forEach((c) => { direct[c.id] = (notes[c.id] || 0) + (docs[c.id] || 0); });
    function build(c) {
      const kids = childrenOf(c.id).map(build);
      return {
        id: c.id, name: c.name, parent_id: c.parent_id, icon: c.icon || 'folder',
        color: c.color || '#94a3b8', sort_order: c.sort_order || 0, is_system: !!c.is_system,
        direct_count: direct[c.id] || 0,
        total_count: (direct[c.id] || 0) + kids.reduce((a, k) => a + k.total_count, 0),
        children: kids,
      };
    }
    const tree = childrenOf(null).map(build);
    const flat = [];
    (function fl(nodes, depth) {
      nodes.forEach((n) => {
        flat.push({
          id: n.id, name: n.name, parent_id: n.parent_id, icon: n.icon, color: n.color,
          is_system: n.is_system, direct_count: n.direct_count, total_count: n.total_count, depth,
        });
        fl(n.children, depth + 1);
      });
    })(tree, 0);
    return { tree, flat, total_items: Object.values(direct).reduce((a, b) => a + b, 0) };
  }

  /* ------------------------------------------------------------- 笔记工具 */
  function listNotes(opts) {
    const o = opts || {};
    let arr = Object.values(state.notes);
    if (o.categoryId) {
      const cat = catById(o.categoryId);
      if (!cat) throw new ApiError('分类不存在', 400);
      const ids = new Set(descendants(o.categoryId));
      arr = arr.filter((n) => ids.has(n.category_id));
    }
    if (o.tag) arr = arr.filter((n) => (n.tags || []).includes(o.tag));
    if (o.q) {
      const kw = String(o.q).toLowerCase();
      arr = arr.filter((n) => String(n.title || '').toLowerCase().includes(kw) || String(n.content || '').toLowerCase().includes(kw));
    }
    arr.sort((a, b) => String(b.updated_at || b.created_at || '').localeCompare(String(a.updated_at || a.created_at || '')));
    return arr;
  }
  function entrySummary(n, labels) {
    return {
      id: n.id, kind: 'note', title: n.title || '未命名笔记', excerpt: excerpt(n.content, 180),
      category_id: n.category_id, category_name: labels[n.category_id] || '',
      tags: n.tags || [], entry_date: n.entry_date || '', extra: n.extra || {},
      source: n.source || 'web', created_at: n.created_at, updated_at: n.updated_at,
      indexed: !!n.indexed, index_chunks: n.index_chunks || 0, index_error: n.index_error || '',
    };
  }
  function autoNoteTitle() {
    const now = new Date();
    return `随手记 · ${now.getMonth() + 1}月${now.getDate()}日 ${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
  }
  function normalizeTags(raw) {
    if (Array.isArray(raw)) return raw.map((t) => String(t || '').trim()).filter(Boolean);
    return String(raw || '').split(/[,，\s]+/).map((t) => t.trim()).filter(Boolean);
  }
  function createNote(fields) {
    const now = nowISO();
    const n = {
      id: newId('n_', 10), kind: 'note', title: fields.title || autoNoteTitle(),
      content: fields.content, category_id: fields.category_id || 'inbox',
      tags: normalizeTags(fields.tags), entry_date: '', extra: {},
      source: fields.source || 'web', created_at: now, updated_at: now,
      indexed: true, index_chunks: 1, index_error: '',
    };
    state.notes[n.id] = n;
    return n;
  }

  /* ------------------------------------------------------------- 日记工具 */
  function diaryPayload(date) {
    const d = state.diaries[date];
    const tpl = state.templates;
    if (!d) {
      return {
        id: '', date, title: `日记 · ${date}`, cells: ['', '', '', '', '', ''], mood: '',
        updated_at: null,
        reflections: (tpl.reflection_questions || []).map((q) => ({ question: q, answer: '' })),
        indexed: false, index_chunks: 0, index_error: '',
      };
    }
    const cells = (d.cells || []).slice(0, 6);
    while (cells.length < 6) cells.push('');
    let reflections;
    if (Array.isArray(d.reflections) && d.reflections.length) {
      reflections = d.reflections.map((r) => ({ question: r.question || '', answer: r.answer || '' }));
    } else {
      reflections = (tpl.reflection_questions || []).map((q, i) => ({ question: q, answer: (d.reflection_answers || [])[i] || '' }));
    }
    return {
      id: d.id, date: d.date || date, title: d.title || `日记 · ${date}`,
      cells, mood: d.mood || '', reflections,
      updated_at: d.updated_at || null, indexed: !!d.indexed,
      index_chunks: d.index_chunks || 0, index_error: d.index_error || '',
    };
  }
  function diaryStreak(date) {
    const dates = new Set(Object.keys(state.diaries));
    if (!dates.size) return 0;
    let cur = parseISO(date);
    if (!dates.has(dateToISO(cur))) cur.setDate(cur.getDate() - 1);
    let streak = 0;
    while (dates.has(dateToISO(cur))) { streak += 1; cur.setDate(cur.getDate() - 1); }
    return streak;
  }
  function saveDiary(date, payload) {
    const tpl = state.templates;
    const rawCells = Array.isArray(payload.cells) ? payload.cells : [];
    const cells = [];
    for (let i = 0; i < 6; i += 1) cells.push(rawCells[i] != null ? String(rawCells[i]).trim() : '');
    const rawAns = Array.isArray(payload.reflection_answers) ? payload.reflection_answers : [];
    const reflections = (tpl.reflection_questions || []).map((q, i) => ({
      question: q, answer: rawAns[i] != null ? String(rawAns[i]).trim() : '',
    }));
    const mood = String(payload.mood || '').trim().slice(0, 12);
    const existing = state.diaries[date];
    const entry = {
      id: (existing && existing.id) || newId('n_', 10),
      date, title: `日记 · ${date}`, cells, mood, reflections,
      updated_at: nowISO(), indexed: true, index_chunks: 1, index_error: '',
    };
    state.diaries[date] = entry;
    const dp = diaryPayload(date);
    return { entry: dp, diary: dp, index: { indexed: true, chunks: 1, error: '' }, templates: clone(tpl) };
  }
  function todayPayload(dateStr) {
    const date = dateStr || PIN_DATE;
    const labels = labelsMap();
    const diary = diaryPayload(date);
    const diarySet = new Set(Object.keys(state.diaries));
    const heatmap = [];
    for (let i = 13; i >= 0; i -= 1) {
      const dt = parseISO(date);
      dt.setDate(dt.getDate() - i);
      const ds = dateToISO(dt);
      heatmap.push({ date: ds, day: dt.getDate(), has_diary: diarySet.has(ds), is_today: ds === date });
    }
    const notesSorted = listNotes({});
    const recentNotes = notesSorted.slice(0, 4).map((n) => entrySummary(n, labels));
    const inboxPreview = notesSorted.filter((n) => n.category_id === 'inbox').slice(0, 3).map((n) => entrySummary(n, labels));
    const recentDiaries = Object.keys(state.diaries).sort().reverse().slice(0, 4).map((dt) => {
      const p = diaryPayload(dt);
      return { id: p.id, date: p.date, mood: p.mood, cells: p.cells, indexed: p.indexed, updated_at: p.updated_at };
    });
    return {
      date,
      moods: SNAP.today.moods,
      templates: clone(state.templates),
      diary,
      stats: {
        streak: diaryStreak(date),
        diary_days: diarySet.size,
        notes_count: notesSorted.length,
        inbox_count: notesSorted.filter((n) => n.category_id === 'inbox').length,
        docs_count: state.docs.length,
      },
      heatmap,
      recent_notes: recentNotes,
      inbox_preview: inboxPreview,
      recent_diaries: recentDiaries,
    };
  }

  /* --------------------------------------------------------- 资料与洞察 */
  function profilePayload() {
    const p = clone(state.profile);
    let filled = 0;
    const blocks = [];
    (p.sections || []).forEach((sec) => {
      const lines = [];
      (sec.items || []).forEach((it) => {
        const v = String(it.value || '').trim();
        if (v) { filled += 1; lines.push(`${it.label}：${v}`); }
      });
      if (lines.length) blocks.push(`【${sec.title}】\n${lines.join('\n')}`);
    });
    p.item_count = filled;
    p.indexed = filled > 0;
    p.index_chunks = filled > 0 ? 1 : 0;
    p.profile_text = blocks.join('\n');
    return p;
  }
  function saveProfile(sections) {
    if (!Array.isArray(sections)) throw new ApiError('个人资料格式不正确', 400);
    const now = nowISO();
    const cleaned = sections.map((sec) => ({
      key: String(sec.key || ''),
      title: String(sec.title || ''),
      icon: String(sec.icon || 'user'),
      items: (sec.items || []).map((it) => ({
        key: String(it.key || ''),
        label: String(it.label || ''),
        value: String(it.value == null ? '' : it.value).trim(),
      })),
    }));
    state.profile = Object.assign({}, state.profile, { sections: cleaned, updated_at: now, updated_ts: now });
    return profilePayload();
  }

  /* ------------------------------------------------------------- 文档工具 */
  function docItem(d, labels) {
    return {
      uid: `doc:${d.collection}:${d.doc_hash}`, type: 'pdf', title: d.title,
      collection: d.collection, doc_hash: d.doc_hash, source_path: d.source_path,
      chunk_count: d.chunk_count, image_count: d.image_count, processed_at: d.processed_at,
      category_id: d.category_id, tags: d.tags || [], updated_at: d.updated_at,
      category_name: labels[d.category_id] || '',
    };
  }
  function libraryPayload(params) {
    const labels = labelsMap();
    const categoryId = params.get('category_id') || null;
    let itemType = params.get('type') || 'all';
    if (!['all', 'pdf', 'note'].includes(itemType)) itemType = 'all';
    const q = (params.get('q') || '').trim().toLowerCase();
    const tag = (params.get('tag') || '').trim();
    let allowed = null;
    if (categoryId) {
      if (!catById(categoryId)) throw new ApiError('分类不存在', 400);
      allowed = new Set(descendants(categoryId));
    }
    const items = [];
    if (itemType === 'all' || itemType === 'pdf') {
      state.docs.forEach((d) => {
        if (allowed && !allowed.has(d.category_id)) return;
        if (tag && !(d.tags || []).includes(tag)) return;
        if (q && !String(d.title || '').toLowerCase().includes(q) && !String(d.source_path || '').toLowerCase().includes(q)) return;
        items.push(docItem(d, labels));
      });
    }
    if (itemType === 'all' || itemType === 'note') {
      listNotes({}).forEach((n) => {
        if (allowed && !allowed.has(n.category_id)) return;
        if (tag && !(n.tags || []).includes(tag)) return;
        if (q && !String(n.title || '').toLowerCase().includes(q) && !String(n.content || '').toLowerCase().includes(q)) return;
        const s = entrySummary(n, labels);
        s.uid = `note:${n.id}`;
        s.type = 'note';
        items.push(s);
      });
    }
    items.sort((a, b) => String(b.updated_at || b.processed_at || '').localeCompare(String(a.updated_at || a.processed_at || '')));
    return {
      items,
      category_id: categoryId || '',
      category_name: categoryId ? (labels[categoryId] || '') : '全部知识',
      total: items.length,
    };
  }
  function allTags() {
    const counts = {};
    listNotes({}).forEach((n) => (n.tags || []).forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
    state.docs.forEach((d) => (d.tags || []).forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
    return Object.keys(counts).map((k) => ({ name: k, count: counts[k] })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }
  function docDetail(collection, hash) {
    const d = state.docs.find((x) => x.collection === collection && x.doc_hash === hash);
    const detail = state.docDetails[`${collection}:${hash}`];
    if (!d && !detail) return null;
    const labels = labelsMap();
    const catId = (d && d.category_id) || (detail && detail.meta && detail.meta.category_id) || 'inbox';
    return {
      doc_hash: hash,
      chunks: (detail && detail.chunks) || [],
      images: (detail && detail.images) || [],
      meta: {
        category_id: catId,
        category_name: labels[catId] || '',
        tags: (d && d.tags) || (detail && detail.meta && detail.meta.tags) || [],
        title: (d && d.title) || (detail && detail.meta && detail.meta.title) || '',
      },
    };
  }
  function collectionsList() {
    const set = new Set();
    state.docs.forEach((d) => d.collection && set.add(d.collection));
    return Array.from(set);
  }

  /* ------------------------------------------------------- 摄取任务模拟 */
  function startDemoIngest(fileName, collection, categoryId, tags) {
    const jobId = randHex(12);
    const job = {
      job_id: jobId, file_name: fileName, collection: collection || 'default',
      category_id: categoryId || 'inbox', tags: tags || [], size: 0,
      status: 'queued', message: '任务已排队', progress: 4,
      stages: Object.keys(STAGE_LABELS).map((k) => ({ key: k, label: STAGE_LABELS[k], state: 'pending' })),
      created_at: nowISO(),
    };
    state.jobs[jobId] = job;
    const keys = Object.keys(STAGE_LABELS);
    const startedAt = Date.now();
    const stepMs = 420;
    keys.forEach((key, idx) => {
      setTimeout(() => {
        if (state.jobs[jobId] !== job) return;
        job.stages.forEach((s, i) => { s.state = i < idx ? 'done' : (i === idx ? 'active' : 'pending'); });
        job.status = 'processing';
        job.progress = Math.min(96, Math.round((idx / keys.length) * 100) + 4);
        job.message = `${STAGE_LABELS[key]}…`;
      }, idx * stepMs);
    });
    setTimeout(() => {
      if (state.jobs[jobId] !== job) return;
      job.stages.forEach((s) => { s.state = 'done'; });
      job.status = 'done';
      job.progress = 100;
      job.message = '摄取完成';
      job.elapsed_ms = Date.now() - startedAt;
      job.finished_at = nowISO();
      const chunkCount = 3 + Math.floor(Math.random() * 4);
      const docHash = randHex(64);
      const now = nowISO();
      const doc = {
        uid: `doc:${job.collection}:${docHash}`, collection: job.collection, doc_hash: docHash,
        title: fileName, source_path: `uploads/${job.collection}/${fileName}`,
        chunk_count: chunkCount, image_count: 0, processed_at: now,
        category_id: job.category_id, tags: job.tags || [], updated_at: now,
      };
      const placeholderText = (i) => `这是在线演示环境中模拟摄取的文档《${fileName}》第 ${i + 1} 段切片内容。\n\n演示版不会在浏览器内解析 PDF 正文，只用于展示「上传 → 分阶段摄取 → 入库 → 可被检索」的完整交互流程。本地完整版会使用 PyMuPDF 解析 PDF 文本、表格与图片，并通过本地 qwen2.5:7b 生成摘要与标签、qwen2.5vl:3b 为图片生成中文描述。`;
      const chunks = Array.from({ length: chunkCount }, (_, i) => ({
        id: `${docHash.slice(0, 8)}_${String(i).padStart(4, '0')}_${randHex(8)}`,
        text: placeholderText(i),
        metadata: {
          chunk_index: i, page_num: i + 1, doc_hash: docHash, doc_type: 'pdf',
          source_path: doc.source_path, title: fileName, tags: (job.tags || []).join(','),
          source_ref: `doc_${docHash.slice(0, 16)}`, refined_by: 'demo',
        },
      }));
      state.docDetails[`${doc.collection}:${docHash}`] = {
        doc_hash: docHash, chunks, images: [],
        meta: { category_id: doc.category_id, category_name: (labelsMap()[doc.category_id] || ''), tags: doc.tags, title: fileName },
      };
      state.docs.unshift(doc);
      job.result = { success: true, chunk_count: chunkCount, image_count: 0, doc_id: docHash, error: null };
      // 记录一次摄取链路，方便在链路追踪页面查看
      state.traces.unshift({
        trace_id: newId('', 32),
        trace_type: 'ingestion',
        started_at: new Date(startedAt).toISOString(),
        finished_at: nowISO(),
        total_elapsed_ms: job.elapsed_ms,
        stage_count: keys.length,
        metadata: { source_path: fileName, collection: job.collection, source: 'web', demo: true },
        stages: keys.map((k, i) => ({
          stage: k, timestamp: new Date(startedAt + i * stepMs).toISOString(), elapsed_ms: Math.round(job.elapsed_ms / keys.length),
          data: {
            stage: k, demo: true,
            note: k === 'load' ? '演示版未解析 PDF 正文，仅模拟流程' : '演示用占位数据',
            ...(k === 'upsert' ? { doc_id: docHash, chunk_count: chunkCount } : {}),
          },
        })),
      });
    }, keys.length * stepMs + 500);
    return { job_id: jobId, file_name: fileName, collection: job.collection, category_id: job.category_id, tags: job.tags };
  }

  /* ------------------------------------------------------- 问答（RAG 模拟） */
  const STOP_BIGRAMS = new Set([
    '我的', '什么', '怎么', '哪些', '一下', '最近', '记录', '了哪', '有哪', '请问', '如何', '是否',
    '这个', '那个', '可以', '我们', '你们', '帮我', '给我', '关于', '以及', '还有', '一个', '一些',
    '有没', '没有', '是不', '不是', '是什', '么呢', '吗？', '现在', '今天', '请问', '告诉',
  ]);
  const STOP_WORDS = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'what', 'how', 'is', 'are', 'a', 'an', 'of', 'to', 'in', 'on', 'my', 'me', 'do', 'can', 'about']);

  function tokenize(text) {
    const s = String(text || '').toLowerCase();
    const terms = [];
    const seen = new Set();
    const push = (t) => { if (t && !seen.has(t)) { seen.add(t); terms.push(t); } };
    (s.match(/[a-z0-9_]+/g) || []).forEach((w) => { if (w.length >= 2 && !STOP_WORDS.has(w)) push(w); });
    const zhRuns = s.match(/[\u4e00-\u9fff]+/g) || [];
    zhRuns.forEach((run) => {
      if (run.length <= 4 && !STOP_BIGRAMS.has(run)) push(run);
      for (let i = 0; i < run.length - 1; i += 1) {
        const bg = run.slice(i, i + 2);
        if (!STOP_BIGRAMS.has(bg)) push(bg);
      }
    });
    return terms;
  }

  function normalizeQ(s) {
    return String(s || '').replace(/[\s\u3000]+/g, '').replace(/[？?！!。.,，、；;：:（）()"'“”‘’]/g, '').toLowerCase();
  }
  function lookupPrecomputed(query, scope) {
    if (state.queries[`${scope}|${query}`]) return state.queries[`${scope}|${query}`];
    const nq = normalizeQ(query);
    const keys = Object.keys(state.queries);
    for (const k of keys) {
      const idx = k.indexOf('|');
      const s = k.slice(0, idx);
      const q = k.slice(idx + 1);
      if (s === scope && normalizeQ(q) === nq) return state.queries[k];
    }
    for (const k of keys) {
      const idx = k.indexOf('|');
      const q = k.slice(idx + 1);
      if (normalizeQ(q) === nq) return state.queries[k];
    }
    return null;
  }

  function scopeDetails(scope) {
    const labels = labelsMap();
    if (scope === 'all') return { personal: true, docs: true, kinds: null, cats: null, col: null, label: '全部知识' };
    if (scope === 'personal') return { personal: true, docs: false, kinds: null, cats: null, col: null, label: '个人知识' };
    if (scope === 'notes' || scope === 'note') return { personal: true, docs: false, kinds: new Set(['note']), cats: null, col: null, label: '网页笔记' };
    if (scope === 'diary' || scope === 'diaries') return { personal: true, docs: false, kinds: new Set(['diary']), cats: null, col: null, label: '日记与反思' };
    if (scope === 'profile') return { personal: true, docs: false, kinds: new Set(['profile']), cats: null, col: null, label: '个人资料' };
    if (scope.indexOf('category:') === 0) {
      const cid = scope.slice('category:'.length);
      if (!catById(cid)) throw new ApiError('知识分类不存在', 400);
      return { personal: true, docs: true, kinds: null, cats: new Set(descendants(cid)), col: null, label: labels[cid] || cid };
    }
    if (scope.indexOf('collection:') === 0) {
      const c = scope.slice('collection:'.length);
      return { personal: false, docs: true, kinds: null, cats: null, col: c, label: `文档集合 · ${c}` };
    }
    return { personal: true, docs: true, kinds: null, cats: null, col: null, label: '全部知识' };
  }

  function buildCorpus(scope) {
    const info = scopeDetails(scope);
    const labels = labelsMap();
    const chunks = [];
    if (info.personal) {
      const want = (k) => !info.kinds || info.kinds.has(k);
      if (want('note')) {
        listNotes({}).forEach((n) => {
          if (info.cats && !info.cats.has(n.category_id)) return;
          const text = `标题：${n.title}\n标签：${(n.tags || []).join(',')}\n\n${n.content}`;
          chunks.push({
            chunk_id: `p_note_${n.id}_c000`, text,
            source: {
              type: 'note', kind: 'note', title: n.title, date: String(n.updated_at || '').slice(0, 10),
              entry_id: n.id, category_id: n.category_id, category_name: labels[n.category_id] || '',
              tags: n.tags || [], collection: 'personal',
            },
            metadata: {
              entry_id: n.id, kind: 'note', source_type: 'note', title: n.title, entry_date: '',
              category_id: n.category_id, tags: (n.tags || []).join(','), chunk_index: 0,
              chunk_id: `p_note_${n.id}_c000`, refined_by: 'personal',
            },
            __search: `${n.title} ${(n.tags || []).join(' ')} ${n.content}`.toLowerCase(),
            __title: String(n.title || '').toLowerCase(),
          });
        });
      }
      if (want('diary')) {
        Object.keys(state.diaries).forEach((date) => {
          if (info.cats && !info.cats.has('daily')) return;
          const p = diaryPayload(date);
          const bodyLines = p.cells.map((c, i) => (c ? `${(state.templates.diary_prompts || [])[i] || `第${i + 1}格`}：${c}` : '')).filter(Boolean);
          const refLines = p.reflections.filter((r) => r.answer).map((r) => `${r.question}：${r.answer}`);
          const text = `标题：${p.title}\n日期：${date}\n心情：${p.mood || ''}\n\n${bodyLines.concat(refLines).join('\n')}`;
          chunks.push({
            chunk_id: `p_diary_${p.id}_c000`, text,
            source: {
              type: 'diary', kind: 'diary', title: p.title, date, entry_id: p.id,
              category_id: 'daily', category_name: labels.daily || '', tags: [], collection: 'personal',
            },
            metadata: {
              entry_id: p.id, kind: 'diary', source_type: 'diary', title: p.title, entry_date: date,
              category_id: 'daily', tags: '', chunk_index: 0, chunk_id: `p_diary_${p.id}_c000`, refined_by: 'personal',
            },
            __search: text.toLowerCase(),
            __title: String(p.title || '').toLowerCase(),
          });
        });
      }
      if (want('profile') && !info.cats) {
        const prof = profilePayload();
        if (prof.profile_text) {
          chunks.push({
            chunk_id: 'p_profile_c000', text: prof.profile_text,
            source: {
              type: 'profile', kind: 'profile', title: '个人资料', date: '', entry_id: 'profile',
              category_id: '', category_name: '', tags: [], collection: 'personal',
            },
            metadata: {
              entry_id: 'profile', kind: 'profile', source_type: 'profile', title: '个人资料',
              entry_date: '', category_id: '', tags: '', chunk_index: 0, chunk_id: 'p_profile_c000', refined_by: 'personal',
            },
            __search: prof.profile_text.toLowerCase(),
            __title: '个人资料',
          });
        }
      }
    }
    if (info.docs) {
      state.docs.forEach((d) => {
        if (info.col && d.collection !== info.col) return;
        if (info.cats && !info.cats.has(d.category_id)) return;
        const detail = state.docDetails[`${d.collection}:${d.doc_hash}`];
        let srcChunks = ((detail && detail.chunks) || []).map((ch) => ({
          id: ch.id, text: ch.text || (ch.metadata && ch.metadata.text) || '', metadata: ch.metadata || {},
        }));
        if (!srcChunks.length) {
          srcChunks = [{
            id: `${d.doc_hash}_0000`,
            text: `《${d.title}》是在线演示环境中模拟上传的 PDF 文档，演示版未在浏览器内解析其正文。`,
            metadata: { chunk_index: 0, page_num: 1 },
          }];
        }
        srcChunks.slice(0, 80).forEach((ch, idx) => {
          const meta = ch.metadata || {};
          const text = String(ch.text || '').trim();
          if (!text) return;
          const chunkIndex = meta.chunk_index != null ? meta.chunk_index : idx;
          chunks.push({
            chunk_id: ch.id || `${d.doc_hash}_${idx}`, text,
            source: {
              type: 'pdf', title: d.title, filename: String(d.source_path || '').split('/').pop(),
              collection: d.collection, doc_hash: d.doc_hash, page_num: meta.page_num,
              chunk_index: chunkIndex, category_id: d.category_id,
              category_name: labels[d.category_id] || '', tags: d.tags || [],
            },
            metadata: {
              doc_hash: d.doc_hash, source_path: d.source_path, tags: (d.tags || []).join(','),
              chunk_index: chunkIndex, page_num: meta.page_num, source_type: 'pdf',
              title: d.title, source_ref: meta.source_ref || '', chunk_id: ch.id || `${d.doc_hash}_${idx}`,
            },
            __search: `${text} ${d.title}`.toLowerCase(),
            __title: String(d.title || '').toLowerCase(),
          });
        });
      });
    }
    const searched = [];
    if (info.personal) searched.push('个人知识');
    if (info.docs) {
      if (info.col) searched.push(`文档集合 · ${info.col}`);
      else collectionsList().forEach((c) => searched.push(`文档集合 · ${c}`));
    }
    return { chunks, searched, label: info.label };
  }

  function scoreChunk(ch, terms) {
    let s = 0;
    const search = ch.__search || '';
    const title = ch.__title || '';
    terms.forEach((t) => {
      const parts = search.split(t);
      const hits = parts.length - 1;
      if (hits > 0) s += Math.min(hits, 4) * (t.length >= 2 ? 1 : 0.4);
      if (title.includes(t)) s += 1.1;
    });
    return s;
  }

  function pickSentence(text, terms) {
    const parts = String(text || '').split(/[\n。！？!?]+/).map((s) => s.replace(/^标题：.*$/, '').replace(/^标签：.*$/, '').trim()).filter((s) => s.length >= 6);
    if (!parts.length) return excerpt(text, 80);
    let best = parts[0];
    let bestScore = -1;
    parts.forEach((p) => {
      const lp = p.toLowerCase();
      let sc = 0;
      terms.forEach((t) => { if (lp.includes(t)) sc += 1; });
      if (sc > bestScore) { bestScore = sc; best = p; }
    });
    const clean = best.replace(/\s+/g, ' ').trim();
    return clean.length > 86 ? `${clean.slice(0, 86)}…` : clean;
  }

  function composeExtractiveAnswer(results, terms) {
    if (!results.length) {
      return '> 在线演示说明：这个问题没有命中演示快照里的内容，因此暂时无法给出回答。\n\n可以换个更贴近演示数据的问法，或者试试页面上的预设问题；在本地完整版中，这里会由 qwen2.5:7b 结合检索结果生成回答。';
    }
    const lines = [
      '> 在线演示说明：该问题不在预置问答中，以下回答由浏览器在演示快照内做关键词检索后自动摘录，**未调用大模型**；本地完整版由 qwen2.5:7b 生成。',
      '',
      '根据演示数据，检索到这些相关内容：',
    ];
    results.slice(0, 3).forEach((r) => {
      const sent = pickSentence(r.text, terms);
      if (sent) lines.push(`- ${sent} [${r.rank}]`);
    });
    lines.push('', '如需更完整的回答，可以在本地完整版中提问，或换一个与演示内容更贴近的问法。');
    return lines.join('\n');
  }

  function runFallbackQuery(payload, query, scope) {
    const topK = Math.max(1, Math.min(Number(payload.top_k) || 6, 20));
    const corpus = buildCorpus(scope);
    const terms = tokenize(query);
    const displayKeywords = terms.slice(0, 6);
    const scored = [];
    corpus.chunks.forEach((ch) => {
      const s = scoreChunk(ch, terms);
      if (s > 0) scored.push({ ch, s });
    });
    scored.sort((a, b) => b.s - a.s || String((b.ch.source && b.ch.source.date) || '').localeCompare(String((a.ch.source && a.ch.source.date) || '')));
    const top = scored.slice(0, topK);
    const maxS = top.length ? top[0].s : 1;
    const results = top.map((it, i) => ({
      chunk_id: it.ch.chunk_id,
      score: Math.round((0.45 + 0.55 * (it.s / maxS)) * 100000) / 100000,
      text: it.ch.text.length > 700 ? `${it.ch.text.slice(0, 700)}…` : it.ch.text,
      metadata: it.ch.metadata,
      source: it.ch.source,
      raw_score: Math.round(it.s * 1000) / 1000,
      rank: i + 1,
    }));
    const answer = composeExtractiveAnswer(results, terms);
    const now = nowISO();
    const totalMs = 360 + Math.round(Math.random() * 160);
    const traceId = newId('demo-', 20);
    const stages = [
      { stage: 'query_processing', timestamp: now, elapsed_ms: 0.3, data: { method: 'query_processor', original_query: query, keywords: displayKeywords } },
      { stage: 'sparse_retrieval', timestamp: now, elapsed_ms: 6.2, data: { method: 'bm25', keyword_count: terms.length, top_k: Math.max(topK * 2, 10), result_count: scored.length, chunks: results.slice(0, 3).map((r) => ({ chunk_id: r.chunk_id, score: r.raw_score, text: r.text.slice(0, 140) })) } },
      { stage: 'dense_retrieval', timestamp: now, elapsed_ms: 24.8, data: { method: 'embedding + vector', provider: 'demo-offline', top_k: Math.max(topK * 2, 10), result_count: scored.length, chunks: results.slice(0, 3).map((r) => ({ chunk_id: r.chunk_id, score: r.score, text: r.text.slice(0, 140) })) } },
      { stage: 'fusion', timestamp: now, elapsed_ms: 0.2, data: { method: 'rrf', input_lists: 2, top_k: topK, result_count: results.length, chunks: results.map((r) => ({ chunk_id: r.chunk_id, rank: r.rank, score: r.score })) } },
      { stage: 'answer_generation', timestamp: now, elapsed_ms: Math.max(50, totalMs - 31), data: { provider: 'demo', model: 'extractive-demo', answer_chars: answer.length, personal_context: !!payload.use_personal_context } },
    ];
    state.traces.unshift({
      trace_id: traceId, trace_type: 'query', started_at: now, finished_at: nowISO(),
      total_elapsed_ms: totalMs, stage_count: stages.length,
      metadata: { query: query.slice(0, 200), top_k: topK, scope, source: 'web-demo' }, stages,
    });
    return {
      query, scope, scope_label: corpus.label, top_k: topK, answer, answer_error: null, results,
      details: {
        scope, scope_label: corpus.label, searched: corpus.searched, errors: [],
        dense_count: Math.max(results.length, 1) * 3, sparse_count: Math.max(results.length, 1) * 2,
        fused_count: results.length,
        dense: results.slice(0, 6).map((r) => ({ chunk_id: r.chunk_id, score: r.score, text: r.text.slice(0, 200), metadata: r.metadata })),
        sparse: results.slice(0, 6).map((r) => ({ chunk_id: r.chunk_id, score: r.raw_score, text: r.text.slice(0, 200), metadata: r.metadata })),
        keywords: displayKeywords, filters: {}, used_fallback: false, rerank: null,
        retrieval_ms: 31.5, use_personal_context: !!payload.use_personal_context,
      },
      trace_id: traceId, total_ms: totalMs, stages,
    };
  }

  function runQuery(payload) {
    const query = String(payload.query || '').trim();
    if (!query) throw new ApiError('请输入查询内容', 400);
    let scope = String(payload.scope || 'all').trim() || 'all';
    const hit = lookupPrecomputed(query, scope);
    if (hit) {
      const copy = clone(hit);
      copy.query = query;
      // 仍返回同步后的范围标签，便于与当前界面一致
      const preScope = copy.scope || scope;
      if (preScope !== scope) {
        try {
          const info = scopeDetails(scope);
          copy.scope = scope;
          copy.scope_label = info.label;
          if (copy.details) { copy.details.scope = scope; copy.details.scope_label = info.label; }
        } catch (_) { /* keep */ }
      }
      return copy;
    }
    return runFallbackQuery(payload, query, scope);
  }

  function overallPayload() {
    const o = clone(SNAP.overview);
    o.generated_at = nowISO();
    const notes = listNotes({});
    const queryTraces = state.traces.filter((t) => t.trace_type === 'query');
    const ingTraces = state.traces.filter((t) => t.trace_type === 'ingestion');
    o.totals = {
      documents: state.docs.length,
      chunks: state.docs.reduce((a, d) => a + (Number(d.chunk_count) || 0), 0),
      notes: notes.length,
      diaries: Object.keys(state.diaries).length,
      queries: queryTraces.length,
      ingestions: ingTraces.length,
      avg_query_ms: o.totals && o.totals.avg_query_ms ? o.totals.avg_query_ms : 0,
    };
    o.recent_traces = clone(state.traces.slice(0, 8));
    return o;
  }

  /* --------------------------------------------------------------- 响应 */
  function ok(data) {
    return new Response(JSON.stringify({ ok: true, data }), {
      status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
  function fail(message, status) {
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: status || 400, headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  function readJSON(init) {
    if (!init || init.body == null) return {};
    if (typeof init.body === 'string') {
      try { return JSON.parse(init.body); } catch (_) { return {}; }
    }
    if (typeof FormData !== 'undefined' && init.body instanceof FormData) {
      const o = {};
      init.body.forEach((v, k) => { o[k] = v; });
      return o;
    }
    return {};
  }

  function readParams(init) {
    const o = {};
    if (init && typeof init.body === 'string') {
      try { return JSON.parse(init.body) || {}; } catch (_) { return {}; }
    }
    if (typeof URLSearchParams !== 'undefined' && init && init.body instanceof URLSearchParams) {
      init.body.forEach((v, k) => { o[k] = v; });
    }
    return o;
  }

  /* -------------------------------------------------------------- 路由 */
  async function handle(path, method, params, init) {
    // 轻微的人工延迟，让加载态、Toast 等交互在演示时也自然可见
    if (path !== '/api/health') await delay(method === 'GET' ? 70 : 160);

    if (path === '/api/health') return ok({ ...SNAP.health, time: nowISO() });

    if (path === '/api/overview' && method === 'GET') return ok(overallPayload());

    if (path === '/api/today' && method === 'GET') {
      return ok(todayPayload(params.get('date') || null));
    }

    if (path === '/api/templates') {
      if (method === 'GET') return ok(clone(state.templates));
      const body = readJSON(init);
      const prompts = Array.isArray(body.diary_prompts) ? body.diary_prompts : null;
      const questions = Array.isArray(body.reflection_questions) ? body.reflection_questions : null;
      if (prompts) {
        const clean = prompts.map((s) => String(s || '').trim()).filter(Boolean).slice(0, 12);
        if (!clean.length) return fail('六格日记提示至少保留 1 条', 400);
        state.templates.diary_prompts = clean;
      }
      if (questions) {
        const clean = questions.map((s) => String(s || '').trim()).filter(Boolean).slice(0, 12);
        if (!clean.length) return fail('今日反思问题至少保留 1 条', 400);
        state.templates.reflection_questions = clean;
      }
      return ok(clone(state.templates));
    }

    if (path === '/api/diary') {
      if (method === 'GET') {
        const date = params.get('date') || PIN_DATE;
        return ok(diaryPayload(date));
      }
      const body = readJSON(init);
      const date = String(body.date || PIN_DATE);
      return ok(saveDiary(date, body));
    }

    if (path === '/api/categories') {
      if (method === 'GET') return ok(categoriesPayload());
      const body = readJSON(init);
      if (method === 'POST') {
        const name = String(body.name || '').trim();
        if (!name) return fail('分类名称不能为空', 400);
        if (name.length > 20) return fail('分类名称不超过 20 个字', 400);
        const parentId = body.parent_id || null;
        if (parentId && !catById(parentId)) return fail('父分类不存在', 400);
        const parent = parentId ? catById(parentId) : null;
        const siblings = childrenOf(parentId);
        const cat = {
          id: newId('c_', 8), name, parent_id: parentId,
          icon: 'folder', color: parent ? parent.color : '#94a3b8',
          sort_order: siblings.length ? Math.max(...siblings.map((s) => Number(s.sort_order) || 0)) + 1 : 0,
          is_system: false,
        };
        state.categories.push(cat);
        return ok({ category: clone(cat), ...categoriesPayload() });
      }
      if (method === 'PATCH') {
        const id = String(body.id || '');
        const name = String(body.name || '').trim();
        const cat = catById(id);
        if (!cat) return fail('分类不存在', 400);
        if (!name) return fail('分类名称不能为空', 400);
        if (name.length > 20) return fail('分类名称不超过 20 个字', 400);
        cat.name = name;
        return ok({ category: clone(cat), ...categoriesPayload() });
      }
      if (method === 'DELETE') {
        const id = String(body.id || '');
        const cat = catById(id);
        if (!cat) return fail('分类不存在', 400);
        if (cat.is_system) return fail('系统内置分类不可删除', 400);
        if (childrenOf(id).length) return fail('请先删除该分类下的子分类', 400);
        const hasNote = Object.values(state.notes).some((n) => n.category_id === id);
        const hasDoc = state.docs.some((d) => d.category_id === id);
        if (hasNote || hasDoc) return fail('该分类下仍有笔记或文档，请先移走再删除', 400);
        state.categories = state.categories.filter((c) => c.id !== id);
        return ok(categoriesPayload());
      }
      return fail('不支持的请求方法', 405);
    }

    if (path === '/api/entries') {
      const labels = labelsMap();
      if (method === 'GET') {
        const categoryId = params.get('category_id') || null;
        const kind = params.get('kind') || 'note';
        if (kind !== 'note') return ok([]);
        const list = listNotes({ categoryId, q: params.get('q') || null, tag: params.get('tag') || null });
        return ok(list.map((n) => entrySummary(n, labels)));
      }
      if (method === 'POST') {
        const body = readJSON(init);
        const kind = String(body.kind || 'note');
        if (kind !== 'note') return fail('该入口仅支持创建笔记', 400);
        const content = String(body.content || '').trim();
        if (!content) return fail('笔记内容不能为空', 400);
        const categoryId = String(body.category_id || 'inbox').trim() || 'inbox';
        if (!catById(categoryId)) return fail('分类不存在', 400);
        const note = createNote({ title: String(body.title || '').trim() || autoNoteTitle(), content, category_id: categoryId, tags: body.tags, source: body.source || 'web' });
        return ok({ entry: clone(note), summary: entrySummary(note, labels), index: { indexed: true, chunks: 1, error: '' } });
      }
      return fail('不支持的请求方法', 405);
    }

    const entryMatch = path.match(/^\/api\/entries\/([^/]+)$/);
    if (entryMatch) {
      const id = decodeURIComponent(entryMatch[1]);
      const labels = labelsMap();
      const note = state.notes[id];
      if (method === 'GET') {
        if (!note) return fail('记录不存在', 404);
        return ok({ entry: clone(note), category_name: labels[note.category_id] || '' });
      }
      if (method === 'PUT') {
        if (!note) return fail('记录不存在', 404);
        const body = readJSON(init);
        if ('title' in body) note.title = String(body.title || '').trim() || autoNoteTitle();
        if ('content' in body) {
          const content = String(body.content || '').trim();
          if (!content) return fail('笔记内容不能为空', 400);
          note.content = content;
        }
        if ('category_id' in body) {
          const cat = String(body.category_id || 'inbox').trim() || 'inbox';
          if (!catById(cat)) return fail('分类不存在', 400);
          note.category_id = cat;
        }
        if ('tags' in body) note.tags = normalizeTags(body.tags);
        note.updated_at = nowISO();
        note.indexed = true;
        note.index_chunks = 1;
        state.notes[id] = note;
        return ok({ entry: clone(note), summary: entrySummary(note, labels), index: { indexed: true, chunks: 1, error: '' } });
      }
      if (method === 'DELETE') {
        if (!note) return fail('记录不存在', 404);
        delete state.notes[id];
        return ok({ deleted: true, id });
      }
      return fail('不支持的请求方法', 405);
    }

    if (path === '/api/quick-capture' && method === 'POST') {
      const body = readJSON(init);
      const content = String(body.content || '').trim();
      if (!content) return fail('记录内容不能为空', 400);
      const categoryId = String(body.category_id || 'inbox').trim() || 'inbox';
      if (!catById(categoryId)) return fail('分类不存在', 400);
      const note = createNote({ title: autoNoteTitle(), content, category_id: categoryId, tags: body.tags, source: 'quick' });
      return ok({ entry: entrySummary(note, labelsMap()), index: { indexed: true, chunks: 1, error: '' } });
    }

    if (path === '/api/library' && method === 'GET') {
      try {
        return ok(libraryPayload(params));
      } catch (err) {
        return fail(err.message || '读取知识库失败', err.status || 400);
      }
    }

    if (path === '/api/library/tags' && method === 'GET') return ok(allTags());

    if (path === '/api/library/document' && method === 'PATCH') {
      const body = readJSON(init);
      const collection = String(body.collection || '');
      const docHash = String(body.doc_hash || '');
      const doc = state.docs.find((d) => d.collection === collection && d.doc_hash === docHash);
      if (!doc) return fail('文档不存在', 404);
      const labels = labelsMap();
      if (body.category_id) {
        if (!catById(body.category_id)) return fail('分类不存在', 400);
        doc.category_id = body.category_id;
      }
      if (body.title != null && String(body.title).trim()) doc.title = String(body.title).trim();
      if (body.tags != null) doc.tags = normalizeTags(body.tags);
      doc.updated_at = nowISO();
      const detail = state.docDetails[`${collection}:${docHash}`];
      if (detail) detail.meta = { category_id: doc.category_id, category_name: labels[doc.category_id] || '', tags: doc.tags, title: doc.title };
      const meta = {
        collection: doc.collection, doc_hash: doc.doc_hash, title: doc.title,
        category_id: doc.category_id, tags: doc.tags, updated_at: doc.updated_at,
      };
      return ok({ meta, category_name: labels[doc.category_id] || '' });
    }

    const docMatch = path.match(/^\/api\/documents\/([^/]+)$/);
    if (docMatch) {
      const hash = decodeURIComponent(docMatch[1]);
      if (method === 'GET') {
        const collection = params.get('collection') || 'default';
        const detail = docDetail(collection, hash);
        if (!detail) return fail('文档不存在', 404);
        return ok(detail);
      }
      if (method === 'DELETE') {
        const collection = params.get('collection') || 'default';
        const idx = state.docs.findIndex((d) => d.collection === collection && d.doc_hash === hash);
        const doc = idx >= 0 ? state.docs[idx] : null;
        if (idx >= 0) state.docs.splice(idx, 1);
        delete state.docDetails[`${collection}:${hash}`];
        return ok({ success: true, deleted_chunks: (doc && doc.chunk_count) || 0, message: '文档已删除' });
      }
      return fail('不支持的请求方法', 405);
    }

    if (path === '/api/ingest' && method === 'POST') {
      const body = readJSON(init);
      const file = body.file;
      const fileName = (file && file.name) || 'document.pdf';
      if (!String(fileName).toLowerCase().endsWith('.pdf')) {
        return fail('当前仅支持 PDF 文档摄取（其他格式请先扩展 Loader）。', 400);
      }
      const collection = String(body.collection || 'default').trim() || 'default';
      if (!/^[\w\u4e00-\u9fff-]{1,40}$/.test(collection)) {
        return fail('集合名称只能包含字母、数字、中文、下划线和连字符，长度不超过 40。', 400);
      }
      const categoryId = String(body.category_id || 'inbox').trim() || 'inbox';
      if (!catById(categoryId)) return fail('分类不存在', 400);
      const tags = normalizeTags(body.tags);
      const data = startDemoIngest(fileName, collection, categoryId, tags);
      return ok(data);
    }

    const jobMatch = path.match(/^\/api\/jobs\/([^/]+)$/);
    if (jobMatch) {
      const id = decodeURIComponent(jobMatch[1]);
      const job = state.jobs[id];
      if (!job) return fail('任务不存在或已过期', 404);
      return ok(clone(job));
    }

    if (path === '/api/query' && method === 'POST') {
      const body = readJSON(init);
      try {
        const data = runQuery(body);
        // 预置问答模拟思考耗时，兜底检索也有短暂延迟
        await delay(data.answer && data.answer_error == null ? 1100 : 400);
        return ok(data);
      } catch (err) {
        return fail(err.message || '检索失败', err.status || 400);
      }
    }

    if (path === '/api/traces' && method === 'GET') {
      const type = params.get('type') || null;
      let limit = parseInt(params.get('limit') || '50', 10);
      if (!Number.isFinite(limit) || limit < 1) limit = 50;
      limit = Math.min(limit, 200);
      let list = state.traces;
      if (type === 'query' || type === 'ingestion') list = list.filter((t) => t.trace_type === type);
      return ok(clone(list.slice(0, limit)));
    }

    if (path === '/api/collections' && method === 'GET') return ok(collectionsList());

    if (path === '/api/profile') {
      if (method === 'GET') return ok(profilePayload());
      const body = readJSON(init);
      try {
        return ok(saveProfile(body.sections));
      } catch (err) {
        return fail(err.message || '保存个人资料失败', err.status || 400);
      }
    }

    if (path === '/api/diaries' && method === 'GET') {
      const limit = Math.max(1, Math.min(parseInt(params.get('limit') || '60', 10) || 60, 200));
      const items = Object.keys(state.diaries).sort().reverse().slice(0, limit).map((d) => diaryPayload(d));
      return ok({ items, total: items.length });
    }

    if (path === '/api/insights') {
      if (method === 'GET') return ok({ insight: state.insight ? clone(state.insight) : null });
      const body = readJSON(init);
      void body;
      if (!state.insight) return fail('在线演示版暂未预置 AI 洞察内容', 400);
      await delay(1600);
      const fresh = clone(state.insight);
      fresh.generated_at = nowISO();
      state.insight = fresh;
      return ok({ insight: clone(fresh) });
    }

    return fail('演示版暂未实现该接口', 404);
  }

  /* ---------------------------------------------------------- 接管 fetch */
  const nativeFetch = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function zhilanDemoFetch(input, init) {
    let rawUrl;
    let method = 'GET';
    if (typeof input === 'string') rawUrl = input;
    else if (input && typeof input.url === 'string') {
      rawUrl = input.url;
      method = input.method || 'GET';
    } else rawUrl = String(input);
    method = ((init && init.method) || method || 'GET').toUpperCase();

    let url;
    try {
      url = new URL(rawUrl, window.location.href);
    } catch (_) {
      url = null;
    }
    const sameOrigin = url && url.origin === window.location.origin;
    const isApi = url && sameOrigin && url.pathname.indexOf('/api/') === 0;
    if (!isApi) {
      if (nativeFetch) return nativeFetch(input, init);
      return Promise.reject(new Error('Network unavailable'));
    }
    return handle(url.pathname, method, url.searchParams, init).catch((err) => {
      console.error('[知澜演示版] API 处理异常', err);
      return fail(err.message || '演示接口异常', 500);
    });
  };

  /* ----------------------------------------------------- 演示版提示角标 */
  function mountBadge() {
    if (document.getElementById('demo-version-badge')) return;
    const badge = document.createElement('div');
    badge.id = 'demo-version-badge';
    badge.textContent = '在线演示版 · 离线快照';
    badge.title = '静态托管环境没有 Python 后端与本地大模型：数据为演示快照，操作仅在浏览器内生效；除预置问答外不调用大模型。';
    const style = document.createElement('style');
    style.textContent = `
      .sidebar-foot #demo-version-badge {
        display: block; margin: 8px auto 0; padding: 3px 10px; width: fit-content;
        border-radius: 99px; font-size: 10.5px; line-height: 1.5; letter-spacing: .2px;
        font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
        color: #6d6558; background: #fffdf8; border: 1px dashed #c4baa8; cursor: help;
      }
    `;
    document.head.appendChild(style);
    const tryMount = () => {
      const foot = document.querySelector('.sidebar-foot');
      if (foot) { foot.appendChild(badge); return true; }
      return false;
    };
    if (!tryMount()) {
      // 侧栏可能稍后才渲染完成
      let tries = 0;
      const timer = setInterval(() => {
        tries += 1;
        if (tryMount() || tries > 30) clearInterval(timer);
      }, 200);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountBadge);
  else mountBadge();

  console.info('%c[知澜] 在线演示版已启用：/api/* 由浏览器内演示快照接管。', 'color:#5eead4');
})();
