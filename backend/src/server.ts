// Load environment variables FIRST, before any other imports
import dotenv from 'dotenv';
dotenv.config();

import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { upload } from './config/multer';
import { errorHandler, AppError } from './middleware/errorHandler';
import { uploadLimiter, apiLimiter } from './middleware/rateLimiter';
import { handleUpload, getJobStatus } from './controllers/uploadController';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:5173'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Apply general rate limiter to all routes
app.use(apiLimiter);

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Portfolio Maker API is running',
    timestamp: new Date().toISOString()
  });
});

// ============================================
// API ENDPOINTS
// ============================================

/**
 * POST /api/upload
 * Upload resume file (PDF or DOCX)
 * Returns: jobId, userId, and extracted portfolio data
 */
app.post(
  '/api/upload',
  uploadLimiter,
  upload.single('resume'),
  async (req: Request, res: Response, next) => {
    try {
      await handleUpload(req, res);
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/status/:jobId
 * Get generation status for a job
 * Returns: status, progress, message
 */
app.get('/api/status/:jobId', async (req: Request, res: Response, next) => {
  try {
    await getJobStatus(req, res);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/preview/:userId/*
 * Serve generated portfolio preview and static assets
 * Returns: HTML content or static files
 */
app.get('/api/preview/:userId/*', async (req: Request, res: Response, next) => {
  try {
    const { userId } = req.params;
    const requestedPath = req.params[0] || 'index.html';

    const filePath = path.resolve(
      process.env.GENERATED_DIR || './generated',
      userId,
      'dist',
      requestedPath
    );

    // Check if file exists
    const exists = await require('fs-extra').pathExists(filePath);
    if (!exists) {
      throw new AppError(
        404,
        'File not found.',
        'FILE_NOT_FOUND'
      );
    }

    // Serve the file
    res.sendFile(filePath);
  } catch (error) {
    next(error);
  }
});

app.get('/api/preview/:userId', async (req: Request, res: Response, next) => {
  try {
    const { userId } = req.params;
    const indexPath = path.resolve(
      process.env.GENERATED_DIR || './generated',
      userId,
      'dist',
      'index.html'
    );

    // Check if file exists
    const exists = await require('fs-extra').pathExists(indexPath);
    if (!exists) {
      throw new AppError(
        404,
        'Portfolio not found. Please generate it first.',
        'PORTFOLIO_NOT_FOUND'
      );
    }

    // Read the HTML file
    const fs = require('fs-extra');
    let html = await fs.readFile(indexPath, 'utf-8');

    // Replace all asset paths to use the full preview URL
    const baseUrl = `/api/preview/${userId}`;
    html = html.replace(/href="\//g, `href="${baseUrl}/`);
    html = html.replace(/src="\//g, `src="${baseUrl}/`);

    // Send the modified HTML with cache control headers
    res.setHeader('Content-Type', 'text/html');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.send(html);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/download/:userId
 * Download generated portfolio as ZIP
 * Returns: ZIP file
 */
app.get('/api/download/:userId', async (req: Request, res: Response, next) => {
  try {
    const { userId } = req.params;
    const zipPath = path.resolve(
      process.env.GENERATED_DIR || './generated',
      userId,
      `portfolio-${userId}.zip`
    );

    // Check if ZIP exists
    const exists = await require('fs-extra').pathExists(zipPath);
    if (!exists) {
      throw new AppError(
        404,
        'Portfolio ZIP not found. Please generate it first.',
        'ZIP_NOT_FOUND'
      );
    }

    // Set headers for download
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="portfolio-${userId}.zip"`
    );

    // Send the file
    res.sendFile(zipPath);
  } catch (error) {
    next(error);
  }
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: 'Endpoint not found'
    }
  });
});

// Error handler (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Portfolio Maker API running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/health`);
});

export default app;
