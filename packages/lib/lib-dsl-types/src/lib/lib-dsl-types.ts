/** 토큰 생성/내보내기 모드. */
export type TokenMode = "draft" | "release";

/** 의미 기반 토큰 역할. */
export type SemanticTokenRole =
  | "color.background.default"
  | "color.background.elevated"
  | "color.text.primary"
  | "color.text.secondary"
  | "color.action.primary"
  | "color.action.primary.hover"
  | "typography.font.family.base"
  | "typography.font.size.base"
  | "spacing.base"
  | "radius.base";

/** 단일 의미 토큰 항목. */
export interface SemanticToken {
  /** 토큰 역할 키. */
  role: SemanticTokenRole;
  /** CSS에서 바로 사용할 값. */
  value: string;
}

/** 검증 결과 상태. */
export type ValidationStatus = "passed" | "failed";

/** 토큰 검증 오류. */
export interface ValidationError {
  /** 오류가 발생한 필드 경로. */
  field: string;
  /** 사용자에게 노출할 메시지. */
  message: string;
}

/** 의미 토큰 문서 스냅샷. */
export interface SemanticTokenDocument {
  /** 문서 버전. */
  version: number;
  /** 생성 모드. */
  mode: TokenMode;
  /** 토큰 목록. */
  tokens: SemanticToken[];
  /** 폴백 생성 적용 여부. */
  fallbackApplied: boolean;
}

/** 스트레스 테스트 단일 이슈. */
export interface StressTestIssue {
  /** 시나리오 이름. */
  scenario: "text-explosion" | "wcag-contrast" | "dark-mode";
  /** 통과 여부. */
  status: ValidationStatus;
  /** 영향을 받은 영역 식별자. */
  impactedArea: string;
  /** 수정 가이드. */
  remediation: string;
  /** 상세 정보. */
  detail: string;
}

/** 스트레스 테스트 실행 결과. */
export interface StressTestRun {
  /** 실행 시각(ISO 문자열). */
  executedAt: string;
  /** 실행된 모드. */
  mode: TokenMode;
  /** 결과 목록. */
  issues: StressTestIssue[];
}

/** 익스포트 작업 메타데이터. */
export interface ExportJobMetadata {
  /** 토큰 문서 버전. */
  tokenVersion: number;
  /** 익스포트 모드. */
  mode: TokenMode;
  /** 검증 요약. */
  validationSummary: {
    /** 통과한 항목 수. */
    passed: number;
    /** 실패한 항목 수. */
    failed: number;
  };
}

const REQUIRED_ROLES: SemanticTokenRole[] = [
  "color.background.default",
  "color.background.elevated",
  "color.text.primary",
  "color.text.secondary",
  "color.action.primary",
  "color.action.primary.hover",
  "typography.font.family.base",
  "typography.font.size.base",
  "spacing.base",
  "radius.base",
];

/**
 * 기본 토큰 문서를 생성한다.
 * @param mode - 생성 모드
 * @param tokens - 토큰 목록
 * @param fallbackApplied - 폴백 적용 여부
 * @returns 정규화된 토큰 문서
 */
export function createTokenDocument(
  mode: TokenMode,
  tokens: SemanticToken[],
  fallbackApplied = false
): SemanticTokenDocument {
  return {
    version: 1,
    mode,
    tokens,
    fallbackApplied,
  };
}

/**
 * 토큰 문서를 검증한다.
 * @param document - 검증 대상 문서
 * @returns 검증 오류 목록
 */
export function validateSemanticTokenDocument(
  document: SemanticTokenDocument
): ValidationError[] {
  const errors: ValidationError[] = [];

  if (document.version <= 0) {
    errors.push({
      field: "version",
      message: "version must be greater than 0",
    });
  }

  for (const role of REQUIRED_ROLES) {
    const token = document.tokens.find((item) => item.role === role);
    if (!token) {
      errors.push({
        field: `tokens.${role}`,
        message: "required role token is missing",
      });
      continue;
    }

    if (token.value.trim().length === 0) {
      errors.push({
        field: `tokens.${role}.value`,
        message: "token value must not be empty",
      });
    }
  }

  return errors;
}

/**
 * 의미 토큰 문서를 CSS 변수 맵으로 변환한다.
 * @param document - 토큰 문서
 * @returns CSS 변수 키-값 맵
 */
export function toCssVariableMap(
  document: SemanticTokenDocument
): Record<string, string> {
  return Object.fromEntries(
    document.tokens.map((token) => [
      `--${token.role.replaceAll(".", "-")}`,
      token.value,
    ])
  );
}
