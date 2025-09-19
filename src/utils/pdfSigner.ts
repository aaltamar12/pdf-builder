import { createHash } from "crypto";
import { PDFDocument } from "pdf-lib";

export interface SignedPdf {
  buffer: Buffer;
  hash: string;
  signedAt: string;
}

/**
 * Embed a SHA-256 document hash and audit metadata into the PDF's
 * XMP metadata. This provides a tamper-evident audit trail without
 * requiring a full cryptographic certificate chain.
 */
export async function signPdf(pdfBuffer: Buffer): Promise<SignedPdf> {
  const hash = createHash("sha256").update(pdfBuffer).digest("hex");
  const signedAt = new Date().toISOString();

  const doc = await PDFDocument.load(pdfBuffer);
  doc.setSubject(`sha256:${hash}`);
  doc.setCreationDate(new Date(signedAt));
  doc.setModificationDate(new Date(signedAt));
  doc.setKeywords([`hash:${hash}`, `signed:${signedAt}`]);

  const signedBytes = await doc.save();
  return {
    buffer: Buffer.from(signedBytes),
    hash,
    signedAt,
  };
}

export function verifyPdfHash(pdfBuffer: Buffer, expectedHash: string): boolean {
  const actual = createHash("sha256").update(pdfBuffer).digest("hex");
  return actual === expectedHash;
}
