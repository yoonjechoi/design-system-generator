import {
  type SemanticTokenDocument,
  type StressTestIssue,
  type StressTestRun,
} from "@org/lib-dsl-types";

function getToken(document: SemanticTokenDocument, role: string): string {
  return (
    document.tokens.find(
      (item: { role: string; value: string }) => item.role === role
    )?.value ?? ""
  );
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const normalized = hex.replace("#", "");
  if (normalized.length !== 6) {
    return null;
  }

  const r = Number.parseInt(normalized.slice(0, 2), 16);
  const g = Number.parseInt(normalized.slice(2, 4), 16);
  const b = Number.parseInt(normalized.slice(4, 6), 16);
  return { r, g, b };
}

function relativeLuminance(hex: string): number | null {
  const rgb = hexToRgb(hex);
  if (!rgb) {
    return null;
  }

  const channel = (value: number): number => {
    const scaled = value / 255;
    return scaled <= 0.03928
      ? scaled / 12.92
      : ((scaled + 0.055) / 1.055) ** 2.4;
  };

  return (
    0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b)
  );
}

function contrastRatio(a: string, b: string): number | null {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  if (la === null || lb === null) {
    return null;
  }

  const light = Math.max(la, lb);
  const dark = Math.min(la, lb);
  return (light + 0.05) / (dark + 0.05);
}

/**
 * 텍스트 폭발 시나리오를 검사한다.
 * @param document - 토큰 문서
 * @param samples - 테스트 문장 목록
 * @returns 이슈 목록
 */
export function runTextExplosionScenario(
  document: SemanticTokenDocument,
  samples: string[]
): StressTestIssue[] {
  const baseSpacing = getToken(document, "spacing.base");
  const spacingValue = Number.parseInt(baseSpacing, 10);
  const hasIssue =
    Number.isNaN(spacingValue) ||
    spacingValue < 4 ||
    samples.some((item) => item.length > 120);

  return [
    {
      scenario: "text-explosion",
      status: hasIssue ? "failed" : "passed",
      impactedArea: "content.body",
      remediation:
        "Increase spacing.base and typography scale for long content.",
      detail: hasIssue
        ? "Long text may overflow due to insufficient spacing or very long content."
        : "Text overflow risk is acceptable for sampled content.",
    },
  ];
}

/**
 * WCAG 대비 시나리오를 검사한다.
 * @param document - 토큰 문서
 * @returns 이슈 목록
 */
export function runWcagContrastScenario(
  document: SemanticTokenDocument
): StressTestIssue[] {
  const background = getToken(document, "color.background.default");
  const text = getToken(document, "color.text.primary");
  const ratio = contrastRatio(background, text);
  const passes = ratio !== null && ratio >= 4.5;

  return [
    {
      scenario: "wcag-contrast",
      status: passes ? "passed" : "failed",
      impactedArea: "text.primary",
      remediation:
        "Adjust color.text.primary or color.background.default to meet WCAG AA (>= 4.5).",
      detail: passes
        ? `Contrast ratio ${ratio?.toFixed(2)} meets WCAG AA.`
        : "Contrast ratio is below WCAG AA threshold.",
    },
  ];
}

/**
 * 다크 모드 전환 시나리오를 검사한다.
 * @param document - 토큰 문서
 * @returns 이슈 목록
 */
export function runDarkModeScenario(
  document: SemanticTokenDocument
): StressTestIssue[] {
  const darkReady = document.tokens.some(
    (item: { role: string; value: string }) =>
      item.role === "color.background.default" &&
      item.value.toLowerCase() !== "#ffffff"
  );

  return [
    {
      scenario: "dark-mode",
      status: darkReady ? "passed" : "failed",
      impactedArea: "theme.mode-switch",
      remediation:
        "Provide dark background/text token pair and map mode-specific aliases.",
      detail: darkReady
        ? "Token palette supports non-light default background."
        : "Token palette appears light-only and may fail dark mode transition.",
    },
  ];
}

/**
 * 전체 스트레스 테스트를 실행한다.
 * @param document - 토큰 문서
 * @returns 실행 결과
 */
export function runStressTests(document: SemanticTokenDocument): StressTestRun {
  const textIssues = runTextExplosionScenario(document, [
    "This is a short sentence.",
    "초장문테스트를위해공백없는긴문장을의도적으로작성합니다초장문테스트를위해공백없는긴문장을의도적으로작성합니다",
  ]);
  const wcagIssues = runWcagContrastScenario(document);
  const darkModeIssues = runDarkModeScenario(document);

  return {
    executedAt: new Date().toISOString(),
    mode: document.mode,
    issues: [...textIssues, ...wcagIssues, ...darkModeIssues],
  };
}
