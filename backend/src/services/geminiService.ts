import { GoogleGenerativeAI } from '@google/generative-ai';
import { AppError } from '../middleware/errorHandler';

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

export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set in environment variables');
    }

    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  }

  /**
   * Extract structured portfolio data from resume text using Gemini AI
   */
  async extractPortfolioData(resumeText: string): Promise<PortfolioData> {
    try {
      const prompt = this.buildExtractionPrompt(resumeText);

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Extract JSON from the response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Failed to extract JSON from AI response');
      }

      const portfolioData: PortfolioData = JSON.parse(jsonMatch[0]);

      // Sanitize the data to remove any markdown formatting
      this.sanitizePortfolioData(portfolioData);

      // Validate the extracted data
      this.validatePortfolioData(portfolioData);

      return portfolioData;
    } catch (error) {
      console.error('Gemini extraction error:', error);
      throw new AppError(
        503,
        `AI extraction failed: ${(error as Error).message}`,
        'GEMINI_API_ERROR'
      );
    }
  }

  /**
   * Build the extraction prompt for Gemini
   */
  private buildExtractionPrompt(resumeText: string): string {
    return `You are a resume parsing expert. Extract structured portfolio data from this resume/CV in JSON format.

OUTPUT STRUCTURE (return ONLY valid JSON, no markdown or explanations):
{
  "personalInfo": {
    "firstName": "First Name",
    "lastName": "Last Name",
    "title": "Professional Title/Role",
    "tagline": "Brief plain text tagline (3-5 words, NO markdown/asterisks, proper spacing, like 'Building Intelligent Solutions' or 'Leading AI & Full-Stack Innovation')",
    "subtitle": "Professional summary (2-3 sentences)",
    "email": "email@example.com",
    "github": "https://github.com/username (or empty string if not found)",
    "linkedin": "https://linkedin.com/in/username (or empty string if not found)"
  },
  "about": {
    "bio": [
      "Professional paragraph 1 (3-4 sentences about background and expertise)",
      "Professional paragraph 2 (2-3 sentences about skills and technologies)",
      "Professional paragraph 3 (2-3 sentences about achievements or focus areas)"
    ],
    "expertise": [
      { "name": "Primary Skill 1", "icon": "Brain" },
      { "name": "Primary Skill 2", "icon": "Cpu" },
      { "name": "Primary Skill 3", "icon": "Bot" },
      { "name": "Primary Skill 4", "icon": "Database" },
      { "name": "Primary Skill 5", "icon": "Code" },
      { "name": "Primary Skill 6", "icon": "Zap" },
      { "name": "Primary Skill 7", "icon": "TrendingUp" },
      { "name": "Primary Skill 8", "icon": "MessageSquare" },
      { "name": "Primary Skill 9", "icon": "Target" }
    ],
    "stats": {
      "projects": "Estimate number like '15+' or '25+'",
      "models": "For AI/ML resumes, estimate like '20+' or use '10+' as default",
      "technologies": "Estimate based on skills like '15+' or '25+'",
      "agents": "For AI resumes estimate, or use '5+' as default"
    }
  },
  "experience": [
    {
      "title": "Job Title",
      "company": "Company Name",
      "period": "Start Date - End Date (or 'Present')",
      "location": "City, Country/State",
      "description": "Brief 1-2 sentence role description",
      "achievements": ["Achievement 1", "Achievement 2", "Achievement 3", "Achievement 4"],
      "icon": "Bot (use: Bot, Brain, Code, GraduationCap, Briefcase based on role type)",
      "color": "text-primary (alternate: text-primary, text-accent, text-green-500, text-blue-500)",
      "category": "Category like 'AI Engineering', 'Software Development', 'Research'"
    }
  ],
  "skills": {
    "categories": [
      {
        "id": "frontend (use: frontend, backend, ai-ml, generative-ai, mobile, web3)",
        "title": "Display Name like 'Web Development'",
        "icon": "Code2 (use: Code2, Database, Brain, Cpu, Smartphone, Link2)",
        "gradient": "from-blue-500 to-cyan-600 (use different gradients for each)"
      }
    ],
    "technologies": [
      {
        "name": "Technology Name",
        "icon": "SiPython (use Si prefix + technology name, e.g., SiReact, SiPython, SiNodedotjs)",
        "categories": ["frontend", "backend"] (array of category IDs where this tech applies)
      }
    ]
  },
  "projects": [
    {
      "title": "Project Name",
      "description": "2-3 sentence project description",
      "tech": ["Technology1", "Technology2", "Technology3"],
      "category": "Category like 'AI Product', 'Web App', 'Mobile App'",
      "icon": "Brain (use: Brain, Bot, Users, MessageSquare, TrendingUp)",
      "color": "text-purple-500 (vary colors: text-purple-500, text-blue-500, text-green-500)",
      "features": ["Feature 1", "Feature 2", "Feature 3", "Feature 4"],
      "link": "URL if mentioned, otherwise empty string"
    }
  ],
  "certificates": [
    {
      "title": "Certificate Name",
      "issuer": "Issuing Organization",
      "date": "Year like '2024' or 'Month Year'",
      "description": "1-2 sentence description",
      "skills": ["Skill1", "Skill2", "Skill3"],
      "icon": "Award (use: Award, FileText, Trophy)",
      "color": "text-blue-500 (vary: text-blue-500, text-green-500, text-yellow-500)",
      "category": "Professional Certification, Technical Certification, or Academic Achievement"
    }
  ]
}

CRITICAL INSTRUCTIONS:
1. Return ONLY the JSON object, no markdown formatting, no explanations
2. Use EXACT icon names from the examples (case-sensitive)
3. For Lucide icons: Brain, Cpu, Bot, Database, Code, Zap, TrendingUp, MessageSquare, Target, GraduationCap, Briefcase, Award, FileText, Trophy, Code2, Smartphone, Link2, Users
4. For technology icons: Add "Si" prefix to technology name (SiPython, SiReact, SiTypescript, etc.)
5. If information is missing, use reasonable professional defaults
6. Generate professional, polished descriptions
7. Ensure all required fields are present
8. For stats, make reasonable estimates based on resume content
9. Categories for skills: Use frontend, backend, ai-ml, generative-ai, mobile, web3
10. Extract ALL experience, projects, and certificates from the resume
11. Keep descriptions concise but informative
12. NEVER use markdown formatting (**, __, *, _) in any text fields - use PLAIN TEXT ONLY with proper spacing
13. Ensure proper spacing in taglines (use '&' with spaces around it, not '&' without spaces)

RESUME TEXT:
${resumeText}

Return the JSON now:`;
  }

  /**
   * Sanitize portfolio data by removing markdown formatting and fixing spacing
   */
  private sanitizePortfolioData(data: PortfolioData): void {
    const sanitizeText = (text: string): string => {
      return text
        // Remove markdown bold/italic markers
        .replace(/\*\*(.+?)\*\*/g, '$1')
        .replace(/__(.+?)__/g, '$1')
        .replace(/\*(.+?)\*/g, '$1')
        .replace(/_(.+?)_/g, '$1')
        // Fix spacing around special characters
        .replace(/([a-zA-Z])&([a-zA-Z])/g, '$1 & $2')
        .replace(/([a-zA-Z])-([a-zA-Z])/g, '$1 $2')
        // Clean up multiple spaces
        .replace(/\s+/g, ' ')
        .trim();
    };

    // Sanitize personal info
    if (data.personalInfo) {
      data.personalInfo.tagline = sanitizeText(data.personalInfo.tagline);
      data.personalInfo.title = sanitizeText(data.personalInfo.title);
      data.personalInfo.subtitle = sanitizeText(data.personalInfo.subtitle);
    }

    // Sanitize bio paragraphs
    if (data.about?.bio) {
      data.about.bio = data.about.bio.map(sanitizeText);
    }

    // Sanitize experience descriptions
    if (data.experience) {
      data.experience.forEach(exp => {
        exp.description = sanitizeText(exp.description);
        exp.achievements = exp.achievements.map(sanitizeText);
      });
    }

    // Sanitize project descriptions
    if (data.projects) {
      data.projects.forEach(project => {
        project.description = sanitizeText(project.description);
        project.features = project.features.map(sanitizeText);
      });
    }

    // Sanitize certificate descriptions
    if (data.certificates) {
      data.certificates.forEach(cert => {
        cert.description = sanitizeText(cert.description);
      });
    }
  }

  /**
   * Validate extracted portfolio data
   */
  private validatePortfolioData(data: PortfolioData): void {
    // Check required fields
    if (!data.personalInfo?.firstName || !data.personalInfo?.lastName) {
      throw new Error('Missing personal information');
    }

    if (!data.about?.bio || data.about.bio.length === 0) {
      throw new Error('Missing bio information');
    }

    if (!data.experience || data.experience.length === 0) {
      throw new Error('No experience data found');
    }

    if (!data.skills?.technologies || data.skills.technologies.length === 0) {
      throw new Error('No skills data found');
    }

    // Ensure minimum data quality
    if (data.experience.length === 0) {
      throw new Error('At least one experience entry is required');
    }
  }
}

export const geminiService = new GeminiService();
