import { PortfolioData } from '../services/geminiService';
import {
  mapTechnologyIcon,
  validateLucideIcon,
  getColorClass,
  getGradientClass,
  getCategoryIcon
} from './iconMapper';

/**
 * Validate and sanitize portfolio data extracted from Gemini
 * Ensures all required fields are present and properly formatted
 */
export class DataValidator {
  /**
   * Validate and sanitize complete portfolio data
   */
  validateAndSanitize(data: PortfolioData): PortfolioData {
    return {
      personalInfo: this.validatePersonalInfo(data.personalInfo),
      about: this.validateAbout(data.about),
      experience: this.validateExperience(data.experience),
      skills: this.validateSkills(data.skills),
      projects: this.validateProjects(data.projects),
      certificates: this.validateCertificates(data.certificates)
    };
  }

  /**
   * Validate personal information
   */
  private validatePersonalInfo(info: any): PortfolioData['personalInfo'] {
    return {
      firstName: this.sanitizeString(info?.firstName) || 'First',
      lastName: this.sanitizeString(info?.lastName) || 'Last',
      title: this.sanitizeString(info?.title) || 'Professional',
      tagline: this.sanitizeString(info?.tagline) || 'Building Solutions',
      subtitle: this.sanitizeString(info?.subtitle) || 'Passionate professional dedicated to excellence.',
      email: this.sanitizeEmail(info?.email) || '',
      github: this.sanitizeUrl(info?.github) || '',
      linkedin: this.sanitizeUrl(info?.linkedin) || ''
    };
  }

  /**
   * Validate about section
   */
  private validateAbout(about: any): PortfolioData['about'] {
    const bio = Array.isArray(about?.bio) && about.bio.length > 0
      ? about.bio.map((p: string) => this.sanitizeString(p)).filter(Boolean)
      : [
          'Experienced professional with a passion for technology and innovation.',
          'Strong background in software development and problem-solving.',
          'Committed to delivering high-quality solutions and continuous learning.'
        ];

    const expertise = Array.isArray(about?.expertise) && about.expertise.length > 0
      ? about.expertise.slice(0, 9).map((item: any, index: number) => ({
          name: this.sanitizeString(item.name) || `Skill ${index + 1}`,
          icon: validateLucideIcon(item.icon)
        }))
      : [
          { name: 'Problem Solving', icon: 'Brain' },
          { name: 'Technical Skills', icon: 'Code' },
          { name: 'Team Collaboration', icon: 'Users' }
        ];

    return {
      bio,
      expertise,
      stats: {
        projects: this.sanitizeString(about?.stats?.projects) || '10+',
        models: this.sanitizeString(about?.stats?.models) || '5+',
        technologies: this.sanitizeString(about?.stats?.technologies) || '15+',
        agents: this.sanitizeString(about?.stats?.agents) || '5+'
      }
    };
  }

  /**
   * Validate experience entries
   */
  private validateExperience(experience: any[]): PortfolioData['experience'] {
    if (!Array.isArray(experience) || experience.length === 0) {
      return [{
        title: 'Professional',
        company: 'Company',
        period: 'Present',
        location: 'Location',
        description: 'Professional experience in the field.',
        achievements: ['Achievement 1', 'Achievement 2'],
        icon: 'Briefcase',
        color: 'text-primary',
        category: 'Professional Experience'
      }];
    }

    return experience.map((exp, index) => ({
      title: this.sanitizeString(exp.title) || 'Position',
      company: this.sanitizeString(exp.company) || 'Company',
      period: this.sanitizeString(exp.period) || 'Date',
      location: this.sanitizeString(exp.location) || 'Location',
      description: this.sanitizeString(exp.description) || 'Professional role.',
      achievements: Array.isArray(exp.achievements)
        ? exp.achievements.map((a: string) => this.sanitizeString(a)).filter(Boolean).slice(0, 6)
        : ['Key achievement in this role'],
      icon: validateLucideIcon(exp.icon),
      color: getColorClass(index),
      category: this.sanitizeString(exp.category) || 'Professional'
    }));
  }

