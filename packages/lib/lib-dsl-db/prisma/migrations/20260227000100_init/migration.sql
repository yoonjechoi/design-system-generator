CREATE TABLE "Project" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "TokenSet" (
  "id" TEXT NOT NULL,
  "projectId" TEXT NOT NULL,
  "version" INTEGER NOT NULL,
  "mode" TEXT NOT NULL,
  "payload" JSONB NOT NULL,
  "fallbackApplied" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "TokenSet_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "StressTestRun" (
  "id" TEXT NOT NULL,
  "projectId" TEXT NOT NULL,
  "tokenSetId" TEXT NOT NULL,
  "mode" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "results" JSONB NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "StressTestRun_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ExportJob" (
  "id" TEXT NOT NULL,
  "projectId" TEXT NOT NULL,
  "tokenSetId" TEXT NOT NULL,
  "mode" TEXT NOT NULL,
  "tokenVersion" INTEGER NOT NULL,
  "validationPassed" INTEGER NOT NULL,
  "validationFailed" INTEGER NOT NULL,
  "artifactTailwind" TEXT NOT NULL,
  "artifactCss" TEXT NOT NULL,
  "artifactStyleDict" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ExportJob_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "TokenSet_projectId_version_idx" ON "TokenSet"("projectId", "version");
CREATE INDEX "StressTestRun_projectId_tokenSetId_idx" ON "StressTestRun"("projectId", "tokenSetId");
CREATE INDEX "ExportJob_projectId_tokenSetId_mode_idx" ON "ExportJob"("projectId", "tokenSetId", "mode");

ALTER TABLE "TokenSet"
ADD CONSTRAINT "TokenSet_projectId_fkey"
FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "StressTestRun"
ADD CONSTRAINT "StressTestRun_projectId_fkey"
FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "StressTestRun"
ADD CONSTRAINT "StressTestRun_tokenSetId_fkey"
FOREIGN KEY ("tokenSetId") REFERENCES "TokenSet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ExportJob"
ADD CONSTRAINT "ExportJob_projectId_fkey"
FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ExportJob"
ADD CONSTRAINT "ExportJob_tokenSetId_fkey"
FOREIGN KEY ("tokenSetId") REFERENCES "TokenSet"("id") ON DELETE CASCADE ON UPDATE CASCADE;
