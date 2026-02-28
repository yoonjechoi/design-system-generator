import {
  createTokenDocument,
  toCssVariableMap,
  validateSemanticTokenDocument,
  type SemanticToken,
} from "./lib-dsl-types.js";

const completeTokens: SemanticToken[] = [
  { role: "color.background.default", value: "#ffffff" },
  { role: "color.background.elevated", value: "#f7f7f8" },
  { role: "color.text.primary", value: "#111111" },
  { role: "color.text.secondary", value: "#555555" },
  { role: "color.action.primary", value: "#2563eb" },
  { role: "color.action.primary.hover", value: "#1d4ed8" },
  { role: "typography.font.family.base", value: "Inter, sans-serif" },
  { role: "typography.font.size.base", value: "16px" },
  { role: "spacing.base", value: "8px" },
  { role: "radius.base", value: "8px" },
];

describe("dsl types helpers", () => {
  it("creates and validates a complete token document", () => {
    const document = createTokenDocument("draft", completeTokens);
    expect(validateSemanticTokenDocument(document)).toEqual([]);
  });

  it("returns validation errors for missing required roles", () => {
    const document = createTokenDocument("draft", completeTokens.slice(0, 2));
    const errors = validateSemanticTokenDocument(document);
    expect(errors.length).toBeGreaterThan(0);
    expect(
      errors.some((item) => item.field === "tokens.color.text.primary")
    ).toBe(true);
  });

  it("maps semantic roles to css variables", () => {
    const document = createTokenDocument("release", completeTokens);
    const cssVarMap = toCssVariableMap(document);
    expect(cssVarMap["--color-background-default"]).toBe("#ffffff");
    expect(cssVarMap["--typography-font-size-base"]).toBe("16px");
  });
});
