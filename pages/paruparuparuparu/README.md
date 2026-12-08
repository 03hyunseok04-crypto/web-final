# 대전 영화 나들이

영화 보기 전후 들를 대전 관광지의 이름과 주소를 최대 10곳 보여준다. 작성자는 오시우(paruparuparuparu)다.

## 데이터와 키

한국관광공사의 국문 관광정보 서비스에서 지역기반 관광정보를 요청한다. 대전 지역코드는 3, 관광지 유형 코드는 12다. 텍스트 정보만 사용한다. 공공데이터포털의 이용허락범위는 ‘제한 없음’이다.

- 대표 요청 주소 `https://apis.data.go.kr/B551011/KorService2/areaBasedList2?serviceKey=KEY&MobileOS=WEB&MobileApp=MovieBoard&_type=json&areaCode=3&contentTypeId=12&numOfRows=10&pageNo=1`
- 발급처 [공공데이터포털 서비스 상세](https://www.data.go.kr/data/15101578/openapi.do). 계정별 실제 키 사용 가능 시점은 미확인.
- 이 폴더의 keys.js에 DATA_GO_KR_KEY로 인코딩된 서비스 키를 입력한다.

## 가져가는 법

PR에서 pages/paruparuparuparu/ 아래 파일만 바뀌었는지 확인하고 리뷰 후 병합한다. 받는 사람은 루트 config.js의 PAGES 배열에 다음 항목을 추가한다.

```js
{ id: "paruparuparuparu", name: "대전 영화 나들이" }
```
