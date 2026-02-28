import {
  createTokenDocument,
  type SemanticToken,
  type StressTestIssue,
} from "@org/lib-dsl-types";
import {
  canExportRelease,
  createExportJobMetadata,
  toCssVariables,
  toStyleDictionary,
  toTailwindConfig,
} from "./lib-token-export.js";

const tokens: SemanticToken[] = [
  { role: "color.background.default", value: "#ffffff" },
  { role: "color.background.elevated", value: "#f3f4f6" },
  { role: "color.text.primary", value: "#111111" },
  { role: "color.text.secondary", value: "#555555" },
  { role: "color.action.primary", value: "#2563eb" },
  { role: "color.action.primary.hover", value: "#1d4ed8" },
  { role: "typography.font.family.base", value: "Inter, sans-serif" },
  { role: "typography.font.size.base", value: "16px" },
  { role: "spacing.base", value: "8px" },
  { role: "radius.base", value: "8px" },
];

const issues: StressTestIssue[] = [
  {
    scenario: "wcag-contrast",
    status: "passed",
    impactedArea: "text.primary",
    remediation: "none",
    detail: "ok",
  },
];

describe("token export adapters", () => {
  it("renders tailwind config output", () => {
    const doc = createTokenDocument("draft", tokens);
    const output = toTailwindConfig(doc);
    expect(output).toContain("theme");
    expect(output).toContain("primary");
  });

  it("renders css variable bundle", () => {
    const doc = createTokenDocument("draft", tokens);
    const output = toCssVariables(doc);
    expect(output).toContain(":root");
    expect(output).toContain("--color-background-default");
  });

  it("renders style dictionary json", () => {
    const doc = createTokenDocument("release", tokens);
    const output = toStyleDictionary(doc);
    expect(output).toContain('"$value"');
    expect(output).toContain("color-background-default");
  });

  it("blocks release export when failed issue exists", () => {
    const blocked = canExportRelease([
      ...issues,
      {
        scenario: "dark-mode",
        status: "failed",
        impactedArea: "theme.mode-switch",
        remediation: "fix",
        detail: "missing dark pair",
      },
    ]);
    expect(blocked.success).toBe(false);
  });

  it("creates metadata summary", () => {
    const doc = createTokenDocument("release", tokens);
    const metadata = createExportJobMetadata(doc, "release", issues);
    expect(metadata.validationSummary.passed).toBe(1);
    expect(metadata.validationSummary.failed).toBe(0);
  });
});
