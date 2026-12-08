// 대전 영화 나들이 · 오시우(paruparuparuparu)
// 13주차 fetchJSON, setState, escapeHTML 사용. AI 사용 내역은 사이트 README에 기록.
async function loadPlaces() {
  const result = document.getElementById("result");
  const key = getKey("DATA_GO_KR_KEY");
  if (!key) {
    setState(result, "error", "플러스원 폴더의 keys.js에 DATA_GO_KR_KEY가 없습니다.");
    return;
  }
  setState(result, "loading", "대전 관광지를 불러오는 중입니다.");
  try {
    const url = "https://apis.data.go.kr/B551011/KorService2/areaBasedList2?serviceKey=" + key +
      "&MobileOS=WEB&MobileApp=MovieBoard&_type=json&numOfRows=10&pageNo=1&areaCode=3&contentTypeId=12";
    const data = await fetchJSON(url);
    const header = data.response.header;
    if (header && Number(header.resultCode) !== 0) {
      throw new Error(header.resultMsg || "관광정보 응답 코드 " + header.resultCode);
    }
    const body = data.response.body;
    const places = body.items && body.items.item;
    if (!places || !places.length) {
      setState(result, "empty", "표시할 대전 관광지가 없습니다.");
      return;
    }
    let html = "";
    for (const place of places) {
      html += `<article><h2>${escapeHTML(place.title)}</h2><p>${escapeHTML(place.addr1 || "주소 정보 없음")}</p></article>`;
    }
    result.innerHTML = html;
    setState(result, "done", "");
  } catch (err) {
    setState(result, "error", "관광지를 불러오지 못했습니다(" + err.message + ")");
  }
}
loadPlaces();
