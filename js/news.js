/**
 * 관련기사 · 공지사항 데이터
 * 새 항목은 각 목록 맨 위에 같은 형식으로 추가한다. (홈 · 목록 페이지에 자동 반영)
 *
 * NEWS    : date 게재일 · src 매체 · title 제목 · url 기사 원문
 * NOTICES : date 등록일 · tag 'hire'(채용) | 'recruit'(모집) · src 게시처 · title 제목 · url 원문
 *           hidden: true 를 붙이면 화면에 표시하지 않음 (지우지 않고 숨김)
 *           until 마감일(선택, 'YYYY-MM-DD') — 지나면 자동으로 '마감' 표시
 */
window.NEWS = [
  { date: '2026-09-30', src: '서울경제', title: '켄텍, 에너지 AI 인재 250명 키운다 — 과기정통부 인공지능혁신대학원 선정', url: 'https://m.sedaily.com/article/20096375' },
  { date: '2024-12-18', src: '전자신문', title: '전남도·켄텍 ‘미래 에너지 산업 혁신 포럼’ 특별강연 「에너지AI 기술의 현주소와 발전방향」', url: 'https://m.etnews.com/20241218000030' },
  { date: '2024-02-16', src: '에너지경제', title: '에너지시설 안전포럼 패널토론 좌장 (에너지AI연구소장)', url: 'https://www.ekn.kr/web/view.php?key=20240216026249231' },
  { date: '2022-03-24', src: '전자신문', title: '[시론] 한국에너지공대가 임용한 석학 소개 (윤의준 총장 기고)', url: 'https://www.etnews.com/20220324000191' },
  { date: '2013-11-18', src: '전자신문', title: '제29대 한국정보과학회 회장 선출', url: 'https://www.etnews.com/201311180896' },
];

const KENTECH_BOARD = 'https://www.kentech.ac.kr/detail.do?menuurl=jqT3e4f8LlSqyw5r7LOGhQ%3D%3D&board_seq=';
window.NOTICES = [
  { date: '2026-12-04', tag: 'hire', src: 'KENTECH 공지', title: '에너지AI연구소 (김종권교수연구실) 산학협력중점교수 초빙 공고_에너지AX', url: KENTECH_BOARD + '7979' },
  { date: '2026-12-04', tag: 'hire', src: 'KENTECH 공지', title: '에너지AI연구소 (김종권교수연구실) 산학협력중점교수 초빙 공고_전남광주지능화혁신', url: KENTECH_BOARD + '7978' },
  { date: '2026-11-05', hidden: true, tag: 'recruit', src: '에너지AX대학원', title: '2026년 대학원 동계 인턴 모집 (접수 11.5~11.25)', url: 'https://ax.kentech.ac.kr/notice-002.html', until: '2026-11-25' },
  { date: '2026-11-02', hidden: true, tag: 'recruit', src: '에너지AX대학원', title: '2026 동계 AX 융합 학부인턴 모집 (접수 11.20~12.10)', url: 'https://ax.kentech.ac.kr/notice-001.html', until: '2026-12-10' },
  { date: '2026-10-06', tag: 'hire', src: 'KENTECH 공지', title: '에너지AI연구소(김종권교수연구실) 산학협력중점교수 초빙 공고', url: KENTECH_BOARD + '7804' },
  { date: '2026-10-01', tag: 'hire', src: 'KENTECH 공지', title: '에너지AI연구소 (김종권 교수 연구실) 행정연구원 채용 공고', url: KENTECH_BOARD + '7794' },
  { date: '2026-10-01', tag: 'hire', src: 'KENTECH 공지', title: '에너지AI연구소(김종권 교수 연구실) 일반연구원 채용 공고', url: KENTECH_BOARD + '7793' },
  { date: '2026-10-01', tag: 'hire', src: 'KENTECH 공지', title: '에너지 AI연구소(김종권 교수 연구실) POST-Doc.(박사후 연구원) 채용 공고', url: KENTECH_BOARD + '7792' },
];
