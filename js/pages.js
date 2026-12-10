/**
 * 페이지 내용 그리기 (데이터: publications.js · news.js)
 *   [data-stat="all|journal|conf|domestic|cites"]  숫자
 *   #homeWorks[data-titles]   홈 대표 실적        #homeNews · #homeNotices   홈 소식
 *   #pressList                관련기사 목록       #noticeList                공지사항 목록
 *   #pubApp                   실적 페이지 (연도 차트 · 분류 · 검색 · 정렬)
 */
(function () {
  const PUBS = /** @type {any[]} */ (window.PUBS || []);
  const NEWS = /** @type {any[]} */ (window.NEWS || []);
  const NOTICES = /** @type {any[]} */ (window.NOTICES || []).filter((n) => !n.hidden);
  const ME = 'Chongkwon Kim';
  const KIND = { journal: '국제학술지', conf: '국제학술대회', domestic: '국내' };
  const TAG = { hire: ['채용', 'tag-hire'], recruit: ['모집', 'tag-recruit'] };
  const TODAY = new Date().toISOString().slice(0, 10);

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const num = (n) => n.toLocaleString('en-US');
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9가-힣]+/g, ' ').trim();
  const ext = 'target="_blank" rel="noopener noreferrer"';
  const arrow = '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="8 7 17 7 17 16"></polyline></svg>';
  const dot = (d) => d.replace(/-/g, '.');
  const authors = (a) => a.map((n) => (n === ME ? `<b>${esc(n)}</b>` : esc(n))).join(', ');

  /* 숫자 --------------------------------------------------------------- */
  const stats = {
    all: PUBS.length,
    journal: PUBS.filter((p) => p.k === 'journal').length,
    conf: PUBS.filter((p) => p.k === 'conf').length,
    domestic: PUBS.filter((p) => p.k === 'domestic').length,
    cites: PUBS.reduce((s, p) => s + (p.c || 0), 0),
  };
  document.querySelectorAll('[data-stat]').forEach((el) => {
    const v = stats[/** @type {HTMLElement} */ (el).dataset.stat];
    if (v !== undefined) el.textContent = num(v);
  });

  /* 관련기사 항목 ------------------------------------------------------- */
  const pressItem = (n) => {
    const [y, m, d] = n.date.split('-');
    return `<li><a class="press-item" href="${esc(n.url)}" ${ext}>
        <span class="p-date"><b>${m}.${d}</b>${y}</span>
        <div><span class="p-src">${esc(n.src)}</span><strong class="p-title">${esc(n.title)}</strong></div>
        ${arrow}
      </a></li>`;
  };

  /* 공지 항목 ----------------------------------------------------------- */
  const noticeItem = (n, no) => {
    const [label, cls] = TAG[n.tag] || ['공지', 'tag-hire'];
    let state = '';
    if (n.until) state = n.until < TODAY ? '<span class="tag tag-closed">마감</span>' : '<span class="tag tag-open">접수중</span>';
    return `<li><a class="notice-item" href="${esc(n.url)}" ${ext}>
        ${no ? `<span class="n-no">${no}</span>` : ''}
        <span class="n-meta"><span class="tag ${cls}">${label}</span>${state}<span>${esc(n.src)}</span></span>
        <strong class="n-title">${esc(n.title)}</strong>
        <span class="n-date">${dot(n.date)}</span>
      </a></li>`;
  };

  /* 홈 ----------------------------------------------------------------- */
  const homeNews = $('#homeNews');
  if (homeNews) homeNews.innerHTML = NEWS.slice(0, 4).map(pressItem).join('');
  const homeNotices = $('#homeNotices');
  if (homeNotices) homeNotices.innerHTML = NOTICES.slice(0, 5).map((n) => noticeItem(n)).join('');

  const homeWorks = $('#homeWorks');
  if (homeWorks) {
    const keys = (homeWorks.dataset.titles || '').split('|').map(norm).filter(Boolean);
    homeWorks.innerHTML = keys
      .map((k) => PUBS.find((p) => norm(p.t).startsWith(k)))
      .filter(Boolean)
      .map((p) => {
        const inner = `<span><span class="w-title">${esc(p.t)}</span><span class="w-venue"><b>${esc(p.v)}</b> · ${KIND[p.k]}</span></span>
          <span class="w-side"><b>${p.y}</b>${p.c ? `${num(p.c)} cites` : ''}</span>`;
        return p.d ? `<li><a href="https://doi.org/${esc(p.d)}" ${ext}>${inner}</a></li>` : `<li><div class="w-in">${inner}</div></li>`;
      })
      .join('');
  }

  /* 프로젝트 (홈 · 프로젝트 페이지) ------------------------------------- */
  if (window.PROJECTS) {
    const yr = TODAY.slice(0, 4);
    const isDone = (p) => !!p.to && p.to.slice(0, 4) < yr;
    const list = window.PROJECTS.slice().sort((a, b) => b.from.localeCompare(a.from));
    const item = (p, done) => `<li class="proj-item">
        <span class="pj-period">${esc(p.from)}<i aria-hidden="true">—</i>${p.to ? esc(p.to) : '현재'}</span>
        <div><strong class="pj-title">${esc(p.t)}</strong>${p.d ? `<span class="pj-desc">${esc(p.d)}</span>` : ''}</div>
        <span class="pj-side"><span class="tag ${done ? 'tag-closed' : 'tag-open'}">${done ? '완료' : '수행중'}</span><span class="pj-role">${esc(p.role)}</span>${p.amt ? `<span class="pj-amt">${esc(p.amt)}</span>` : ''}</span>
      </li>`;
    const now = list.filter((p) => !isDone(p));
    const done = list.filter(isDone);

    const homeProj = $('#homeProjects');
    if (homeProj) homeProj.innerHTML = now.map((p) => item(p, false)).join('');

    const projNow = $('#projNow');
    if (projNow) {
      projNow.innerHTML = now.map((p) => item(p, false)).join('');
      const pd = $('#projDone');
      if (pd) pd.innerHTML = done.map((p) => item(p, true)).join('');
      const pg = $('#projDoneGroup');
      if (pg) pg.hidden = done.length === 0;
      const lead = list.filter((p) => p.role === '연구책임자').length;
      const c = $('#projCount');
      if (c) c.innerHTML = done.length ? `전체 <b>${list.length}</b>건 · 수행중 <b>${now.length}</b> · 완료 <b>${done.length}</b> · 연구책임자 <b>${lead}</b>` : `수행 중 <b>${now.length}</b>건`;
    }
  }

  /* 관련기사 페이지 ----------------------------------------------------- */
  const pressList = $('#pressList');
  if (pressList) {
    pressList.innerHTML = NEWS.map(pressItem).join('');
    const c = $('#pressCount');
    if (c) c.innerHTML = `전체 <b>${NEWS.length}</b>건`;
  }

  /* 공지사항 페이지 (분류 필터) ----------------------------------------- */
  const noticeList = $('#noticeList');
  if (noticeList) {
    const chips = document.querySelectorAll('#noticeChips button');
    const counts = { all: NOTICES.length, hire: 0, recruit: 0 };
    NOTICES.forEach((n) => (counts[n.tag] = (counts[n.tag] || 0) + 1));
    chips.forEach((b) => {
      const em = b.querySelector('em');
      const n = counts[/** @type {HTMLElement} */ (b).dataset.tag] || 0;
      if (em) em.textContent = String(n);
      /** @type {HTMLElement} */ (b).hidden = n === 0;
    });
    const render = (tag) => {
      const rows = NOTICES.filter((n) => tag === 'all' || n.tag === tag);
      noticeList.innerHTML = rows.length
        ? rows.map((n, i) => noticeItem(n, String(rows.length - i))).join('')
        : '<li class="empty">등록된 공지사항이 없습니다.</li>';
      chips.forEach((b) => b.setAttribute('aria-pressed', String(/** @type {HTMLElement} */ (b).dataset.tag === tag)));
      const c = $('#noticeCount');
      if (c) c.innerHTML = `<b>${rows.length}</b>건`;
    };
    chips.forEach((b) => b.addEventListener('click', () => render(/** @type {HTMLElement} */ (b).dataset.tag)));
    render('all');
  }

  /* 실적 페이지 -------------------------------------------------------- */
  const app = $('#pubApp');
  if (!app) return;
  const list = $('.presults', app);
  const status = $('.pstatus', app);
  const input = /** @type {HTMLInputElement} */ ($('input[type="search"]', app));
  const sortSel = /** @type {HTMLSelectElement} */ ($('select', app));
  const chips = app.querySelectorAll('.chips button');
  const chart = $('#yearChart');

  const qs = new URLSearchParams(location.search);
  const state = {
    kind: KIND[qs.get('type')] ? qs.get('type') : 'all',
    q: qs.get('q') || '',
    sort: qs.get('sort') === 'cites' ? 'cites' : 'year',
    year: Number(qs.get('year')) || 0,
  };
  input.value = state.q;
  sortSel.value = state.sort;
  chips.forEach((b) => {
    const em = b.querySelector('em');
    if (em) em.textContent = num(stats[/** @type {HTMLElement} */ (b).dataset.kind]);
  });

  /* 연도별 논문 수 차트 (단일 계열 · 막대 클릭 = 연도 필터) */
  const years = PUBS.map((p) => p.y);
  const y0 = Math.min(...years);
  const y1 = Math.max(...years);
  const bars = [];
  const drawChart = () => {
    if (!chart) return;
    const byYear = new Map();
    PUBS.filter((p) => state.kind === 'all' || p.k === state.kind).forEach((p) => byYear.set(p.y, (byYear.get(p.y) || 0) + 1));
    const max = Math.max(1, ...byYear.values());
    const top = Math.max(4, Math.ceil(max / 4) * 4);
    const ticks = [0, top / 2, top];
    let peakY = y0;
    byYear.forEach((v, y) => v > (byYear.get(peakY) || 0) && (peakY = y));
    const span = y1 - y0 + 1;
    const pos = (y) => ((y - y0 + 0.5) / span) * 100;

    const cells = [];
    for (let y = y0; y <= y1; y++) {
      const v = byYear.get(y) || 0;
      const kindTxt = state.kind === 'all' ? '논문' : KIND[state.kind];
      cells.push(
        `<button type="button" data-y="${y}" data-v="${v}" ${v ? '' : 'disabled'} class="${y === state.year ? 'sel' : ''}"
          aria-label="${y}년 ${kindTxt} ${v}편${v ? ', 눌러서 이 연도만 보기' : ''}" aria-pressed="${y === state.year}">
          <i style="height:${(v / top) * 100}%"></i></button>`
      );
    }
    const xTicks = [];
    for (let y = Math.ceil(y0 / 5) * 5; y <= y1; y += 5) xTicks.push(`<span style="left:${pos(y)}%">${y}</span>`);

    chart.classList.toggle('has-sel', !!state.year);
    chart.innerHTML = `
      <div class="chart-plot">
        <div class="chart-grid">${ticks.map((t) => `<div class="${t ? '' : 'base'}" style="bottom:${(t / top) * 100}%"><span>${t}</span></div>`).join('')}</div>
        <div class="chart-bars">${cells.join('')}</div>
        <span class="chart-peak" style="left:${pos(peakY)}%;top:${100 - ((byYear.get(peakY) || 0) / top) * 100}%">${peakY} · ${byYear.get(peakY) || 0}편</span>
        <div class="chart-tip" role="presentation"></div>
      </div>
      <div class="chart-x" aria-hidden="true">${xTicks.join('')}</div>`;

    const tip = $('.chart-tip', chart);
    const plot = $('.chart-plot', chart);
    chart.querySelectorAll('.chart-bars button').forEach((b) => {
      const el = /** @type {HTMLElement} */ (b);
      const show = () => {
        const r = el.getBoundingClientRect();
        const pr = plot.getBoundingClientRect();
        const bar = el.querySelector('i').getBoundingClientRect();
        tip.innerHTML = `<b>${el.dataset.y}</b>${el.dataset.v}편`;
        tip.style.left = `${r.left - pr.left + r.width / 2}px`;
        tip.style.top = `${bar.top - pr.top}px`;
        tip.classList.add('show');
      };
      const hide = () => tip.classList.remove('show');
      el.addEventListener('mouseenter', show);
      el.addEventListener('focus', show);
      el.addEventListener('mouseleave', hide);
      el.addEventListener('blur', hide);
      el.addEventListener('click', () => {
        const y = Number(el.dataset.y);
        state.year = state.year === y ? 0 : y;
        update();
      });
    });
  };

  const hl = (html, q) => {
    if (!q) return html;
    const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return html.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => tag || text.replace(re, '<mark>$1</mark>'));
  };
  const item = (p, q) => {
    const t = hl(esc(p.t), q);
    return `<li>
        <div class="pmeta"><span class="k k-${p.k}">${KIND[p.k]}</span>${state.sort === 'cites' || state.year ? `<span>${p.y}</span>` : ''}${p.c ? `<span>Cited by ${num(p.c)}</span>` : ''}</div>
        ${p.d ? `<a class="ptitle" href="https://doi.org/${esc(p.d)}" ${ext}>${t}<span class="ext">↗</span></a>` : `<span class="ptitle">${t}</span>`}
        <p class="pau">${hl(authors(p.a), q)}</p>
        <p class="pvenue">${hl(esc(p.v || ''), q)}</p>
      </li>`;
  };

  const renderList = () => {
    const q = state.q.trim();
    const lq = q.toLowerCase();
    let rows = PUBS.filter((p) => (state.kind === 'all' || p.k === state.kind) && (!state.year || p.y === state.year));
    if (lq) rows = rows.filter((p) => `${p.t} ${p.v} ${p.a.join(' ')} ${p.y}`.toLowerCase().includes(lq));

    chips.forEach((b) => b.setAttribute('aria-pressed', String(/** @type {HTMLElement} */ (b).dataset.kind === state.kind)));
    const parts = [`${state.kind === 'all' ? '전체' : KIND[state.kind]} <b>${rows.length}</b>편`];
    if (q) parts.push(`“${esc(q)}” 검색`);
    parts.push(state.sort === 'cites' ? '피인용순' : '최신순');
    status.innerHTML = `<span>${parts.join(' · ')}</span>${state.year ? `<button type="button" data-clear-year>${state.year}년만 보는 중 ✕</button>` : ''}`;
    const clr = $('[data-clear-year]', status);
    if (clr) clr.addEventListener('click', () => ((state.year = 0), update()));

    if (!rows.length) {
      list.innerHTML = '<p class="empty">조건에 맞는 논문이 없습니다. 검색어나 분류를 바꿔 보세요.</p>';
      return;
    }
    if (state.sort === 'cites') {
      rows = rows.slice().sort((a, b) => b.c - a.c || b.y - a.y);
      list.innerHTML = `<ol class="pubs">${rows.map((p) => item(p, q)).join('')}</ol>`;
      return;
    }
    const g = new Map();
    rows.forEach((p) => (g.has(p.y) ? g.get(p.y).push(p) : g.set(p.y, [p])));
    list.innerHTML = [...g.entries()]
      .sort((a, b) => b[0] - a[0])
      .map(([y, ps]) => `<section class="ygroup" aria-label="${y}년"><div class="ylabel"><b>${y}</b><span>${ps.length} papers</span></div><ol class="pubs">${ps.map((p) => item(p, q)).join('')}</ol></section>`)
      .join('');
  };

  const sync = () => {
    const u = new URLSearchParams();
    if (state.kind !== 'all') u.set('type', state.kind);
    if (state.year) u.set('year', String(state.year));
    if (state.q) u.set('q', state.q);
    if (state.sort !== 'year') u.set('sort', state.sort);
    const s = u.toString();
    history.replaceState(null, '', s ? `?${s}` : location.pathname);
  };
  const update = () => {
    drawChart();
    renderList();
    sync();
  };

  chips.forEach((b) =>
    b.addEventListener('click', () => {
      state.kind = /** @type {HTMLElement} */ (b).dataset.kind;
      update();
    })
  );
  let t = 0;
  input.addEventListener('input', () => {
    clearTimeout(t);
    t = setTimeout(() => ((state.q = input.value), renderList(), sync()), 120);
  });
  sortSel.addEventListener('change', () => ((state.sort = sortSel.value), renderList(), sync()));
  update();
})();
