import { createTokenDocument, type SemanticToken } from "@org/lib-dsl-types";
import {
  runDarkModeScenario,
  runStressTests,
  runTextExplosionScenario,
  runWcagContrastScenario,
} from "./lib-stress-test.js";

const baseTokens: SemanticToken[] = [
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

describe("stress test suite", () => {
  it("returns text explosion issue for long input", () => {
    const doc = createTokenDocument("draft", baseTokens);
    const issues = runTextExplosionScenario(doc, ["A".repeat(140)]);
    expect(issues[0]?.status).toBe("failed");
  });

  it("passes contrast check with strong contrast", () => {
    const doc = createTokenDocument("release", baseTokens);
    const issues = runWcagContrastScenario(doc);
    expect(issues[0]?.status).toBe("passed");
  });

  it("fails dark mode scenario for light-only palette", () => {
    const doc = createTokenDocument("draft", baseTokens);
    const issues = runDarkModeScenario(doc);
    expect(issues[0]?.status).toBe("failed");
  });

  it("runs all baseline scenarios", () => {
    const doc = createTokenDocument("draft", baseTokens);
    const run = runStressTests(doc);
    expect(run.issues).toHaveLength(3);
  });
});
