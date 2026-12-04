/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start 는 정문 안 대학로(tools/site.json origin 기준 미터), yaw 는 캠퍼스 안쪽(북서). allGoals 는 건물 발견 퀘스트 목표(OSM 건물이 적어 낮춤). */
window.SCHOOL = {
 "id": "kumoh",
 "short": [
  "금오공대",
  "Kumoh"
 ],
 "full": [
  "국립금오공과대학교",
  "Kumoh National Institute of Technology"
 ],
 "campus": [
  "구미캠퍼스",
  "Gumi campus"
 ],
 "start": [
  312,
  378
 ],
 "yaw": -2.52,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "금오지 벤치 단골",
   "Geumoji Pond Bench Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "풍동실험장 야행성",
   "Wind Tunnel Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "금오공대 전설",
   "Kumoh Legend"
  ]
 ],
 "quests": [
  {
   "id": "eng3",
   "t": [
    "공학관 세 곳(디지털관, 테크노관, 글로벌관)",
    "Three engineering halls (Digital, Techno, Global)"
   ],
   "rx": "디지털관|테크노관|글로벌관",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "lib",
   "t": [
    "도서관 찾아가기",
    "Visit the library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "lab",
   "t": [
    "연구동 세 곳 둘러보기",
    "Visit three research buildings"
   ],
   "kind": "lab",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "food",
   "t": [
    "식당과 카페 두 곳 찾기",
    "Find two places to eat"
   ],
   "kind": "food",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "club",
   "t": [
    "학생회관이나 체육관 들르기",
    "Drop by the student center or gym"
   ],
   "kind": "club",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "dorm",
   "t": [
    "생활관 세 곳 둘러보기",
    "Tour three dorms"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "res",
   "t": [
    "푸름관과 오름관 네 동 둘러보기",
    "Tour four Pureum and Oreum dorm buildings"
   ],
   "rx": "푸름관|오름관",
   "goal": 4,
   "xp": 90
  },
  {
   "id": "startup",
   "t": [
    "산학협력관, 에디슨관, 벤처창업관 들르기",
    "Visit the industry, Edison and startup buildings"
   ],
   "rx": "산학협력관|에디슨관|벤처창업관",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "qengr",
   "t": [
    "공학 계열 건물 3곳",
    "3 engineering buildings"
   ],
   "rx": "공학|공대|IT|정보|전자|기계|컴퓨터",
   "goal": 3,
   "xp": 75
  }
 ],
 "testBuilding": "학생회관",
 "allGoals": [
  20,
  32
 ]
};
document.documentElement.style.setProperty("--c1", "#00468c");
document.documentElement.style.setProperty("--c2", "#e60012");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#0054a6",
  "accent": "#00a3c8"
 },
 "mascot": {
  "kind": "blob",
  "hat": "spark",
  "body": "#0089c8",
  "accent": "#ffd54a",
  "name": [
   "반짝이 (게임 창작)",
   "Sparky (fan-made)"
  ],
  "about": [
   "금오공대는 공식 캐릭터를 찾지 못해 게임에서 만든 친구예요. 학교 상징 마크는 ㄱ과 o를 엮어 위로 뻗는 모양이에요.",
   "Kumoh has no character we could confirm, so this buddy is made up for the game. The school emblem weaves ㄱ and o into an upward shape."
  ],
  "source": "https://civil.kumoh.ac.kr/ko/sub01_01_02_01.do",
  "emoji": "⚙️"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [332.5, 419.2], "name": ["금오공과대학교 정문", "Kumoh Main Gate"], "plate": ["국립금오공과대학교", "KUMOH NATIONAL INSTITUTE OF TECHNOLOGY"], "about": ["가는 회색 기둥들이 길 위로 얇은 콘크리트 평지붕 판을 받치고 있는 정문이에요. 가운데 기둥 아래 화단에는 선돌이 하나 서 있어요.", "Slim grey pillars hold a thin concrete slab over the road. A standing stone sits in the planting bed at the foot of the middle pillar."], "w": 26, "rot": 24.5, "parts": [{"t": "box", "s": [27.5, 0.8, 4.6], "p": [0, 7.6, 0], "c": "#b7b8b6"}, {"t": "box", "s": [27.7, 0.2, 4.8], "p": [0, 8.05, 0], "c": "#a5a6a4"}, {"t": "box", "s": [0.8, 7.6, 0.8], "p": [0, 3.8, 0], "c": "#a9aaa8"}, {"t": "box", "s": [0.8, 7.6, 0.8], "p": [13, 3.8, 0], "c": "#a9aaa8", "m": 1}, {"t": "plate", "s": [12, 0.55], "p": [0, 7.6, 2.32], "bg": "#b7b8b6", "fg": "#1d3c6a"}, {"t": "box", "s": [1.2, 3.0, 0.9], "p": [1.4, 1.5, 1.6], "c": "#cfd0cc", "r": [0, 18, 4]}, {"t": "ball", "s": [1.3, 1], "p": [1.2, 0.3, 1.4], "c": "#3d6b3f", "k": [1.6, 0.4, 1.2]}]},
 {"id": "fountain", "kind": "fountain", "at": [162.2, -121.9], "name": ["분수대 광장", "Fountain Plaza"], "about": ["학생들이 쉬어 가는 분수대 광장.", "The fountain plaza where students take a break."], "r": 5},
 {"id": "mascot", "kind": "animal", "at": [250, 330]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ loop: "east", name: ["교내 순환 셔틀", "Campus loop shuttle"], stops: [
    ["terminal", "버스 종점", "Bus Terminal", null, [205, 195], 3.5],
    ["digital", "디지털관", "Digital Hall", "금오공과대학교 디지털관", null, 3.5],
    ["lib", "도서관", "Library", "금오공과대학교 도서관", null, 3.5],
    ["union", "학생회관", "Student Union", "학생회관", null, 3.5],
    ["techno", "테크노관", "Techno Hall", "금오공과대학교 테크노관", null, 3.5],
    ["lab", "공동실험실습관", "Shared Lab Building", "공동실험실습관", null, 3.5],
    ["global", "글로벌관", "Global Hall", "금오공과대학교 글로벌관", null, 3.5],
    ["dorm", "푸름관", "Pureum Hall", "푸름관 1동", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["구미 라면", "Gumi ramen", "🍜", 1.2, 90], ["돼지국밥", "Pork and rice soup", "🍲", 1.14, 190]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 대한건축학회 논문(금오공대 캠퍼스 건축물 이미지평가)에 강의동(테크노관)과 학생회관은 적벽돌, 대학본부는 은색 알루미늄 판과 복층유리, 도서관은 회색 화강석과 녹색 유리라고 나옴
window.SCHOOL.facades = { mix: { brick: .55, glass: .2, ribbon: .15, stone: .1 }, names: [["^본관$", "glass"], ["도서관", "stone"], ["테크노관", "brick"], ["학생회관", "brick"]] };
