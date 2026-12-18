# 옥플레잉 홍보 작업 인수인계 (클라우드 세션 → 로컬 Claude Code)

작성: 2026-12-18 · 저장소 `gmlgns9661-lgtm/gmlgns9661` 브랜치 `claude/lucid-ptolemy-6qs4qk`

## 1. 지금 바로 할 일 (로컬에서만 가능)
**Google Play Console 에 쿵쿵콩콩 아파트 크리스마스 이벤트(홍보 콘텐츠) 등록** — Play Console 은 API 가 없어 브라우저로 해야 함 (Claude in Chrome 사용).
- 위치: https://play.google.com/console → 쿵쿵콩콩 아파트 → 성장(Grow) → 홍보 콘텐츠(Promotional content / LiveOps) → 이벤트 만들기
- 입력값 전부: `ad/kungkung/xmas/Play_이벤트_등록.md`
- 이미지: `ad/kungkung/xmas/Play_이벤트_이미지_1920x1080.jpg`
- 유형: 기간 한정 이벤트 · 기간: 오늘 ~ 2026-12-31 23:59 (KST) · 동영상(선택) https://www.youtube.com/shorts/y9udjDC3EVM
- 마지막 「검토를 위해 제출」은 사용자 확인 후

## 2. 게임 · 계정
| 항목 | 값 |
|---|---|
| 스틱 레기온: 라스트 디펜스 | Google Play `com.okplaying.sticklegion` · 최신 HTML `sd_197.html` (이 저장소) |
| 쿵쿵콩콩 아파트 | Google Play `com.okplaying.kungkung` · 코드 `gmlgns9661-lgtm/kungkung-apartment` (main, v33) · 웹 https://okplaying.netlify.app/kungkung/ |
| 홈페이지 | https://okplaying.netlify.app |
| 인스타그램 | @okplaying9661 (프로페셔널, FB 페이지 「옥플레잉 OKplaying」 연결) · IG id 17841456475340830 |
| 유튜브 | 채널 OKPLAYING (@okplaying-f9f) |
| 자동 업로드 | Zapier MCP — Instagram for Business · YouTube · Threads by Unshape(미연결) |
| 틱톡 | 자동 업로드 불가(Zapier 미지원) → 앱에서 직접 |

## 3. 만든 영상 (이 저장소 `ad/`)
- 스틱 레기온 광고: `광고_세로_20초.mp4`(KO) · `Ad_vertical_20s_EN.mp4`(EN)
- 직업 필살기 쇼츠 10편: `shorts/`(KO) · `shorts_en/`(EN)
- 쿵쿵콩콩: `kungkung/`(기본 광고 KO/EN) · `kungkung/xmas/`(크리스마스 KO/EN, 47개 가구 방)
- 녹화 도구: `harness.mjs`·`render.mjs`·`shorts.mjs`(스틱), `kungkung/render_kk.mjs`, `kungkung/xmas/render_xmas.mjs`(localhost 의 KK 디버그 훅 사용)

## 4. 게시 현황 (2026-12-18)
- 인스타그램 12개 · 팔로워 1명 · 좋아요 0~3
- 유튜브: EN 광고 91, 스파르탄 57, 용궁수 80, 쿵쿵 크리스마스 KO 48, **EN 1,038**(가장 반응 좋음)
- 예약(이 클라우드 세션의 send_later, 저녁 7시 KST, 유튜브+인스타): 12/19 아크메이지 · 12/21 닌자 · 12/23 타이탄 · 12/25 암살자 · 12/27 망령술사 · 12/29 기계 공학자 (영어 필살기 쇼츠)

## 5. 게시 규칙 (사용자가 정한 것)
- 모든 게시물 설명 끝에: KO `Google 플레이에서 「게임 이름」를 검색하세요!` / EN `Search "Stick Legion: Last Defense" on Google Play!`
- 문구 톤: 짧고 담백하게(이모지 최소) · 해시태그 5개 안팎
- 한국어·영어는 같은 날 연달아 올리지 않기(가능하면 하루 간격)

## 6. 다음 홍보 후보 (우선순위)
1. Play 이벤트 등록(위 1번) 2. 커뮤니티 출시 글(디시·루리웹·Reddit r/IndieDev, r/CozyGamers) 3. Google Ads 앱 캠페인 하루 1만 원 테스트(쿵쿵 크리스마스 EN 부터) 4. 영상 방향을 광고→이야기형으로 5. 게임 안 공유 링크·리뷰 요청 팝업
