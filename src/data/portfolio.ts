import type {
  AboutFeature,
  CertificationEntry,
  EducationEntry,
  NavItem,
  ProjectItem,
  ResumeConfig,
  SkillCategory,
  SocialLink,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  fullName: 'ANDRIA SIBY',
  displayName: 'Andria Siby',
  identity: 'Aspiring SOC Analyst | Cybersecurity Enthusiast | Student',
  heroSubtitle: 'Aspiring SOC Analyst | Cybersecurity Enthusiast',
  heroHeadline: 'Securing the Digital World, One Step at a Time.',
  heroDescription:
    'Exploring cybersecurity, understanding digital threats, and building intelligent solutions for a safer connected world.',
  tagline: 'Learning. Building. Securing.',
  motto: 'Curious mind. Security-focused thinking. Continuous learning.',
  location: 'Cherthala, Kerala, India',
  email: 'andriasiby2030@cy.ajce.in',
  experienceLevel: 'Student / Fresher',
  interests: [
    'Security Operations Center (SOC)',
    'Linux',
    'Ethical Hacking',
    'Network Security',
    'Phishing Detection',
    'Cybersecurity',
    'Artificial Intelligence',
    'Application and Website Security',
  ],
  introduction: [
    'I am a cybersecurity enthusiast and aspiring SOC analyst passionate about understanding how digital systems work, identifying security vulnerabilities, and protecting users from evolving cyber threats.',
    'I am continuously learning Linux, ethical hacking, network security, and phishing detection while exploring the intersection of artificial intelligence and cybersecurity.',
    'My goal is to develop practical cybersecurity skills and contribute to creating a safer digital environment.',
  ],
  personalMission:
    'My mission is to continuously learn, experiment, and build solutions that make technology safer and more reliable.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

/**
 * Editable Social Links
 * Replace placeholder URLs with your actual GitHub and LinkedIn profiles
 * and set `isPlaceholder: false` once updated.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/your-github-username',
    isPlaceholder: true,
    placeholderNote: 'Editable placeholder — update in src/data/portfolio.ts',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/your-linkedin-profile',
    isPlaceholder: true,
    placeholderNote: 'Editable placeholder — update in src/data/portfolio.ts',
  },
];

export const ABOUT_FEATURES: AboutFeature[] = [
  {
    title: 'Security Mindset',
    description:
      'Interested in identifying weaknesses and understanding how digital systems can be protected.',
    tag: '01 / DEFENSE',
  },
  {
    title: 'Continuous Learning',
    description:
      'Exploring Linux, ethical hacking, network security, and security operations.',
    tag: '02 / GROWTH',
  },
  {
    title: 'AI + Cybersecurity',
    description:
      'Interested in using artificial intelligence to improve threat detection and digital protection.',
    tag: '03 / INNOVATION',
  },
];

/**
 * Clearly separates current technical foundations from active learning interests.
 * No fabricated proficiency percentages are used.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    badge: 'Current Foundation',
    description: 'Core languages I use to build scripts, logic, and student software concepts.',
    categoryType: 'foundational',
    items: [
      {
        name: 'C',
        context: 'Structured programming & foundational memory/system logic',
        categoryType: 'foundational',
      },
      {
        name: 'Python',
        context: 'Scripting, problem solving & AI-assisted security exploration',
        categoryType: 'foundational',
      },
      {
        name: 'Java',
        context: 'Object-oriented programming & application structure',
        categoryType: 'foundational',
      },
    ],
  },
  {
    id: 'os',
    title: 'Operating Systems',
    badge: 'Current Environment',
    description: 'Command-line navigation, permissions, and system fundamentals.',
    categoryType: 'foundational',
    items: [
      {
        name: 'Linux',
        context: 'Daily exploration of shell workflows, file permissions & networking basics',
        categoryType: 'foundational',
      },
    ],
  },
  {
    id: 'cybersecurity-interests',
    title: 'Cybersecurity Interests',
    badge: 'Active Learning & Focus',
    description:
      'Domains I am actively studying to build practical readiness toward a SOC Analyst role.',
    categoryType: 'interest',
    items: [
      {
        name: 'SOC Analysis',
        context: 'Log monitoring concepts, alert triage & incident response fundamentals',
        categoryType: 'interest',
      },
      {
        name: 'Ethical Hacking',
        context: 'Understanding attacker methodology to strengthen defensive posture',
        categoryType: 'interest',
      },
      {
        name: 'Network Security',
        context: 'Traffic inspection concepts, protocols & perimeter awareness',
        categoryType: 'interest',
      },
      {
        name: 'Phishing Detection',
        context: 'Recognizing social engineering patterns & suspicious URL/email indicators',
        categoryType: 'interest',
      },
      {
        name: 'Vulnerability Awareness',
        context: 'Learning common application & website security weaknesses',
        categoryType: 'interest',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dementia-care',
    number: 'PROJECT 01',
    title: 'Dementia Care for Elderly People',
    classification: 'Student Project / Human-Centered Tech',
    description:
      'A project focused on supporting elderly individuals with dementia through technology-driven care solutions.',
    highlights: [
      'Improving elderly care',
      'Supporting daily assistance',
      'Exploring technology for healthcare support',
      'Enhancing user experience for elderly individuals and caregivers',
    ],
    tags: ['Healthcare Support', 'Accessible UX', 'Daily Assistance', 'Caregiver Aid'],
    visualType: 'dementia-care',
    disclaimer:
      'Student project concept focused on accessibility, clarity, and supportive caregiver workflows.',
    previewSummary:
      'Interactive concept preview illustrating calm, high-contrast daily reminders and caregiver check-in clarity designed for elderly users.',
    demoMetrics: [
      { label: 'Interface Focus', value: 'High-Contrast & Low Cognitive Load', status: 'safe' },
      { label: 'Daily Routine Prompts', value: 'Medication & Hydration Reminders', status: 'info' },
      { label: 'Caregiver Support', value: 'Structured Activity Overview', status: 'safe' },
    ],
    links: {
      github: {
        url: '#projects',
        isPlaceholder: true,
        placeholderLabel: 'Repository URL (Editable in portfolio.ts)',
      },
      liveDemo: {
        url: '#projects',
        isPlaceholder: true,
        placeholderLabel: 'Live Demo URL (Editable in portfolio.ts)',
      },
    },
  },
  {
    id: 'ai-threat-detection',
    number: 'PROJECT 02',
    title: 'AI-Powered Cybersecurity Threat Detection System',
    classification: 'Student Concept / Security Research',
    description:
      'An AI-driven cybersecurity concept designed to identify potential security weaknesses in applications and websites, detect phishing threats, alert users, and support protection against malicious software.',
    highlights: [
      'Application and website security analysis',
      'Potential vulnerability identification',
      'Phishing detection',
      'Threat notifications',
      'Malware awareness and protection concepts',
      'AI-assisted security monitoring',
    ],
    tags: ['AI + Security', 'Phishing Detection', 'Web & App Analysis', 'Threat Alerts'],
    visualType: 'threat-detection',
    disclaimer:
      'Student concept & safe demonstration preview. Designed as an assistive learning and monitoring concept—not a guarantee against all vulnerabilities or malware.',
    previewSummary:
      'Safe fictional demonstration showing how an AI-assisted triage dashboard could flag suspicious phishing patterns and surface readable security alerts.',
    demoMetrics: [
      { label: 'Sample URL Check (Simulated)', value: 'Suspicious Lookalike Domain Flagged', status: 'attention' },
      { label: 'Header Hygiene Preview', value: 'Missing CSP Advisory Note', status: 'info' },
      { label: 'Alert Delivery Concept', value: 'Human-Readable User Notification', status: 'safe' },
    ],
    links: {
      github: {
        url: '#projects',
        isPlaceholder: true,
        placeholderLabel: 'Repository URL (Editable in portfolio.ts)',
      },
      liveDemo: {
        url: '#projects',
        isPlaceholder: true,
        placeholderLabel: 'Live Demo URL (Editable in portfolio.ts)',
      },
    },
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'ajce',
    institution: 'Amal Jyothi College of Engineering (AJCE)',
    shortName: 'AJCE',
    domain: 'cy.ajce.in',
    location: 'Kerala, India',
    programPlaceholder: '[Degree / Program — Editable in src/data/portfolio.ts]',
    durationPlaceholder: '[Start Year – Expected Graduation Year]',
    departmentPlaceholder: '[Department / Specialization — Editable Placeholder]',
    notes:
      'Academic institution associated with institutional email domain cy.ajce.in. Additional degree, department, and timeline details can be added here.',
    isEditablePlaceholder: true,
  },
];

/**
 * Editable Certification Placeholders
 * Replace these placeholder entries with verified certification details,
 * certificate PDF/image paths in /public/certificates/, and verification URLs.
 */
export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'cert-placeholder-1',
    title: '[Certification Name — Editable Placeholder]',
    issuer: '[Issuing Organization]',
    completionDate: '[Date of Completion]',
    credentialId: '[Credential ID]',
    assetPath: '[Certificate Image or PDF Path]',
    verificationUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'cert-placeholder-2',
    title: '[Cybersecurity / SOC Training — Editable Placeholder]',
    issuer: '[Issuing Organization]',
    completionDate: '[Date of Completion]',
    credentialId: '[Credential ID]',
    assetPath: '[Certificate Image or PDF Path]',
    verificationUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'cert-placeholder-3',
    title: '[Networking / Linux Credential — Editable Placeholder]',
    issuer: '[Issuing Organization]',
    completionDate: '[Date of Completion]',
    credentialId: '[Credential ID]',
    assetPath: '[Certificate Image or PDF Path]',
    verificationUrl: '',
    isPlaceholder: true,
  },
];

export const RESUME_CONFIG: ResumeConfig = {
  heading: "Let's Build a Safer Digital Future.",
  subtitle:
    'Access a clean overview of my current student profile, technical foundations, and cybersecurity learning focus.',
  filePath: '/resume/Andria_Siby_Resume_Placeholder.pdf',
  fileName: 'Andria_Siby_Resume_Placeholder.pdf',
  isPlaceholder: true,
  lastUpdatedNote:
    'Placeholder PDF active — replace public/resume/Andria_Siby_Resume_Placeholder.pdf and update RESUME_CONFIG in src/data/portfolio.ts with your final resume.',
};
