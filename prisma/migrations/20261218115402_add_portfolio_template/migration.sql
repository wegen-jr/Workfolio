-- CreateEnum
CREATE TYPE "PortfolioTemplate" AS ENUM ('GENERAL', 'DEVELOPER');

-- AlterTable
ALTER TABLE "profile" ADD COLUMN     "contactEmail" TEXT,
ADD COLUMN     "template" "PortfolioTemplate" NOT NULL DEFAULT 'GENERAL';
