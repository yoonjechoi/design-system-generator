import { INITIAL_MIGRATION_PATH, PRISMA_SCHEMA_PATH } from "./lib-dsl-db.js";

describe("dsl db files", () => {
  it("exposes prisma file paths", () => {
    expect(PRISMA_SCHEMA_PATH).toContain("schema.prisma");
    expect(INITIAL_MIGRATION_PATH).toContain("migration.sql");
  });
});
