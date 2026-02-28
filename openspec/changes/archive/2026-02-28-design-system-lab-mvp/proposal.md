## Why

바이브 코딩으로 빠르게 제품을 만드는 1인 개발자는 구현 전에 디자인 품질을 확신하기 어렵습니다. 추상적인 디자인 의도를 토큰으로 변환하고, 실제 UI 스트레스 상황에서 검증한 뒤, 프론트엔드 코드에 바로 적용 가능한 결과물로 내보내는 빠른 검증 루프가 필요합니다.

## What Changes

- 자연어 기반의 바이브 프롬프트를 구조화된 디자인 토큰 JSON으로 변환하는 Design System Lab 흐름을 구축합니다.
- 생성된 토큰을 실시간으로 주입해 확인할 수 있는 5개 이상의 프론트엔드 프리셋 미리보기를 제공합니다.
- 텍스트 폭발, WCAG 접근성 점검, 다크 모드 전환 등 엣지 케이스를 자동 시뮬레이션하는 Stress Test Suite를 추가합니다.
- 확정된 토큰을 Tailwind config, CSS Variables, Style Dictionary(JSON)로 내보내는 Developer Bridge를 구현합니다.

## Capabilities

### New Capabilities

- `vibe-to-token-engine`: 추상적인 사용자 프롬프트를 검증/폴백 규칙이 포함된 정규화 토큰 스키마로 변환합니다.
- `lab-preview-runtime`: 공통 토큰 런타임 계층을 통해 여러 프리셋 UI에 토큰 변경을 실시간 주입/적용합니다.
- `stress-test-suite`: 콘텐츠/접근성/테마 전환 시나리오를 결정론적으로 실행하고 통과/실패 신호를 리포트합니다.
- `developer-bridge-export`: 승인된 토큰을 Tailwind 설정 조각, CSS 변수 번들, Style Dictionary 입력 형식으로 변환합니다.

### Modified Capabilities

- 없음.

## Impact

- 영향 코드: Next.js App Router 기반 온보딩/랩/익스포트 라우트, 토큰 런타임 패키지, 프리셋 UI 모듈, 익스포트 어댑터
- API: 토큰 생성, 스트레스 테스트 실행, 익스포트 패키징을 위한 내부 API 엔드포인트 추가
- 데이터 모델: 프로젝트, 토큰 세트, 테스트 실행 기록, 익스포트 잡 엔터티 저장
- 의존 시스템: Prisma + PostgreSQL 영속화, Tailwind + CSS 변수 파이프라인 기반 런타임 테마 적용, Style Dictionary 호환 출력 포맷
- 운영 원칙: 초안 단계에서는 A→C(토큰 생성 후 빠른 코드 추출), 배포 단계에서는 A→B→C-확정(검증 통과 후 확정 익스포트) 흐름을 적용
