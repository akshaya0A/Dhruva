-- AlterTable
-- setType is NOT NULL with no default, so existing rows need a value before the
-- constraint can hold. Backfill with a placeholder, then drop the default so the
-- column matches the Prisma schema — the seed replaces every row anyway.
ALTER TABLE "Product" DROP COLUMN "category",
DROP COLUMN "fabric",
DROP COLUMN "technique",
ADD COLUMN     "setType" TEXT NOT NULL DEFAULT 'festive';

ALTER TABLE "Product" ALTER COLUMN "setType" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Source" ADD COLUMN     "discipline" TEXT NOT NULL DEFAULT 'textile';

-- CreateTable
CREATE TABLE "SetPiece" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "material" TEXT NOT NULL,
    "technique" TEXT NOT NULL,
    "detail" TEXT NOT NULL,
    "artisanCents" INTEGER NOT NULL,
    "position" INTEGER NOT NULL,
    "sourceId" TEXT NOT NULL,

    CONSTRAINT "SetPiece_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SetPiece_productId_idx" ON "SetPiece"("productId");

-- AddForeignKey
ALTER TABLE "SetPiece" ADD CONSTRAINT "SetPiece_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SetPiece" ADD CONSTRAINT "SetPiece_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "Source"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

