import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import fs from 'fs-extra';
import path from 'path';
import { AppError } from '../middleware/errorHandler';

export class FileParser {
  /**
   * Parse resume file and extract text content
   * @param filePath Path to the uploaded file
   * @returns Extracted text content
   */
  async parseResume(filePath: string): Promise<string> {
    try {
      const ext = path.extname(filePath).toLowerCase();

      let text: string;

      if (ext === '.pdf') {
        text = await this.parsePDF(filePath);
      } else if (ext === '.docx') {
        text = await this.parseDOCX(filePath);
      } else {
        throw new AppError(
          400,
          'Unsupported file format. Please upload PDF or DOCX.',
          'UNSUPPORTED_FORMAT'
        );
      }

      // Clean up the text
      text = this.cleanText(text);

      if (!text || text.trim().length === 0) {
        throw new AppError(
          422,
          'Failed to extract text from resume. The file may be empty or corrupted.',
          'EMPTY_CONTENT'
        );
      }

      return text;
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError(
        422,
        `Failed to parse resume: ${(error as Error).message}`,
        'PARSE_ERROR'
      );
    }
  }

  /**
   * Parse PDF file
   */
  private async parsePDF(filePath: string): Promise<string> {
    try {
      const dataBuffer = await fs.readFile(filePath);
      const data = await pdfParse(dataBuffer);
      return data.text;
    } catch (error) {
      throw new Error(`PDF parsing failed: ${(error as Error).message}`);
    }
  }

  /**
   * Parse DOCX file
   */
  private async parseDOCX(filePath: string): Promise<string> {
    try {
      const result = await mammoth.extractRawText({ path: filePath });
      return result.value;
    } catch (error) {
      throw new Error(`DOCX parsing failed: ${(error as Error).message}`);
    }
  }

  /**
   * Clean and normalize extracted text
   */
  private cleanText(text: string): string {
    return text
      // Remove excessive whitespace
      .replace(/\s+/g, ' ')
      // Remove special characters that might interfere with AI processing
      .replace(/[\x00-\x1F\x7F]/g, '')
      // Trim
      .trim();
  }

  /**
   * Delete uploaded file after processing
   */
  async cleanup(filePath: string): Promise<void> {
    try {
      await fs.remove(filePath);
    } catch (error) {
      console.error('Failed to cleanup file:', error);
      // Don't throw - cleanup errors shouldn't stop the process
    }
  }
}

export const fileParser = new FileParser();
