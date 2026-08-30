export interface CapabilityTab {
  id: string;
  number: string;
  label: string;
  text: string;
  items: string[];
  tools: string[];
}

export const capabilities: CapabilityTab[] = [
  {
    id: 'machine-intelligence',
    number: '01',
    label: 'Machine Intelligence',
    text: 'Models that answer a real question — not demonstrations searching for one.',
    items: [
      'Machine-learning pipelines',
      'Explainable predictions',
      'Forecasting systems',
      'LLM applications',
    ],
    tools: ['Python', 'Scikit-learn', 'PyTorch', 'TensorFlow'],
  },
  {
    id: 'digital-products',
    number: '02',
    label: 'Digital Products',
    text: 'Interfaces that turn technical output into a decision people can make.',
    items: [
      'Interactive dashboards',
      'Data visualisation',
      'Full-stack prototypes',
      'Responsive web experiences',
    ],
    tools: ['React', 'Django', 'Streamlit', 'SQL'],
  },
  {
    id: 'creative-technology',
    number: '03',
    label: 'Creative Technology',
    text: 'A visual layer that gives engineering work identity, depth and motion.',
    items: [
      '3D design direction',
      'Motion systems',
      'Graphic design',
      'Visual storytelling',
    ],
    tools: ['Blender', 'CSS 3D', 'GSAP', 'Animation'],
  },
];

export const toolbox: string[] = [
  'Python',
  'Java',
  'C',
  'C++',
  'JavaScript',
  'SQL',
  'PyTorch',
  'TensorFlow',
  'Scikit-learn',
  'Pandas',
  'NumPy',
  'React',
  'Django',
  'Streamlit',
  'Power BI',
  'Blender',
];

export interface JourneyItem {
  period: string;
  title: string;
  place: string;
  status: string;
}

export const journey: JourneyItem[] = [
  {
    period: '2024–2028',
    title: 'B.Tech · Artificial Intelligence & Data Science',
    place: 'Kongu Engineering College · Perundurai, Erode',
    status: 'In Progress',
  },
  {
    period: '2026',
    title: 'Smart India Hackathon Project Work',
    place: 'Groundwater Intelligence · SafeWipe Secure Recycling',
    status: 'Project Work',
  },
  {
    period: 'Certifications',
    title: 'Unity Game Development · Power BI',
    place: 'Independent study',
    status: 'Continuous Learning',
  },
  {
    period: '2022',
    title: 'Higher Secondary Education',
    place: 'Navarasam Matriculation Higher Secondary School',
    status: 'Completed',
  },
];

export const socials = {
  email: 'dhivyadharanmv.24aid@kongu.edu',
  phone: '+91 76958 22442',
  github: 'https://github.com/',
  leetcode: 'https://leetcode.com/',
};
