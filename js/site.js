/**
 * 김종권 교수 홈페이지 - 공통 레이아웃 (헤더 · 모바일 메뉴 · 서브 상단 · 푸터) + 화면 동작
 *
 * 각 페이지에는 아래 자리만 둔다. (fetch 를 쓰지 않아 file:// 로도 동작)
 *   <div id="site-head"></div>      헤더
 *   <div id="site-phead"></div>     서브 페이지 상단 — <body data-desc="..."> 로 설명 지정
 *   <div id="site-foot"></div>      푸터
 * 메뉴를 바꾸려면 MENU 만 고치면 모든 페이지에 반영된다.
 * ※ 개인 연락처(전화·이메일)는 싣지 않는다.
 */
(function () {
  const MENU = [
    { href: 'about.html', label: '소개', en: 'About' },
    { href: 'cv.html', label: '이력', en: 'Curriculum Vitae' },
    { href: 'publications.html', label: '실적', en: 'Publications' },
    { href: 'projects.html', label: '프로젝트', en: 'Projects' },
    { href: 'collaboration.html', label: '연구협업', en: 'Collaboration' },
    { href: 'press.html', label: '관련기사', en: 'In the News' },
    { href: 'notice.html', label: '공지사항', en: 'Notices' },
  ];
  const AFFIL = [
    { label: '에너지AI연구소', url: 'https://ai.kentech.ac.kr/' },
    { label: '에너지AX대학원', url: 'https://ax.kentech.ac.kr' },
    { label: '전남광주지능화혁신연구센터', url: 'https://jnax.kentech.ac.kr' },
    { label: '한국에너지공과대학교', url: 'https://www.kentech.ac.kr' },
  ];
  const ADDRESS = '(58330) 전라남도 나주시 켄텍길 21 한국에너지공과대학교(KENTECH)';

  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const cur = MENU.find((m) => m.href === file);
  const ext = 'target="_blank" rel="noopener noreferrer"';
  const extIcon = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="8 7 17 7 17 16"></polyline></svg>';
  const mount = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.outerHTML = html;
  };
  const curAttr = (m) => (m === cur ? ' aria-current="page"' : '');

  /* Header ------------------------------------------------------------ */
  mount(
    'site-head',
    `<a class="skip" href="#main">본문 바로가기</a>
  <header class="head" id="head">
    <div class="wrap head-in">
      <a class="brand" href="index.html" aria-label="김종권 교수 홈페이지 처음으로">
        <img src="assets/images/kentech_logo.png" alt="KENTECH 한국에너지공과대학교" width="659" height="158">
      </a>
      <nav class="nav" aria-label="주 메뉴"><ul>${MENU.map((m) => `<li><a href="${m.href}"${curAttr(m)}>${m.label}</a></li>`).join('')}</ul></nav>
      <a class="head-ext" href="https://www.kentech.ac.kr" ${ext}>KENTECH ${extIcon}</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="sheet">MENU <span class="bars" aria-hidden="true"><i></i><i></i><i></i></span></button>
    </div>
    <div class="sheet" id="sheet">
      <div class="wrap">
        <ol>${MENU.map((m) => `<li><a href="${m.href}"${curAttr(m)}>${m.label}<span class="en">${m.en}</span></a></li>`).join('')}</ol>
        <div class="sheet-ext">${AFFIL.slice(0, 3).map((a) => `<a class="btn btn-line btn-sm" href="${a.url}" ${ext}>${a.label} ${extIcon}</a>`).join('')}</div>
      </div>
    </div>
  </header>`
  );

  /* Sub page head ------------------------------------------------------ */
  if (cur) {
    document.title = `${cur.label} · ${cur.en} | 김종권 교수 · Chongkwon Kim`;
    const desc = document.body.dataset.desc;
    mount(
      'site-phead',
      `<section class="phead" aria-labelledby="ptitle">
    <div class="wrap phead-in">
      <div>
        <ol class="crumbs" aria-label="현재 위치"><li><a href="index.html">HOME</a></li><li><span aria-current="page">${cur.en.toUpperCase()}</span></li></ol>
        <h1 id="ptitle">${cur.label}<span class="en">${cur.en}</span></h1>
        ${desc ? `<p>${desc}</p>` : ''}
      </div>
      <span class="kbars" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
  </section>`
    );
  }

  /* Footer ------------------------------------------------------------- */
  mount(
    'site-foot',
    `<footer class="foot">
    <div class="wrap">
      <div class="foot-top">
        <div>
          <p class="foot-name">김종권<span class="en">Chongkwon Kim</span></p>
          <p class="foot-addr">한국에너지공과대학교 에너지공학부 석좌교수<br>서울대학교 컴퓨터공학부 명예교수<br>${ADDRESS}</p>
        </div>
        <nav aria-label="사이트맵"><h2>SITEMAP</h2>${MENU.map((m) => `<a href="${m.href}">${m.label}<span class="en">${m.en}</span></a>`).join('')}</nav>
        <div class="aff"><h2>AFFILIATIONS</h2>${AFFIL.map((a) => `<a href="${a.url}" ${ext}>${a.label} ${extIcon}</a>`).join('')}</div>
      </div>
      <div class="foot-bars" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="foot-bot"><span>© 2026 Chongkwon Kim · KENTECH. All rights reserved.</span><span>Publication data: OpenAlex · DBLP · IEEE Xplore</span></div>
    </div>
  </footer>
  <button class="to-top" type="button" id="toTop" aria-label="맨 위로"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg></button>`
  );

  /* Behaviour ---------------------------------------------------------- */
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const head = document.getElementById('head');
  const toTop = document.getElementById('toTop');
  const onScroll = () => {
    const y = window.scrollY;
    if (head) head.classList.toggle('scrolled', y > 8);
    if (toTop) toTop.classList.toggle('show', y > 700);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }));

  const toggle = document.querySelector('.menu-toggle');
  const sheet = document.getElementById('sheet');
  if (toggle && sheet) {
    const set = (on) => {
      sheet.classList.toggle('open', on);
      toggle.setAttribute('aria-expanded', String(on));
    };
    toggle.addEventListener('click', () => set(!sheet.classList.contains('open')));
    document.addEventListener('keydown', (e) => e.key === 'Escape' && set(false));
  }

  // 인쇄 버튼
  document.querySelectorAll('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));

  // 목차: 현재 보고 있는 구역 표시
  const tocLinks = document.querySelectorAll('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const map = new Map();
    tocLinks.forEach((a) => {
      const t = document.getElementById(a.getAttribute('href').slice(1));
      if (t) map.set(t, a);
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          tocLinks.forEach((a) => a.classList.remove('on'));
          map.get(en.target).classList.add('on');
        }),
      { rootMargin: '-30% 0px -60% 0px' }
    );
    map.forEach((_, t) => io.observe(t));
  }

  // 스크롤하면 나타나기 (.rv) — 다른 스크립트가 만든 요소까지 포함하도록 로드 후 실행
  window.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.rv');
    if (REDUCED || !('IntersectionObserver' in window)) return items.forEach((el) => el.classList.add('in'));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add('in');
          io.unobserve(en.target);
        }),
      { rootMargin: '0px 0px -6% 0px' }
    );
    items.forEach((el) => io.observe(el));
  });
})();
