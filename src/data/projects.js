/**
 * Centralized Projects Registry (5 Verified Projects)
 * Rules:
 * - Filter tabs: All Projects, Individual, Collaborative, Research (strictly verified ownership only).
 * - Preserves exact project neon accents: #00D9F5, #8970FF, #00DCA0, #FFB526, #FF426D.
 * - Uses verified working GitHub URLs under github.com/Palraj18 and keeps conceptual covers separate from screenshots.
 */
export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'individual', label: 'Individual' },
  { id: 'collaborative', label: 'Collaborative' },
  { id: 'research', label: 'Research' },
];

export const projects = [
  {
    id: 'deptrust-ai',
    name: 'DepTrust AI',
    subtitle: 'Software Dependency Security Analyzer',
    filterTags: ['individual', 'research'],
    accentColor: '#00D9F5',
    accentSecondary: '#3B82F6',
    accentRgb: '0, 217, 245',
    projectType: 'Individual Research Project',
    ownership: 'Individual Research Project',
    status: 'Research & Live Deployment',
    description:
      'A research-oriented software dependency security analysis platform that helps identify potentially risky packages, verify package information and explain security findings.',
    scopeNote:
      'Includes an experimental machine learning naming-risk indicator paired with SHAP explanations alongside deterministic registry and vulnerability checks. Does not claim guaranteed malicious package detection.',
    technologies: [
      'React',
      'FastAPI',
      'Supabase',
      'Machine Learning',
      'SHAP',
      'RESTful APIs',
    ],
    features: [
      'npm and PyPI package verification',
      'Exact-version vulnerability checking using OSV',
      'Explainable risk assessment',
      'Experimental machine learning naming-risk indicator',
      'SHAP-based explanations',
      'Authentication',
      'Private scan history',
      'JSON and CSV exports',
    ],
    contributions: [
      'Designed and built the full dependency analysis workflow and React user interface.',
      'Integrated FastAPI services with OSV exact-version queries and npm/PyPI registry verification.',
      'Implemented experimental ML naming-risk scoring with SHAP feature attributions and exportable reports.',
      'Configured Supabase authentication and private scan history persistence.',
    ],
    screenshots: [
      {
        src: '/images/projects/deptrust-live-hero.webp',
        alt: 'Live DepTrust AI interface showing the Dependency Intelligence Engine and OSV advisory inspection',
        caption: 'Dependency Intelligence Engine & Exact-Version OSV Inspection (Live Deployment)',
      },
      {
        src: '/images/projects/deptrust-live-shap.webp',
        alt: 'Live DepTrust AI interface displaying the Interactive Factor Waterfall Preview with SHAP feature attributions',
        caption: 'Explainable AI & SHAP Attribution Factor Waterfall Preview (Live Deployment)',
      },
    ],
    conceptualArtwork: '/images/projects/deptrust-ai.webp',
    coverPosition: 'center center',
    githubUrl: 'https://github.com/Palraj18/DepTrust-AI',
    liveUrl: 'https://deptrust-ai.vercel.app/',
  },
  {
    id: 'securecloud',
    name: 'SecureCloud',
    subtitle: 'Cloud-Based File Storage and Access Management',
    filterTags: [], // Ownership classification pending confirmation before publication
    accentColor: '#8970FF',
    accentSecondary: '#C4B5FD',
    accentRgb: '137, 112, 255',
    projectType: 'Cloud Web Application',
    ownership: null,
    status: 'Core Features Implemented',
    description:
      'A cloud-based application for secure file storage, controlled access, file sharing and management.',
    scopeNote: null,
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Supabase Storage',
    ],
    features: [
      'User authentication',
      'File upload and download',
      'Private cloud storage',
      'File sharing',
      'Access management',
      'File versioning',
      'Administrative dashboard',
    ],
    contributions: [],
    screenshots: [],
    conceptualArtwork: '/images/projects/securecloud.webp',
    coverPosition: 'center center',
    githubUrl: 'https://github.com/Palraj18/SecureCloud',
    liveUrl: null,
  },
  {
    id: 'healthlens-ai',
    name: 'HealthLens AI',
    subtitle: 'Intelligent Patient Record Analyzer',
    filterTags: ['collaborative'],
    accentColor: '#00DCA0',
    accentSecondary: '#14B8A6',
    accentRgb: '0, 220, 160',
    projectType: 'Collaborative Group Project',
    ownership: 'Collaborative Group Project',
    status: 'Group Build',
    description:
      'A collaborative group project focused on organizing and analyzing patient record workflows in a structured interface.',
    scopeNote:
      'Conservative overview pending final verification of technical stack, individual contributions, and feature documentation.',
    technologies: [],
    features: [],
    contributions: [],
    screenshots: [],
    conceptualArtwork: '/images/projects/healthlens-ai.webp',
    coverPosition: 'center center',
    githubUrl: 'https://github.com/Palraj18/HealthLens',
    liveUrl: null,
  },
  {
    id: 'legalconnect',
    name: 'LegalConnect',
    subtitle: 'Legal Aid Platform',
    filterTags: ['collaborative'],
    accentColor: '#FFB526',
    accentSecondary: '#FDE047',
    accentRgb: '255, 181, 38',
    projectType: 'Collaborative Group Project',
    ownership: 'Collaborative Group Project',
    status: 'Group Build',
    description:
      'A collaborative group project aimed at connecting users with accessible legal aid information and platform workflows.',
    scopeNote:
      'Conservative overview pending verification of finalized technology stack, feature list, and individual contributions.',
    technologies: [],
    features: [],
    contributions: [],
    screenshots: [],
    conceptualArtwork: '/images/projects/legalconnect.webp',
    coverPosition: 'center center',
    githubUrl: 'https://github.com/Palraj18/LegalConnect',
    liveUrl: null,
  },
  {
    id: 'gymevolve',
    name: 'GymEvolve',
    subtitle: 'Fitness Management Platform',
    filterTags: [], // Academic project — ownership details pending verification
    accentColor: '#FF426D',
    accentSecondary: '#FB7185',
    accentRgb: '255, 66, 109',
    projectType: 'Academic Project',
    ownership: null,
    status: 'Academic Project',
    description:
      'An academic fitness management platform combining structured workout guidance, nutrition planning, health utilities, and store management.',
    scopeNote:
      'Technology stack and project ownership details will be published once verified.',
    technologies: [],
    features: [
      'Personalized workout plans',
      'Workouts with and without equipment',
      'Diet plans',
      'Gym products store',
      'Health calculators',
      'Administrative panel',
    ],
    contributions: [],
    screenshots: [],
    conceptualArtwork: '/images/projects/gymevolve.webp',
    coverPosition: 'center center',
    githubUrl: 'https://github.com/Palraj18/GymEvolve',
    liveUrl: null,
  },
];
