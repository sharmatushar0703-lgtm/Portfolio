export interface Experience {
  company: string;
  role: string;
  shortPeriod: string;
  period: string;
  location: string;
  badge?: string;
  summary: string;
  bulletPoints: string[];
  technologies: string[];
  relatedRoles: string[];
}

export interface SkillCategory {
  id: 'analytics' | 'crm' | 'reporting' | 'tools';
  filterLabel: string;
  title: string;
  skills: string[];
  color: string;
  accent: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
  description: string;
  badge: string;
}

export interface KpiStat {
  label: string;
  sub: string;
  target: number;
  suffix?: string;
  prefix?: string;
  secondary?: string;
}

function getDynamicYears(startYear: number, startMonthZeroIndexed: number, minYears: number): number {
  const now = new Date();
  const monthsDiff = (now.getFullYear() - startYear) * 12 + (now.getMonth() - startMonthZeroIndexed);
  return Math.max(minYears, Math.floor(monthsDiff / 12));
}

export const TOTAL_EXPERIENCE_YEARS = getDynamicYears(2019, 8, 7);
export const PARUL_TENURE_YEARS = getDynamicYears(2023, 4, 3);

export const TARGET_ROLES = [
  'System Executive',
  'Reporting & Analytics',
  'Business Analyst',
  'Data Analyst',
  'MIS Analyst',
  'CRM Analyst',
  'Operations Analyst',
] as const;

export type TargetRole = (typeof TARGET_ROLES)[number];

export const ROLE_SKILL_MAP: Record<TargetRole, string[]> = {
  'System Executive': [
    'CRM Ecosystem',
    'Lead Management',
    'Registration Operations',
    'Admissions Lifecycle',
    'Workflow Optimization',
    'CRM Systems',
    'MIS Dashboards',
    'Stakeholder Coordination',
  ],
  'Reporting & Analytics': [
    'Data Analysis',
    'Trend Analysis',
    'MIS Dashboards',
    'Executive Reporting',
    'Performance Scorecards',
    'Comparative Trend Analysis',
    'Data Visualization',
    'Dashboard Development',
  ],
  'Business Analyst': [
    'Data Analysis',
    'Trend Analysis',
    'Executive Reporting',
    'Performance Scorecards',
    'Comparative Trend Analysis',
    'Stakeholder Coordination',
    'Workflow Optimization',
    'Advanced Excel',
  ],
  'Data Analyst': [
    'Data Analysis',
    'Data Cleaning',
    'Data Validation',
    'Data Reconciliation',
    'Trend Analysis',
    'Data Visualization',
    'Python',
    'JavaScript',
    'Microsoft Excel',
  ],
  'MIS Analyst': [
    'Advanced Excel',
    'MIS Dashboards',
    'Data Validation',
    'Data Reconciliation',
    'Executive Reporting',
    'Performance Scorecards',
    'Microsoft Excel',
    'Dashboard Development',
  ],
  'CRM Analyst': [
    'CRM Ecosystem',
    'Lead Management',
    'Registration Operations',
    'Data Quality Management',
    'Admissions Lifecycle',
    'Workflow Optimization',
    'CRM Systems',
    'Data Cleaning',
  ],
  'Operations Analyst': [
    'Registration Operations',
    'Data Quality Management',
    'Admissions Lifecycle',
    'Workflow Optimization',
    'Data Validation',
    'Performance Scorecards',
    'Stakeholder Coordination',
    'Git/GitHub',
    'Firebase',
  ],
};

export const PERSONAL_INFO = {
  name: 'Tushar Sharma',
  headline: 'System Executive | CRM Operations | Data Analyst | MIS & Reporting',
  subHeadline:
    'Translating complex operational datasets into structured reporting logic, executive dashboards, and analytical reporting tools.',
  email: 'sharma.tushar0703@gmail.com',
  phone: '+91 88140 50806',
  telHref: 'tel:+918814050806',
  whatsapp: 'https://wa.me/918814050806',
  whatsappFormatted: '+91 88140 50806',
  location: 'Vadodara, Gujarat, India',
  github: 'https://github.com/sharmatushar0703-lgtm',
  githubHandle: 'github.com/sharmatushar0703-lgtm',
  linkedin: 'https://www.linkedin.com/in/tushar-sharma-7362b142b/',
  linkedinHandle: 'linkedin.com/in/tushar-sharma-7362b142b',
  availableFor: [...TARGET_ROLES],
  stats: [
    {
      label: 'Career Start',
      sub: 'Sep 2019 • Operations & MIS',
      target: 2019,
    },
    {
      label: 'Total Experience',
      sub: 'Cross-Sector Leadership',
      target: TOTAL_EXPERIENCE_YEARS,
      suffix: '+ Yrs',
    },
    {
      label: 'Parul University',
      sub: 'System Executive Tenure',
      target: PARUL_TENURE_YEARS,
      suffix: '+ Yrs',
    },
    {
      label: 'DDU-GKY E-SoP',
      sub: 'Master Level Modules Cleared',
      target: 3,
      secondary: '/3',
    },
  ] as KpiStat[],
  about:
    'System Executive with 3+ years of experience at Parul University and overall professional experience beginning in 2019, specializing in CRM operations, operational data analytics, MIS & management reporting, admissions workflows, and process optimization. Proven expertise in translating complex operational datasets into structured reporting logic, executive dashboards, and analytical reporting tools. Adept at cross-functional coordination, data validation, and process improvement to empower executive decision-making.',
};

