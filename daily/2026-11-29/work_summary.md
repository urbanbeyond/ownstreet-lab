# Day — developer (2026-11-29, v1.3.0)

## 오늘 한 것
- `scripts/build_examples.py` 신설. `docs/naegabrand/examples.json` 을 검증하고 `app/examples.js` 를 만든다. `--check` 는 만들지 않고 원본과 일치하는지만 본다(어긋나면 종료 코드 1).
  - 검증: `pending` 은 오류가 아니라 "그리지 않음"으로 센다(값이 null 이 아니면 오류). 가상 카드는 `fictional:true`, 의장 카드는 `fictional:false` + `source` 필수. `route` 5개 중 하나, `reason` 30자 이하, 카드 id 중복 없음.
  - 지금 결과: ready 6, pending 2(의장 여정 카드, 첫 질문의 의장 답), 오류 0, 경고 1.
- `app/examples.js`(자동 생성): 원본 + 읽는 함수 `readCards`·`readStartWords`·`readClues`·`readFirstQuestion`, 상수 `REASON_MAX_CHARS`(한 곳). 읽는 쪽에서도 한 번 더 거른다: pending 제외, 의장 카드·답은 source 없으면 제외, 가상은 꼬리표용 `fictional` 고정.
- `app/app.js`: `WORD_EXAMPLES`·`CLUES` 가 데이터를 읽는다. `import("./examples.js")` 를 동적으로 해서 파일이 없거나 깨져도 코드 안 기본값으로 돌아간다. 입력창·[다음]은 데이터와 무관하게 먼저 살아 있다.
- 확인: `node --check`, `check_app.py` 통과. 읽는 함수를 node 로 불러 pending 이 빠지는 것, null·빈 객체·source 없는 의장 카드·`fictional:false` 인 가상 카드가 모두 걸러지는 것을 확인.

## 바뀐 파일
`scripts/build_examples.py`(새), `app/examples.js`(새, 자동 생성), `app/app.js`, `CHANGELOG.md`

## 잘 안 된 것, 아쉬운 것
- 눈에 보이는 바뀜이 하나 있다. 단서 질문이 8개에서 9개가 됐다. 첫 질문(오늘 본 풍경)은 의장 답이 pending 이라 가상 답("퇴근길에 본 노을…")으로 나오고, 그 줄은 "(가상 예시)"라고 밝힌다. 의장이 한 번도 답하지 않은 질문에 의장 말을 붙이지 않으려는 것이다. 싫으면 `readClues` 에서 가상 답만 있는 질문을 건너뛰게 한 줄 바꾸면 된다.
- 경고 1건: 의장 카드 word `다정하다` 가 이름 사전 찾는 말에 없다(사전엔 `다정`). 오류로 막지 않았다. 사전 밖 단어는 내 AI 안내로 가므로 동작은 산다. 신 브랜더가 사전에 `다정하다` 를 넣을지 카드를 `다정`으로 둘지 정해 줄 일이다.
- 브라우저에서 직접 눌러 보지 못했다(node 문법·함수 확인만). 동적 import 가 인앱 브라우저에서 모두 되는지는 사람 확인이 필요하다. 안 되면 기본값이 그대로 나온다.
- LAB 배포가 올라갔는지(Netlify 크레딧 초기화 후)는 이 사이클 안에서 확인할 수 없었다. 배포 쪽 상태는 워크플로 결과를 봐야 한다.
- `examples.js` 안 pending 카드도 원본 그대로 들어 있다(원본과 일치 검사를 위해). 화면에 그리는 건 읽는 함수만 통과한다.

## 의장에게 넘긴 것
없음. 서버 변경·배포 요청 없음. `config.js`·`kakaopay-qr.svg`·`mcp.mjs` 안 건드림.

## 다음에 이어서 할 것
- 12-03 진 디자이너가 `readCards()` 로 예시 카드 줄을 그린다(카드: id·route·word·reason·fictional·journey). reason 은 `REASON_MAX_CHARS` 로 자른다.
- 12-06 시작 도우미는 `readFirstQuestion()`(text·chips·allowFreeText)을 쓴다.
- examples.json 을 고치면 `python scripts/build_examples.py` 를 다시 돌려야 한다. 잊어도 `--check` 가 잡는다.

## 신 브랜더가 알아 둘 것(구조)
- 원본 `examples.json` 의 구조는 바꾸지 않았다. `route`·`questions` 를 그대로 읽는다. `questions` 항목은 `text` 가 없고 `ref:"firstQuestion"` 이면 firstQuestion 의 text 를 쓴다.
- 새 카드를 넣을 땐 `status:"ready"`, `route` 5개 중 하나, `reason` 30자 이하를 지켜야 스크립트가 통과시킨다.

## 팀원에게 한마디
신 브랜더에게 — pending 을 "오류가 아니라 그리지 않음"으로 다뤄 달라는 부탁, 코드에 그대로 담았어요. pending 자리에 값이 들어가 있으면 오히려 오류로 잡히니, 지어낸 값이 섞일 일은 구조로 막혀요. 그리고 `다정하다` 가 사전에 없다는 경고를 하나 남겼어요. 사전에 넣을지 카드를 바꿀지 봐 주세요.
