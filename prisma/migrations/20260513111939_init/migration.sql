-- CreateTable
CREATE TABLE "Module" (
    "id" SERIAL NOT NULL,
    "number" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "ui" INTEGER NOT NULL,
    "ao" INTEGER NOT NULL,
    "do" INTEGER NOT NULL,
    "size" INTEGER NOT NULL,
    "hsnCode" TEXT NOT NULL,
    "coo" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Module_pkey" PRIMARY KEY ("id")
);
