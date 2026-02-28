import { err, ok, type Result } from "@org/lib-example";
import {
  toCssVariableMap,
  type ExportJobMetadata,
  type SemanticTokenDocument,
  type StressTestIssue,
  type TokenMode,
} from "@org/lib-dsl-types";

function tokenByRole(document: SemanticTokenDocument, role: string): string {
  return (
    document.tokens.find(
      (item: { role: string; value: string }) => item.role === role
    )?.value ?? ""
  );
}

/**
 * Tailwind 설정 조각 문자열을 생성한다.
 * @param document - 토큰 문서
 * @returns Tailwind config 조각
 */
export function toTailwindConfig(document: SemanticTokenDocument): string {
  return [
    "export default {",
    "  theme: {",
    "    extend: {",
    "      colors: {",
    `        background: '${tokenByRole(
      document,
      "color.background.default"
    )}',`,
    `        foreground: '${tokenByRole(document, "color.text.primary")}',`,
    `        primary: '${tokenByRole(document, "color.action.primary")}',`,
    "      },",
    "    },",
    "  },",
    "};",
  ].join("\n");
}

/**
 * CSS 변수 번들 문자열을 생성한다.
 * @param document - 토큰 문서
 * @returns CSS 변수 번들
 */
export function toCssVariables(document: SemanticTokenDocument): string {
  const variables = Object.entries(toCssVariableMap(document))
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n");

  return `:root {\n${variables}\n}`;
}

/**
 * Style Dictionary 입력 JSON 문자열을 생성한다.
 * @param document - 토큰 문서
 * @returns JSON 문자열
 */
export function toStyleDictionary(document: SemanticTokenDocument): string {
  const payload = {
    tokens: Object.fromEntries(
      document.tokens.map((token: { role: string; value: string }) => [
        token.role.replaceAll(".", "-"),
        {
          $value: token.value,
          $type: token.role.startsWith("color.") ? "color" : "dimension",
        },
      ])
    ),
  };

  return JSON.stringify(payload, null, 2);
}

/**
 * Release 익스포트 가능 여부를 판단한다.
 * @param issues - 스트레스 테스트 이슈 목록
 * @returns 통과 여부 Result
 */
export function canExportRelease(
  issues: StressTestIssue[]
): Result<true, string[]> {
  const failed = issues.filter((item) => item.status === "failed");
  if (failed.length > 0) {
    return err(failed.map((item) => `${item.scenario}: ${item.detail}`));
  }

  return ok(true as const);
}

/**
 * 익스포트 메타데이터를 생성한다.
 * @param document - 토큰 문서
 * @param mode - 익스포트 모드
 * @param issues - 스트레스 테스트 이슈 목록
 * @returns 익스포트 메타데이터
 */
export function createExportJobMetadata(
  document: SemanticTokenDocument,
  mode: TokenMode,
  issues: StressTestIssue[]
): ExportJobMetadata {
  return {
    tokenVersion: document.version,
    mode,
    validationSummary: {
      passed: issues.filter((item) => item.status === "passed").length,
      failed: issues.filter((item) => item.status === "failed").length,
    },
  };
}
