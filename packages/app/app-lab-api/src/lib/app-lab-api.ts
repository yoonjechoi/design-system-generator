import {
  createExportJobMetadata,
  toCssVariables,
  toStyleDictionary,
  toTailwindConfig,
  canExportRelease,
} from "@org/lib-token-export";
import { runStressTests } from "@org/lib-stress-test";
import { convertVibePromptToTokenDocument } from "@org/lib-vibe-token";
import type {
  SemanticTokenRole,
  SemanticTokenDocument,
  StressTestIssue,
  TokenMode,
  ValidationError,
} from "@org/lib-dsl-types";

/** API 응답 공통 형식. */
export interface ApiResponse<T> {
  /** 성공 여부. */
  success: boolean;
  /** 본문 데이터. */
  data?: T;
  /** 오류 메시지. */
  error?: string;
}

/** 프로젝트 식별 정보. */
export interface ProjectRecord {
  /** 프로젝트 ID. */
  id: string;
  /** 프로젝트 이름. */
  name: string;
}

const projectStore: ProjectRecord[] = [];

/** 프리셋 카테고리 식별자. */
export type PresetCategory =
  | "dashboard"
  | "ecommerce"
  | "landing"
  | "blog"
  | "settings";

/** 프리셋별 semantic role 매핑 구조. */
export interface PresetAdapter {
  /** 프리셋 이름. */
  category: PresetCategory;
  /** UI 슬롯 -> 토큰 role 매핑. */
  roleMapping: Record<string, SemanticTokenRole>;
}

const PRESET_ADAPTERS: PresetAdapter[] = [
  {
    category: "dashboard",
    roleMapping: {
      panelBackground: "color.background.elevated",
      panelTitle: "color.text.primary",
      panelMeta: "color.text.secondary",
      panelAction: "color.action.primary",
    },
  },
  {
    category: "ecommerce",
    roleMapping: {
      cardBackground: "color.background.elevated",
      priceText: "color.text.primary",
      descriptionText: "color.text.secondary",
      buyButton: "color.action.primary",
    },
  },
  {
    category: "landing",
    roleMapping: {
      heroBackground: "color.background.default",
      heroTitle: "color.text.primary",
      heroSubtitle: "color.text.secondary",
      heroCta: "color.action.primary",
    },
  },
  {
    category: "blog",
    roleMapping: {
      articleBackground: "color.background.default",
      articleTitle: "color.text.primary",
      articleExcerpt: "color.text.secondary",
      articleLink: "color.action.primary",
    },
  },
  {
    category: "settings",
    roleMapping: {
      sectionBackground: "color.background.elevated",
      sectionTitle: "color.text.primary",
      sectionDescription: "color.text.secondary",
      sectionAction: "color.action.primary",
    },
  },
];

/**
 * 지원 프리셋 카테고리 목록을 반환한다.
 * @returns 프리셋 카테고리 목록
 */
export function getPresetCategories(): PresetCategory[] {
  return PRESET_ADAPTERS.map((adapter) => adapter.category);
}

/**
 * 프리셋에 맞는 semantic role 매핑 결과를 반환한다.
 * @param document - 토큰 문서
 * @param category - 프리셋 카테고리
 * @returns 슬롯별 실제 토큰 값
 */
export function mapTokensForPreset(
  document: SemanticTokenDocument,
  category: PresetCategory
): Record<string, string> {
  const adapter = PRESET_ADAPTERS.find((item) => item.category === category);
  if (!adapter) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(adapter.roleMapping).map(([slot, role]) => [
      slot,
      document.tokens.find((token) => token.role === role)?.value ?? "",
    ])
  );
}

/**
 * 프로젝트 API 라우트 기본 골격.
 * @param method - HTTP 메서드
 * @param payload - 선택 payload
 * @returns API 응답
 */
export function projectRouteHandler(
  method: "GET" | "POST",
  payload?: { name?: string }
): ApiResponse<ProjectRecord[] | ProjectRecord> {
  if (method === "GET") {
    return { success: true, data: projectStore };
  }

  if (!payload?.name) {
    return { success: false, error: "name is required" };
  }

  const project: ProjectRecord = {
    id: `project-${projectStore.length + 1}`,
    name: payload.name,
  };
  projectStore.push(project);
  return { success: true, data: project };
}

/**
 * 토큰 생성 API 라우트 기본 골격.
 * @param prompt - 사용자 프롬프트
 * @param mode - 생성 모드
 * @returns 토큰 생성 응답
 */
export function tokenRouteHandler(
  prompt: string,
  mode: TokenMode
): ApiResponse<SemanticTokenDocument> {
  const result = convertVibePromptToTokenDocument(prompt, mode);
  if (!result.success) {
    return {
      success: false,
      error: result.error
        .map((item: ValidationError) => item.message)
        .join(", "),
    };
  }

  return { success: true, data: result.data };
}

/**
 * 스트레스 테스트 API 라우트 기본 골격.
 * @param document - 토큰 문서
 * @returns 스트레스 테스트 응답
 */
export function stressTestRouteHandler(
  document: SemanticTokenDocument
): ApiResponse<StressTestIssue[]> {
  const run = runStressTests(document);
  return { success: true, data: run.issues };
}

/**
 * 익스포트 API 라우트 기본 골격.
 * @param document - 토큰 문서
 * @param mode - 익스포트 모드
 * @param issues - 스트레스 테스트 이슈
 * @returns 익스포트 결과 응답
 */
export function exportRouteHandler(
  document: SemanticTokenDocument,
  mode: TokenMode,
  issues: StressTestIssue[]
): ApiResponse<{
  tailwind: string;
  cssVariables: string;
  styleDictionary: string;
  metadata: ReturnType<typeof createExportJobMetadata>;
}> {
  if (mode === "release") {
    const release = canExportRelease(issues);
    if (!release.success) {
      return { success: false, error: release.error.join("; ") };
    }
  }

  return {
    success: true,
    data: {
      tailwind: toTailwindConfig(document),
      cssVariables: toCssVariables(document),
      styleDictionary: toStyleDictionary(document),
      metadata: createExportJobMetadata(document, mode, issues),
    },
  };
}
