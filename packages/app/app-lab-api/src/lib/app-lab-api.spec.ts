import { createTokenDocument, type SemanticToken } from "@org/lib-dsl-types";
import {
  exportRouteHandler,
  getPresetCategories,
  mapTokensForPreset,
  projectRouteHandler,
  stressTestRouteHandler,
  tokenRouteHandler,
} from "./app-lab-api.js";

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

describe("app lab api skeleton", () => {
  it("creates and lists projects", () => {
    const created = projectRouteHandler("POST", { name: "Design System Lab" });
    expect(created.success).toBe(true);

    const listed = projectRouteHandler("GET");
    expect(listed.success).toBe(true);
  });

  it("creates token document from prompt", () => {
    const response = tokenRouteHandler("힙한 테크 블로그 느낌", "draft");
    expect(response.success).toBe(true);
  });

  it("runs stress test route", () => {
    const doc = createTokenDocument("draft", tokens);
    const response = stressTestRouteHandler(doc);
    expect(response.success).toBe(true);
    expect(response.data).toHaveLength(3);
  });

  it("returns export artifacts in draft mode", () => {
    const doc = createTokenDocument("draft", tokens);
    const response = exportRouteHandler(doc, "draft", []);
    expect(response.success).toBe(true);
    if (!response.success || !response.data) {
      return;
    }

    expect(response.data.tailwind).toContain("theme");
    expect(response.data.cssVariables).toContain(":root");
  });

  it("exposes five preset categories and maps token roles consistently", () => {
    const categories = getPresetCategories();
    expect(categories).toHaveLength(5);

    const doc = createTokenDocument("draft", tokens);
    const mapped = mapTokensForPreset(doc, "dashboard");
    expect(mapped.panelTitle).toBe("#111111");
    expect(mapped.panelAction).toBe("#2563eb");
  });
});
