import { err, ok, type Result } from "@org/lib-example";
import {
  createTokenDocument,
  validateSemanticTokenDocument,
  type SemanticToken,
  type SemanticTokenDocument,
  type TokenMode,
  type ValidationError,
} from "@org/lib-dsl-types";

const REQUIRED_TOKENS: SemanticToken[] = [
  { role: "typography.font.family.base", value: "Inter, sans-serif" },
  { role: "typography.font.size.base", value: "16px" },
  { role: "spacing.base", value: "8px" },
  { role: "radius.base", value: "8px" },
];

/**
 * 프롬프트 문장을 정규화한다.
 * @param prompt - 사용자 입력 문장
 * @returns 소문자 기반 정규화 문자열
 */
export function normalizeVibePrompt(prompt: string): string {
  return prompt.trim().toLowerCase().replaceAll(/\s+/g, " ");
}

/**
 * 모호한 프롬프트용 폴백 토큰을 생성한다.
 * @param mode - 토큰 생성 모드
 * @returns 폴백 토큰 문서
 */
export function generateFallbackTokenDocument(
  mode: TokenMode
): SemanticTokenDocument {
  const fallbackPalette: SemanticToken[] = [
    { role: "color.background.default", value: "#ffffff" },
    { role: "color.background.elevated", value: "#f3f4f6" },
    { role: "color.text.primary", value: "#111827" },
    { role: "color.text.secondary", value: "#4b5563" },
    { role: "color.action.primary", value: "#2563eb" },
    { role: "color.action.primary.hover", value: "#1d4ed8" },
  ];

  return createTokenDocument(
    mode,
    [...fallbackPalette, ...REQUIRED_TOKENS],
    true
  );
}

/**
 * 토큰 문서를 검증하고 Result로 반환한다.
 * @param document - 검증 대상 문서
 * @returns 검증 성공/실패 Result
 */
export function validateGeneratedTokenDocument(
  document: SemanticTokenDocument
): Result<SemanticTokenDocument, ValidationError[]> {
  const errors = validateSemanticTokenDocument(document);
  if (errors.length > 0) {
    return err(errors);
  }

  return ok(document);
}

/**
 * 자연어 프롬프트를 의미 토큰 문서로 변환한다.
 * @param prompt - 사용자 프롬프트
 * @param mode - 토큰 생성 모드
 * @returns 토큰 문서 Result
 */
export function convertVibePromptToTokenDocument(
  prompt: string,
  mode: TokenMode = "draft"
): Result<SemanticTokenDocument, ValidationError[]> {
  const normalizedPrompt = normalizeVibePrompt(prompt);

  if (normalizedPrompt.length === 0) {
    return err([{ field: "prompt", message: "prompt must not be empty" }]);
  }

  const isTechMood =
    normalizedPrompt.includes("tech") ||
    normalizedPrompt.includes("테크") ||
    normalizedPrompt.includes("blog") ||
    normalizedPrompt.includes("블로그");

  const palette: SemanticToken[] = isTechMood
    ? [
        { role: "color.background.default", value: "#0b1020" },
        { role: "color.background.elevated", value: "#151d34" },
        { role: "color.text.primary", value: "#f8fafc" },
        { role: "color.text.secondary", value: "#cbd5e1" },
        { role: "color.action.primary", value: "#22d3ee" },
        { role: "color.action.primary.hover", value: "#06b6d4" },
      ]
    : [
        { role: "color.background.default", value: "#ffffff" },
        { role: "color.background.elevated", value: "#f8fafc" },
        { role: "color.text.primary", value: "#0f172a" },
        { role: "color.text.secondary", value: "#475569" },
        { role: "color.action.primary", value: "#2563eb" },
        { role: "color.action.primary.hover", value: "#1d4ed8" },
      ];

  const document = createTokenDocument(
    mode,
    [...palette, ...REQUIRED_TOKENS],
    !isTechMood
  );
  return validateGeneratedTokenDocument(document);
}
