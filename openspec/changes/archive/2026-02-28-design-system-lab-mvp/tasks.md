## 1. 프로젝트/데이터 기반 구성

- [x] 1.1 Prisma 모델(`Project`, `TokenSet`, `StressTestRun`, `ExportJob`)과 마이그레이션을 추가한다
- [x] 1.2 토큰/테스트/익스포트 API 라우트(App Router handlers) 기본 골격을 생성한다
- [x] 1.3 Draft/Release 모드와 검증 상태를 저장하는 공통 타입을 정의한다

## 2. Vibe-to-Token 엔진 구현

- [x] 2.1 자연어 프롬프트 입력을 semantic token 스키마로 변환하는 서비스 함수를 구현한다
- [x] 2.2 프롬프트가 모호할 때 fallback-safe 토큰을 생성하는 규칙을 구현한다
- [x] 2.3 토큰 스키마 검증 로직과 필드 단위 에러 응답 포맷을 구현한다

## 3. Lab Preview 런타임 구현

- [x] 3.1 토큰 JSON을 CSS 변수 맵으로 변환해 루트에 주입하는 런타임을 구현한다
- [x] 3.2 프리셋 전환 시 동일 semantic role 매핑이 유지되도록 공통 어댑터를 구현한다
- [x] 3.3 5개 이상 프리셋 카테고리(예: Dashboard, Ecommerce, Landing, Blog, Settings)를 연결한다

## 4. Stress Test Suite 구현

- [x] 4.1 텍스트 폭발 시나리오(장문/긴 단어/다국어) 자동 실행기를 구현한다
- [x] 4.2 WCAG 대비 점검 시나리오와 결과 집계를 구현한다
- [x] 4.3 다크 모드 전환 시 레이아웃/가독성 점검 시나리오를 구현한다
- [x] 4.4 실패 항목에 영향 영역과 수정 가이드를 포함한 리포트 응답을 구현한다

## 5. Developer Bridge Export 구현

- [x] 5.1 Tailwind config 출력 어댑터를 구현한다
- [x] 5.2 CSS 변수 번들 출력 어댑터를 구현한다
- [x] 5.3 Style Dictionary(JSON) 출력 어댑터를 구현한다
- [x] 5.4 Release 모드에서 필수 테스트 미통과 시 확정 export 차단 로직을 구현한다
- [x] 5.5 ExportJob 메타데이터(토큰 버전, 모드, 검증 요약) 기록을 구현한다

## 6. 검증 및 품질 보장

- [x] 6.1 각 핵심 모듈(Vibe-to-Token, Stress Test, Export)에 대한 단위 테스트를 작성/통과시킨다
- [x] 6.2 `nx affected --target=build`를 실행해 빌드 성공을 확인한다
- [x] 6.3 `nx affected --target=test`를 실행해 테스트 성공을 확인한다
- [x] 6.4 `nx affected --target=lint`를 실행해 린트 성공을 확인한다
