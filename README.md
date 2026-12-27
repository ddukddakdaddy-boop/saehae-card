# 새해 문양 카드

한국 전통문양이 한 획씩 그려지며 뜻이 펼쳐지는 새해 카드 3장입니다.

| 카드 | 주소 | 문양 |
|---|---|---|
| 새해 복 많이 받으세요 | https://card.ddukddakdaddy.com/bok | 조선 비단 보자기의 박쥐문 (문화포털 9095) |
| 올해도 건강하세요 | https://card.ddukddakdaddy.com/geongang | 근대 나전반짇그릇의 복숭아문 (문화포털 9978) |
| 뜻하신 일 이루세요 | https://card.ddukddakdaddy.com/iruda | 조선 백자청화 접시의 잉어문 (문화포털 8843) |

## 구성

- `src/` 카드 원본. 글과 움직임은 `tpl.html`, 문양은 `motif.json`
- `site/` 실제로 올라가는 파일
- `originals/` 문화포털에서 받은 문양 원본
- `media/` 카톡용 영상
- `tools/` 만드는 도구

`src/tpl.html`을 고친 뒤 `python3 tools/build.py`를 실행하면 `site/`와 `preview.html`이 다시 만들어집니다.
글꼴은 카드에 쓰인 글자만 담고 있어, 새 글자를 쓰면 Pretendard에서 `src/pretendard-subset.woff2`를 다시 뽑아야 합니다.

배포는 Cloudflare Pages `saehae-card` 프로젝트에 `site/`를 직접 올리는 방식입니다. 이 저장소에 푸시해도 자동으로 배포되지 않습니다.

## 앱 시안 "복을 보내요" (`app/`)

마음을 고르고 이름과 문구를 넣어 보내는 앱의 시안입니다. 아직 배포하지 않았습니다.
마음 10가지에 문양이 3개씩, 모두 30개입니다. 문양 번호와 원천유물은 `app/app.js`에, 원본 그림은 `originals/`에 있습니다.
`node tools/bands.js`로 첫 화면 띠를, `python3 tools/build-app.py`로 `app/index.html`을 만듭니다.
받는 분 이름과 문구는 링크의 `#` 뒤에만 담겨 서버로 전송되지 않습니다.

## 출처와 이용 조건

- 본 저작물은 "문화포털"에서 서비스되는 전통문양을 활용하였습니다. 한국문화정보원, 공공누리 출처표시(제1유형).
- 문양의 뜻: [문화포털 문양의 이해](https://www.culture.go.kr/portal/main/contents.do?menuNo=200150)
- 글꼴: Pretendard, SIL Open Font License (`licenses/Pretendard-OFL.txt`)
