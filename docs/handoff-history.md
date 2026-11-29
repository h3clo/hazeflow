# Haze Flow 이전 인수인계 이력 (아카이브)

이 문서는 `docs/PROJECT_GUIDE.md`의 토큰 효율화를 위해 분리된 과거 인수인계 이력입니다.

### 2026-11-29 · main 밖 브랜치 통합과 개발 재개

- 사용자 지시로 v0.1 개발 일시 중단을 해제하고, main에 없는 원격 브랜치를 머지 커밋으로 넣거나 이미 반영된 것은 삭제했다. force-push·rebase·reset은 하지 않았다.
- 유지: `cursor/watch-account-snapshot`의 `60bb9cb`(동기화 후 Watch 전송, epoch, relay 재시도)와 `ac781dc` 상태 문서. `AGENTS.md`는 짧은 버전을 유지하고, main에만 있던 중앙 설계 참조는 짧게 남겼다. `PROJECT_STATUS.md`는 main의 실기기 Watch 확인·버그 A/B·9분 루틴과 그 상태 문서를 한 파일로 맞췄다. 당시 「미커밋 12파일」은 `60bb9cb`다.
- 함께 병합: `cursor/overnight-agenda-carry`(오늘 시간표의 이어지는 활동), `qa/mac-iphone-activity-sync-synthetic`, `docs/ci-security-audit-20261116`. `ci/pr-checks-20261116`는 #63과 같은 패치라 삭제. `codex/compact-project-guide-20261107`는 결제 원장 문서가 main과 같고, 나머지 diff는 더 오래된 가이드라 머지하지 않고 삭제했다.
- 이미 main의 조상인 나머지 원격 브랜치도 삭제해 main만 남긴다. 로컬 `npm test` 661 pass / 7 skip, `npm run build` 통과. Pages [46262245533](https://github.com/h3clo/hazeflow/actions/runs/46262245533) success. 실계정·실기기 버그 A는 미검증. 다음: P0 Mac↔iPhone 종료 불일치. 합성 테스트를 실기기 해결로 적지 않는다.

### 2026-11-12 Cursor · Watch 동기화 실패 경로

- Mac 활동이 Watch에 빠지던 코드 경로는 두 가지다. iPhone이 Supabase 동기화 전에 로컬 상태를 ready(활동 없음)로 보낼 수 있고, `updateApplicationContext` 실패는 버려졌다. Watch snapshot 요청은 메모리만 다시 보냈고, iPhone이 도달 불가면 요청 자체를 보내지 않았다.
- 이제 동기화가 끝난 뒤에만 ready 스냅샷을 보낸다. 이전 계정 활성화의 release는 무시한다. Watch 요청·앱 복귀는 iPhone에서 동기화 후 다시 보낸다. 전송 실패는 세 번까지 재시도하고, 도달 불가 요청은 `transferUserInfo`로 남긴다.
- `npm test` 655 pass / 7 skip. 실제 iPhone·Watch WCSession은 미검증. 기록·Supabase 스키마는 변경하지 않음.
- iPhone 앱을 연 뒤에야 새 Mac 활동이 Watch로 나간다. Watch만 열면 마지막 스냅샷만 보이고, 두 앱을 모두 닫으면 새 동기화는 없다.

### 2026-11-12 Cursor · Watch 스냅샷 계정 경계

- 앱은 계정 확인 전에 대표 활동을 보내지 않고 `pending`만 보낸다. 계정 전환·로그아웃도 먼저 `pending`으로 이전 활동을 지운 뒤, 새 기록이 로드되면 그 계정의 스냅샷을 보낸다. 시작·종료·대표 변경과 동기화 저장은 준비가 끝난 뒤에 다시 보낸다.
- Watch는 연결 중 대기를 「동기화 대기」, 활동이 없음을 「진행 중인 활동 없음」, 끊김을 「iPhone과 연결되지 않음」으로 구분한다. 대기 중에는 경과를 세지 않는다.
- [PR #59](https://github.com/h3clo/hazeflow/pull/59) 병합. Pages [43082196707](https://github.com/h3clo/hazeflow/actions/runs/43082196707) success. `npm test` 652 pass / 7 skip. iPhone 17 시뮬레이터 빌드 `App.app/public/assets/app-DFu1dgLW.js`에 `watch-snapshot:` 포함. 같은 시뮬레이터 UI 6건 통과. watchOS 27.2 Series 12 46mm 단위 4건·UI 5건 통과. 실제 iPhone·Watch WCSession은 미검증. 기록·Supabase·시계 보정은 변경하지 않음.

### 2026-11-12 Cursor · 활동 기록 무결성 감사

- 분류만 하고 기록 수정은 하지 않았다. 동시 수정·오프라인·재시작·중복 `mutation_id`는 기존 동기화 엔진과 테스트에 있다. 날짜 통계는 `dayActivityStats`가 현재 기록으로 계산한다.
- 계정 전환(`switchAccount`)과 시작 시 게스트 상태의 `publishLiveActivity()`는 Watch를 계정 기록으로 다시 맞추지 않는다. 기기 시각이 틀릴 때의 보정 정책은 없다.
- 설치된 iPhone 빌드 `app-ZRRcjaaJ.js`에는 2.1의 refresh 수신과 「장시간 진행 중」이 없다. Pages 배포만으로는 앱 안 웹 자산이 바뀌지 않는다. 사용자가 본 「진행 중인 활동 없음」은 이 설치본과 맞다.
- 다음 구현은 계정 로드 후 스냅샷 재전송과 그 자산이 들어 있는 기기 빌드다. Watch Supabase, 시각 보정, 기존 기록 삭제는 승인 전 하지 않는다.

### 2026-11-12 Cursor 자동화 · 이어지는 활동 표시

- 선택: 활동 2.1 이후 자정을 넘긴 진행 중 활동이 하단 막대에는 있으나, 오늘 시간표(`buildDayAgenda`)에는 없고 `visibleDayRecords`는 시계 시각만으로 정렬해 어제 23시대가 오늘 아침보다 뒤로 갔다.
- `carriedOngoingLogs`는 오늘을 볼 때만, 시작 날짜가 더 이르고 아직 끝나지 않은 기록을 「이어지는 활동」으로 올린다. 원본 `date`/`time`과 스키마는 그대로다. 종료된 기록, 메모, 다음 시작으로 끊긴 예전 방식 활동은 제외한다.
- Life 타임라인 칩에 `MM-DD 시작`을 붙이고, 그 기록만 있을 때 히어로 문구를 「오늘 남긴 기록」이라고 하지 않는다. Classic 날짜 막대·Life 전환은 유지.
- 검사: `tests/agenda.test.js` 오늘/과거/레거시 종료. `npm test` 647 pass / 7 skip · `npm run build`. sandbox `overnight-agenda`에서 활동을 전날로 옮긴 뒤 Classic·Life 오늘 시간표에 「이어지는 활동」과 시작 날짜가 보임. 375폭 라벨은 한 줄(155×17). 콘솔 오류 없음. 기존 `apple-mobile-web-app-capable` 경고와 Life 장식 잎의 가로 6px은 이번 변경 밖. 이 병합으로 main에 반영. 당시 Pages 배포는 없었다.
- 다음: Watch 시작·종료, Q4-B 2·4~6, 실계정 동기화는 시작하지 않음.

### 2026-11-12 Cursor · 활동 2.1 안정화

- 독립 활동은 자정이나 새 활동 시작만으로 끝나지 않는다. 전날 시작분은 오늘 목록과 종료 막대에 남고, 종료 시각은 수정할 수 있다. 시작·종료의 절대 시각은 `startedAt`/`endedAt`로 남긴다. 없는 옛 기록은 기존 날짜·시각으로 계산한다.
- 8시간 이상은 「장시간 진행 중」이다. `longRunAckAt`이 있으면 확인을 반복하지 않고, 자동 종료나 시간 수정은 하지 않는다.
- 날짜별 통계는 현지 자정으로 잘라 활동별 누적과 합집합 실제 경과를 따로 낸다. 실제 경과는 1440분을 넘기지 않는다. 일광절약시간 25시간 하루와 봄철 1시간 공백을 테스트로 확인했다.
- Watch가 빈 화면으로 남던 이유는 원격 동기화가 iPhone 화면만 갱신하고 스냅샷을 다시 보내지 않았기 때문이다. 저장소 변경과 Watch의 `snapshot` 요청이 대표 활동 하나를 다시 보낸다. 스냅샷이 없으면 연결 중에도 「진행 중인 활동 없음」이라고 하지 않는다.
- `npm test` 645 pass / 7 skip. watchOS 시뮬레이터 테스트 7건 통과. iPhone 17 시뮬레이터 `N1SmokeUITests` 2건, `N2ActivityUITests` 3건, N3 1건 통과. 실제 Watch 전달과 기기 재설치는 미검증.
- [PR #57](https://github.com/h3clo/hazeflow/pull/57) 병합. Pages [43072412184](https://github.com/h3clo/hazeflow/actions/runs/43072412184) success.

### 2026-11-12 Cursor · Watch 1차 표시

- Watch 앱은 iPhone Live Activity와 같은 대표 활동 하나만 보여 준다. 경과는 Watch가 시작 시각으로 계산한다. 연결이 끊기면 마지막 확인 시각과 그때의 경과를 멈추고, 진행 중처럼 계속 세지 않는다.
- 전달은 `HazeWatchRelay`의 `updateApplicationContext` 하나다. 활동이 끝나면 빈 스냅샷이다. Watch `UserDefaults`는 마지막 메시지만 남긴다. 시작·종료, 로그인, Supabase, 알림 재예약은 없다.
- watchOS 27.2 Series 12 46mm: `HazeWatchTests` 4건, `HazeWatchUITests` 3건. 픽스처는 「연습 활동」. iPhone 17: `N1SmokeUITests` 2건, `N2ActivityUITests` 3건, N3 1건 통과. `npm test` 639 pass / 7 skip. `verify:native-n2` `n3` `n7` 통과.
- 실제 Watch, 페어링된 시뮬레이터의 WCSession 전달, iPhone 13은 미검증. 다음으로 시작·종료를 만들지 않는다.
- [PR #55](https://github.com/h3clo/hazeflow/pull/55) 병합. Pages [43058132216](https://github.com/h3clo/hazeflow/actions/runs/43058132216) success.

### 2026-11-12 Cursor · N3 iOS 로컬 알림

- 기존 알림 설정이 꺼져 있으면 예약하지 않는다. 켠 일정·할 일·루틴·복습만 앞으로 7일, 최대 60건을 한 번만 예약한다. 활동 시작은 대상이 아니다.
- 권한은 알림 화면의 기기 알림 허용에서만 요청한다. 저장·재실행·화면 복귀 때 예약을 다시 맞추고, 끄면 우리 예약만 취소한다. 탭하면 기존 `day`/`tasks`/`study` 날짜로 이동한다.
- 공식 플러그인 조회가 시뮬레이터에서 돌아오지 않아 `HazeLocalReminderPlugin`이 `UNUserNotificationCenter`를 직접 호출한다. 앱이 열려 있을 때는 시스템 배너를 띄우지 않는다.
- iPhone 17 / iOS 27.2: `N1SmokeUITests` 2건, `N2ActivityUITests` 3건, `testLocalRemindersStayOffWithoutAPermissionPrompt` 통과. 기본 상태는 `local-reminder:cleared:0`이고 권한 창은 없었다. `npm test` 634 pass / 7 skip.
- 실제 배너·소리·잠금 화면 탭·시간대 변경·iPhone 13은 미검증. Watch 구현은 하지 않았고 준비만 [native-watch-prep.md](native-watch-prep.md).
- [PR #52](https://github.com/h3clo/hazeflow/pull/52) 병합. Pages [43052476784](https://github.com/h3clo/hazeflow/actions/runs/43052476784) success.

### 2026-11-11 Cursor · Live Activity 시뮬레이터 시나리오

- 디버그 빌드에서만 `HAZE_N2_FIXTURE`가 실제 활동 저장·대표 변경·종료를 호출한다. 상태는 `live-activity:{status}:{recordId}:{count}`.
- iPhone 17 / iOS 27.2: 재실행 후 슬롯 1개 유지, 대표 전환 후 종료하면 슬롯 0. `N1SmokeUITests` 2건도 통과. `npm test` 626 pass / 7 skip.
- 웹뷰 스크롤은 끄고 페이지 `main`이 스크롤한다. 잠금 화면 픽셀과 iPhone 13은 미검증.
- [PR #48](https://github.com/h3clo/hazeflow/pull/48) 병합. Pages [43044391543](https://github.com/h3clo/hazeflow/actions/runs/43044391543) success.
- 다음: **N3 iOS 로컬 알림.** Watch·원격 푸시·Android는 시작하지 않음.

### 2026-11-11 Cursor · iPhone Live Activity 첫 구현

- 대표 활동 하나만 `HazeLiveActivity` 슬롯에 둔다. 페이로드는 `ongoingActivities`와 `resolvePrimaryActivity`. 제목은 첫 줄 42자. 진행 중이 없으면 `end: true`.
- 네이티브는 있으면 첫 활동을 갱신하고 나머지를 끝내며, 없으면 `Activity.request(..., pushType: nil)`. 경과 시간은 `Text(timerInterval:)`. 상태 문구는 `live-activity:{status}:{recordId}`이고 활동 본문은 넣지 않는다.
- 겹친 JS 호출은 마지막 페이로드만 브리지로 간다. 네이티브 적용은 actor 직렬화. 미지원·오류는 `unsupported`이고 웹 저장은 그대로다.
- 키보드가 레이아웃 높이를 줄인 채 남지 않도록 네이티브 viewport에 `interactive-widget=resizes-visual`을 넣고, 키보드가 닫히면 웹뷰 frame·contentInset을 되돌린다.
- 검사: `npm test` 625 pass / 7 skip · `npm run build` · `verify:native-n2`. iPhone 17 / iOS 27.2 `N1SmokeUITests` 2건, `N2ActivityUITests` 1건 통과. 잠금 화면 픽셀, 앱 강제 종료 후 표시, iPhone 13, iOS Supabase는 미검증.
- [PR #46](https://github.com/h3clo/hazeflow/pull/46) 병합. Pages [42980778420](https://github.com/h3clo/hazeflow/actions/runs/42980778420) success. 잠금 화면 픽셀과 iPhone 13은 계속 미검증.
- 다음: Watch·원격 푸시·Dynamic Island 전용 UI·Android는 시작하지 않음.

### 2026-11-11 Cursor 자동화 · Life 날짜 알약

- 선택: Life Today 날짜 알약이 항상 「오늘」이고, 숨긴 날짜 막대의 「오늘」 버튼도 쓸 수 없던 사용성 버그. 스키마·계정·Classic 전환은 그대로.
- `lifeDayHeader`: 오늘이 아니면 알약에 `M월 D일`, `data-act=today` 「오늘로 이동」. 820px 이하 터치 44px·도구는 제목 아래. 741–820px에서 전체 폭 좌측 사이드바가 본문을 덮던 것을 하단 바로 수정.
- 검사: 충돌 전 `npm test` 613 pass / 6 skip · sandbox `life-date-pill` 1280·375·768·다크. main 병합 충돌은 가이드·인계만. `style-life.css`의 네이티브 셸과 알약 스타일은 함께 남음.
- 실계정 왕복 없음.

### 2026-11-11 Cursor · 실 iPhone 셸 (하단 탭·상태바·확대)

- 하단 탭은 폰 너비에서 스크롤 컨테이너 밖(`body>aside`, `position:relative`). 상태바는 `contentInset: never`, `viewport-fit=cover`, iOS 26 scroll edge effect 숨김. 네이티브 입력은 16px, `ios.zoomEnabled`로 핀치 확대·축소.
- [PR #44](https://github.com/h3clo/hazeflow/pull/44) 병합. Pages [42973323039](https://github.com/h3clo/hazeflow/actions/runs/42973323039) success. iPhone 17 / iOS 27.2 `N1SmokeUITests` 2건 통과. 핀치·잠금 화면·실기기 스크롤 제스처는 미검증. QA env 없음. Live Activities는 계획 문서만.
- [PR #42](https://github.com/h3clo/hazeflow/pull/42) 병합. Pages [42973499894](https://github.com/h3clo/hazeflow/actions/runs/42973499894) success. 충돌 해소 후 616 pass / 7 skip.
- 다음: **N2**. Live Activity·Watch는 시작하지 않음.

### 2026-11-11 Cursor · N1 iOS 시뮬레이터 스모크

- 브랜치 `cursor/native-n1-ios-smoke` · PR #43. Xcode 27.2는 `DEVELOPER_DIR`로만 사용. `xcode-select`는 Command Line Tools 유지.
- iPhone 17 / iOS 27.2 시뮬레이터 빌드 성공. `N1SmokeUITests`가 주요 화면, 로그인 폼(제출 없음), `N1simcheck` 로컬 저장·재실행을 통과.
- `npm test` 613 pass / 7 skip · build · `diff --check`. QA env 없음 → Supabase 로그인·동기화 미검증. 서명 팀 없음 → 실 iPhone 미설치.
- 로컬 전용 커밋 `e958a41`은 `backup/local-undo-capture-end-20261111`에 보존. `origin/main`과 `app.js`·`style.css`·가이드·인계가 충돌하므로 N1에 넣지 않음.
- 다음: **N2**. Live Activity·Watch는 시작하지 않음.

### 2026-11-12 Cursor · 할 일 여러 줄 붙여넣기 (개인정보 보호)

- `task-bulk-paste.js` + 할 일 화면「여러 줄 붙여넣기」: 미리보기 후 로그인 계정에만 저장, 날짜+제목 중복 건너뜀.
- 테스트는 가상 예시·IndexedDB 네임스페이스·RLS만. 실제 개인 목표 문구·공개 JSON 없음.
- PR #50 공개 시드 제거(PR #51) 상태 유지 · Pages 404.

### 2026-11-12 Cursor · 개인 할 일 시드 공개 제거 (긴급)

- PR #50로 Pages에 올라간 개인 생활 목표 JSON·생성기·안내 문서·단위 테스트를 삭제.
- `AGENTS.md`·`.gitignore`·`docs/privacy-personal-data.md`에 Git/`public/` 금지 규칙 추가.
- 실계정·기존 IndexedDB/Supabase 기록 미삭제. Git 히스토리 rewrite 없음(과거 커밋·PR에 잔존 가능).

### 2026-11-12 Cursor · (철회) 생활 루틴 주간 할 일 JSON

- 공개 `public/imports` 시드는 개인정보 노출로 후속 PR에서 제거. 내용은 여기에 다시 적지 않음.

### 2026-11-11 Cursor · PR #40 병합 + N0 iOS 우선 환경 검증

- PR #40 merge `df498dc`. 우선순위 재정렬: iPhone → Watch → Android → DeX.
- N0: `build:app`·`cap sync` 통과 · `scripts/verify-native-n0.mjs` · unit. Linux에 Xcode/Android SDK 없음 → 시뮬·실기기·APK 미실행.
- 문서 `native-n0-verification.md`. Live Activity 등 **기능 미착수.**
- 다음: 사용자 Mac에서 **N1 iOS Simulator 스모크**.

### 2026-11-11 Cursor · 네이티브·Watch·Samsung DeX 설계 문서 (구현 없음)

- `docs/native-execution-plan.md`: Capacitor iOS/Android · Watch SwiftUI · **DeX=웹/PWA 우선**(전용 앱·UA 분기 금지) · PR N0/D1/N1–N8 · Playwright 창 리사이즈(D1) · 실기기-only §9.5 · 동일 Supabase 계정.
- `native-readiness.md`·가이드·`mobile-app.md` 링크 갱신. **네이티브/DeX 코드 미작성.**
- 다음(승인 후): D1 또는 N1. 현재는 설계만.

### 2026-11-11 Cursor · CI live QA secrets + 첫 실행 통과

- GitHub Actions secrets 6개 브라우저로 등록(CLI secrets write 403).
- workflow_dispatch run 42875539394 success: sandbox live 1–10 통과(6 pass/2 skip 가드).
- 다음: native-readiness만. 구현 금지.

### 2026-11-11 Cursor · Supabase live QA GitHub Actions

- 워크플로 `supabase-live-qa.yml`: workflow_dispatch + 주1회 cron. PR/`pages.yml`과 분리.
- `scripts/run-supabase-live-qa.mjs` + `npm run test:live-supabase`: 무시크릿→실제 서버 미검증, 부분→fail, 정상→live 실패 시 fail.
- Secrets 등록은 사용자 최소 단계(에이전트 403). Environment 선택 사항.

### 2026-11-11 Cursor · PR #36 병합·Pages 배포 확인

- tip `8cb0098` · Actions 42869536615 success · Pages `main-Bbya24zg.js` · Last-Modified ≈ deploy.
- 다음: native-readiness만. 구현·Watch 금지. Xcode 약관·Android Studio는 사용자 PC.

### 2026-11-11 Cursor · PR #36 병합 전 최종 점검 + 네이티브 준비 문서

- 격리: QA auth 2 · QA `main` 0 · live sandbox 0 · tombstone 28 → QA sandbox만 물리 삭제. 개인/`main` 미변경.
- 비밀: `.private/hazeflow-sync-qa.env` gitignore·히스토리 없음. Artifacts에 JWT/비밀번호 없음. 문서 placeholder만.
- 빌드: 시크릿 없이 `npm test` 611/6skip · `build` OK. PR 브랜치 Actions 체크 없음(`pages.yml`은 main만).
- 네이티브: `native-readiness.md`에 순서·도구·권한·무료 제약 정리. **구현 시작 안 함.**

### 2026-11-11 Cursor · 실 Supabase 라이브 스위트 통과 (옵션 D)

- 사용자: 브라우저로 직접 구성 요청. Dashboard 세션은 만료 → MCP SQL로 QA Auth 2명 생성·비밀번호 로테이션. 개인/`main` 미변경.
- 실행: `.private/hazeflow-sync-qa.env`(gitignore) · `node --test tests/supabase-live.optional.test.js` → **6 pass / 1 skip**.
- 수정: 시나리오 9에서 `in(item_key)` 대신 `eq` 단건(JSON 키 쉼표). 실패는 제품 버그 아님.
- 다음: PR #36 병합. 네이티브는 native-readiness만 · 구현 금지.

### 2026-11-11 Cursor · 실사용 프로젝트만 있을 때 라이브 QA 경로

- 사용자: 두 무료 프로젝트 모두 실사용 → pause/새 프로젝트 불가.
- 대응: **옵션 D** — 같은 `hazeflow`에 테스트 전용 Auth 2명 + Secrets. 하네스는 `sandbox`·RLS로 개인/`main`과 분리. 유료 branch 불필요.
- 문서: `supabase-live-qa.md`·가이드 다음 시작점 갱신. 시크릿은 사용자가 Dashboard에만 넣고 채팅에 값 금지.

### 2026-11-11 Cursor · 실 Supabase 라이브 QA 시도 + 하네스/선행 문서

- 사용자: PR #34–35 이후 실제 Supabase 10시나리오 통합 검증. 격리만. 네이티브 구현 금지·다음 순서만.
- 조사: 에이전트 Secrets 공란 · GH secrets 403 · 운영 `hazeflow` auth 1명·기록 보존 · `family flow` 비관련.
- 시도: `hazeflow-sync-qa`(eu-west-3) 생성 → **무료 프로젝트 2개 한도**로 거부. Branch ≈$0.01344/h는 미합의라 미생성. 운영 DB 시험 쓰기 없음.
- 코드: `tests/supabase-live.optional.test.js` — `p_changes` 수정 + 시나리오 1–10(시크릿 없으면 skip). 문서 `supabase-live-qa.md` · `native-readiness.md` · 가이드 갱신.
- 다음: 옵션 D(동일 프로젝트 QA 유저) 우선. A/B/C는 여유 있을 때만.

### 2026-11-11 Cursor · 대표 활동 계정 동기화 + sync 회귀

- 사용자: 실 Supabase 통합 검증(격리 계정) + 대표 활동 기기 간 동기화. 네이티브/Watch 금지. 스키마 위험 변경 사전 승인.
- 구현: `preferences.activityUi`를 sync-state에 편입, LWW(`primaryUpdatedAt`→`primaryUpdatedBy`). app `set-primary-activity`가 계정 state에 기록·로컬 캐시 미러·`account.sync()`.
- 검사: `npm test` **610** · PGlite RLS에 preferences 행 · sync 동시 독립 활동/충돌 · `tests/activity-primary-sync.test.js`. optional live 테스트는 시크릿 없으면 skip.
- **차단:** CI/에이전트에 격리 테스트 계정·전용 프로젝트 시크릿 없음. 운영 `hazeflow`/`family flow`에 시험 데이터 미기록.
- 다음: 테스트 계정 시크릿 바인딩 후 optional live · Pages 배포 확인.

### 2026-11-11 Cursor · 활동 2.0 Playwright e2e + 대표 선호 버그

- 사용자: 활동 2.0 10시나리오 Playwright 자동 검증(데스크톱·375·가능 시 Pages)·sandbox만·실패 시 수정 PR·병합·배포.
- 추가: `@playwright/test` · `playwright.config.mjs` · `e2e/activity-2.0.spec.js` · `e2e/helpers.js` · `npm run test:e2e` / `test:e2e:pages`.
- 로컬: desktop+mobile 시나리오 1~10 통과(9 passed · pages 스킵). Pages smoke 통과(`?sandbox` 상대 경로로 `/hazeflow/` 유지).
- 발견 버그 → PR #31: 대표 id IndexedDB 마커 오염 · 선택창 닫을 때 `pendingCaptureStart` 미해제.
- 검사: `npm test` **599** · build · e2e. **실계정 sync e2e 없음**(단위/IndexedDB 오프라인만).
- 다음: #31·e2e PR 병합 후 Pages 재배포 · live에서 시나리오 6(대표 유지) 재확인.

### 2026-11-10 Cursor · 자율 병합·배포 + 활동 2.0 PR A/B

- 사용자: 일반 기능은 테스트·리뷰·무결성 통과 시 **병합→배포→다음** 자율. F·네이티브·비가역만 중단.
- PR A #23 merge `0a9928e`. PR B: `activity-start-confirm.js` · 캡처 확인 UI · independent 태깅.

### 2026-11-10 Cursor · 활동 시스템 2.0 PR A (도메인만)

- 사용자: PR A만 승인. B~G·네이티브·Watch 금지. 전역 schema v3 안전성 검토 → **기록별 플래그** 채택.
- `activity-timing.js` + `domain-time.js`. 레거시 체인은 다음 **레거시**만. 독립은 명시 end만. `sumActivityMinutes` / `mergedElapsedMinutes`.
- 물질화 불필요(독립이 체인 이웃 제외). 캡처·화면 미변경. 대표 활동 sync는 문서 제안만.
- 검사: `npm test` 586 · build · `diff --check`. **병합·배포 없음. PR B 대기.**

### 2026-11-10 Cursor · 홈 화면 노란 구름 아이콘

- 사용자: 첨부 노란 구름으로 PWA 192/512·apple-touch·favicon 교체, 캐시 무효화 파일명, UI/데이터 미변경, Pages 배포.
- `*-haze-cloud-20261110.png` + `manifest.webmanifest`, 구 `favicon.svg` 제거.
- tip `f84c474` · PR #22 · Actions #42833697783 success · live 아이콘/manifest 200 확인.

### 2026-11-10 Cursor · 데이터 안정성 점검·회귀 테스트

- 사용자: PR #6–#20 기준 백업·운동휴식·stale/동기화 안정성 점검 + 누락 회귀. 이후 keep/동시 id/복구 전환 검토. 「병합 ㄱ」→ main 병합·Pages 배포.
- 추가: `tests/data-stability-regression.test.js` · `withImportedPhotos(keep)` · 동일 id retain · 복구 importKey 격리 테스트.
- tip `4dcbcf7` · PR #21 · Actions #42829622525 success · live `app-CVOZP2tV.js`에 `4dcbcf7` 확인. **실기기·실계정 미검증.**

### 2026-11-09 Cursor · 자동화 자율 범위 + 캡처 추가 설정 좁은 폭

- 사용자: 11/15까지(문서상 ~11/16 00:00 KST) Automations가 “승인 미완료 없음”만으로 종료하지 말고, 조건 충족 미완료 1건을 자동 선정·PR(병합/배포 금지).
- 문서: `AGENTS.md`·`PROJECT_GUIDE.md`에 **자동화 자율 범위** 기록. 우선순위 버그→a11y→사용성→반응형→테스트→내보내기/복원. 실계정 동기화·마이그레이션·결제 원장·대규모 기능 제외.
- 이번 런 선정: 좁은 폭 캡처「추가 설정」터치(summary 44px)·분류 그리드 6열→4열(Classic/Life). `tests/capture-extra-settings.test.js`.
- 검사: `npm test` · `build` · `diff --check`. **병합·Pages 배포 없음.**

### 2026-11-10 Cursor · 영상 즐겨찾기 구현

- 사용자: 시안 v2 승인 → 구현.
- `kind:'영상'` · 세션/캡처 접힘 선반(최근 3) · 즐겨찾기 목록·검색 · 외부 열기 + lastOpenedAt.
- tip `9e5a52d` · PR #20 · Actions #42816357028 success · live 확인.

### 2026-11-10 · 휴식 자동저장 구현 + 영상 시안 v2

- 사용자: 영상은 늘 뜨면 안 됨·수십 개 대비·접힘. 휴식 저장해 달라. 시안 다시.
- 시안 v2: 기본 접힘·최근 3·전체는 즐겨찾기. `workout-video-favorites.html` 교체.
- 구현: `workoutRests` 선택 필드 · `다음 세트 시작` 시 경과 저장 · 평균 요약. 영상 앱 코드 없음.
- tip `39be17e` · PR #19 · Actions #42815359679 success · live 확인.

### 2026-11-10 · 휴식 자동저장 확정 + 영상 즐겨찾기 시안

- 사용자: 휴식은 계산된 값만 저장·수동 입력 불필요. 유튜브 즐겨찾기는 **시안만**.
- 문서: `WORKOUT_UX.md` 휴식 확정. 시안 `docs/design-mocks/workout-video-favorites.html`. 앱 코드·스키마 없음.

### 2026-11-10 Cursor · 세트 완료 표시·종목 끝 큐

- 사용자 피드백: 완료됨≈버튼 혼동, 3세트 후·다음 종목 추가 후에도 휴식 타이머 잔존, 종목 끝 시 자극/추가 바로 노출, 휴식 초 저장·유튜브 즐겨찾기·헬스장 이후 홈트/등산.
- 구현: 완료=상태 표시+되돌리기, 마지막 세트/한 줄 추가 시 휴식 종료, 종목 완료 큐에 자극·추가. 휴식 스키마·유튜브는 문서만(미승인).
- tip `e15de00` · PR #17 · Actions #42766391662 success · live 확인.

### 2026-11-10 · AI 운동·루틴 추천 (기록만)

- 사용자: 나중에 AI로 운동 추천·루틴 추천도 하면 좋겠다. **후순위 기록만 · 구현하지 말 것.**
- 가이드 P3에 추가. 착수·설계·코드 변경 없음.

### 2026-11-10 Cursor · 일정·할 일 삭제 stale 가드

- 버그 보호: `eventEditor`/`taskEditor` 삭제 버튼에 `originalAttribute` (가계부와 동일). 없는 id로 열면 편집창을 열지 않음.
- 검사: `tests/stale-delete-guard.test.js` 보강. 스키마·실계정 불변.
- tip `c72c82c` · PR #15 merged · Actions #42761685428 success · live 확인.

### 2026-11-10 Cursor · iCloud 범위 분리 + 달 이동 a11y

- 사용자: iCloud(I0–I3)는 다른 프로젝트에서 진행 → 이 저장소 AI는 비관여. 할 수 있는 소폭부터 계속.
- a11y: Life `‹›`에「이전/다음 날짜」, 기록 `month-prev/next`에「이전/다음 달」`aria-label`. Classic 날짜바는 기존 유지.
- tip `1c90388` · PR #14 merged · Actions #42760336135 success · live 라벨 확인.

### 2026-11-10 Cursor · Classic 오늘 일기 미리보기 접힘

- 사용성: Classic `dayWorkspace`의 `day-memo`를 `classic-diary-fold`로 기본 접힘(summary 44px). 일기가 있으면 요약 한 줄, 없으면「일기 · 하루 마감」. Life·스키마·동기화 불변.
- 검사: `tests/classic-diary-fold.test.js` · `npm test` · build · `diff --check`.
- tip `7b98c9c` · PR #13 merged · Actions #42759763321 success · live `classic-diary-fold` 확인.

### 2026-11-10 Cursor · Classic 오늘 건강 요약 접힘

- 사용성: Classic Today에서 `healthDayStrip`을 Life와 같이 기본 접힘(`classic-health-fold`, summary 44px). 건강 데이터 없으면 블록 자체 없음. Life `life-health-fold`·스키마·동기화 불변.
- 검사: `tests/classic-health-fold.test.js` · `npm test` **538** · build · `diff --check`.
- tip `b1c340f` · PR #12 merged · Actions #42759069131 success · live `classic-health-fold` 확인.

### 2026-11-10 Cursor · 열린 PR 일괄 main 병합·Pages 배포

- 사용자 승인: CI(로컬 test/build) 후 배포 가능한 열린 PR 전부 main 배포.
- 병합: #4 시안 문서, #6 캡처 추가설정 좁은 폭, #7 가계부 도구 접기, #8 가계부 stale 삭제, #9 자산 스냅샷 stale 삭제, #10 일정·루틴·사진·운동 shown-status 가드, #11 백업 export/import 게이트 테스트.
- 검사: `npm test` **536** · `npm run build` · `git diff --check`. 스키마·실계정·마이그레이션 없음.
- 문서 충돌은 `PROJECT_GUIDE`/`handoff`를 통합 상태로 정리. 코드 충돌은 `stale-delete-guard` 테스트만 수동 병합(가계부+자산).
- tip `90459c5`. Actions #42758126437 success. 복구 태그 `pre-deploy-before-batch-2026-11-10`=`a2930e6`. Life 태그 유지. Pages 번들 `app-Ct7AFvn1.js`에 build id 확인.

### 2026-11-09 Cursor · Today Life Pages 배포

- 검증 후 PR #5만 `main` 병합(`794d24f`). 태그 `pre-deploy-before-life-2026-11-09`=`bdffffb`. Actions #42591226027 success → https://h3clo.github.io/hazeflow/
- Life: 설정→Today 화면 디자인→새 디자인. `*-ui-design` 로컬만, schemaVersion 2·IndexedDB/Supabase 기록 구조 불변.
- PR #3은 #5에 포함된 상위 커밋으로 merged 표시.

### 2026-11-09 Cursor · Today Life 페이지 응집력

- 요청: 시안 100%보다 **한 페이지 안 요소가 동떨어져 보이는 갭**이 문제. 임의 개선 허용.
- 변경: `style-life.css` 간격/그림자/크롬 축소·중첩 Classic 평탄화·`life-top` 묶음. `sky-card.jpg`가 시안 스크린샷이던 것을 하늘 크롭으로 교체. Classic/저장 로직 불변.
- 검사: `npm test` 515 · build · `diff --check`. sandbox before/after `/opt/cursor/artifacts/life-cohere-before-after.png`. **미배포.**

### 2026-11-09 Cursor · Today Life 시안 시각 재구성

- 요청: CSS 덧씌우기 해제. Life Today DOM/레이아웃을 공유 시안에 가깝게 재구성. Classic·전환·저장 로직 유지. 실사 에셋 사용.
- 구현: `dayViewLife` 전용 헤더·진행 패널·3열 카드. `public/life/{leaves-corner,sky-card,activity-hero}.jpg`. 진행 숫자는 일정/루틴/기록/할 일 실제값만(시안 예시 운동·식사·공부 목표 비재현).
- 검사: `npm test` 515 · build. sandbox 시안↔렌더 나란히 `/opt/cursor/artifacts/life-design-v2/side-by-side.png`. Classic 회귀·820/390 캡처.

### 2026-11-09 Cursor · Today Life 디자인 모드 (A안 1차)

- Classic 보존 + Today Life 스킨 초안. 이후 시안 근접 재구성으로 대체.

### 2026-11-09 Cursor · 데이터 이동성 원칙 정정 (문서만)

- Obsidian 교훈을 Markdown 선호가 아니라 **Export→나중에 Import·재사용**으로 정정. IndexedDB·Supabase 유지. `PRODUCT_VISION` 3.9·7절 갱신. 기존 JSON/CSV/문서·사진 백업 경로만 현황 기록. 새 Import/Export·스키마 변경 **미구현**.

### 2026-11-09 Cursor · 제품 철학 재공유 (문서만)

- Notion식 다중 뷰·즉시 반영, 데이터 소유(이후 이동성으로 정정), 「기록은 가볍게 / 돌아보기는 깊게」, 라이프 대시보드 UI, 설계 원칙 6가지를 `PRODUCT_VISION.md` 3.7–3.11에 반영.
- 시안 A/B 기각·레퍼런스 대기 유지. 스키마 변경·다중 뷰/DnD 전면·대규모 UI는 미착수.

### 2026-11-09 Cursor · UI 시안 기각 · 디자인 중단

- 사용자: 시안 A·B·혼합 **모두 미채택**. 추가 변형·기존 시안 수정 금지. 레퍼런스 이미지 기준 재개 전까지 **대기**.
- 앱 코드 수정 없음. 시안 문서는 보존.

### 2026-11-09 Cursor · UI 시안 2안 + AI 사진 일기 아이디어 (코드 미적용)

- 기존 문서: 로컬/외부 **텍스트** 일기 초안만 있음. **사진+글 조판형 AI 사진 일기**는 제품 방향으로 정리된 적 없어 [UI_DESIGN_DIRECTIONS.md](UI_DESIGN_DIRECTIONS.md)에 향후 아이디어로 추가.
- 시안 HTML: `docs/design-mocks/direction-a.html`(Clear Desk/Soft Spread), `direction-b.html`(Signal Desk/Ink Archive). Today·돌아보기 · Desktop/iPad/iPhone.
- 앱 JS/CSS 리뉴얼 없음. → 이후 시안 기각으로 디자인 중단.

### 2026-11-09 Cursor · 제품 UX 위계 (방향 1)

- 진단: 빈 날 Today `.day-agenda` 280px 구멍, 주간 회고「나의 주간 회고」하단, 비교는 기간이 아니라 그날 스냅샷.
- Today: 기록열 DOM 선행·그리드 `1.15fr 1fr 1fr`, 빈 아젠다 `min-height:0`, 주간 스트립 `details` 접기.
- Review: 회고 폼 상단, 집계/차트 `details.review-metrics`. Compare: 스냅샷 카피 + `compare-discovery` + 일기/사진 칩.
- **보류:** 전면 비주얼 리뉴얼, 월/연 구간 UI, Reflect IA 대규모 재정렬(방향 2는 효과 부족 시만).
- 검사: `tests/feature-ui-hierarchy.test.js` · `npm test` · build · sandbox. 스키마/동기화/실계정 불변. Pages 미배포.

### 2026-11-09 Cursor · 되돌리기·알림 겹침

- 세트 삭제를 되돌리면 원문은 돌아와도 완료 표시는 지운 뒤 인덱스에 남았다. 원문이 바뀐 기록의 완료 표시만 버린다.
- 좁은 화면에서 알림이 하단 종료 막대 위에 겹쳤다. 진행 중일 때는 종료 막대 위로 올린다.

### 2026-11-09 Cursor · 세트 삭제 시 완료 표시

- 앞 세트를 지우면 `item:set` 완료 표시가 그대로라 다음 세트가 완료된 것처럼 보였다.
- 지운 세트 표시는 버리고, 그 뒤 표시만 한 칸 당긴다. 다른 기록의 표시는 유지. 백업·동기화 형식은 그대로.
- 390px 이하에서 세트 완료·추가·삭제·중량 입력 높이를 44px로 맞춘다.

### 2026-11-09 Cursor · 새로고침 후 세트 완료·휴식 대기

- 진행 중 기록의 세트 완료 표시는 메모리만이라 새로고침 시 풀렸다. `ready`(다음 세트 시작 직후) 휴식도 sessionStorage에 없었다.
- 둘 다 이 탭 sessionStorage에만 둔다. 백업·동기화·스키마에는 넣지 않는다. 활동이 끝나면 해당 기록의 완료 표시는 지운다. 지난 목표 휴식은 복원하지 않는다.
- 러닝머신 `속도 분` 문법과 경사 미요구는 기존 파서 그대로다.

### 2026-11-09 Cursor · 캡처 저장 후 휴식 잔존

- 캡처 초안에서 세트 완료로 시작한 휴식은 `source:'capture'`라 `shouldKeepRestTimer`가 항상 유지했다. 저장으로 초안이 지워지면 호스트가 사라져 위젯이 화면 위에 남았다.
- 끝난 활동·짧은 기록·근력 세트가 아닌 종목은 휴식을 끈다. 종료 없는 진행 중 근력만 새 log 앵커로 옮긴다. 오늘 하루 화면의 초안에 해당 근력 종목이 없으면 캡처 휴식을 유지하지 않는다.
- 검사: `tests/rest-timer.test.js` 통과 후 `npm test` 506 · `npm run build` · `git diff --check`. sandbox `rest-cdp-save`: 세트 완료 후 종료 없이 저장하면 휴식 1개가 진행 중 세션 안에 남고 원문은 새로고침 후에도 유지. `rest-cdp-finish`: 시작과 같은 종료 시각으로 저장하면 휴식은 숨고 세트 완료 버튼은 없음. 같은 탭 새로고침의 휴식 시계 복원은 이번 브라우저 확인에 포함하지 않음.
- 스키마·계정·실데이터 변경 없음. main·Pages 배포 없음.

### 2026-11-08 Cursor · 전체 UX·기술 품질 감사 (로컬)

- 범위: Today·계획·기록·돈·돌아보기, 375/1280, 콘솔·a11y·저장 경로. sandbox `ux-audit-nov8`. 실계정·스키마·데이터 삭제 없음.
- **P0 수정:** 활동 종료 후에도 휴식 위젯이 남는 문제 → `shouldKeepRestTimer` + render/`finish-activity`의 `syncRestWithSession`. 테스트 추가.
- **P1 수정:** sticky `.ongoing-finish-bar`와 아젠다 `■ 활동 끝내기` 중복 제거(대표 진행 중만 sticky) · 하위 메뉴 `aria-current="false"` 제거(`renderNavigation`만 유지) · 다크모드 primary 대비 `--accent-fill:#3f6fd0`(측정 4.78:1).
- 검사: `npm test` **505** · build · `diff --check` · sandbox 종료→rest hidden·아젠다 finish 0·finance 비활성 aria null.
- **P1/P2 제안(미구현):** 캡처 종료시각이「추가 설정」접힘 · 오늘 화면 스크롤 길이 · 가계부 상단 도구 밀도 · Q4-B 2·4~6 · 공부 일시정지.
- **미검증:** 실기기·백그라운드 타이머·실계정 동기화·사진. **push·Pages 없음.**

### 2026-11-08 Cursor · Pages 배포 (`b17f5cf`)

- 사전: 스키마 bump 없음 · `captureActivityEnd`는 기존 `endDate`/`endTime` · `workoutSetDone` 비동기화 · 기록 삭제/실계정 시험 없음.
- 일반 push `731cbbc`→`b17f5cf` (force 없음). tip `54bdc39`+`b17f5cf`.
- Actions [Run #101](https://github.com/h3clo/hazeflow/actions/runs/42489282618) success (build 26s · deploy 10s).
- Pages https://h3clo.github.io/hazeflow/ · `assets/app-CtR-TtyP.js`에 `b17f5cf`·`운동 중`·`data-rest-primary`/`complete-set` 확인. account 버지도 `b17f5cf`.
- **실기기·로그인 왕복 미확인.** 운영 데이터 초기화/자동 복구 없음.

### 2026-11-08 Cursor · 한 손 휴식·QA 책임·배포 전 자체 QA

- QA 책임: 사용자는 UX만. Cursor가 회귀/IndexedDB/동기화 위험/통계/날짜·시간/375·다크/콘솔·test·build를 자체 검증. 격리 sandbox만. 미검증은 완료로 쓰지 않음. `AGENTS.md`·`PROJECT_GUIDE.md`.
- UX: 휴식 위젯 같은 자리 `다음 세트 시작`→`ready`→`세트 완료`(종목 내 첫 미완료만). 세션 한 줄 추가·골라 담기를 세트 아래. kg/회 입력 뒤 단위. `.small-button.primary` 대비.
- 수정: 종료된 오늘 기록에서 세트 완료/휴식 숨김(진행 중·캡처만). `complete-set` 연속 탭 가드.
- 검사: `npm test` **504** · build · `diff --check`. sandbox `qa-predeploy-54b`: 같은 자리 흐름·추가 하단·캡처 종료 240분·새로고침 text 유지·종료 후 set-done 0·375/다크·콘솔 없음.
- **미검증:** 실기기·백그라운드 타이머·실계정 Supabase 왕복·사진 실기기. ready 상태는 sessionStorage 미저장(새로고침 시 세트 행으로 이어감).
- 후속: `b17f5cf` Pages 배포 완료(위 항목).

### 2026-11-08 Cursor · 세션 제목·휴식·사후 종료·세트 없는 UI

- 표시: `workoutSessionHeading`/`workoutSessionSummary` — `운동 중`/`운동`+요약. `text` 불변.
- 휴식: 종목 근처 자유 휴식, 목표 60/90/120 details. 순서 비강제.
- 사후: 캡처 추가 설정에 선택 종료 날짜·시간 → `captureActivityEnd` → 기존 `endDate`/`endTime`. memo는 숨김.
- UI: 종목 한 줄 추가 유지, 골라 담기 details, 느낌은 strength 또는 기존 feedback.
- 검사: `npm test` · build · `diff --check` · sandbox 375/다크. **로컬 커밋만. 푸시·Pages·계정·스키마 마이그레이션 없음.**

### 2026-11-08 Cursor · UX Pages 배포 (`94317ce`)

- 일반 push `79a070d`→`94317ce` (force 없음). tip에 `2236adf` UX + `94317ce` 문서.
- Actions [Run #100](https://github.com/h3clo/hazeflow/actions/runs/42484621115) success (build ~20s · deploy ~10s).
- Pages https://h3clo.github.io/hazeflow/ · 배포 번들에 `live-workout-session`·`ongoing-finish-bar` 확인.
- 계정·마이그레이션·Q4-B 2·4~6 없음. 다음: iPhone에서 진행 중 운동 종목 추가·종료 바·캐시 새로고침.

### 2026-11-08 Cursor · 실사용 UX(세션 카드·종료 바)

- 승인 범위: 새 탭/스키마 없음. `app.js`·`style.css`·관련 테스트·가이드.
- 진행 중 운동: record-column `.live-workout-session`(모바일 order -1)·상단 한 줄 추가·세트/휴식/자극/골라 담기 재사용·아젠다 compact.
- 종료: `.ongoing-finish-bar` + `finish-activity`. `activityIntervals`/명시 end 로직 미변경.
- 검사: `npm test` **498** · build · `diff --check`. sandbox `ux-session`(5177): 종목 추가 보존·연속 클릭 busy·긴 제목 말줄임·일반 활동 바만·375에서 nav 비겹침·다크 배경.
- **로컬 커밋만. 푸시·Pages·계정·마이그레이션·Q4-B 2·4~6 없음.** 다음: 배포 승인 또는 P0 실기기.

### 2026-11-08 Cursor · Pages 배포

- 사전 점검 통과 후 `bb06cfc`→`340a8ff` 일반 push (force 없음).
- Actions Run **#99** `42474818597` success · build 25s · deploy 9s · 총 41s.
- URL: https://h3clo.github.io/hazeflow/ · sandbox 스모크: 기록 진단·CSV 미리보기·공부 자동 분류.
- **계정 데이터 수정·마이그레이션·Q4-B 2·4~6 없음.** 실기기 미확인. 다음: P0.

### 2026-11-08 Cursor · Q5 통합 회귀

- 자동: `npm test` **496** · `build` · `diff --check`.
- vs `origin/main`: 로컬 ahead(활동·운동·money 1+3 + Q5 문서). 변경 핵심: 활동 UX, 운동 자극/세트/휴식, money 진단·CSV 미리보기, 문서.
- sandbox `q5reg`/`q5w`(5176): 「영어 공부 시작」→공부·저장, 수동 분류 유지, `스쿼트 60 10 3` 세트 수정·추가·삭제·한 줄 추가·「휴식 경과」위젯, 진단·CSV 미리보기(저장 버튼 없음), 375 넘침 없음, 다크모드 `light`→`dark`.
- 사진·동기화·오프라인: 기존 단위 테스트 통과. **실기기·계정·푸시·배포 없음.**
- Pages: `push` to `main` / `workflow_dispatch`. 데이터: optional `workoutPlan`·`exerciseMuscles`만. Q4-B 2·4~6 미구현.
- 다음: 배포 승인 또는 P0 실기기.

### 2026-11-08 Cursor · Q4-B 단계 1+3

- 단계 1: `money-diagnose.js` — 중복·같은 날·금액·주문 충돌·식사 orphan 등 **후보만** 보고. 원본 불변. 가계부「기록 진단」.
- 단계 3: `bank-csv-preview.js` — 헤더 동의어·느슨한 날짜/금액·UTF-8/EUC-KR 디코드·중복 **후보**. 미리보기만, 저장 경로 없음. 합성 CSV 테스트.
- 기존 `money` CSV 가져오기·쇼핑 흐름 유지. `npm test` **496**·build. sandbox `?sandbox&device=q4b13`(5176): 「기록 진단」빈 후보 안내·합성 CSV 미리보기 3건·「저장하지 않아요」·가져오기 버튼 없음.
- **단계 2·4~6·푸시·배포·계정 변경·마이그레이션 없음.** 다음: Q5 또는 P0.

### 2026-11-08 Cursor · Q3 브라우저 검증 + Q4-A 조사

- sandbox `?sandbox&device=q3v5`(5175): 3세트→3번째 12회 원문 분리, 한 줄 추가 시 기존 유지, 세트 완료→「휴식 경과」→다음 세트 시작으로 숨김, 과거(11-07)는 세트 완료 버튼 없음, 375폭 입력/버튼 겹침·뷰포트 넘침 없음(CDP 측정).
- 자동 테스트(세트 헬퍼·경과 초)와 브라우저 확인을 구분 보고. 백그라운드 타이머·실기기·배포는 미확인.
- Q4-A: `logs[].money` vs 원장 목표 매핑·단계 0~6. **구현·계정 변경 없음.** 권장 다음 승인: Q4-B 1+3.
- **푸시·배포 없음.**

### 2026-11-08 Cursor · Q3-B + Q3-C

- Q3-B: `workout-sets.js`로 한 줄 문법 유지·세트별 수정/추가/삭제·종목 한 줄 추가. optional `workoutPlan`(목표 스냅샷). text가 정본, 파괴적 마이그레이션 없음.
- Q3-C: `rest-timer.js` `startElapsed` — 오늘 세트 완료 시 경과 시작, 다음 세트 시작/완료 취소 시 종료. 과거·일괄 입력 미시작. 백그라운드 미보장.
- 검사 **490**·빌드. **푸시·배포·계정 변경 없음.** 다음: **Q4-A**.

### 2026-11-08 Cursor · Q0–Q2 + Q3-A

- Q0: 백업 브랜치 → `origin/main` FF → UX/계획 cherry-pick. Q1–Q2 활동 한 줄 UX·자동 분류. sandbox에서 「영어 공부 시작」→ 공부 배지 확인.
- Q3-A: 자극 교차는 UI/저장이 기록당 공유여서 발생. `exerciseMuscles` 종목별 분리 + `muscles` 합집합. 검사 **485**·빌드. **푸시·배포 없음.**
- 다음: Q3-B 세트 목표/실제.

### 2026-11-08 Cursor · 2주 개발 계획 (문서만)

- 조사 후 `DEVELOPMENT_PLAN.md` 작성·같은 날 **작업 큐로 개정**(요일 정정, 날짜 강제 배정 제거, 운동 Q3 우선 3종, 결제 Q4 조사 후 판정, iCloud I0–I3 미확인 시간). `PROJECT_GUIDE` 0번·P1·인계 맞춤. 원격 `WORKOUT_UX`·`payment-ledger-plan` 복원.
- 로컬 `main`은 `origin/main`보다 12커밋 뒤. 활동 UX 미커밋 보존. 앱 코드·iCloud·커밋/푸시 없음.
- 다음: Q0. 상세: [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md).

### 2026-11-07 · 공통 가이드 도입

- 사용자 요청: Gemini 등 다른 AI와 번갈아 작업해도 제품 목적·결정 이유·진행/남은 작업을 공유하고, 앞으로 작업할 때 이 문서를 갱신한다.
- 개발 로드맵을 앱 할 일에 쓰는 방식은 중단했다. 개발 전용 항목 8개(대기 7개 묶음·완료 1개 묶음)를 정상 삭제 경로로 삭제하고 동기화 완료 및 기존 개인 할 일 보존을 확인했다.
- 코드 기준 배포 `f8749e6`, 431 검사·빌드 및 일정/루틴 두 화면 UI 확인 완료. 이번 가이드 변경은 문서 작업이며 새 앱 기능 구현이 아니다.
- 다음 시작점: P0의 나머지 작성/편집 흐름 검토 또는 실제 아이폰 사진·동기화 재현. 결제 자료는 이동된 비공개 원자료 위치를 먼저 확인한 뒤 P1 대조를 진행한다.
- 문서 연결: 루트 `AGENTS.md`·`GEMINI.md` 및 README에서 이 문서로 진입한다. 상대 링크 존재 검사와 `git diff --check` 통과. 이번 변경은 문서만이며 기능 코드/개인 원자료를 포함하지 않는다.
- 문서 인계는 로컬 커밋으로 보관한다. 기능 변경이 없으므로 이번에는 `main`에 push하지 않고 별도 배포를 만들지 않는다. 이후 코드 배포 시 함께 반영할 수 있다.
- 작업 시점의 미추적 이미지/추출 스크립트는 건드리지 않았다. 다음 AI는 계속 실제 `git status`를 먼저 확인한다.

### 다음 작업자가 복사할 인계 양식

```text
날짜 / 작업자:
이번 범위와 사용자 결정:
변경 파일·커밋 (미커밋이면 명시):
실행한 검사와 결과:
웹/실기기/실제 자료 확인 범위:
배포: 안 함 / 대기 / 성공 + 버전·Actions 근거
남은 문제·재현 방법:
다음 시작점:
개인 자료 위치: 공개 문서에 민감 경로/내용을 쓰지 말고 비공개 기록으로 관리
```

### 2026-11-07 · 인계 문서 재점검

- `GEMINI.md`를 단순 링크에서 공식 상대 파일 import로 보완했다. CLI 문맥 확인/다시 읽기, 웹 채팅의 파일 전달, 다른 컴퓨터·브라우저 접근 범위와 로컬 미전송 커밋의 차이를 추가했다.
- CLI 자체를 실행하거나 Gemini의 실제 응답을 검증한 것은 아니다. import 대상 파일 존재와 문서 링크를 확인한다. 다른 AI가 지시를 항상 준수한다고 보장하지 않는다.
- 코드 검토에서 일기/생활 전체 폼 자동 저장의 다른 필드 덮어쓰기 위험을 찾았다. P0에 재현/설계 조건을 구체화했다. 다음 코드 작업의 우선 시작점이다.
- 문서 변경만 수행했고 새 기능 배포는 하지 않았다. 최신 앱 배포/431 검사 기준은 위 상태 그대로다. `85c59b0` 이후 로컬 문서 변경은 다른 장치/원격 AI가 보려면 전달이 필요하다.

### 2026-11-07 · AI 공통 인수인계와 자료 위치 (Codex)

- 사용자의 새 결정: Gemini뿐 아니라 어느 AI든 같은 가이드를 갱신하고 다음 AI가 그 변경을 읽어 이어받는다. 공통 지침에 문서 재독·최신 diff·근거 확인·동시 편집 방지·갱신 병합 규칙을 추가했다.
- 모델 비종속 진입점 `AI_START_HERE.md`를 추가하고 README에서 연결했다. Gemini import는 같은 공통 문서를 유지한다.
- 사용자가 알려준 자료 보관 폴더의 존재, 주문 수집/소득/소비세금 하위 폴더와 최상위 파일 목록을 확인했다. 프로젝트 코드 이동이 아니며 원자료는 변경하지 않았다. 본문/수집 완결성은 검사하지 않았다.
- 실제 경로는 `.private/data-locations.md`(로컬 전용)에 기록하고 `.gitignore`로 제외했다. 건강 원자료의 현재 위치는 별도 확인 필요. 다른 기기에 로컬 인계 파일이 없으면 접근 미인계라고 표시한다.
- 문서/경로 인계만 변경. 앱 기능·431 검사·마지막 배포 f8749e6 상태는 그대로다. 링크/import/경로 존재 및 Git 제외 여부를 검사한다. 별도 배포하지 않는다.

### 2026-11-07 · 자료 파일 필요성 감사 (Codex)

- 사용자가 자료 보관 폴더의 많은 파일이 모두 필요한지 점검을 요청했다. 이동·삭제 없이 실제 파일 내용 해시와 JSON 구조, 상태 백업 스키마를 검사했다.
- 바이트 동일 사본과 JSON 포맷만 다른 백업을 구분하고, 원자료·다른 시점 백업·중간 대조 이력·개인 문서를 분류했다. 사본 후보마다 대신 남길 보존본을 지정했다. 서로 다른 백업은 최신 파일만으로 대체 가능하다고 단정하지 않았다.
- 상세 보고서/전체 목록/백업 검사 결과는 `.private/data-locations.md`에서 찾는다. 원본 파일의 검사 후 해시를 재비교해 내용 불변을 확인했다. 실제 클라우드 최신성/전체 수집/사진 디코딩 검증은 이번 범위가 아니다.
- 정리 실행은 하지 않았다. 후속 정리 시 보고서의 보존본·해시를 다시 확인하고 경로가 바뀌면 자료 위치 문서를 갱신한다.
- 코드/앱 데이터/배포 변경 없음. 문서 작업이므로 앱 테스트를 새로 실행하지 않았다. P0 자동 저장 위험과 P1 원자료 대조는 여전히 미완료다.

### 2026-11-07 · 승인된 중복 사본 정리 완료 (Codex)

- 사용자가 삭제 가능한 자료의 실제 정리를 요청했다. 감사 목록의 동일 사본과 Finder 메타데이터만 보존본 재검증 후 휴지통으로 이동했다. 영구 삭제/휴지통 비우기/원본 폴더 전체 재구성은 하지 않았다.
- 다른 시점 백업과 고유 원자료는 보존했고 남은 파일의 해시 불변을 확인했다. 개인 계정/앱 기록은 변경하지 않았다. 복구 경로와 파일별 해시는 `.private/cleanup-2026-11-07.json`에 있다.
- **현행 목록은** `.private/data-inventory.json`. 최초 감사 목록은 정리 전 이력이다. 다음 AI는 자료 위치 문서와 현행 인덱스부터 읽고 `python3 scripts/check-private-data-inventory.py`로 추가/수정/누락 메타데이터만 우선 확인한다. 매번 모든 원자료를 재파싱하지 않는다. 내용 반영/추가 삭제 시에는 해당 파일의 실제 내용과 보존본을 다시 검증한다.
- 스크립트는 로컬 인덱스의 크기/수정 시각 비교만 수행하며 내용 불변이나 클라우드 최신성을 보장하지 않는다. 인덱스가 없거나 루트 접근이 안 되면 자료 삭제로 단정하지 않고 인계/접근 상태를 확인한다.
- 정리 후 스크립트의 파일 수와 변경 목록을 실행 확인했다. 앱 기능/배포 변경이 아니므로 앱 테스트는 추가로 실행하지 않았다.

### 2026-11-07 · 폴더 경로만으로 이어가기 (Codex)

- 사용자 요청: 프로젝트 폴더를 열고 “프로젝트 이어서 진행해줘” 한 문장만으로 후속 AI가 자율 재개하도록 한다. 공통 지침에 실행 절차를 명시하고 본문 맨 앞 0번에 현재 다음 작업/완료 기준을 배치했다.
- Codex/범용 `AGENTS.md`, Gemini `GEMINI.md` 외 Claude Code·Cursor·GitHub Copilot의 프로젝트 진입 파일을 추가했다. 모두 같은 AGENTS/가이드를 읽게 하며 별도 로드맵을 복제하지 않는다. 도구별 실제 실행/설치/권한 설정을 이번에 수행한 것은 아니다.
- 문서와 진입 파일 연결/대상 존재를 검사했다. 앱 코드/자료/계정/배포 변경 없음. 다음 코드 작업은 위 0번의 일기·생활 자동 저장 보호다.

### 2026-11-07 · 한 문장 재개 경로 최종 점검 (Codex)

- 신규 작업자의 읽기 순서로 진입 파일 → 공통 지침 → 가이드 0번 → 실제 다음 작업 소스 → 비공개 자료 인계 경로를 추적했다. 8개 문서/진입 파일의 상대 링크와 import 대상 존재, Cursor alwaysApply 설정, 다음 작업 함수 존재를 확인했다.
- 자료 인덱스 확인 결과 현재 309개, 추가/누락/수정 메타데이터/접근 오류 없음. 원자료 전체를 다시 파싱하지 않았다. 비공개 경로·인덱스·복구 기록이 Git에서 제외되는 것도 확인했다.
- 현재 소스로 `npm test` 431개 통과, `npm run build` 성공, `git diff --check` 통과. 기존 대형 청크/중복 동적 import 경고는 남아 있으나 빌드 실패는 아니다. 배포 기준 f8749e6의 Actions 성공도 다시 확인했다.
- Gemini/Claude/Cursor/Copilot 프로그램을 각각 실행하거나 지시 준수 여부를 실제 모델 응답으로 검사하지는 않았다. 로컬 폴더 접근 및 해당 도구의 프로젝트 지침 기능이 활성화된 환경을 전제로 한다. 단순 웹 채팅/파일 접근 없음은 동일 보장을 할 수 없다.
- 앱 기능 수정/새 배포 없음. **다음 코드 작업은 여전히 0번의 일기·생활 자동 저장 보호**다. 이번 검증을 해당 오류의 수정 완료로 오해하지 않는다. 개인 자료와 기존 미추적 파일은 변경하지 않았다.

### 2026-11-07 · 일기·생활 변경 필드 자동 저장 보호 구현 (Codex)

- `autosave-fields.js` 추가. 화면을 그렸을 때의 폼 값과 비교해 변경 필드만 최신 기록에 적용하고, 같은 필드의 다른 변경/기존 기록 삭제는 거부한다. 사진·마감 등 폼 밖 필드는 보존한다. 폼별 저장 큐는 빠른 연속 입력을 순서대로 처리하고 성공한 값만 비교 기준으로 갱신한다. 저장 실패 후 재시도와 계정 전환 차단을 포함한다.
- `app.js`의 일기·생활 자동 저장에 연결했다. 일기 저장 실패 시 하루 마감/내일 할 일 생성 같은 후속 동작을 중단한다. 작성 날짜는 폼 생성 시 고정해 뒤늦은 저장이 다른 날짜로 가지 않게 한다.
- `tests/autosave-fields.test.js`: 다른 필드와 사진/마감 보존, 같은 필드 충돌/삭제 차단, 빠른 입력, 허용 필드, 실패 재시도, 계정 전환 및 두 IndexedDB 연결의 실제 트랜잭션 경로를 확인. 전체 435 검사·빌드·diff 검사 통과.
- 합성 sandbox `autosave-20261107`의 두 화면에서 다른 메모/본문 저장 후 다시 열어 두 값 보존을 확인했다. 화면 저장 상태 안내와 같은 필드 충돌 안내는 도구 조작에서 명확히 검증되지 않아 미확인으로 남긴다. 생활 폼·날짜 전환 UI도 후속 검증한다. 자동 검사 통과를 이 UI 확인의 대체로 쓰지 않는다.
- **배포 안 함.** 다음 작업은 0번을 따른다. 앱 개인 할 일/실제 사용자 자료는 수정하지 않았다. preview는 localhost:5174에서 사용했으며 프로세스가 종료됐으면 다시 `npm run preview -- --port 5174`로 실행한다.

### 2026-11-07 · 자의적인 기능/UI 확장 방지 (Codex)

- 사용자 우려를 반영해 “이어서 진행”의 자율 실행 범위를 합의된 기존 작업으로 제한했다. AI의 신규 아이디어는 제안으로 남기며 로드맵 기재 자체를 구현 허가로 취급하지 않는다.
- 기존 디자인/메뉴/용어/입력 흐름 유지, 국소 오류 수정 허용, 큰 UI/기능/서비스 변경의 별도 결정 기준을 공통 지침에 명시했다. 모든 모델 진입 파일은 동일 지침을 사용하므로 개별 모델별 규칙을 복제하지 않았다.
- 문서 변경만 수행. 앱 코드/실제 계정/배포 변경 없음. 현재 로컬 코드에는 cd4fc3a의 자동 저장 수정이 있으며 435 검사 통과, UI 후속 확인/배포 전 상태다. 다음 작업은 여전히 0번의 검증 마무리다.

### 2026-11-07 · 자동 저장 UI 검증 및 안내 수정 (Codex)

- 저장 상태가 사진 상태 영역에 표시되던 원인을 수정했다. 일기/생활 전용 상태 ID를 지정하고 사진 상태는 그대로 유지한다. 충돌/유효성 오류 등 미저장 입력이 있으면 원격 변경의 유휴 화면 갱신을 보류해 입력을 유지한다.
- 합성 sandbox 두 화면으로 일기 같은 필드 충돌→저장 실패 안내→포커스를 옮겨도 입력 유지 확인. 생활 energy/stress/water를 두 화면에서 수정해 값 동시 보존과 저장됨 안내 확인. 이전 날짜의 빈 값/원래 날짜의 세 값 유지로 날짜 분리도 확인했다.
- 실패 시 입력을 보관한 뒤 다시 열도록 안내한다. 사용자가 직접 화면/날짜를 이동하거나 닫기 전에 미저장 내용을 복사해야 하는 제한은 남아 있다. 임의로 충돌 값을 선택하거나 덮어쓰지 않는다.
- 전체 435 검사·빌드·diff 검사를 수행해 배포할 변경 묶음을 준비한다. 배포 성공은 아래 후속 확인에 기록한다. 개인 계정/자료는 테스트하지 않았다.

### 2026-11-07 · 자동 저장 보호 최종 배포 묶음 (Codex)

- 코드 `070c9d2`가 cd4fc3a/c6346da 변경을 포함한다. 폼별 직렬 큐/변경 필드 저장, 같은 필드 충돌 차단, 올바른 저장 안내, 미저장 폼의 유휴 및 창 복귀 재그리기 보호를 포함한다.
- 최종 435 검사·빌드·diff 통과. 합성 화면의 성공 안내·사진 상태 분리, 일기 충돌 실패 및 blur 뒤 입력 유지, 생활 필드 동시 보존, 날짜별 분리를 확인했다. 실제 iPhone/계정 왕복은 별도 미확인이다.
- 웹 배포 Actions `42254788147` **성공 확인**, 배포 버전 `070c9d2`. 중간 버전 c6346da의 배포는 최종 버전으로 대체하기 위해 취소했다. 개인 기록/자료 변경 없음. 증빙은 로컬 `/tmp/hazeflow-autosave-verified.png`(합성 생활 화면).
- 다음 작업: P0의 활동 기록 편집 등 남은 쓰기 흐름 검토. 활동 종료 시각 보호 로직을 유지하며 다른 기기 필드 변경 보호가 필요한지 확인. iPhone 촬영/왕복 검증은 실기기 접근이 있을 때 진행한다.
- 배포 후 인계: 자동 저장 수정 묶음은 배포 완료. 웹 새 버전에 포함되지만 실제 아이폰 촬영/기기 간 왕복 확인은 아직 필요하다. 다음 AI는 같은 수정의 재구현 대신 0번의 남은 P0 작업부터 진행한다.

### 2026-11-07 · 활동 기록 편집 덮어쓰기 보호 (Codex)

- `record-edit.js`에 `assertActivityEditSafe`를 추가하고 활동 편집 원본을 저장했다. 내용/사진/식사 연결/공부 등 다른 기기 변경은 오래된 편집창에서 덮지 않는다. 삭제도 재생성하지 않는다. 이전 운동 형식의 활동 변환에서도 원래 운동이 수정/삭제됐는지 확인한다.
- 종료만 바뀐 경우에는 편집을 허용하고 기존 `activityEndForEdit`로 최신 종료를 유지한다. 양쪽에서 종료를 다르게 수정한 경우에는 충돌로 막는다. 기존 종료 보존 규칙을 전체 기록 동일 비교로 대체하지 않았다.
- 새 검사 3개: 최신 종료 보존, 내용/사진/연결/공부/삭제 보호, 종료 충돌/같은 종료/단독 변경. 전체 438 검사·빌드·diff 통과.
- 합성 sandbox 두 화면에서 활동 생성→A 수정창 유지→B 종료→A 내용 수정 후 저장, 종료 유지 확인. 이어 양쪽의 내용 변경에서 A의 오래된 저장 차단·오류 안내 확인. 실제 계정은 수정하지 않았다.
- **로컬 구현, 배포 안 함.** 현재 웹 배포는 여전히 070c9d2다. 새 기능/UI 변경 없음. 다음 점검은 0번의 편집/삭제·연결 경로.

### 2026-11-07 · 오래된 창의 삭제와 건강 운동 연결 (Cursor)

- 활동·이전 운동·할 일·일정 삭제는 편집창 원본과 저장 트랜잭션의 최신 기록이 같을 때만 실행한다. 목록의 삭제 버튼은 그 화면에 보이던 기록을 기준으로 비교한다. 다른 화면에서 내용·종료·사진이 바뀌거나 기록이 없으면 삭제하지 않고, 연결된 식사의 지출 연결도 그대로 둔다.
- 건강 운동 연결은 연 시점의 건강 기록과 선택한 운동이 그대로일 때만 측정값을 옮기고 건강 쪽 기록을 지운다. 별도 운동으로 남기기와 운동 느낌 저장·삭제도 같은 비교를 한다. 활동 내용 수정의 종료 시각 보존은 바꾸지 않았다.
- 새 검사 5개. 전체 443 검사, 빌드, `git diff --check` 통과. 합성 sandbox `stale-delete-20261107`에서 편집창을 연 뒤 다른 화면의 저장 내용을 바꾸고 오래된 창에서 삭제를 시도했다. 삭제는 거부되고 편집창과 다른 화면의 내용이 남았다. 바뀌지 않은 다른 기록의 삭제는 그대로 동작했다. 건강 연결 화면의 클릭 확인은 하지 않았고 저장 함수 검사로 확인했다. 실제 계정·iPhone은 사용하지 않았다.
- 자산 잔액 삭제, 즐겨찾기 즉시 삭제, 쇼핑 일괄 반영은 같은 보호가 아직 없다. 웹 배포 Actions `42287493954` 성공, 배포 버전 `41afcbe`. 활동 편집 보호 `280de66`도 이 배포에 포함된다. iPhone 촬영·동기화 왕복은 미확인이다. 안내 문서 `7206704`의 후속 배포 Actions `42287710793`도 성공했다.

### 2026-11-07 · 다섯 쇼핑몰 저장 범위 대조 (Cursor)

- 실기기가 없어 iPhone 사진·활동 왕복은 하지 않았다. 자료 인덱스는 309개, 추가·누락·수정 메타데이터 없음. 원자료와 계정 백업은 읽기만 했다.
- 2026-11-05 로컬 계정 백업들의 쇼핑몰 주문 수는 서로 같고, 상품 줄이 채워진 정도는 백업마다 다르다. 상품 줄이 가장 많은 두 백업의 빈 상품 줄은 기존 상태점검 44건과 같은 집합이다. 11번가의 확인한 5년 화면은 저장분과 대응하고, G마켓 그룹 수와 저장 주문 수의 차이는 그룹 주소와 상품 주문번호의 차이로 남긴다. 네이버 결제목록과 저장분은 같은 집합이 아니다. 쿠팡 카드 연도 조회보다 저장이 많지만 2024–2026 검토 파일의 일부는 저장분과 겹치지 않고 취소 상태가 없다. 지그재그 환불 예정 취소는 가계부에서 빼지 않았다.
- 상세 건수·금액·식별자는 `.private/shopping-coverage-2026-11-07.md`에만 기록했다. 제안 파일을 반영하지 않았고 쇼핑몰 화면을 다시 열지 않았다. 앱 코드·검사·배포 변경은 없다.
- 다음 작업은 0번. 새 원자료가 없으면 그 남은 주문과 환불 예정을 제안 파일로 채우지 않는다.

### 2026-11-07 · 즐겨찾기·자산 삭제 보호와 ChatGPT 인계 (Cursor)

- 즐겨찾기 즉시 삭제는 화면에 보이던 즐겨찾기와 저장소의 최신 기록이 같을 때만 지운다. 잔액 기록 편집창의 삭제는 연 시점의 원본과 비교한다. 자산 계정 삭제는 화면에 있던 잔액 기록 집합과 개수·내용이 같을 때만 그 계정의 기록을 지운다. 다른 화면에서 내용이 바뀌거나 잔액이 추가되면 지우지 않는다.
- 전체 445 검사, 빌드, `git diff --check` 통과. 합성 sandbox `stale-favorite-asset-20261107`에서 즐겨찾기를 만든 뒤 저장소만 바꾸고 오래된 화면에서 삭제를 거부했다. 바뀌지 않은 다른 즐겨찾기 삭제는 동작했다. 자산은 잔액을 추가한 뒤 계정 삭제를 거부했고, 편집창을 연 뒤 잔액을 바꾼 날짜 기록 삭제도 거부했다. 편집창은 열려 있었다. 실제 계정·iPhone은 사용하지 않았다.
- 웹에는 배포하지 않았다. 배포 코드는 여전히 `41afcbe`다. 아이폰 사진·활동 왕복과 로그인된 쇼핑몰 확인은 “ChatGPT에 넘기는 일”에 따로 적었다.

### 2026-11-07 · 잔액 저장 보호와 좁은 화면 확인 (Cursor)

- 잔액 편집창을 연 뒤 그 날짜 기록이 바뀌거나 삭제되면 저장하지 않는다. 다른 날짜에 이미 잔액이 있으면 그 기록도 덮지 않고, 없는 날짜에는 새 잔액을 추가한다. 편집창을 열지 않은 기존 같은 날짜 갱신 동작은 그대로다.
- 전체 446 검사 통과. 합성 sandbox `layout-20261107`에서 잔액 편집창을 연 뒤 저장소의 잔액만 바꾸고 저장했다. 저장은 거부되고 편집창이 남았으며 저장소의 바뀐 잔액도 남았다. 실제 계정은 쓰지 않았다.
- 같은 점검 공간을 320px 어두운 화면으로 주요 메뉴를 넘겼다. 페이지 가로 넘침과 아래 메뉴가 버튼을 가리는 문제는 없었다. 웹에는 배포하지 않았다.

### 2026-11-07 · 인바디 측정값 저장 보호 (Cursor)

- 측정값 저장은 화면을 열었을 때와 다른 항목만 반영한다. 그 항목을 다른 화면에서 이미 바꿨거나 그날 기록이 삭제됐으면 저장하지 않는다. 수면 같은 다른 생활 항목과 결과지 사진은 그대로 둔다.
- 전체 447 검사 통과. 합성 sandbox `body-save-20261107`에서 체중을 저장한 뒤 저장소의 체중만 바꾸고, 열린 화면의 다른 체중으로 다시 저장했다. 저장소의 바뀐 체중은 유지됐다. 실제 계정은 쓰지 않았다. 웹에는 배포하지 않았다.

### 2026-11-07 · 주간 회고와 신체 정보 저장 보호 (Cursor)

- 주간 회고는 고친 칸만 저장한다. 그 칸을 다른 화면에서 바꿨거나 회고가 삭제됐으면 저장하지 않는다. 키와 운동 목표도 오늘 기록이 그 사이 바뀌면 덮지 않고, 체중 같은 다른 값은 그대로 둔다.
- 전체 449 검사 통과. 합성 sandbox `review-save-20261107`에서 회고와 키를 저장한 뒤 저장소만 바꾸고 오래된 화면으로 다시 저장했다. 둘 다 거부되고 저장소의 바뀐 값이 남았다. 실제 계정은 쓰지 않았다. 웹에는 배포하지 않았다.

### 2026-11-07 · 일기 초안과 일기 삭제 보호 (Cursor)

- 기록으로 만든 일기 초안과 AI 초안은, 초안을 연 뒤 일기 본문이 바뀌거나 지워지면 넣지 않는다. 기분·사진 같은 다른 일기 항목은 유지한다. 화면에 보이던 일기와 저장소가 다르면 그날 일기를 지우지 않는다.
- 전체 450 검사 통과. 합성 sandbox `journal-draft-20261107`에서 메모를 남기고 초안 창을 연 뒤 저장소의 일기만 바꾸고, 기존 일기 대신 저장을 눌렀다. 저장은 거부되고 편집창과 바뀐 일기가 남았다. 실제 계정은 쓰지 않았다. 웹에는 배포하지 않았다.

### 2026-11-07 · 할 일 중요 표시와 하루 마감 보호 (Cursor)

- 중요 표시는 화면에 보이던 값의 반대로 저장한다. 다른 화면이 이미 그 값으로 바꿔 두었으면 다시 뒤집지 않고, 그 사이 바뀐 제목은 남긴다. 할 일이 삭제됐으면 표시하지 않는다.
- 하루 마감도 화면에 보이던 마감 값의 반대로 저장한다. 그 사이 바뀐 일기 본문은 남기고, 일기가 삭제됐으면 빈 마감 기록을 다시 만들지 않는다.
- 전체 452 검사 통과. 합성 sandbox `flag-close`에서 할 일을 만든 뒤 저장소의 제목과 중요 표시만 바꾸고 화면의 중요 버튼을 눌렀다. 중요 표시는 유지되고 바뀐 제목도 남았다. 일기를 저장한 뒤 저장소의 본문만 바꾸고 마감했다. 바뀐 본문이 남고 마감만 켜졌다. 그 일기를 저장소에서 지운 뒤 마감 취소를 누르면 거부되고 일기는 다시 생기지 않았다. 실제 계정은 쓰지 않았다. 웹에는 배포하지 않았다. 다음은 “ChatGPT에 넘기는 일”이다.

### 2026-11-07 · Cursor 후속 변경 코드 리뷰 (Codex)

- 사용자 최신 요청은 생활 상태 UI를 바꾸기 전에 Cursor 작업 확인이다. 대상 280de66 이후 99992ee까지. 소스 변경은 하지 않고 전체 452 검사·빌드·diff 검사를 다시 실행해 통과했다. style.css/navigation.js/package.json 변경은 없어 큰 UI 재설계/새 의존성은 없다. 실제 사용자 자료·계정·외부 화면은 사용하지 않았다.
- **P1: 목록/직접 삭제의 화면 기준값 부재.** app.js openedFor는 편집폼 밖에서 화면을 그릴 때의 값이 아닌 클릭 시 data를 복사한다. cloudContext.write/recordStorage.subscribe는 data를 갱신하지만 repaintWhenIdle은 입력/모달/미저장 상태에서 화면을 보류한다. 이 상태의 오래된 삭제 버튼은 새 내용과 비교해도 같은 값이 되어 최신 기록을 지울 수 있다. 즐겨찾기/할 일/자산 계정/일기 직접 삭제 경로 점검 필요. 코드 함수 추출 재현에서 예전 화면과 다른 최신 할 일이 삭제됨을 확인했다.
- **P2: 중요/하루 마감 토글도 화면 스냅샷이 아님.** flag-task는 클릭 시 data, close-day는 await saveDiary 이후 data를 opened로 사용한다. 따라서 화면에 보인 false가 아니라 원격 true를 다시 반전할 수 있다. 헬퍼만 테스트하면 통과하지만 UI 상태가 오래된 원격 반영 경로에서는 의도와 다르다. 화면/폼 생성 시점의 의미상 목표값을 보존해야 한다.
- **P2: 빈 본문의 일기 삭제 후 초안 재생성.** journal.js applyOpenedJournalDraft는 entry 문자열만 비교한다. 메모/사진만 있던 일기는 openedEntry가 빈 문자열이고 삭제된 current도 빈 문자열로 취급돼 초안을 넣으면 다시 생성한다. 초안 생성 시 일기 존재 여부도 전달해야 한다. 함수 직접 재현에서 undefined + 빈 openedEntry가 새 entry를 반환했다.
- 실제 브라우저/아이폰에서 위 새 경계 사례를 클릭 재현한 것은 아니다. 소스 경로와 분리된 함수 재현으로 확인했다. 현재 기존 테스트가 이 경계를 빠뜨리고 있으므로 화면/동기화 연계 회귀 검사를 추가할 것.
- Cursor의 원본 비교/트랜잭션 보호 방향과 기존 정상 동작은 유지하되 이 3개를 완료됐다고 간주하지 않는다. 기존 기록 삭제 보호 등의 이전 UI 검증 결과를 부정하는 것이 아니라 다른 기기 갱신 후 화면 지연 경계를 추가한 것이다.
- 생활 개편 요청은 대기: 살림/관계의 모호한 자유 입력과 공부/운동 중복을 줄이고 점수 선택·수분 누적·진행 표시로 편하게 사용하도록 재검토. 기존 값은 보존. 이번 리뷰에서는 UI를 수정하지 않았다. 배포하지 않았다.

### 2026-11-07 · Cursor 리뷰 피드백 전달 기준 (Codex)

- 모델/도구 자체의 능력이 원인이라고 단정할 근거는 없다. 확인된 공통 원인은 비교 헬퍼의 정상 동작과 실제 UI가 넘기는 원본의 수명을 별개로 검증하지 않은 점이다. 이전 가이드도 원격 반영 후 화면 재렌더가 지연되는 구체 순서를 충분히 강조하지 않았다.
- 공통 지침에 UI 원본→핸들러→트랜잭션의 값 출처, 화면 보류 중 원격 반영, 빈 값/부재/삭제, 토글 목표값 및 재현 결과 보고 기준을 추가했다. 모든 AI에 동일하게 적용한다.
- Cursor에 전달할 요청: “최신 AGENTS.md와 프로젝트 가이드의 Cursor 리뷰 3개를 읽고 각각 먼저 실패하는 재현 검사를 만들어줘. 비교 헬퍼뿐 아니라 실제 화면/이벤트에서 원본을 얻는 경로를 확인해. 화면 재그리기가 보류된 상태에서 원격 변경을 반영한 뒤 A의 오래된 버튼을 누르는 경우와 빈 본문 일기 삭제를 포함해. 기존 종료 보존을 유지하고 오류 수정만 해. UI 개편/새 기능/배포는 하지 말고 결과와 미확인을 같은 가이드에 기록해.”
- 이번 변경은 인계/검증 규칙 보완이며 3개 오류를 수정한 것은 아니다.

### 2026-11-07 · Cursor 리뷰 3개 수정 (Cursor)

- 목록의 삭제 버튼은 화면을 그릴 때의 기록을 버튼에 남긴다. 내부 데이터가 먼저 갱신되고 화면이 그대로여도, 그 버튼은 최신 기록과 다르면 지우지 않는다. 할 일·활동·즐겨찾기·자산 계정·일기 지우기가 이 경로를 쓴다.
- 중요 표시와 하루 마감은 버튼에 보인 값의 반대로 저장한다. 저장소가 이미 그 값이면 다시 뒤집지 않는다. 하루 마감은 일기 자동 저장 뒤에 버튼 값을 읽지 않고, 누르기 전에 보인 값을 쓴다.
- 일기 초안은 본문뿐 아니라 초안을 열 때 일기가 있었는지도 전달한다. 본문이 비어 있던 일기가 삭제되면 초안으로 다시 만들지 않는다. 메모·사진은 일기가 남아 있을 때 유지된다. 처음 쓰는 일기는 그대로 만들 수 있다.
- 재현 검사 3개는 수정 전에 실패했다. 화면 원본 대신 최신 제목을 골랐고, 중요 표시가 켜진 최신 값을 껐고, 빈 본문 일기의 존재 여부를 빠뜨렸다. 수정 후 전체 455 검사 통과.
- 합성 sandbox `review-guards`에서 입력칸에 포커스를 둔 채 저장소만 바꾼 뒤 화면에 남은 버튼을 눌렀다. 할 일 삭제는 거부되고 바뀐 제목이 남았다. 중요 표시는 저장소의 꺼진 값을 다시 켜지 않았다. 메모만 있던 일기를 지운 뒤 초안 저장은 거부되고 일기는 다시 생기지 않았다. 마감 전으로 보이던 버튼은 이미 마감된 일기를 다시 열지 않았고 메모도 남았다. 실제 계정은 쓰지 않았다. 아이폰 왕복은 확인하지 않았다. 웹에는 배포하지 않았다.
- 다음은 대기 중인 생활 기록 입력 개편이다. 이번 수정에서 화면 배치와 생활 입력은 바꾸지 않았다.

### 2026-11-07 · Cursor 리뷰 수정 재검토 (Codex)

- 사용자 알림을 받아 Cursor의 미커밋 app.js/feature-ui.js/journal.js/screen-guard.js 및 tests/screen-guard.test.js를 재검토했다. 코드는 수정하거나 Cursor의 미커밋 파일을 임의 커밋하지 않았다.
- 앞선 세 지적의 코드 경로 수정 확인: 목록 버튼의 data-original을 우선 읽음, 중요/마감은 화면 속성의 목표값 사용, 초안은 data-existed를 전달해 본문이 빈 기존 일기의 삭제도 구분. 기존 레이아웃/신규 기능 변경은 이번 수정에 없다.
- 전체 테스트 455개와 빌드를 독립 실행해 통과, diff 검사 통과. 새 회귀 검사는 화면 속성 파싱→적용 함수를 다룬다. Cursor가 기록한 합성 UI 클릭 재현은 Cursor의 검증으로 구분하며 이번 Codex 재검토에서 실제 브라우저/아이폰을 다시 클릭한 것은 아니다.
- 이 세 지적에 대해 추가 차단 사유는 발견하지 않았다. 전체 앱에 오류가 전혀 없다는 판정은 아니다. 아직 로컬 미커밋/미배포 상태이며 최신 배포 기준은 별도 확인한다.
- 다음은 사용자가 요청한 생활 기록 입력 개편. 기존 값을 보존하고 모호한 자유 입력/중복 입력을 줄이는 범위에서 작업한다. 앱 할 일에는 등록하지 않는다.

### 2026-11-07 · 생활 기록 입력 개편 (Codex)

- 사용자 요청: 살림/관계·공부/진로·운동/컨디션·마음·수분·수면/회복의 모호한 칸을 실제 쓰기 편하게 정리하고 불필요한 입력을 줄인다. 이에 해당하는 화면만 변경했고 전역 테마/메뉴를 재설계하지 않았다.
- `life-checkin.js`: 잠과 기운(수면 만족도·기운), 마음(스트레스)을 의미가 적힌 1~5 선택 버튼으로 제공. 미입력은 ‘기록 안 함’으로 구분해 0점 처리하지 않는다. 취침/기상 시각과 마음 메모는 선택적으로 펼친다.
- 물은 +200/+500/−200ml와 직접 수정, 선택적 당일 waterGoal을 제공한다. 목표를 사용자가 넣었을 때만 진행률을 표시하며 권장 섭취량을 임의 지정하지 않는다. 목표는 현재 날짜 기록이며 전역 목표나 자동 이월은 아직 아니다.
- 공부/운동은 기존 활동에서 읽은 종료된 공부 분·운동 회수·근력 세트·유산소 분을 읽기 전용으로 표시. 중복 수동 입력은 기본 화면에서 제외한다. 전체 운동 시간/건강 효과로 표시하지 않는다.
- 살림·관계는 집안일/사람과 있었던 일을 적던 기존 자유 메모였다. 새 빈 칸을 매일 강제하지 않고 필요한 날 메모로 통합. 기존 home/people/progress/focus/study/next 등 실제 값은 ‘이전에 남긴 생활 메모’에 원래 필드로 보존·편집 가능. 개인 기존 기록은 변경하지 않았다.
- 건강 데이터/운동 분석/인바디는 별도 접기 안에 유지. 체크 입력이 화면 위에서 바로 보이도록 재배치했다. 자동 저장의 변경 필드/충돌 보호를 그대로 사용한다.
- 전체 458 검사·빌드·diff 통과. 수분 미입력/0/목표 없음/목표 초과, 기존 데이터 불변, waterGoal 포함 백업·동기화·내보내기 보존 검사. 합성 sandbox `life-checkin-20261107`에서 수면4 선택, 200+500ml, 목표1400ml→50%, 자동 저장/새로고침 후 값 유지 확인. 320px 라이트/다크에서 가로 넘침 없음, 점수 버튼을 시각 확인. 실제 건강/계정 자료는 쓰지 않았다.
- Cursor 리뷰 수정은 00a893e로 별도 보관하고 이번 변경과 분리했다. **생활 개편은 로컬, 배포 안 함.** 다음 작업은 0번이다.

### 2026-11-07 · 생활 체크 이모지 보완 (Codex)

- 사용자가 생활 체크 UI에 이모지 도입을 요청했다. 카드 제목과 점수 선택에 의미별 이모지를 추가하고 설명·1~5 점수는 유지했다. 이모지는 aria-hidden으로 장식 처리하며 선택 표시/키보드 포커스는 기존 스타일을 재사용한다.
- 선택 카드의 높이/배경 강조를 조정하고 카드의 불필요한 세로 늘어남을 줄였다. 데이터 구조/저장 규칙/기록 값은 바꾸지 않았다.
- 전체 458 검사·빌드·diff 통과. 합성 화면에서 저장된 선택 유지와 이모지 렌더 확인, 320px 가로 넘침 없음 확인. 로컬 적용, 배포 안 함. 다음 작업은 0번의 생활 상세 연결 확인이다.

### 2026-11-07 · 건강 상세 연결 확인과 디자인 보류 (Codex)

- 사용자 피드백: 이모지 추가 후에도 생활 체크 UI가 만족스럽지 않다. 디자인을 승인/완료된 것으로 처리하지 않으며 추가 취향 변경은 보류하고 기능 점검을 이어갔다.
- 접힌 건강 상세에서 신체 정보 저장 시 상세가 닫혀 입력 위치를 잃는 문제를 재현했다. life-health-details의 열린 상태를 세션에서 유지해 저장 재렌더 뒤에도 상세를 표시한다. 새로고침까지 영구 저장하는 설정은 아니다.
- 합성 sandbox에서 키165 저장, 체중60/골격근22/체지방15/체지방률25 저장 후 펼침 유지 및 기존 물700/수분목표1400/키165 보존 확인. 실제 개인 기록은 사용하지 않았다.
- 같은 sandbox에 공부09:00, 운동10:00(랫풀다운15kg15회3세트)을 남긴 뒤 생활 요약의 종료된 공부60분/운동1회/근력3세트 확인. 중복 수동 집중 시간은 추가하지 않았다.
- 458 검사·빌드·diff 통과. 상세 유지 버그만 고쳤고 새 디자인·외부 서비스는 추가하지 않았다. 로컬 작업이며 배포하지 않았다.

### 2026-11-07 · 건강 운동 연결 화면 확인 (Cursor)

- 별도 운동과 기존 운동 연결은 버튼을 그릴 때의 건강 기록과 같은 날짜 운동 목록을 버튼에 남긴다. 화면이 아직 그대로인 동안 저장소의 내용이 바뀌면, 그 버튼은 최신 기록을 별도 운동으로 바꾸거나 다른 운동에 붙이지 않는다.
- 재현 검사 1개를 추가했다. 화면의 예전 제목으로 비교하면 저장을 거부하고, 최신 제목과 종류는 남는다. 내용이 같으면 별도 운동으로 바꾼다. 전체 459 검사·빌드·diff 통과.
- 합성 sandbox `health-link`에서 겹친 건강 운동과 같은 날 운동을 넣고, 입력에 포커스를 둔 채 저장소 제목만 바꿨다. 화면에 남은 별도 운동 버튼은 거부되고 바뀐 제목이 남았다. 연결 창은 화면에 보이던 예전 제목과 운동을 보여 주고, 저장도 거부됐다. 저장소를 그 화면과 같게 되돌린 뒤 연결하면 측정값만 기존 운동으로 옮겨지고 건강 운동 줄은 사라졌다. 기존 운동 내용은 남았다. 실제 계정은 쓰지 않았다. 아이폰은 확인하지 않았다. 웹에는 배포하지 않았다.
- 생활 체크 디자인은 바꾸지 않았다. 다음은 “ChatGPT에 넘기는 일”이다.

### 2026-11-07 · 생활 체크 점수 칸 축소 (Cursor)

- 사용자 요청으로 생활 체크 점수만 바꿨다. 다섯 칸에 이모지·글자·점수를 세로로 쌓던 높이를 줄이고, 칸에는 이모지만 둔다. 고른 칸의 뜻은 줄 아래에 한 번만 보인다. 기록 안 함은 제목 오른쪽에 둔다. 저장 항목·점수 값·물 입력은 그대로다.
- 생활 체크 검사 3개 통과. 합성 sandbox `life-ui`에서 수면 ‘잘 쉼’을 고르면 저장되고 다시 열어도 그 선택이 남았다. 물 200ml도 저장됐다. 320px에서 페이지가 가로로 넘치지 않았고 점수 칸 다섯 개가 한 줄에 들어갔다. 실제 계정은 쓰지 않았다. 웹에는 배포하지 않았다.
- 이 화면이 마음에 드는지는 사용자가 아직 말하지 않았다. 다음 꾸미기는 그 반응 뒤에 한다.

### 2026-11-07 · 점수 글자를 칸 밖으로 (Cursor)

- 사용자가 고른 점수 칸 안에 이모지와 ‘보통’이 같이 보이는 것을 지적했다. 글자는 칸 안이 아니라 다섯 칸 아래 한 줄로만 보이게 바꿨다. 칸에는 이모지만 남는다.
- 합성 화면에서 ‘보통’을 고르면 글자가 칸 아래 6px에 있고 칸 안에는 들어가지 않았다. 실제 계정은 쓰지 않았다. 웹에는 배포하지 않았다.

### 2026-11-07 · 겹친 점수 글자 다시 맞춤 (Cursor)

- 사용자가 생활 체크 화면이 틀어졌다고 했다. ‘기록 안 함’이 다섯 번째 이모지 위에 겹쳐 있었고, 고른 말은 그 칸이 아니라 줄 한가운데에 떠 있었다.
- ‘기록 안 함’은 다시 이모지 줄 아래로 내렸다. 고른 말은 그 칸 바로 아래에만 보이게 했다. 합성 화면에서 ‘거의 못 쉼’, ‘보통’, ‘푹 쉼’은 각각 고른 칸 아래 4px에 있고, ‘기록 안 함’과 겹치지 않았다. 실제 계정은 쓰지 않았다. 웹에는 배포하지 않았다. 이 배치를 마음에 들어 하는지는 아직 모른다.

### 2026-11-07 · 일기 기분 칸 정리 (Cursor)

- 일기 ‘오늘의 기분’도 칸 안에 이모지와 말이 같이 들어 있었다. 칸에는 이모지만 두고, 고른 말은 그 칸 바로 아래에 보이게 했다. 저장되는 값(좋았어·평온해·지쳤어·힘들었어)은 그대로다.
- 합성 화면에서 ‘평온해’는 고른 칸 아래 4px에 있고 칸 안에 들어가지 않았다. ‘좋았어’를 고르면 저장이 시작됐다. 실제 계정은 쓰지 않았다. 결제·카드 자료는 건드리지 않았다. 웹에는 배포하지 않았다.


### 2026-11-07 Codex · 결제 대조 재개 / Cursor UI 동시 작업

- 최신 사용자 분담: **Cursor는 UI 수정, Codex는 결제·카드 자료 대조**. 공통 코드/스타일은 이번 자료 작업에서 수정하지 않았다. 동시 작업자의 변경을 덮어쓰지 않는다.
- 보관 원자료의 주문번호 교차 대조로 쿠팡 누락 후보 19건 전부 원주문 결제 총액과 환불 완료액이 일치했다. 취소/반품 전액 환불 거래이므로 구매 누락으로 재수입하지 않는다. 오늘 19건을 웹에서 다시 조회한 결과가 아니라 기존 상세 원자료를 연결한 결과다.
- 로그인된 지그재그 화면에서 환불 예정 주문과 복합 주문을 확인했다. 환불 예정은 실제 완료로 차감하지 않는다. 복합 주문의 상품 표시가·배송비·쿠폰·결제액은 대조됐지만 상품별 할인 배분은 미확인이다. 표시가 합계가 결제액을 넘는 자료를 기존 상품 입력기에 억지로 넣지 않는다.
- 비공개 근거: `.private/payment-reconciliation-2026-11-07/결제대조결과.md`, `coupang-unmatched.json`, `zigzag-visible-evidence.json`. 원본·실제 계정은 변경하지 않았다. 앱 코드 변경/배포 없음. 자료 산술 및 19건 일치 조건을 검사했다.
- **결제 작업의 다음 시작점:** 네이버 판매처 상세와 쿠팡 상품별 금액·할인 배분을 이어간다. 할인 전 상품 가격과 주문 할인·실제 결제액 분리 지원은 현 입력 스키마/분석을 먼저 검토한다. 지그재그 환불은 완료 증거가 생긴 뒤 반영한다. Safari 연도 필터 클릭은 적용을 확인하지 못했으므로 전체 재조회 완료라고 쓰지 않는다. 사용자에게 재로그인을 요청할 상황은 확인되지 않았다.

### 2026-11-07 · 생활 제목 이모지 정리 (Cursor)

- 생활 체크 카드 제목에 붙어 있던 달·잎·물·펜 이모지를 뺐다. 제목은 ‘잠과 기운’, ‘마음’, ‘오늘 마신 물’, ‘필요한 날 한 줄만’이다. 점수 칸의 이모지는 그대로 두고, 고른 말은 칸 아래에 둔다.
- 주간 돌아보기에 나오던 ‘😊 좋았어’ 같은 표시는 말만 남겼다. 저장되는 기분 값은 그대로다. 생활 체크 검사 3개 통과. 합성 화면에서 제목에 이모지가 없는 것을 확인했다. 실제 계정과 결제 자료는 쓰지 않았다. 웹에는 배포하지 않았다.


### 2026-11-07 Codex · 상품가와 확인된 배송·반품비 분리 (로컬)

- 사용자 재확인: Cursor는 UI를 계속 수정하고 Codex는 결제 작업을 이어간다. `app.js`, `style.css`, 생활/건강 UI는 이번 Codex 작업에서 편집하지 않았다.
- 기존 상품 정보가 있는 주문의 차액 25건을 원자료에 대조했다. 24건은 배송비, 1건은 배송비+반품비로 설명됐다. 이 건들은 상품 누락으로 임의 배분하지 않는다. 상세 근거와 적용 준비 파일은 `.private/payment-reconciliation-2026-11-07/`에 있다. 공개 저장소에 개인 파일을 넣지 않는다.
- 구현: 선택 필드 `money.order.charges = {shipping?, returnFee?}`. 확인된 원 단위 비용만 허용하며 상품가+비용이 결제액을 넘으면 거부한다. `order-charges.js`, `shopping-import.js`, `money.js`, `purchase-analysis.js`, `purchase-import.js`, `purchase-review-state.js`, `tests/order-charges.test.js`. 기존 주문은 필드 없이 그대로 유효하다.
- 월/주 소비 분류는 확인된 비용을 ‘배송·반품비’로 분리한다. 상품 단위가격에는 넣지 않고 ‘가격 확인 전’에서도 제외한다. CSV `주문비용` 열과 JSON 백업에 보존한다. 상품 정보가 같은 기존 주문에는 비용만 보완할 수 있고, 변경된 상품/기존 비용은 덮어쓰지 않는다. 오래된 상품 편집창은 비용 변경도 감지한다. 화면 재설계 없이 기존 상품 가져오기 미리보기에 비용 안내만 추가했다.
- 검증: 결제 집중 검사 20/20, 빌드 통과, `git diff --check` 통과. 전체 검사는 당시 465개 중 464 통과/1 실패: `tests/life-checkin.test.js`의 ‘기존 생활 메모를 보존하고 빈 모호한 항목은 새 입력으로 강제하지 않는다’가 Cursor 작업 중 추가된 `aria-label` 때문에 HTML 속성 순서 기대와 맞지 않았다. 해당 UI/검사는 Codex가 수정하지 않았으므로 Cursor가 확인한다. 마지막 결제 백업 검사 1개 추가 후 전체 검사를 다시 실행하지 않았다.
- 실제 계정 적용 전 복사본 검증: 25건 비용만 보완되고 총지출·상품 정보·시간·다른 상태는 동일함을 확인했다. 원본/실제 계정 변경 없음. 아직 배포/실제 가져오기/기기 동기화 확인 없음.
- **결제 다음 시작점:** Cursor UI 묶음과 검사 상태를 합친 뒤 배포 가능한 시점에 확인된 비용 파일을 기존 상품 가져오기 경로로 반영한다. 실제 계정 최신 상품/금액이 다르면 자동 보류한다. 이후 네이버 판매처 상세와 쿠팡 상품별 할인·누락 가격을 이어간다. 복합 주문 할인 배분은 여전히 임의 추정하지 않는다.

- 후속 검증 갱신: Cursor의 생활 검사 파일 변경을 확인한 뒤 전체 검사를 다시 실행했고 **466/466 통과**했다. 위 1개 실패는 해결된 중간 상태다. 빌드는 앞서 통과했으며 이후 결제 런타임 코드는 바뀌지 않았다. 배포는 하지 않았다.

### 2026-11-07 · 하루 마감에 점수 말 표시 (Cursor)

- 하루 마감·기록 비교·하루 문서·일기 초안에 수면·기운·스트레스가 `5`처럼 숫자로만 보이던 것을, 고른 말(푹 쉼, 활기참, 매우 높음)로 바꿨다. 저장되는 1~5와 주간 평균 계산은 그대로다. 물·체중 같은 다른 숫자는 바꾸지 않았다.
- 관련 검사 13개 통과. 320px 합성 화면에서 생활 점수와 일기 기분 글자가 칸 밖으로 나가지 않았다. 일기 옆 하루 마감은 ‘수면 만족도 푹 쉼’으로 보였다. 실제 계정과 결제 파일은 쓰지 않았다. 웹에는 배포하지 않았다.


### 2026-11-07 Codex · 주문번호 대조와 비용만 있는 주문 보완

- G마켓 보관된 5년 조회 원자료의 23개 그룹을 그룹번호→상품 주문번호로 대응했다. 취소 1개 그룹과 저장된 구매 22건이며, 22건은 식별자·금액 모두 일치했다. `.private/payment-reconciliation-2026-11-07/gmarket-identity-coverage.json`. 이 범위에서 그룹 수 차이를 누락으로 재수입하지 않는다. 2021-11 이전과 새 주문까지 확인한 것은 아니다.
- 네이버 저장 백업 191건을 정확한 주문번호로 원자료에 연결했다. 원결제액 일치 181건, 별도 가맹점 결제 상세 1건, 반품비 잔액 1건, 부분환불 후 순액 4건, 구독 영수증 4건이다. 날짜·금액 조건도 검사했다. `.private/payment-reconciliation-2026-11-07/naver-id-payment-audit.json`. 결제목록 216개 표시행 전부의 고유 주문번호나 전체 과거 이력 수집을 확정한 것은 아니다. 상품별 가격 미확인은 별도다.
- 네이버 로그인 화면에서 상품 순액 0원·배송비만 있는 주문을 확인했다. 원가·쿠폰·배송비·합계가 맞았다. 비용만 남은 반품 2건도 보관 환불 원자료와 대조했다. 개인 원문은 비공개 파일에만 남겼다.
- 구현 보완: 상품 금액은 음수 금지·0원 허용. 무료 상품의 구매일·수량은 보존하되 0원 기준 상승률을 계산하지 않는다. `purchase-review.js`의 기존 금액 입력은 0원을 보존하고 정수 원 단위로 검증한다. 확인된 배송·반품비는 편집 시 남은 금액 계산에도 제외한다. 상품 행이 없는 비용 전용 보완도 `purchase-import.js`에서 허용하며, 비용까지 빈 제안은 거부한다. 화면 재설계 없음.
- 적용 준비 파일은 동일한 `verified-order-charges-proposals.json`에 **28건**으로 갱신했다(직전 25건 파일을 또 적용하지 않도록 같은 경로 사용). 25건 비용 분리 + 반품비 전용 2건 + 0원 상품/배송비 1건이다. 백업 복사본에서 총지출·기존 상품가를 보존하고 변경 대상 주문 외의 상태가 같음을 검사했다. 실제 계정·원본 자료는 변경하지 않았다.
- 전체 검사 **468/468 통과**, 빌드 통과. 결제 코드만 수정했고 Cursor의 UI 파일은 그대로다. 아직 미커밋·미배포이며 실제 계정 가져오기/아이폰 동기화는 미확인이다. **0원 상품은 구버전 클라이언트 검증에 걸릴 수 있으므로 새 코드가 배포되고 사용하는 기기들이 갱신된 뒤에만 실제 반영한다.**
- 다음 결제 작업: 다이소·해외 쇼핑 등 개별 영수증을 필요로 하는 상품 상세와 쿠팡 누락 가격·할인 근거를 이어간다. G마켓 식별자 대응과 네이버 저장 결제 총액 대조를 매번 처음부터 반복하지 않는다. 준비 파일 반영은 UI 묶음 배포 시점과 조율한다.

### 2026-11-07 · 기록 있는 좁은 화면 확인 (Cursor)

- 생활 화면은 더 꾸미지 않았다. 일정·활동·할 일·일기·생활 점수·가계 한 건이 있는 점검 공간 `layout-filled`를 320px 어두운 화면에서 주요 메뉴로 넘겼다. 페이지가 가로로 넘치지 않았다. 맨 아래까지 내리면 버튼이 아래 메뉴에 가리지 않았다. 비교·건강·소득 표는 칸 안에서 가로로 넘긴다.
- 화면 코드는 바꾸지 않았다. 실제 계정과 결제 파일은 쓰지 않았다. 웹에는 배포하지 않았다.


### 2026-11-07 Codex · 쿠팡 부분 상품 상세 20행 준비

- 이번 작업은 자료 정리만 했다. Cursor의 계속 진행 중인 UI/문서/도메인 변경을 덮어쓰지 않았고 런타임 코드를 추가 수정하지 않았다.
- 쿠팡 상품 상세가 비어 있던 5건 중 4건에서 원자료에 가격 숫자와 주문수량이 명확한 상품 20행을 추출했다. 가격이 없는 행은 0원이나 잔액으로 대신 채우지 않았다. 각 확인 행의 표시 주문수량은 1개이며 규격으로 총량을 환산했다. 호박잎은 포장 총 용량이 모호해 동일 포장 1개 단위로만 비교한다. 배송비가 명시된 1건은 별도 비용으로 분리했다.
- 나머지 1건은 상품 표시가 합계가 최종 결제액을 초과하고 카드 즉시할인의 상품별 배분이 확인되지 않아 계속 보류한다. 같은 할인액을 비율로 임의 배분하지 않는다.
- 비공개 파일: `verified-partial-items-proposals.json`(4건), `coupang-partial-items-audit.json`, `ready-batch-validation.json` — 모두 `.private/payment-reconciliation-2026-11-07/` 아래. 기존 `verified-order-charges-proposals.json`(28건)과 주문 ID가 겹치지 않음을 검사했다. 두 파일을 함께 적용하는 복사본 검사에서 32건 변경, 두 번째 적용은 전부 건너뜀, 총지출과 대상 외 필드 불변을 확인했다. 실제 계정/원본 변경 없음.
- Safari 로그인은 유지됐다. 직접 시도한 쿠팡 상세 주소는 ‘주문정보가 존재하지 않습니다’여서 새 상세를 읽었다고 쓰지 않는다. 주문목록으로 돌려놓았고 기존에 보관한 원주문 원문으로 이번 20행을 확인했다. 이 결과만으로 조회 실패 원인을 계정 변경/재로그인 문제로 단정하지 않는다.
- 코드 검사·빌드는 직전 468/468 통과가 마지막 기준이며 이번에는 런타임 코드 변경이 없어 반복하지 않았다. 자료 파서·주문/금액 검증·적용 복사본·재적용 검사 통과. 배포/실제 계정 적용은 계속 미완료다.
- 다음 시작점: Cursor UI 작업과 배포 시점을 합친 후 기기 갱신 및 위 32건 미리보기·실제 동기화 반영. 아직 확정하지 못한 개별 판매처 영수증, 쿠팡 카드 할인 배분/읽히지 않은 가격, 지그재그 쿠폰 배분은 별도로 남는다. 사용자가 이전에 승인한 ‘가능한 자료 전체’ 수집과 저장 결제 검증 완료를 혼동하지 않는다.


### 2026-11-07 Codex · 잔여 주문 수 확정 / 비용 저장 경로 검사

- 준비한 보완 32건을 보관 백업 복사본에 적용한 뒤, `결제액 − 확인 상품가 − 확인 비용 > 0`인 주문을 계산했다. **41건: 네이버 34, 쿠팡 5, 지그재그 2.** 41건은 이미 저장된 결제의 미확인 품목 상세이며 새 거래 누락 41건이라는 뜻이 아니다. 실제 계정에는 아직 보완을 적용하지 않았다. `.private/payment-reconciliation-2026-11-07/remaining-orders.json`이 같은 계산의 상세 기준이다.
- 네이버 남은 분류: 다이소 품목 영수증 11, 승차권별 상세 4, 해외 판매처 상세 5, 가맹점 식품 상세 4, 기타 가맹점 개별 상세 9, 반품 진행 상태 1. 쿠팡 5건 중 4건은 부분 상품 입력이 준비돼 있고, 6개 상품행의 숫자가 원문에서 누락돼 있다. 남은 1건은 카드 즉시할인 배분 확인이다. 추정값으로 채우지 않는다.
- 다이소 11건은 오프라인 매장인지 온라인몰인지 사용자에게 비동기 질문을 보냈다. 아직 답을 받지 않았으므로 구매 경로를 추정하지 않는다. 이는 기존 네이버 로그인 재요청이 아니다. 원자료에 개별 품목이 없는 결제를 같은 화면에서 반복 조회하지 않는다.
- 신규 검증 `tests/order-charges-storage.test.js`: fake IndexedDB 두 창의 실제 `update()`에서 최신 결제액 변경을 보존하고 보완을 건너뜀; 0원 상품·비용을 저장·재시작·`validateBackup`·sync engine 전송까지 보존함. 사진 메타데이터·식사 연결도 보존했다. 실제 계정/클라우드/아이폰 실기기 검증이 아니라 합성 IndexedDB와 모의 transport 검사다. 런타임 코드·Cursor UI 변경 없음.
- 다음 시작점은 구매 경로 답변과 판매처 상세 접근 가능 범위에 맞춰 자료 보완. 기존 32건은 UI 묶음 배포·기기 갱신 뒤에 안전한 미리보기로 반영한다. 계정 반영은 아직 완료로 표시하지 않는다.

- 최종 검사 갱신: 전체 **470/470 통과**, `git diff --check` 통과. 이번에는 검사만 추가했고 앱 코드는 바꾸지 않아 빌드는 반복하지 않았다. 미배포·계정 미반영 유지.

### 2026-11-07 · 활동 입력 중 화면 갱신 (Cursor)

- 점검 공간 `layout-filled`에서 활동 칸에 글을 적은 채로 저장소의 할 일 제목만 바꿨다. 칸에 포커스가 있는 동안 화면의 할 일은 그대로였고, 적은 글도 지워지지 않았다. 칸에서 포커스가 빠지자 바뀐 할 일 제목이 보였고, 적던 글은 남았다.
- 화면 코드는 바꾸지 않았다. 실제 계정과 결제 파일은 쓰지 않았다. 웹에는 배포하지 않았다.

### 2026-11-07 · 어두운 화면 민트 제거 (Cursor)

- 사용자가 어두운 화면의 민트 조합이 번지르르하다고 했다. 민트는 남기지 않고, 포인트 색만 밝은 화면과 같은 파란 계열로 낮췄다. 배경은 푸른 남색을 조금 중립에 가깝게 했다. 배치·글자·메뉴는 그대로다.
- 점검 공간에서 오늘 화면과 생활 점수 칸을 봤다. 고른 칸과 오늘 날짜, 주요 버튼이 민트 대신 파란색으로 보였다. 밝은 화면은 바꾸지 않았다. 실제 계정과 결제 파일은 쓰지 않았다. 웹에는 배포하지 않았다.

### 2026-11-07 · 결제 정리 인수 (Cursor)

- 사용자가 어두운 화면을 괜찮다고 한 뒤, ChatGPT 한도로 결제 정리를 이어 달라고 했다. 준비된 32건은 장부에 넣지 않았다. 사파리 설정 후 쿠팡 주문 데이터를 읽었다. 화면 글에서 금액이 비어 보이던 네 건은 상품 금액 합이 결제액과 같다. 2025년 7월 19일 카드 즉시할인은 주문 한 줄로 저장할 수 있게 했다. 상품에 나누지 않는다. 가계부 화면에는 아직 넣지 않았다.
- Safari에는 다이소몰 전자영수증이 열려 있었다. 위쪽이 잘려 품목 합이 영수증 합계와 맞지 않아 저장하지 않았다. 주문번호도 확인하지 못했다. 실제 계정은 바꾸지 않았다. 웹에는 배포하지 않았다.
- 같은 영수증을 다시 봤을 때는 맨 아래만 나왔고, 휠은 팝업이 아니라 뒤 페이지로 갔다. 이후 창이 줄어 영수증 전체가 보였다. 품목 합과 합계는 맞다. 매장 영수증이다. 화면의 날짜는 깨져 있었다.
- 사용자가 그 영수증을 5월 26일 다이소 결제가 맞다고 했다. 영수증 하단 시각도 그 날짜다. 품목은 비공개 메모에만 붙였다. 장부와 실제 계정은 바꾸지 않았다. 웹에는 배포하지 않았다.
- 이어서 5월 매장 목록의 나머지 영수증을 직접 열었다. 영수증에 찍힌 날짜로 결제를 구분하고, 품목은 비공개 메모에만 붙였다. 5월 3건은 모두 메모에 있다. 장부와 실제 계정은 바꾸지 않았다. 웹에는 배포하지 않았다.
- 2026년 7월·6월·4월, 2025년 4월, 2025년 3월 매장 목록은 빠짐없이 읽었다. 3월 3건은 각 영수증에 찍힌 날의 네이버 결제에 붙였다. 가계부 화면에는 아직 저장하지 않았다. 웹에는 배포하지 않았다. 2025년 2월 매장 목록 2건도 빠짐없이 읽었다. 2024년 12월 매장 목록은 0건, 11월은 1건을 읽었고 다이소 결제로 새로 적었다. 2026년 11월 매장 목록은 0건이다. 2025년 11월 매장 1건도 읽었고 다이소 결제로 새로 적었다. 2025년 12월 매장 1건도 읽었고 다이소 결제로 새로 적었다. 2026년 12월은 달 목록에 없다. 올해는 11월까지다. 2025년 8월 매장은 없다. 2026년 8월은 취소된 건이라 영수증이 없고 결제에 넣지 않았다. 2024년으로 바꾸면 달이 12월로 돌아간다. 2024년 달 목록은 페이지 맨 위에서도 11월·12월만 나온다. 2025년·2026년은 맨 위에서 열면 앞달이 보인다. 2024년 달 목록에는 11월과 12월만 있어서 8월 매장 영수증은 목록에 없다. 2025년 1월 매장 1건은 읽었고 다이소 결제로 새로 적었다. 가계부 화면에는 아직 저장하지 않았다. 2025년 5월부터 10월까지 매장은 없다. 2025년 매장 영수증은 여기까지 다 봤다. 2026년 10월 매장 2건은 둘 다 다이소 결제로 새로 적었다. 가계부 화면에는 아직 저장하지 않았다. 2026년 1월 매장은 없다. 2026년 2월 매장 1건은 다이소 결제로 새로 적었다. 2026년 3월 매장 1건도 다이소 결제로 새로 적었다. 2026년 9월 매장은 없다. 다이소몰에 보이는 매장 달은 여기까지 다 봤다. 2024년 8월 영수증은 그 달 목록에 없다. 가계부 화면에는 아직 저장하지 않았다. 지그재그 2026년 10월 취소 건은 사용자가 환불됐다고 했다. 가계부 화면에는 아직 반영하지 않았다. 2026년 11월 2일 네이버 반품은 11월 7일 반품완료로 바뀌었다. 수량은 1개다. 포인트는 같은 날 반환으로 표시되고, 카드 환불은 같은 날 요청됐다. 카드 입금은 카드사 기준이다. 가계부 화면에는 아직 반영하지 않았다. 2025년 7월 지그재그 쿠폰은 주문 단위라 상품별로 나누지 않는다. 승차권을 포함한 결제 화면 22건은 수량과 합계로 한 줄로 정리했다. 부분취소 2건은 환불액을 뺀 남은 금액이다. 가계부 화면에는 아직 넣지 않았다.


### 2026-11-07 Codex · Cursor 결제 인계 검수

- 사용자 ‘Cursor가 계속 작업했으니 이어 달라’ 요청에 따라 현재 Git diff와 최신 0번/인계를 읽었다. Cursor가 확보한 다이소 영수증 10건 보완/13건 신규 후보, 쿠팡 주문 데이터 5건, 네이버 묶음 22건을 인수했다. 실제 계정·원본 수집 파일은 바꾸지 않았다.
- 쿠팡 주문 데이터의 6개 누락 가격을 기존 규격과 대조해 4건을 완성하고 카드 할인 1건을 추가 준비했다. `verified-coupang-complete-proposals.json`(5건, 30행)은 옛 `verified-partial-items-proposals.json`(4건)을 대체한다. 카드 즉시할인은 상품별로 임의 배분하지 않는다.
- 검수 중 오류 보완: 주문정보가 없는 일반 거래에서 비용 함수가 예외를 내는 문제를 optional 접근으로 수정. 카드 즉시할인액을 음수 카테고리로만 두면 양수만 그리는 차트가 지출을 부풀릴 수 있어, 동일 상품 카테고리에서는 순액을 집계하고 여러 카테고리이면 주문 분류의 순액을 유지한다. 할인 미배분 주문은 개별 단가 추세에서 제외한다. 확인률이 100%를 넘지 않게 했다.
- 네이버 묶음 22건에는 `items[].priceBasis = order-summary`를 붙였다. 합계·분류는 보존하지만 개별 상품 단가·구매 간격·상세 확인률로 쓰지 않는다. ‘외 N건’을 상품 N개로 나눈 평균 가격을 확정 단가로 보이지 않게 했다. 화면 재설계 없이 기존 요약 문구에 합계만 확인/카드 할인 안내를 추가했다.
- 다이소 인계 파일 1건의 기대 상호명이 보관 백업과 달라 자동 보류되는 문제를 주문번호·날짜·금액 동일 확인 후 수정했다. 영수증 승인번호 전사 오류 1건도 기존 네이버 원문과 Codex가 읽은 영수증 AX 근거로 정정했다. 포장 단위를 총량으로 검증하지 않은 품목은 규격 포함 이름으로만 비교해 서로 다른 포장을 같은 낱개 단가로 비교하지 않는다. 상세 수정 기록은 비공개 파일에 있다.
- 현재 준비 파일: `ready-reviewed-enrichment-batch.json` **65건(그중 묶음 합계만 22)**. 복사본 적용 65건, 재적용 모두 건너뜀, 총지출·대상 외 필드 불변을 확인했다. 신규 다이소 13건은 별도 후보다. 13건 모두 품목합·영수증합·날짜가 내부적으로 맞고 보관 백업에 동일 날짜·금액 후보는 없었지만, 최신 계정 및 서로 다른 결제수단 범위까지 실제 중복 검토를 마친 것은 아니다.
- **잔여 개별 가격 26건:** 네이버 24 + 지그재그 2. 이 안에 합계만 확인한 22건이 포함된다. 신규 거래 13건과 환불 대기 2건, 계정 반영·배포는 별도 작업이므로 26건만 끝나면 모든 작업이 끝난다고 쓰지 않는다. 예전 remaining-orders.json 41건은 이전 준비 파일 기준이다. 최신 계산은 reviewed-batch-validation.json이 기준이다.
- 전체 **474/474 검사 통과**, 빌드 통과. 추가 회귀 검사는 일반 지출, 묶음 합계의 단가 제외, 할인 주문의 순액·100% 확인률을 다룬다. 실제 기기 왕복·계정 반영·배포는 하지 않았다. 최신 코드 파일과 비공개 준비 파일은 미커밋 상태이며 Cursor의 다른 변경은 보존했다.


### 2026-11-07 Codex · 테무 추가 조회

- 사용자가 테무 로그인 완료를 알려 기존 네이버 결제 후보와 대조했다. 한 주문은 상세·영수증에서 상품 2행, 무료 배송, 크레딧 사용, 뒤이은 크레딧 가격 조정 환불을 확인했다. 상품합에서 사용 크레딧을 뺀 값이 외부 결제액과 맞는다. 공유 결제 식별자는 영수증에 없어 날짜·결제수단·정확한 금액 일치 후보로 보관했다.
- 다른 주문은 목록의 상품 수·주문합·취소 상품 및 외부 결제 분할 환불을 확인했다. 상품별 상세로 이동한 뒤 Safari가 사용자 작업 중인 다른 탭으로 바뀌었고 재선택 두 번이 사용자 변경 경고로 거부돼 제어를 멈췄다. 상세 내용을 읽었다고 표시하지 않는다. 취소액을 현재 주문합에서 다시 빼지 않는다.
- 근거는 로컬 비공개 `temu-receipt-evidence.json`에 저장했다. 연락처·배송지·세션 주소는 저장하지 않았다. 기존 보완 65건/상세 가격 잔여 26건 계산은 유지했다. 크레딧을 카드 할인에 억지로 넣거나 임의로 상품에 배분하지 않았다.
- 이번에는 자료·문서만 추가했다. 산술 검증 통과. 런타임 코드 변경 없어 마지막 전체 474/474·빌드 통과 기준을 유지한다. 실제 계정 반영·배포 없음. 다음은 테무 다른 주문의 상세와 분할 결제 검증, 크레딧 사용을 보존하는 기존 스키마 처리 검토다. Cursor 미커밋 변경은 보존했다.

### 2026-11-07 Antigravity · 작업 커밋 및 main 배포 준비

- 사용자 지시에 따라 미커밋 작업 일체(`order-charges.js`, `shopping-batch-extractor.js`, 관련 테스트 및 UI/동시성 방어 로직)를 커밋으로 정리하고 main으로 병합 및 푸시를 진행.
- 이전 머지 완료된 브랜치(`codex/local-optimization`, `codex/missing-features`, `codex/native-email-login`, `codex/sync-reliability`) 로컬 정리.
- 474개 테스트 전체 통과 및 프로덕션 빌드 완료.


### 2026-11-08 · 사용자 제품 목적 확정 및 AI 협업 방향 보호 (ChatGPT)

- 사용자 결정: Haze Flow의 궁극적 목적은 기록량이나 생산성 경쟁이 아니라 **기록의 실제 변화가 스스로에게 응원이 되고, 루틴이 일상을 다시 이어갈 힘이 되는 것**. 기록하지 못한 날을 실패로 취급하지 않고, 근거 없는 긍정도 만들지 않는다.
- `docs/PRODUCT_VISION.md`와 `docs/PROJECT_GUIDE.md`에 해당 제품 목적을 반영했다(앞선 문서 커밋 `d27e152`, `b95a78a`). README에 프로젝트 소개를 보강했다.
- 사용자는 피곤하거나 AI와의 이전 대화 맥락이 사라져 막연한 요청을 반복할 수 있다. 이를 새 기능·전체 재설계·자료 삭제·무단 배포 승인으로 해석하지 않도록 `AGENTS.md`에 공통 작업 요청 해석 규칙을 추가하고 현재 프로젝트 가이드에서 연결했다. 사용자가 요청을 잘못했다는 평가가 아니라 **AI가 맥락과 범위를 지킬 책임을 명시한 것**이다.
- 변경 대상은 문서뿐이다. 앱 코드, 개인 기록, 계정 자료는 수정하지 않았다. 코드 테스트·실기기 확인은 실행하지 않았다. `main` 문서 커밋은 Pages 워크플로를 트리거할 수 있지만 Actions 성공은 별도 확인이 필요하다.
- 다음 시작점: 기존 활동 기록 UI 작업과 P0 데이터 보존 검증을 실제 코드 상태에 따라 이어간다. 새 비전만을 근거로 새 기능을 즉시 개발하지 않는다.


### 2026-11-08 · 사용자 중심 AI 협업과 운동 기록 UX 합의 (ChatGPT)

- 사용자 피드백: ChatGPT/Codex를 택한 이유는 오랜 대화에서 축적된 생활 맥락을 활용해 AI가 먼저 필요한 UX를 발견하고 설계하기를 기대했기 때문. 반복적인 선택 질문으로 기획·UX 책임을 사용자에게 넘기지 말 것. AI가 기본안을 제안하되 큰 변경 승인·데이터 보호 경계는 유지한다.
- 실제 헬스장 흐름: 빈 기구를 찾아 즉석에서 운동을 정하고, 한 입력에 여러 운동을 계속 덧붙이며 목표와 실제 횟수를 수정한다. 어시스트 풀업·체스트프레스 이후 런지 자극 부위 선택에서 이전 상체 체크가 보였다. **UI 공유인지 저장 오류인지 코드 확인 전 미확인.** 세트 휴식 타이머도 고장 확정이 아니라 한 줄 입력 흐름상 사용하기 어려운 문제다.
- 합의: 한 줄 입력 문법 유지, 운동 항목/세트/자극 부위 독립, 목표와 실제 수행 분리, 세트마다 기록과 사후 일괄 기록을 모드 강제 없이 병행, 세트 완료 시 휴식 경과 측정(일괄 입력 시 자동 미시작). 타이머 카운트다운 설정·반복 조작 강요 금지.
- 문서: `docs/WORKOUT_UX.md` 신설, `AGENTS.md`의 AI 선제 설계 원칙, `docs/PRODUCT_VISION.md` 제품 원칙, `docs/PROJECT_GUIDE.md` P1 작업·참조 보강. 기존 제품 비전·활동 기록 진행 상태·P0 데이터 보존·결제 설계 유지.
- **문서만 변경.** 운동 앱 코드·개인 기록·실제 계정은 수정하지 않음. 코드 테스트·기기 UX·배포 성공은 확인하지 않음. main 커밋은 Actions 배포를 트리거할 수 있음.
- 다음 작업: 최신 Git/로컬 코드 상태 확인 → 운동별 자극 부위 UI/저장 재현 → 기존 활동 입력 작업과 충돌 없이 가장 작은 수정·회귀 검사부터 수행.
