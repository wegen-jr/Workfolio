/*
  Warnings:

  - You are about to drop the column `category` on the `skill` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `skill` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId,technologyId]` on the table `skill` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `proficiency` to the `skill` table without a default value. This is not possible if the table is not empty.
  - Added the required column `technologyId` to the `skill` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ProficiencyLevel" AS ENUM ('BEGINNER', 'INTERMEDIATE', 'ADVANCED');

-- AlterTable
ALTER TABLE "skill" DROP COLUMN "category",
DROP COLUMN "name",
ADD COLUMN     "proficiency" "ProficiencyLevel" NOT NULL,
ADD COLUMN     "technologyId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "skill_userId_technologyId_key" ON "skill"("userId", "technologyId");

-- AddForeignKey
ALTER TABLE "skill" ADD CONSTRAINT "skill_technologyId_fkey" FOREIGN KEY ("technologyId") REFERENCES "technology"("id") ON DELETE CASCADE ON UPDATE CASCADE;
