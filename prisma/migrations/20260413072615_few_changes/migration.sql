/*
  Warnings:

  - You are about to drop the column `posturl` on the `Movie` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Movie" DROP COLUMN "posturl",
ADD COLUMN     "posterURL" TEXT;
