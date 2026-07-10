/**
 * Document Intelligence Engine - PDF Parser
 * 
 * Production-quality PDF parser using pdf-parse library.
 * Extracts text, pages, and metadata.
 */

import type { Parser, ParserMetadata, DocumentInput, ParserOperationResult, ParserResult } from "../types";

// ============================================================================
// PDF Parser
// ============================================================================

/**
 * PDF document parser implementation.
 * Uses pdf-parse for text extraction.
 */
export class PDFParser implements Parser {
  metadata: ParserMetadata = {
    id: "pdf",
    name: "PDF Parser",
    description: "Extracts text, pages, and metadata from PDF documents",
    version: "1.0.0",
    capabilities: {
      mimeTypes: ["application/pdf"],
      extensions: ["pdf"],
      supportsMetadata: true,
      supportsStructure: true,
      maxFileSize: 100 * 1024 * 1024, // 100MB
    },
  };

  async parse(input: DocumentInput): ParserOperationResult {
    const { data, filename } = input;

    // Check for encrypted documents
    if (this.isEncrypted(data)) {
      return {
        ok: false,
        error: {
          type: "ENCRYPTED",
          message: "PDF document is password-protected or encrypted",
        },
      };
    }

    // Check for valid PDF header
    if (!this.isValidPDF(data)) {
      return {
        ok: false,
        error: {
          type: "UNSUPPORTED_FORMAT",
          message: "File is not a valid PDF document",
        },
      };
    }

    try {
      // Use pdf-parse for extraction
      // Import dynamically to handle optional dependency gracefully
      const pdfParse = (await import("pdf-parse")).default;
      
      const buffer = Buffer.isBuffer(data) ? data : Buffer.from(data);
      const result = await pdfParse(buffer);

      // Extract pages with text
      const pages = this.extractPages(result);

      // Extract metadata
      const metadata = this.extractMetadata(result);

      const parserResult: ParserResult = {
        text: result.text,
        metadata,
        pages,
        warnings: [],
      };

      // Check for potential issues
      if (!result.text || result.text.trim().length === 0) {
        parserResult.warnings?.push("No text content extracted - document may be image-only");
      }

      return {
        ok: true,
        data: parserResult,
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      
      // Determine error type
      let errorType: "PARSE_ERROR" | "CORRUPTED" | "SIZE_LIMIT" = "PARSE_ERROR";
      if (errorMessage.toLowerCase().includes("encrypted") || errorMessage.toLowerCase().includes("password")) {
        errorType = "ENCRYPTED";
      } else if (errorMessage.toLowerCase().includes("corrupt") || errorMessage.toLowerCase().includes("invalid")) {
        errorType = "CORRUPTED";
      }

      return {
        ok: false,
        error: {
          type: errorType,
          message: `Failed to parse PDF: ${errorMessage}`,
          cause: error,
        },
      };
    }
  }

  /**
   * Check if PDF is encrypted/password-protected.
   */
  private isEncrypted(data: Uint8Array | Buffer): boolean {
    const view = Buffer.isBuffer(data) 
      ? data.subarray(0, Math.min(2048, data.length))
      : data.slice(0, Math.min(2048, data.length));
    
    const header = Buffer.from(view).toString("utf8", 0, Math.min(2048, data.length));
    
    // Check for encryption indicators in PDF header/trailer
    return header.includes("/Encrypt") || header.includes("/Encrypted") || header.includes("/Password");
  }

  /**
   * Validate PDF header signature.
   */
  private isValidPDF(data: Uint8Array | Buffer): boolean {
    if (data.length < 5) return false;
    
    const header = Buffer.from(data.slice(0, 5)).toString("ascii");
    return header.startsWith("%PDF-");
  }

  /**
   * Extract pages from pdf-parse result.
   */
  private extractPages(result: any): Array<{ text: string; pageNumber: number }> {
    const pages: Array<{ text: string; pageNumber: number }> = [];
    
    // pdf-parse returns text in a single string
    // We can use the numpages property and split by form feed or create synthetic pages
    const pageCount = result.numpages || 1;
    const fullText = result.text || "";
    
    // If we have multiple pages, try to split them
    // pdf-parse doesn't preserve page boundaries, so we use form feed characters
    if (pageCount > 1 && fullText.includes("\f")) {
      const textPages = fullText.split("\f");
      for (let i = 0; i < textPages.length; i++) {
        pages.push({
          text: textPages[i] || "",
          pageNumber: i + 1,
        });
      }
    } else {
      // Single page or no form feeds - treat as one page
      pages.push({
        text: fullText,
        pageNumber: 1,
      });
    }
    
    return pages;
  }

  /**
   * Extract metadata from pdf-parse result.
   */
  private extractMetadata(result: any): Record<string, unknown> {
    const info = result.info || {};
    
    return {
      title: info.Title || undefined,
      author: info.Author || undefined,
      subject: info.Subject || undefined,
      keywords: info.Keywords || undefined,
      creator: info.Creator || undefined,
      producer: info.Producer || undefined,
      creationDate: info.CreationDate || undefined,
      modDate: info.ModDate || undefined,
      pageCount: result.numpages || 1,
      // Store raw info for reference
      _raw: info,
    };
  }
}

// ============================================================================
// Export
// ============================================================================

export const createPDFParser = (): Parser => new PDFParser();