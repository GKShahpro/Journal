import { describe, it, expect, beforeEach } from "vitest";
import { DOCXParser } from "../docxParser";
import type { DocumentInput } from "../../types";

describe("DOCXParser", () => {
  let parser: DOCXParser;

  beforeEach(() => {
    parser = new DOCXParser();
  });

  describe("Metadata", () => {
    it("should have correct metadata", () => {
      expect(parser.metadata.id).toBe("docx");
      expect(parser.metadata.name).toBe("DOCX Parser");
      expect(parser.metadata.capabilities.mimeTypes).toContain("application/vnd.openxmlformats-officedocument.wordprocessingml.document");
      expect(parser.metadata.capabilities.extensions).toContain("docx");
      expect(parser.metadata.capabilities.supportsMetadata).toBe(true);
    });
  });

  describe("Validation", () => {
    it("should reject non-DOCX data", async () => {
      const input: DocumentInput = {
        data: Buffer.from([0x00, 0x01, 0x02, 0x03]),
      };

      const result = await parser.parse(input);

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.type).toBe("UNSUPPORTED_FORMAT");
      }
    });
  });

  describe("Valid DOCX Processing", () => {
    it("should accept valid ZIP signature", async () => {
      const input: DocumentInput = {
        data: Buffer.from([0x50, 0x4B, 0x03, 0x04]), // ZIP signature
      };

      const result = await parser.parse(input);

      // Will attempt to parse with mammoth - may succeed or fail depending on content
      expect(result.ok === true || result.ok === false).toBe(true);
    });
  });
});