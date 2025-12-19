import archiver from 'archiver';
import fs from 'fs-extra';
import path from 'path';
import { AppError } from '../middleware/errorHandler';

export class ZipService {
  /**
   * Create a ZIP file from the built portfolio
   * @param distPath Path to the dist folder
   * @param userId User identifier for naming
   * @returns Path to the generated ZIP file
   */
  async createPortfolioZip(
    distPath: string,
    userId: string
  ): Promise<string> {
    try {
      // Verify dist folder exists
      const distExists = await fs.pathExists(distPath);
      if (!distExists) {
        throw new Error('Portfolio dist folder not found');
      }

      // Create zip file path
      const zipFileName = `portfolio-${userId}.zip`;
      const zipPath = path.join(
        path.dirname(distPath),
        zipFileName
      );

      // Create write stream
      const output = fs.createWriteStream(zipPath);
      const archive = archiver('zip', {
        zlib: { level: 9 } // Maximum compression
      });

      // Return a promise that resolves when zip is created
      return new Promise((resolve, reject) => {
        output.on('close', () => {
          console.log(`ZIP created: ${archive.pointer()} bytes`);
          resolve(zipPath);
        });

        archive.on('error', (err) => {
          reject(err);
        });

        // Pipe archive to output
        archive.pipe(output);

        // Add README file
        const readme = this.generateReadme(userId);
        archive.append(readme, { name: 'README.md' });

        // Add all files from dist directory
        archive.directory(distPath, false);

        // Finalize the archive
        archive.finalize();
      });
    } catch (error) {
      throw new AppError(
        500,
        `Failed to create ZIP: ${(error as Error).message}`,
        'ZIP_CREATION_FAILED'
      );
    }
  }

  /**
   * Generate README file for the portfolio
   */
  private generateReadme(userId: string): string {
    return `# Your Portfolio

This is your generated portfolio website!

## What's Included

This ZIP file contains your complete portfolio website, ready to deploy.

### Files:
- \`index.html\` - Main HTML file
- \`assets/\` - CSS, JavaScript, and image files

## How to Use

### Option 1: Open Locally
1. Extract this ZIP file
2. Open \`index.html\` in your web browser
3. Your portfolio will load!

### Option 2: Deploy to Hosting

#### Deploy to Netlify (Free):
1. Go to [netlify.com](https://netlify.com)
2. Sign up for free account
3. Drag and drop the extracted folder to deploy
4. Get your live URL instantly!

#### Deploy to Vercel (Free):
1. Go to [vercel.com](https://vercel.com)
2. Sign up for free account
3. Import the extracted folder
4. Deploy with one click!

#### Deploy to GitHub Pages (Free):
1. Create a new GitHub repository
2. Upload all files from the extracted folder
3. Go to Settings > Pages
4. Select your branch and save
5. Your portfolio will be live at: \`https://yourusername.github.io/repository-name\`

#### Deploy to Surge (Free):
1. Install Surge: \`npm install -g surge\`
2. Extract the ZIP file
3. Open terminal in the extracted folder
4. Run: \`surge\`
5. Follow the prompts to get your live URL

## Customization

All the portfolio content is in the JavaScript files. If you want to make changes:
1. You'll need the source code (React + TypeScript)
2. Or you can generate a new portfolio with updated resume

## Need Help?

- The portfolio is built with React, Vite, and Tailwind CSS
- All animations use Framer Motion
- Fully responsive and optimized for all devices

Generated on: ${new Date().toLocaleString()}
User ID: ${userId}

---

Enjoy your new portfolio! 🚀
`;
  }

  /**
   * Check if ZIP file exists
   */
  async zipExists(userId: string): Promise<boolean> {
    const generatedDir = path.resolve(
      process.env.GENERATED_DIR || './generated'
    );
    const zipPath = path.join(
      generatedDir,
      userId,
      `portfolio-${userId}.zip`
    );
    return await fs.pathExists(zipPath);
  }

  /**
   * Get ZIP file path
   */
  getZipPath(userId: string): string {
    const generatedDir = path.resolve(
      process.env.GENERATED_DIR || './generated'
    );
    return path.join(
      generatedDir,
      userId,
      `portfolio-${userId}.zip`
    );
  }

  /**
   * Delete ZIP file
   */
  async deleteZip(userId: string): Promise<void> {
    try {
      const zipPath = this.getZipPath(userId);
      await fs.remove(zipPath);
      console.log(`Deleted ZIP for user: ${userId}`);
    } catch (error) {
      console.error('Failed to delete ZIP:', error);
      // Don't throw - cleanup errors shouldn't stop the process
    }
  }
}

export const zipService = new ZipService();
