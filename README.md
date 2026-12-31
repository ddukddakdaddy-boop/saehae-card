# 복을 보내요

마음에 맞는 한국 전통문양 카드를 골라 이름을 담아 보내는 앱입니다. 마음 11가지에 문양이 3개씩, 모두 33개입니다.
주소: https://card.ddukddakdaddy.com

처음 보냈던 새해 카드 주소 `/bok`, `/geongang`, `/iruda`는 같은 문구로 계속 열립니다.
받는 분 이름과 문구는 링크의 `#` 뒤에만 담겨 서버로 전송되지 않습니다.

## 구성

- `app/` 앱 원본. 글과 문양 번호는 `app.js`, 재료와 움직임은 `engine.js`와 `materials*.js`
- `src/motif.json` 벡터로 바꾼 문양, `originals/` 문화포털에서 받은 원본
- `site/` 실제로 올라가는 파일 (`python3 tools/build.py`가 만듦)
- `tools/` 만드는 도구. 새 글자를 쓰면 `font.py`, 띠와 미리보기 그림은 `images.js`, 시험은 `serve.py`
- `media/` 카톡용 영상

배포는 Cloudflare Pages `saehae-card` 프로젝트에 `site/`를 직접 올리는 방식입니다. 이 저장소에 푸시해도 자동으로 배포되지 않습니다.

## 출처와 이용 조건

- 본 저작물은 "문화포털"에서 서비스되는 전통문양을 활용하였습니다. 한국문화정보원, 공공누리 출처표시(제1유형).
- 문양의 뜻: [문화포털 문양의 이해](https://www.culture.go.kr/portal/main/contents.do?menuNo=200150)
- 글꼴: Pretendard, SIL Open Font License (`licenses/Pretendard-OFL.txt`)
