/**
 * Icon mapping utilities for portfolio data
 * Maps technology names and skill names to appropriate icon identifiers
 */

// Valid Lucide icon names for expertise, experience, projects, certificates
const VALID_LUCIDE_ICONS = [
  'Brain', 'Cpu', 'Bot', 'Database', 'Code', 'Zap', 'TrendingUp',
  'MessageSquare', 'Target', 'GraduationCap', 'Briefcase', 'Award',
  'FileText', 'Trophy', 'Code2', 'Smartphone', 'Link2', 'Users'
];

// Technology icon mapping (react-icons with Si prefix)
const TECH_ICON_MAP: { [key: string]: string } = {
  // Frontend
  'react': 'SiReact',
  'vue': 'SiVuedotjs',
  'angular': 'SiAngular',
  'svelte': 'SiSvelte',
  'next.js': 'SiNextdotjs',
  'nextjs': 'SiNextdotjs',
  'tailwind': 'SiTailwindcss',
  'tailwindcss': 'SiTailwindcss',
  'bootstrap': 'SiBootstrap',
  'sass': 'SiSass',
  'typescript': 'SiTypescript',
  'javascript': 'SiJavascript',
  'html': 'SiHtml5',
  'css': 'SiCss3',

  // Backend
  'node.js': 'SiNodedotjs',
  'nodejs': 'SiNodedotjs',
  'express': 'SiExpress',
  'fastapi': 'SiFastapi',
  'django': 'SiDjango',
  'flask': 'SiFlask',
  'spring': 'SiSpring',
  'nest.js': 'SiNestjs',
  'nestjs': 'SiNestjs',

  // Databases
  'postgresql': 'SiPostgresql',
  'postgres': 'SiPostgresql',
  'mysql': 'SiMysql',
  'mongodb': 'SiMongodb',
  'redis': 'SiRedis',
  'sqlite': 'SiSqlite',
  'supabase': 'SiSupabase',
  'firebase': 'SiFirebase',

  // AI/ML
  'python': 'SiPython',
  'tensorflow': 'SiTensorflow',
  'pytorch': 'SiPytorch',
  'keras': 'SiKeras',
  'scikit-learn': 'SiScikitlearn',
  'opencv': 'SiOpencv',
  'pandas': 'SiPandas',
  'numpy': 'SiNumpy',
  'openai': 'SiOpenai',
  'langchain': 'SiLangchain',
  'huggingface': 'SiHuggingface',

  // Cloud & DevOps
  'docker': 'SiDocker',
  'kubernetes': 'SiKubernetes',
  'aws': 'SiAmazonaws',
  'azure': 'SiMicrosoftazure',
  'gcp': 'SiGooglecloud',
  'vercel': 'SiVercel',
  'netlify': 'SiNetlify',
  'heroku': 'SiHeroku',
  'git': 'SiGit',
  'github': 'SiGithub',
  'gitlab': 'SiGitlab',

  // Mobile
  'react native': 'SiReact',
  'flutter': 'SiFlutter',
  'kotlin': 'SiKotlin',
  'swift': 'SiSwift',

  // Web3
  'solidity': 'SiSolidity',
  'ethereum': 'SiEthereum',
  'web3.js': 'SiWeb3dotjs',

  // Other
  'java': 'SiJava',
  'c++': 'SiCplusplus',
  'c#': 'SiCsharp',
  'go': 'SiGo',
  'rust': 'SiRust',
  'php': 'SiPhp',
  'ruby': 'SiRuby',
  'graphql': 'SiGraphql',
  'jest': 'SiJest',
  'webpack': 'SiWebpack',
  'vite': 'SiVite',
  'streamlit': 'SiStreamlit',
};

/**
 * Map technology name to react-icon identifier
 */
export function mapTechnologyIcon(techName: string): string {
  const normalized = techName.toLowerCase().trim();

  // Direct match
  if (TECH_ICON_MAP[normalized]) {
    return TECH_ICON_MAP[normalized];
  }

  // Fuzzy match - check if any key is contained in the tech name
  for (const [key, icon] of Object.entries(TECH_ICON_MAP)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return icon;
    }
  }

  // Default fallback
  return 'SiPython';
}

/**
 * Validate and sanitize Lucide icon name
 */
export function validateLucideIcon(iconName: string): string {
  if (VALID_LUCIDE_ICONS.includes(iconName)) {
    return iconName;
  }

  // Default fallback based on context
  return 'Brain';
}

/**
 * Get a color class for experience/project items
 */
export function getColorClass(index: number): string {
  const colors = [
    'text-primary',
    'text-accent',
    'text-blue-500',
    'text-green-500',
    'text-purple-500',
    'text-yellow-500',
    'text-pink-500',
    'text-orange-500'
  ];
  return colors[index % colors.length];
}

/**
 * Get gradient classes for skill categories
 */
export function getGradientClass(categoryId: string): string {
  const gradients: { [key: string]: string } = {
    'frontend': 'from-blue-500 to-cyan-600',
    'backend': 'from-green-500 to-teal-600',
    'ai-ml': 'from-orange-500 to-red-600',
    'generative-ai': 'from-purple-500 to-pink-600',
    'mobile': 'from-indigo-500 to-purple-600',
    'web3': 'from-yellow-500 to-orange-600'
  };
  return gradients[categoryId] || 'from-blue-500 to-cyan-600';
}

/**
 * Get category icon for skills
 */
export function getCategoryIcon(categoryId: string): string {
  const icons: { [key: string]: string } = {
    'frontend': 'Code2',
    'backend': 'Database',
    'ai-ml': 'Cpu',
    'generative-ai': 'Brain',
    'mobile': 'Smartphone',
    'web3': 'Link2'
  };
  return icons[categoryId] || 'Code2';
}
