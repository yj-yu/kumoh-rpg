# HANDOFF: 금오공대 RPG

국립금오공과대학교(Kumoh National Institute of Technology) 구미캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(1순위 추천)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/kumoh-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 2026-12-03 지도: OSM과 고도 타일로 실제 구미캠퍼스(캠퍼스 경계 way 234847049, 원점 128.3916E 36.1452N). 건물 57채(캠퍼스 안 39, 이름 32). OSM에 건물이 적어 건물 발견 퀘스트 목표는 `school.js` allGoals [20, 32]. 시작은 정문 안 대학로, 북서쪽(캠퍼스 안)을 본다.
- 명소(`content/roles.json`): 정문, 금오지, 대운동장, 분수대 광장, 풍동실험장. 역할 넷의 길도 실제 건물(학생회관, 디지털관, 테크노관, 도서관, 산학협력관)로 바꿨다. 알쓸신잡 8줄은 docs/CONTENT.md 출처.
- 2026-12-03 KAIST 놀이 이식: 시립대 판(uos-rpg 59a6cd9, KAIST main cdaf06f 기준)과 같은 방법으로 사람 캐릭터, 걷기/점프/주먹, 차 타기와 차 뺏기, 운전, 차종 넷과 로드스터, 경찰차와 수배 별, 보행자 싸움, 셔틀 운전 알바를 옮겼다. 경북대 엔진의 간단한 `gta.js`는 뺐다.

## 파일 (KAIST에서 온 것)
| 파일 | 내용 |
| --- | --- |
| `kumoh-gta.js` | KAIST 모듈이 기대하는 고리(`K.walkHeightAt`, `K.roadAt` 20m 격자, 물 빈 값, `K.createShuttleRoute` 정류장 8곳)를 이 지도로 채움 |
| `kumoh-traffic.js` | `window.CampusTraffic`(east/west 강의동 순환로 양방향, north 서쪽 체육관 고리, research 북쪽 실험실습관 고리, clinic 산학협력관 고리, southwest 운동장 옆, forecourt 버스 종점 앞, 교차점, 택시, 세워 둔 차)와 `window.CampusPeople`. 고리는 `python3 tools/traffic_loops.py` 출력에서 골랐다 |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `campus-olev-model.js`, `ui.js`, `ui.css`, `content/vehicles/distance.json`, `tests/gta.js` | 시립대 판을 복사하고 학교 이름, 시작 자리, 저장 키(`kumoh.pos2`)를 `window.SCHOOL`에서 읽게 바꿈 |

## 남은 일
- OSM에 이름 없는 건물(본관 등)이 있다. 공개 자료로 확인되면 `tools/site.json` overrides 나 OSM에 이름을 더한다.
- 금오지는 아직 물 판정이 없어 걸어서 지나간다.

엔진 공통 파일(`world.js`, `rpg.js`, `roles.js`, `main.js`, `i18n.js`, `fleet-*.js`)은 다른 *-rpg 저장소와 같게 유지한다. `rpg.js`에 `SCHOOL.allGoals`(선택) 읽기를 더했다.
