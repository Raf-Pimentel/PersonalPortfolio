export type WorkKind = 'venture' | 'research' | 'industry' | 'leadership' | 'engineering' | 'volunteer'

export interface WorkItem {
  id: string
  org: string
  role: string
  period: string
  start: string // YYYY-MM, for sorting and structured data
  end?: string // YYYY-MM, omitted when current
  location: string
  kind: WorkKind
  summary: string
  points?: string[]
  links?: { label: string; href: string }[]
  featured?: boolean
}

export const KIND_LABEL: Record<WorkKind, string> = {
  venture: 'Venture',
  research: 'Research',
  industry: 'Industry',
  leadership: 'Leadership',
  engineering: 'Engineering',
  volunteer: 'Volunteer',
}

export const work: WorkItem[] = [
  {
    id: 'nxtp',
    org: 'NXTP',
    role: 'Fellow',
    period: 'Nov 2026 to present',
    start: '2026-11',
    location: 'Brazil',
    kind: 'venture',
    summary:
      'Selected as an NXTP Fellow, the second student from a Brazilian university ever to join the program. My main focus today.',
    links: [{ label: 'nxtp.vc', href: 'https://nxtp.vc' }],
    featured: true,
  },
  {
    id: 'liga',
    org: 'Unicamp Entrepreneurship League',
    role: 'President, now Advisor',
    period: 'Aug 2025 to present',
    start: '2025-08',
    location: 'Campinas, Brazil',
    kind: 'leadership',
    summary:
      'Led the largest entrepreneurship organization at Unicamp as President until October 2026, and have advised the new leadership since then.',
    points: [
      'Led a 50-person team building startups, products and events for the university ecosystem',
      'Impacted more than 4,000 students and reached more than 500,000 views on social media',
      'Raised more than US$23,000 for the League',
      'Organized Hack2L, the League hackathon',
      'Partners included Itaú, XP, Nubank, Fundação Estudar, Kaszek and Atlantico',
    ],
    links: [
      { label: 'Hack2L', href: 'https://hack2l.netlify.app' },
      { label: 'Instagram', href: 'https://www.instagram.com/liga_empreendedora/' },
    ],
    featured: true,
  },
  {
    id: 'tivio',
    org: 'Tivio Capital',
    role: 'Summer Analyst, Quantitative Finance',
    period: 'Jul 2026 to Aug 2026',
    start: '2026-07',
    end: '2026-08',
    location: 'São Paulo, Brazil',
    kind: 'industry',
    summary: 'Developed machine learning models to support quantitative investment strategies.',
    links: [{ label: 'tivio.com', href: 'https://www.tivio.com' }],
    featured: true,
  },
  {
    id: 'uwb',
    org: 'University of West Bohemia',
    role: 'Visiting Researcher, Robotics and Computer Vision',
    period: 'Jan 2026 to Mar 2026',
    start: '2026-01',
    end: '2026-03',
    location: 'Plzeň, Czech Republic',
    kind: 'research',
    summary:
      'Merit-based exchange with the UWB Robotics team. Built the 3D vision system of an autonomous Mars rover for the European Rover Challenge.',
    points: [
      'Paper presented at the university conference in October 2026',
      'A second paper with the UWB Robotics team is in preparation',
    ],
    links: [{ label: 'uwbrobotics.com', href: 'https://uwbrobotics.com' }],
    featured: true,
  },
  {
    id: 'lids',
    org: 'LIDS, Laboratory of Image Data Science (Unicamp), supported by NVIDIA',
    role: 'Undergraduate Researcher, Computer Vision',
    period: 'Jun 2025 to Sep 2026',
    start: '2025-06',
    end: '2026-09',
    location: 'Campinas, Brazil',
    kind: 'research',
    summary:
      'Research on synthesis of 3D brain MRI with diffusion models, advised by Prof. Alexandre Xavier Falcão. Also built MRI ValidationApp, a blind rating platform for physicians.',
    points: [
      'Latent diffusion pipeline (VAE and ControlNet) for synthetic 3D MRI on the BraTS dataset',
      'Audited a graduate course in image processing and deep learning',
    ],
    links: [{ label: 'lids.ic.unicamp.br', href: 'https://lids.ic.unicamp.br' }],
  },
  {
    id: 'lamar',
    org: 'LAMAR, Laboratory of Rotating Machines (Unicamp)',
    role: 'Undergraduate Researcher, Machine Learning',
    period: 'Jun 2025 to Oct 2026',
    start: '2025-06',
    end: '2026-10',
    location: 'Campinas, Brazil',
    kind: 'research',
    summary:
      'ML surrogate models for the dynamic coefficients of hydrodynamic thrust bearings, advised by Prof. Thales Freitas Peixoto. Presented at MECSOL 2026 at ITA.',
    points: [
      'Built a 4,500-point dataset with a Reynolds equation solver (Gauss-Seidel and SOR)',
      'Trained Random Forest, XGBoost and neural network surrogates',
    ],
    links: [{ label: 'lamar.fem.unicamp.br', href: 'https://www.lamar.fem.unicamp.br' }],
  },
  {
    id: 'pantanal',
    org: 'Pantanal remote sensing research',
    role: 'Researcher, Remote Sensing and Unsupervised ML',
    period: '2025 to May 2026',
    start: '2025-01',
    end: '2026-05',
    location: 'Brazil',
    kind: 'research',
    summary:
      'Co-authored a framework that separates fire disturbance from flood-pulse signals in the Pantanal, published by Taylor and Francis.',
    links: [{ label: 'DOI', href: 'https://doi.org/10.1080/19475705.2026.2660859' }],
  },
  {
    id: 'eracing',
    org: 'Unicamp E-racing, Formula Student',
    role: 'Perception, Autonomous Vehicles',
    period: 'Apr 2024 to Jul 2025',
    start: '2024-04',
    end: '2025-07',
    location: 'Campinas, Brazil',
    kind: 'engineering',
    summary:
      'Built the cone detection pipeline (YOLO and LiDAR fusion on ROS2) for a driverless electric Formula car. 3rd place nationally at Robocar Race.',
    links: [
      { label: 'unicamperacing.com.br', href: 'https://unicamperacing.com.br/site/' },
      { label: 'Instagram', href: 'https://www.instagram.com/unicamperacing/' },
    ],
  },
  {
    id: 'google',
    org: 'Google Student Ambassador Program',
    role: 'Volunteer, Unicamp',
    period: 'Oct 2026 to present',
    start: '2026-10',
    location: 'Campinas, Brazil',
    kind: 'volunteer',
    summary: 'Share Google programs and opportunities with the Unicamp community.',
  },
  {
    id: 'aspire',
    org: 'Aspire Leaders Program, Harvard Business School',
    role: 'Participant',
    period: 'Jan 2025 to Mar 2025',
    start: '2025-01',
    end: '2025-03',
    location: 'Online',
    kind: 'volunteer',
    summary: 'Global leadership program with faculty from Harvard, MIT and Stanford.',
  },
]

export const beforeEngineering = [
  {
    title: 'Three published books',
    detail:
      'Co-authored three books in high school and coordinated two of them, each written by around 50 people. Essays on society, literature and the perception of time.',
    names: ['Além de Belas Palavras', 'Jovens Entre(linhas)', 'Cofre de Pensamentos'],
  },
  {
    title: 'A feature-length documentary',
    detail:
      'Led a team of 10 to produce Barueri: Comércio e Educação, a documentary about social inequality and access to education in my hometown. It received a school-wide award.',
  },
]
