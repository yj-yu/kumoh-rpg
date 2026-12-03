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
