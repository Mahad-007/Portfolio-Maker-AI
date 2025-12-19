import fs from 'fs-extra';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';
import { PortfolioData } from './geminiService';
import { AppError } from '../middleware/errorHandler';

const execAsync = promisify(exec);

export class PortfolioGenerator {
  private templatePath: string;
  private generatedDir: string;

  constructor() {
    this.templatePath = path.resolve(
      process.env.PORTFOLIO_TEMPLATE_PATH || '../Portfolio'
    );
    this.generatedDir = path.resolve(
      process.env.GENERATED_DIR || './generated'
    );
  }

  /**
   * Generate a complete portfolio for a user
   * @param userId Unique user identifier
   * @param portfolioData Extracted and validated portfolio data
   */
  async generatePortfolio(
    userId: string,
    portfolioData: PortfolioData
  ): Promise<{
    portfolioPath: string;
    distPath: string;
    dataFilePath: string;
  }> {
    try {
      console.log(`[${userId}] Starting portfolio generation...`);

      // 1. Create user-specific directory
      const portfolioPath = path.join(this.generatedDir, userId);
      await fs.ensureDir(portfolioPath);

      // 2. Copy template to user directory
      console.log(`[${userId}] Copying portfolio template...`);
      await this.copyTemplate(portfolioPath);

      // 3. Inject user data into portfolioData.ts
      console.log(`[${userId}] Injecting portfolio data...`);
      const dataFilePath = await this.injectData(portfolioPath, portfolioData);

      // 4. Install dependencies (if needed)
      console.log(`[${userId}] Checking dependencies...`);
      await this.ensureDependencies(portfolioPath);

      // 5. Build the portfolio
      console.log(`[${userId}] Building portfolio...`);
      const distPath = await this.buildPortfolio(portfolioPath);

      console.log(`[${userId}] Portfolio generation completed successfully!`);

      return {
        portfolioPath,
        distPath,
        dataFilePath
      };
    } catch (error) {
      console.error(`[${userId}] Portfolio generation failed:`, error);
      throw new AppError(
        500,
        `Portfolio generation failed: ${(error as Error).message}`,
        'BUILD_FAILED'
      );
    }
  }

  /**
   * Copy portfolio template to destination
   */
  private async copyTemplate(destPath: string): Promise<void> {
    try {
      // Check if template exists
      const templateExists = await fs.pathExists(this.templatePath);
      if (!templateExists) {
        throw new Error(`Template not found at ${this.templatePath}`);
      }

      // Copy everything except node_modules, dist, and .git
      await fs.copy(this.templatePath, destPath, {
        filter: (src) => {
          const relativePath = path.relative(this.templatePath, src);
          const shouldExclude =
            relativePath.includes('node_modules') ||
            relativePath.includes('dist') ||
            relativePath.includes('.git') ||
            relativePath.startsWith('.');

          return !shouldExclude;
        }
      });
    } catch (error) {
      throw new Error(`Failed to copy template: ${(error as Error).message}`);
    }
  }

  /**
   * Inject portfolio data into the template
   */
  private async injectData(
    portfolioPath: string,
    portfolioData: PortfolioData
  ): Promise<string> {
    try {
      const dataFilePath = path.join(
        portfolioPath,
        'src',
        'data',
        'portfolioData.ts'
      );

      // Ensure the data directory exists
      await fs.ensureDir(path.dirname(dataFilePath));

      // Generate the TypeScript file content
      const fileContent = this.generateDataFileContent(portfolioData);

      // Write the file
      await fs.writeFile(dataFilePath, fileContent, 'utf-8');

      return dataFilePath;
    } catch (error) {
      throw new Error(`Failed to inject data: ${(error as Error).message}`);
    }
  }

