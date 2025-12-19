import { Request, Response } from 'express';
import { fileParser } from '../services/fileParser';
import { geminiService } from '../services/geminiService';
import { dataValidator } from '../utils/dataValidator';
import { portfolioGenerator } from '../services/portfolioGenerator';
import { zipService } from '../services/zipService';
import { AppError } from '../middleware/errorHandler';

/**
 * Handle resume upload and processing
 */
export async function handleUpload(req: Request, res: Response) {
  let filePath: string | undefined;

  try {
    // Check if file was uploaded
    if (!req.file) {
      throw new AppError(400, 'No file uploaded', 'NO_FILE');
    }

    filePath = req.file.path;
    const jobId = `job-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Step 1: Parse resume file to extract text
    console.log(`[${jobId}] Parsing resume file: ${req.file.originalname}`);
    const resumeText = await fileParser.parseResume(filePath);
    console.log(`[${jobId}] Extracted ${resumeText.length} characters from resume`);

    // Step 2: Extract structured data using Gemini AI
    console.log(`[${jobId}] Extracting structured data with Gemini AI...`);
    const rawData = await geminiService.extractPortfolioData(resumeText);
    console.log(`[${jobId}] Successfully extracted portfolio data`);

    // Step 3: Validate and sanitize data
    console.log(`[${jobId}] Validating and sanitizing data...`);
    const portfolioData = dataValidator.validateAndSanitize(rawData);

    // Step 4: Generate unique user ID
    const userId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Step 5: Generate portfolio
    console.log(`[${jobId}] Generating portfolio for user ${userId}...`);
    const { distPath } = await portfolioGenerator.generatePortfolio(userId, portfolioData);
    console.log(`[${jobId}] Portfolio built successfully at ${distPath}`);

    // Step 6: Create ZIP file
    console.log(`[${jobId}] Creating ZIP file...`);
    const zipPath = await zipService.createPortfolioZip(distPath, userId);
    console.log(`[${jobId}] ZIP created at ${zipPath}`);

    // Step 7: Cleanup uploaded file
    await fileParser.cleanup(filePath);
    filePath = undefined;

    // Return success response
    res.json({
      success: true,
      data: {
        jobId,
        userId,
        message: 'Portfolio generated successfully!',
        previewUrl: `/api/preview/${userId}`,
        downloadUrl: `/api/download/${userId}`,
        portfolioData: portfolioData, // Include data for immediate preview
        summary: {
          name: `${portfolioData.personalInfo.firstName} ${portfolioData.personalInfo.lastName}`,
          title: portfolioData.personalInfo.title,
          experienceCount: portfolioData.experience.length,
          projectsCount: portfolioData.projects.length,
          skillsCount: portfolioData.skills.technologies.length,
          certificatesCount: portfolioData.certificates.length
        }
      }
    });

  } catch (error) {
    // Cleanup file on error
    if (filePath) {
      await fileParser.cleanup(filePath).catch(console.error);
    }

    throw error;
  }
}

/**
 * Get job status (placeholder for future job tracking)
 */
export async function getJobStatus(req: Request, res: Response) {
  const { jobId } = req.params;

  // TODO: Implement real job tracking in future
  res.json({
    success: true,
    data: {
      jobId,
      status: 'completed',
      progress: 100,
      message: 'Processing complete'
    }
  });
}
