export interface Project {
  slug: string;
  number: string;
  name: string;
  fullTitle?: string;
  category: string;
  year: string;
  status: string;
  accent: 'lime' | 'violet' | 'cyan';
  description: string;
  challenge: string;
  system: string;
  value: string;
  features: string[];
  tech: string[];
}

export const projects: Project[] = [
  {
    slug: 'groundwater-explorer',
    number: '01',
    name: 'Groundwater Trends Explorer',
    category: 'Data Intelligence · Smart India Hackathon',
    year: '2026',
    status: 'Prototype',
    accent: 'lime',
    description:
      'A location-aware system that connects groundwater levels, rainfall patterns and practical water-resource recommendations.',
    challenge:
      'Groundwater data in India is scattered across state, district and block-level records, making it hard for a citizen or planner to see a clear regional trend or make a timely decision.',
    system:
      'A dashboard that lets a user drill from state down to village level, plotting groundwater trend lines against rainfall data with Chart.js, then surfacing contextual, rule-based recommendations for the selected region.',
    value:
      'Turns fragmented hydrological records into a single, readable view — useful for planning, awareness and early identification of stressed groundwater zones.',
    features: [
      'State, district, block/taluk and village selection',
      'Groundwater trend visualisation',
      'Rainfall and groundwater comparison',
      'Contextual recommendations',
      'Clear decision-support dashboard',
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'Chart.js', 'Data Visualisation'],
  },
  {
    slug: 'secure-data-wiping',
    number: '02',
    name: 'SafeWipe',
    fullTitle: 'Secure Data Wiping for Trustworthy IT Asset Recycling',
    category: 'Cybersecurity · Smart India Hackathon 25070',
    year: '2026',
    status: 'Prototype',
    accent: 'violet',
    description:
      'A secure data-erasure workflow designed to support trustworthy IT-asset recycling through hidden-sector detection, verified wiping and tamper-resistant certification.',
    challenge:
      'Recycled IT hardware often still holds recoverable data in hidden disk regions, and recyclers have no simple, verifiable way to prove a device was actually wiped clean.',
    system:
      'A wiping workflow that first detects HPA/DCO hidden sectors, performs NIST SP 800-88 aligned overwriting, verifies the result with SHA-256 hashing, and issues a tamper-resistant certificate a QR portal can validate — with a bootable-USB delivery concept for offline use.',
    value:
      'Gives recyclers and device owners a verifiable trail of erasure, reducing data-leak risk in the IT asset recycling chain.',
    features: [
      'HPA/DCO hidden-sector detection',
      'NIST SP 800-88 aligned overwriting',
      'SHA-256 verification',
      'Tamper-resistant certificates',
      'QR verification portal',
      'Bootable USB concept',
    ],
    tech: ['Python', 'C++', 'SHA-256', 'NIST SP 800-88', 'QR Verification'],
  },
  {
    slug: 'llm-personal-assistant',
    number: '03',
    name: 'LLM Personal Assistant',
    category: 'Generative AI',
    year: '2026',
    status: 'Prototype',
    accent: 'cyan',
    description:
      'A conversational assistant focused on contextual responses, structured outputs and task-oriented personal support.',
    challenge:
      'Generic chat assistants often lose context and return unstructured answers that are hard to act on for specific personal tasks.',
    system:
      'A prompt-designed conversational layer over an LLM that maintains context across a session and formats responses into structured, task-oriented output, with an architecture built to expand into new task types.',
    value:
      'Demonstrates how thoughtful prompt design and structured output can turn a general-purpose LLM into a focused, task-ready assistant.',
    features: [
      'Natural-language interaction',
      'Context-aware responses',
      'Structured task output',
      'Prompt design',
      'Expandable assistant architecture',
    ],
    tech: ['Python', 'Large Language Models', 'Prompt Design', 'Conversational AI'],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProject(slug: string) {
  const idx = projects.findIndex((p) => p.slug === slug);
  return projects[(idx + 1) % projects.length];
}