export const EXPERIENCES: Experience[] = [
  {
    company: 'Parul University',
    role: 'System Executive | Central Contact Center',
    shortPeriod: 'MAY 2023 – PRESENT',
    period: '10 May 2023 – Present',
    location: 'Vadodara, Gujarat, India',
    badge: 'Current Primary Role',
    summary:
      'Managing in-house CRM ecosystems, end-to-end admissions workflows, high-volume data validation, and executive MIS reporting for Parul University.',
    bulletPoints: [
      "Manage and optimize the university's in-house CRM ecosystem, overseeing end-to-end operational and admissions workflows covering leads, registrations, applications, fee submissions, and final admissions.",
      'Analyze high-volume CRM datasets across disparate contact center channels, performing continuous data validation, cleansing, deduplication, reconciliation, and anomaly detection to ensure high reporting accuracy and integrity.',
      'Architect and maintain recurring MIS reports, executive dashboards, performance scorecards, and leadership presentation decks using advanced Excel modeling, lookup mechanisms, and validation rules for error-free aggregation.',
      'Conduct in-depth comparative and trend analyses to track intake trends, channel effectiveness, and conversion variations, translating insights into actionable intelligence for university leadership and department heads.',
      'Partner with senior leadership and cross-functional teams to translate complex business objectives into structured reporting methodologies and key performance metrics, identifying bottlenecks and eliminating manual reporting redundancies.',
    ],
    technologies: [
      'CRM Ecosystem',
      'MIS Dashboards',
      'Data Validation',
      'Deduplication',
      'Advanced Excel',
      'Executive Reporting',
    ],
    relatedRoles: [
      'System Executive',
      'Reporting & Analytics',
      'Business Analyst',
      'Data Analyst',
      'MIS Analyst',
      'CRM Analyst',
      'Operations Analyst',
    ],
  },
  {
    company: 'Sofcon India Pvt. Ltd.',
    role: 'Center Head – Operations & MIS',
    shortPeriod: 'SEP 2019 – APR 2023',
    period: 'September 2019 – April 2023',
    location: 'India',
    summary:
      'Directed center operations, national skill development project execution, DDU-GKY MPR portal MIS tracking, and state-level skill-gap analysis.',
    bulletPoints: [
      'Executive Operations: Directed center operations, MIS reporting, and national project execution across government and skill development programs.',
      'MIS & Portal Operations: Managed end-to-end MIS reporting and candidate lifecycle tracking on the DDU-GKY MPR portal, overseeing batch creation, trainee documentation, assessments, and placement verification.',
      'Research & State Analysis: Prepared comprehensive state-level skill-gap analysis presentations and project proposals for new project bidding and operational expansion.',
      'Placement & SOP Governance: Governed candidate dossier maintenance, structured on-the-job training (OJT) records, placement drives, and strict SOP audit adherence.',
    ],
    technologies: [
      'Operations Management',
      'DDU-GKY MPR Portal',
      'MIS Reporting',
      'Skill-Gap Analysis',
      'SOP Governance',
    ],
    relatedRoles: [
      'System Executive',
      'Reporting & Analytics',
      'Business Analyst',
      'MIS Analyst',
      'Operations Analyst',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'analytics',
    filterLabel: 'Analytics & MIS',
    title: 'Data Analytics & MIS',
    color: '#06b6d4',
    accent: 'from-cyan-500/20 to-blue-500/10',
    skills: [
      'Data Analysis',
      'Data Cleaning',
      'Data Validation',
      'Data Reconciliation',
      'Trend Analysis',
      'Advanced Excel',
      'MIS Dashboards',
    ],
  },
  {
    id: 'crm',
    filterLabel: 'CRM & Ops',
    title: 'CRM & Operations',
    color: '#10b981',
    accent: 'from-emerald-500/20 to-teal-500/10',
    skills: [
      'CRM Ecosystem',
      'Lead Management',
      'Registration Operations',
      'Data Quality Management',
      'Admissions Lifecycle',
      'Workflow Optimization',
    ],
  },
  {
    id: 'reporting',
    filterLabel: 'Reporting',
    title: 'Reporting & Strategy',
    color: '#38bdf8',
    accent: 'from-sky-500/20 to-indigo-500/10',
    skills: [
      'Executive Reporting',
      'Performance Scorecards',
      'Comparative Trend Analysis',
      'Data Visualization',
      'Stakeholder Coordination',
    ],
  },
  {
    id: 'tools',
    filterLabel: 'Tools',
    title: 'Technology & Tools',
    color: '#818cf8',
    accent: 'from-indigo-500/20 to-cyan-500/10',
    skills: [
      'Microsoft Excel',
      'CRM Systems',
      'Git/GitHub',
      'Python',
      'JavaScript',
      'Firebase',
      'Dashboard Development',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Commerce (B.Com.)',
    institution: 'Dronacharya Government College',
    location: 'Gurgaon, Haryana',
    year: 'Graduated: 2019',
    description:
      'Foundation in commerce, financial accounting, business statistics, and analytical management.',
  },
  {
    degree: 'Higher Secondary (10+2)',
    institution: 'Government Senior Secondary School',
    location: 'Kosli, Rewari, Haryana',
    year: '2016 • Score: 70%',
    description:
      'Completed higher secondary education with focus on commerce and analytical foundations.',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Advanced Excel – Data Analysis & Modelling',
    issuer: 'Finexcel Academy',
    badge: 'Data Modeling',
    description:
      'Advanced data modeling, lookup functions, statistical calculations, pivot reporting, and workflow automation.',
  },
  {
    title: 'DDU-GKY Master Level E-SoP',
    issuer: 'DDU-GKY Project (Ministry of Rural Development)',
    badge: '3/3 Modules Cleared',
    description:
      'Cleared all three Master Level E-SoP modules for project execution, MIS data compliance, and operational SOP adherence.',
  },
];
