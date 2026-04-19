-- CreateTable
CREATE TABLE "PatientScanUpload" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "patientId" TEXT NOT NULL,
    "storageKey" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "originalFileName" TEXT,
    "byteLength" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PatientScanUpload_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "PatientScanUpload_storageKey_key" ON "PatientScanUpload"("storageKey");

-- CreateIndex
CREATE INDEX "PatientScanUpload_patientId_idx" ON "PatientScanUpload"("patientId");
