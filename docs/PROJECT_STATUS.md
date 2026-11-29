# Haze Flow — 구현과 검증 상태

기준일: 2026-11-15. 제품 버전은 **v0.1**, 개발 일시 중단 상태다. package.json 버전은 별도 기술 표기다.

## 원격과 로컬

- 원격 main: `93df214e`. 최근 Pages Actions 성공. #57 활동 안정화·#59 계정 확인 후 Watch 스냅샷 병합.
- PR #61: 이전 날짜부터 진행 중인 활동의 오늘 시간표 표시. 열림, main 미반영.
- 로컬: `cursor/watch-account-snapshot`, HEAD `7646d53`, 추적 브랜치 대비 1커밋 앞섬. 미커밋 변경 12파일 존재.
- 미커밋 핵심: `account.js`와 `app.js`의 동기화 완료 후 Watch 전송, `watch-snapshot.js`의 계정 epoch 경계, `ios/App/App/HazeWatchRelay.swift` 재시도·도달성 처리. Swift·JS 시험과 검증 스크립트도 수정돼 있다.

## 구현과 검증 구분

활동·계정 동기화·iOS Live Activity·로컬 알림·Watch 표시의 구현과 병합 이력이 있다. 코드가 있다는 사실과 실제 기기 전달 성공은 다르다. 가이드는 로컬 시험 통과를 보고하지만 실제 WCSession 전달은 미검증이다. 이번 문서 대조에서는 시험을 재실행하지 않았다.

## 재개할 때의 우선순위

1. v0.1: Mac↔iPhone 종료 상태와 Watch 전달 경로의 데이터 보존·실기기 검증. 기존 미커밋 작업을 먼저 인수한다.
2. v0.1: #61의 현재 QA와 병합·배포 상태를 구분해 판단한다.
3. v0.2 후보: 기록 기반 다음 행동 추천. 기존 통계와 전체 추천 엔진을 혼동하지 않는다.

동기화·Watch 요청은 부분 반영 상태다. 아직 작업되지 않은 추천 요청은 사용자 기준상 미발송이다. 우선순위는 설계 제안이며 지금 구현을 재개하지 않는다.

## 문서 소유권

이 저장소는 실제 구현·실행 방법·검증·배포·로컬 변경의 기준이다. 제품군 전체 설계·일정과 사용자의 지시 원문 목록은 별도 Haze & Co. 설계 문서에서 관리한다. 제품군 문서는 이 기술 상태를 복제하지 않고 참조한다.

## 근거

[main](https://github.com/h3clo/hazeflow/commits/main/), [#57](https://github.com/h3clo/hazeflow/pull/57), [#59](https://github.com/h3clo/hazeflow/pull/59), [#61](https://github.com/h3clo/hazeflow/pull/61). 로컬 Git diff와 [가이드](PROJECT_GUIDE.md)·[Watch 기록](native-watch-prep.md)을 대조했다. 2026-11-15 문서만 보완, 기존 코드 diff는 보존했다.
