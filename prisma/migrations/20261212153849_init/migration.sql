-- CreateEnum
CREATE TYPE "Level" AS ENUM ('BACHELOR', 'MASTER', 'PHD');

-- CreateEnum
CREATE TYPE "FundingType" AS ENUM ('FULL', 'PARTIAL', 'TUITION_ONLY');

-- CreateTable
CREATE TABLE "Scholarship" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "titleAr" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "eligibility" TEXT[],
    "documents" TEXT[],
    "steps" TEXT[],
    "levels" "Level"[],
    "fundingType" "FundingType" NOT NULL,
    "deadline" DATE,
    "openToPalestinians" BOOLEAN NOT NULL DEFAULT false,
    "gazaSpecific" BOOLEAN NOT NULL DEFAULT false,
    "officialUrl" TEXT NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "lastVerifiedAt" DATE NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Scholarship_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Scholarship_slug_key" ON "Scholarship"("slug");

-- CreateIndex
CREATE INDEX "Scholarship_published_deadline_idx" ON "Scholarship"("published", "deadline");
