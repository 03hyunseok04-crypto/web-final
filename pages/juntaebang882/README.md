# 영화 & 대전 모범음식점 플러스원

- 한 줄 소개 : TMDB·KOBIS 영화 정보와 대전광역시 모범음식점(Leaflet 지도)을 조회·검색·정렬·찜으로 관리하는 사이트
- 만든 사람 : 방준태(juntaebang882)
- 사이트 주소 : https://juntaebang882.github.io/web-final/
- 저장소 주소 : https://github.com/juntaebang882/web-final
- Velog 글 : https://velog.io/@juntaebang882/
- 키 관리 : 루트 및 `pages/juntaebang882/keys.js`에 키를 관리합니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | 상영 중 영화 목록, 검색, 정렬, 찜 저장 및 모두 지우기 |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | KOBIS 일별 박스오피스 및 TMDB 포스터 매칭 |
| 상세 | detail.html, detail.js, detail.css | 선택한 영화의 장르, 상영시간, 줄거리 등 상세 정보 |
| 플러스원 | pages/juntaebang882/ | 대전광역시 모범음식점 조회 및 Leaflet 지도 마커 표시 |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB API | TMDB | `https://api.themoviedb.org/3/movie/now_playing?api_key=KEY&language=ko-KR` | `TMDB_KEY` | 보드, 상세, 박스오피스 |
| KOBIS 일별 박스오피스 | 영화진흥위원회 | `https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY` | `KOBIS_KEY` | 박스오피스 |
| 대전 모범음식점 OpenAPI | 대전광역시 | `https://apis.data.go.kr/6300000/openapi2/service/rest/ModelRestrnt/getModelRestrntList?serviceKey=KEY` | `FOOD_KEY` | 플러스원(`pages/juntaebang882/`) |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 실시간 목록 | 완성 | `index.html` 접속 후 영화 카드 목록 렌더링 확인 |
| 2 요청을 바꾸는 검색 | 완성 | 검색창(`#q`)에 검색어 입력 후 Enter로 조회 결과 변경 확인 |
| 3 정렬 2가지 | 완성 | 정렬 선택(`#sort`)으로 정렬 기준 변경 확인 |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 완성 | 카드 클릭 후 `detail.html`에서 장르, 상영시간 확인 |
| 5 찜과 찜 모두 지우기 | 완성 | 찜 토글(`final-liked` 저장), 개수 확인 및 '찜 모두 지우기' 실행 |
| 6 순위 목록 + 매칭 | 완성 | `boxoffice.html` 접속 후 순위 목록 및 포스터 매칭 확인 |
| 플러스원 페이지(키가 필요한 API) | 완성 | `pages/juntaebang882/index.html` 접속 후 모범음식점 목록 및 Leaflet 지도 확인 |
| 도전 과제(했다면 이름) | 없음 | - |

## 주고받은 페이지
보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| | |

받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| | | |

## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 :
- 고친 것 1개 :

## 생성형 AI 사용 내역 (없으면 "없음")
- 2026-12-08, 식별자(`juntaebang882`) 마이그레이션 및 대전 모범음식점(`FOOD_KEY`) + Leaflet 플러스원 연동 코드 반영, `config.js`, `keys.js`, `index.html`, `board.js`, `detail.js`, `pages/juntaebang882/*`, `README.md` 업데이트, 채택