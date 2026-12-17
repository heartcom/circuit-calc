# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

전자회로 계산기 정적 웹사이트 (Vite + React 19 + TypeScript, 테스트는 Vitest). 현재 페이지는 LED 직렬 저항 계산기 하나다.
상위 폴더의 `../CLAUDE.md` 작업 규칙(커밋 전 `npm test` 통과, main 직접 푸시 금지 → PR, `.env` 수정 금지)도 함께 적용된다.

## 명령

- `npm run dev` — 개발 서버
- `npm test` — Vitest 1회 실행 (`vitest run`)
- `npx vitest run src/lib/e12.test.ts` — 파일 하나만 테스트
- `npx vitest run -t "nearestE12"` — 테스트 이름으로 필터
- `npm run build` — `tsc --noEmit` 타입체크 후 `dist/elecal/` 로 정적 빌드 (`base: '/elecal/'`, 서비스 주소 https://mrson.space/elecal/)

별도 lint 설정은 없다. 타입 검사는 `npm run build` 의 `tsc --noEmit` 이 담당한다.

이 PC의 Git Bash 셸에는 `node`/`npm` 이 PATH 에 없을 수 있다. PowerShell 에서 실행하고, 못 찾으면 `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')` 로 PATH 를 다시 읽는다.

## 구조

- **`src/lib/`** — 계산 로직. React 에 의존하지 않는 순수 함수이며 단위 테스트(`*.test.ts`)는 여기와 `src/i18n/`, `worker/` 에 있다 (`vite.config.ts` 의 `test.include`).
  - `led.ts`: R = (Vs − Vf) / I, 전류 입력 단위는 mA. `calcLed()` 가 이론값, E12 값, 그 저항에서의 실제 전류·소비전력을 함께 돌려준다.
  - `e12.ts`: `nearestE12()` 는 인접 decade 까지 후보로 보고 선형 절대오차가 가장 작은 값을 고른다. 같으면 큰 값(전류가 덜 흐르는 쪽). 부동소수점 잔여오차는 `toPrecision(12)` 로 정리한다.
  - `errors.ts`: lib 는 화면 문구를 갖지 않는다. 입력 오류는 `CalcError(code)` 로 던지고, UI 가 `code` 를 현재 언어 문구로 번역한다. 새 오류를 추가하면 `CalcErrorCode` 와 4개 언어의 `errors` 를 모두 채워야 한다 (타입이 강제함).
- **`src/i18n/`** — 외부 라이브러리 없는 다국어(ko, en, ja, zh).
  - `messages.ts`: `MESSAGES: Record<Lang, Messages>` 에 모든 화면 문구가 있다. 문구를 추가할 때는 `Messages` 인터페이스에 키를 넣으면 빠진 언어가 컴파일 에러로 드러난다.
  - `LanguageContext.tsx`: 초기 언어는 localStorage(`circuit-calc.lang`) → 브라우저 언어 → 영어 순. 언어가 바뀌면 `<html lang>` 과 `document.title` 도 갱신한다. 컴포넌트에서는 `useLanguage().t` 로 문구를 꺼낸다.
  - `LanguageSelector.tsx`: 헤더의 언어 선택 버튼.
- **`worker/`** — Cloudflare Worker 진입점(`index.ts`)과 순수 함수 라우터(`router.ts`). `elecal.mrson.space/*` 는 `https://mrson.space/elecal/*` 로 301 (Google 소유권 확인 파일 `/google*.html` 은 예외로 그대로 서빙), `mrson.space/` 는 메인 페이지가 생기기 전까지 `/elecal/` 로 302. 도메인 연결은 `wrangler.jsonc` 의 `routes` (Custom Domain).
- **UI** — `main.tsx` 가 `LanguageProvider` 로 `App` 을 감싸고, `App.tsx` 는 헤더(제목·언어 선택)와 계산기 페이지를 렌더링한다. 라우터는 아직 없다. 스타일은 `App.css` 한 파일.

## 작업 방식
- 모든 작업은 새 브랜치(feat/기능명)에서 한다
- 완료 조건: npm test, npm run build 통과
- 완료 후 PR을 만들고 PR 링크를 보고한다
- main 브랜치에 직접 커밋·푸시 금지
## 팀 작업 순서
역할별 서브에이전트는 `.claude/agents/` 에 있다. 새 계산기나 큰 기능은 아래 순서로 진행한다.
1. **researcher** — 공식, 단위, 입력 범위, 오류 조건, 검산 예시, 사용법 초안을 출처와 함께 정리한다.
2. **developer** — `feat/기능명` 브랜치에서 researcher 사양대로 계산 로직·테스트·4개 국어 문구·화면을 구현하고 npm test, npm run build 를 통과시킨다.
3. **qa** — 검산, 경계값, 번역 누락, 모바일(375px), 품질 기준을 점검해 결함을 보고한다. 결함이 있으면 developer 가 고치고 qa 가 다시 점검한다 (결함이 없을 때까지 반복).
4. **seo** — 언어별 title·description, 제목 구조, 검색 키워드를 점검하고 문구를 다듬는다. 문구를 바꿨으면 qa 가 한 번 더 점검한다.
5. **PR** — 모든 점검이 통과하면 PR 을 만들고 링크를 보고한다. 병합은 사람이 한다.

작은 수정(문구 오타, 스타일 조정 등)은 developer → qa 만 거쳐도 된다. 각 단계 결과는 다음 단계 에이전트에게 그대로 넘겨준다.
## 금지
- .env, 비밀키, 광고·결제 설정 수정 금지
- AI로 긴 글을 대량 생성해 페이지 늘리기 금지
## 품질 기준
- 모바일 화면에서 깨지지 않을 것
- 모든 페이지에 title, description 메타 태그
- 계산기마다 사용법과 공식을 함께 표시
## 명령어
- 개발 npm run dev (http://localhost:5173/elecal/) / 테스트 npm test
- 빌드 npm run build (결과물 dist/elecal/)
