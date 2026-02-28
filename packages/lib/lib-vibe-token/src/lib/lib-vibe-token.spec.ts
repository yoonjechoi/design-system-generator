import {
  convertVibePromptToTokenDocument,
  generateFallbackTokenDocument,
  normalizeVibePrompt,
} from "./lib-vibe-token.js";

describe("vibe token conversion", () => {
  it("normalizes prompt text", () => {
    expect(normalizeVibePrompt("  힙한   테크 블로그  ")).toBe(
      "힙한 테크 블로그"
    );
  });

  it("returns error for empty prompt", () => {
    const result = convertVibePromptToTokenDocument("   ");
    expect(result.success).toBe(false);
  });

  it("creates token document for tech prompt", () => {
    const result = convertVibePromptToTokenDocument("힙한 테크 블로그 느낌");
    expect(result.success).toBe(true);
    if (!result.success) {
      return;
    }

    const actionPrimary = result.data.tokens.find(
      (item: { role: string; value: string }) =>
        item.role === "color.action.primary"
    );
    expect(actionPrimary?.value).toBe("#22d3ee");
  });

  it("creates fallback document for ambiguous prompt", () => {
    const fallback = generateFallbackTokenDocument("draft");
    expect(fallback.fallbackApplied).toBe(true);
    expect(fallback.tokens.length).toBeGreaterThanOrEqual(10);
  });
});
