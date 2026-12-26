/* 시월의 가을 · 책 목록 — 책 한 권 = 아래 B({...}); 한 줄. 새 책은 맨 아래에 한 줄 더하면 끝.
   kind   : 시 / 동화 / 소설  (이 셋 중 하나 — 책이 든 분류만 탭에 저절로 보임)
   label  : 표지 위 작은 글자 (예: 시집). 비우면 kind 글자
   pick   : true 이면 '오늘의 추천 도서' 후보 (여러 권이면 날마다 돌아가며 1권)
   note   : 표지 위 작은 표시 (예: 표지 준비 중). 실제 표지면 비움
   stores : 매장 주소를 넣으면 그 글자가 링크로 열림. 하나라도 있으면 '(준비 중)' 글자 사라짐 */
var BOOKS = [];
function B(b) { BOOKS.push(b); }

B({ id: "poetry",   kind: "시",   label: "시집", title: "내일도 라디오는 켜 두고", en: "Even Tomorrow, I'll Leave the Radio On", author: "김한", meta: "한영 대역 · 144쪽 · 13,000원", status: "출간 준비 중 (ISBN 신청 예정)", cover: "cover_poetry.jpg",   w: 1200, h: 1702, note: "",           pick: true,  alt: "시집 《내일도 라디오는 켜 두고》 앞표지 — 노을 지는 창가에 놓인 나무 라디오와 머그잔", stores: { "교보문고": "", "예스24": "", "알라딘": "", "부크크": "" } });
B({ id: "children", kind: "동화", label: "동화", title: "아빠는 늦게 와도",        en: "",                                       author: "김한", meta: "그림책",                       status: "출간 예정",                   cover: "cover_children.jpg", w: 1200, h: 1700, note: "표지 준비 중", pick: false, alt: "동화 《아빠는 늦게 와도》 임시 표지 — 노을 지는 언덕 위 작은 집의 불 켜진 창",       stores: { "교보문고": "", "예스24": "", "알라딘": "", "부크크": "" } });
B({ id: "novel",    kind: "소설", label: "소설", title: "살아보니 세상은 넓었다",  en: "",                                       author: "김한", meta: "7권 시리즈",                   status: "출간 예정",                   cover: "cover_novel.jpg",    w: 1200, h: 1700, note: "표지 준비 중", pick: false, alt: "소설 《살아보니 세상은 넓었다》 임시 표지 — 저무는 해와 겹겹이 이어진 능선",          stores: { "교보문고": "", "예스24": "", "알라딘": "", "부크크": "" } });