  /**
   * Validate skills section
   */
  private validateSkills(skills: any): PortfolioData['skills'] {
    const categories = Array.isArray(skills?.categories) && skills.categories.length > 0
      ? skills.categories.map((cat: any) => ({
          id: this.sanitizeString(cat.id) || 'general',
          title: this.sanitizeString(cat.title) || 'Skills',
          icon: getCategoryIcon(cat.id) || validateLucideIcon(cat.icon),
          gradient: getGradientClass(cat.id) || this.sanitizeString(cat.gradient) || 'from-blue-500 to-cyan-600'
        }))
      : [{
          id: 'general',
          title: 'General Skills',
          icon: 'Code2',
          gradient: 'from-blue-500 to-cyan-600'
        }];

    const technologies = Array.isArray(skills?.technologies) && skills.technologies.length > 0
      ? skills.technologies.map((tech: any) => ({
          name: this.sanitizeString(tech.name) || 'Technology',
          icon: mapTechnologyIcon(tech.name) || this.sanitizeString(tech.icon) || 'SiPython',
          categories: Array.isArray(tech.categories) ? tech.categories : ['general']
        }))
      : [{
          name: 'Technology',
          icon: 'SiPython',
          categories: ['general']
        }];

    return { categories, technologies };
  }

  /**
   * Validate projects
   */
  private validateProjects(projects: any[]): PortfolioData['projects'] {
    if (!Array.isArray(projects) || projects.length === 0) {
      return [];
    }

    return projects.map((proj, index) => ({
      title: this.sanitizeString(proj.title) || 'Project',
      description: this.sanitizeString(proj.description) || 'Project description.',
      tech: Array.isArray(proj.tech)
        ? proj.tech.map((t: string) => this.sanitizeString(t)).filter(Boolean)
        : ['Technology'],
      category: this.sanitizeString(proj.category) || 'Project',
      icon: validateLucideIcon(proj.icon),
      color: getColorClass(index),
      features: Array.isArray(proj.features)
        ? proj.features.map((f: string) => this.sanitizeString(f)).filter(Boolean).slice(0, 4)
        : ['Feature 1'],
      link: this.sanitizeUrl(proj.link)
    }));
  }

  /**
   * Validate certificates
   */
  private validateCertificates(certificates: any[]): PortfolioData['certificates'] {
    if (!Array.isArray(certificates) || certificates.length === 0) {
      return [];
    }

    return certificates.map((cert, index) => ({
      title: this.sanitizeString(cert.title) || 'Certification',
      issuer: this.sanitizeString(cert.issuer) || 'Organization',
      date: this.sanitizeString(cert.date) || 'Year',
      description: this.sanitizeString(cert.description) || 'Professional certification.',
      skills: Array.isArray(cert.skills)
        ? cert.skills.map((s: string) => this.sanitizeString(s)).filter(Boolean).slice(0, 4)
        : ['Skill'],
      icon: validateLucideIcon(cert.icon),
      color: getColorClass(index),
      category: this.sanitizeString(cert.category) || 'Certification'
    }));
  }

  /**
   * Sanitize string - remove dangerous characters, trim, limit length
   */
  private sanitizeString(str: any): string {
    if (typeof str !== 'string') return '';

    return str
      .replace(/[<>]/g, '') // Remove potential HTML tags
      .replace(/[^\w\s\-.,!?@#$%&()'":;/\\]/g, '') // Keep only safe characters
      .trim()
      .slice(0, 1000); // Limit length
  }

  /**
   * Sanitize email
   */
  private sanitizeEmail(email: any): string {
    if (typeof email !== 'string') return '';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) ? email.toLowerCase().trim() : '';
  }

  /**
   * Sanitize URL
   */
  private sanitizeUrl(url: any): string {
    if (typeof url !== 'string' || !url) return '';

    try {
      // Check if it's a valid URL
      const urlObj = new URL(url);
      if (urlObj.protocol === 'http:' || urlObj.protocol === 'https:') {
        return url;
      }
    } catch {
      // Invalid URL
    }

    return '';
  }
}

export const dataValidator = new DataValidator();