  /**
   * Generate the portfolioData.ts file content
   */
  private generateDataFileContent(portfolioData: PortfolioData): string {
    return `// Centralized portfolio data structure
// This file contains all the hardcoded data from portfolio components
// Data can be dynamically replaced for portfolio generation

export interface PortfolioData {
  personalInfo: {
    firstName: string;
    lastName: string;
    title: string;
    tagline: string;
    subtitle: string;
    email: string;
    github: string;
    linkedin: string;
  };
  about: {
    bio: string[];
    expertise: Array<{ name: string; icon: string }>;
    stats: {
      projects: string;
      models: string;
      technologies: string;
      agents: string;
    };
  };
  experience: Array<{
    title: string;
    company: string;
    period: string;
    location: string;
    description: string;
    achievements: string[];
    icon: string;
    color: string;
    category: string;
  }>;
  skills: {
    categories: Array<{
      id: string;
      title: string;
      icon: string;
      gradient: string;
    }>;
    technologies: Array<{
      name: string;
      icon: string;
      categories: string[];
    }>;
  };
  projects: Array<{
    title: string;
    description: string;
    tech: string[];
    category: string;
    icon: string;
    color: string;
    features: string[];
    link?: string;
  }>;
  certificates: Array<{
    title: string;
    issuer: string;
    date: string;
    description: string;
    skills: string[];
    icon: string;
    color: string;
    category: string;
  }>;
}

export const portfolioData: PortfolioData = ${JSON.stringify(portfolioData, null, 2)};
`;
  }

  /**
   * Ensure dependencies are installed
   */
  private async ensureDependencies(portfolioPath: string): Promise<void> {
    try {
      const nodeModulesPath = path.join(portfolioPath, 'node_modules');
      const nodeModulesExists = await fs.pathExists(nodeModulesPath);

      if (!nodeModulesExists) {
        console.log('Installing dependencies...');
        await execAsync('npm install', {
          cwd: portfolioPath,
          timeout: 300000 // 5 minutes timeout
        });
      } else {
        console.log('Dependencies already installed, skipping...');
      }
    } catch (error) {
      throw new Error(
        `Failed to install dependencies: ${(error as Error).message}`
      );
    }
  }

  /**
   * Build the portfolio using Vite
   */
  private async buildPortfolio(portfolioPath: string): Promise<string> {
    try {
      const distPath = path.join(portfolioPath, 'dist');

      // Remove existing dist folder
      await fs.remove(distPath);

      // Run build command
      console.log('Running Vite build...');
      const { stdout, stderr } = await execAsync('npm run build', {
        cwd: portfolioPath,
        timeout: 300000 // 5 minutes timeout
      });

      if (stderr && !stderr.includes('built in')) {
        console.warn('Build warnings:', stderr);
      }

      console.log('Build output:', stdout);

      // Verify dist folder was created
      const distExists = await fs.pathExists(distPath);
      if (!distExists) {
        throw new Error('Build completed but dist folder not found');
      }

      return distPath;
    } catch (error) {
      throw new Error(`Build failed: ${(error as Error).message}`);
    }
  }

  /**
   * Check if a portfolio exists for a user
   */
  async portfolioExists(userId: string): Promise<boolean> {
    const portfolioPath = path.join(this.generatedDir, userId);
    const distPath = path.join(portfolioPath, 'dist');
    return await fs.pathExists(distPath);
  }

  /**
   * Get portfolio paths for a user
   */
  getPortfolioPaths(userId: string) {
    const portfolioPath = path.join(this.generatedDir, userId);
    const distPath = path.join(portfolioPath, 'dist');
    const indexPath = path.join(distPath, 'index.html');

    return {
      portfolioPath,
      distPath,
      indexPath
    };
  }

  /**
   * Clean up old portfolios (optional)
   */
  async cleanup(userId: string): Promise<void> {
    try {
      const portfolioPath = path.join(this.generatedDir, userId);
      await fs.remove(portfolioPath);
      console.log(`Cleaned up portfolio for user: ${userId}`);
    } catch (error) {
      console.error(`Failed to cleanup portfolio:`, error);
      // Don't throw - cleanup errors shouldn't stop the process
    }
  }
}

export const portfolioGenerator = new PortfolioGenerator();
