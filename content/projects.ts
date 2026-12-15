export interface Project {
  slug: string
  title: string
  tagline: string
  year: string
  area: 'AI and Data' | 'Robotics' | 'Research' | 'Software' | 'Finance'
  status?: string
  summary: string
  body: string[]
  stack: string[]
  links: { label: string; href: string }[]
  image?: string
  video?: string
  poster?: string
  gallery?: string[]
  fit?: 'cover' | 'contain'
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'talents',
    title: 'Talents',
    tagline: 'A curated network of Brazilian university talent',
    year: '2026',
    area: 'Software',
    summary:
      'A database to know, track and connect people in a curated network of university talent, with AI agents that propose and humans that approve.',
    body: [
      'Built solo. An owner dashboard, a read-only directory for guests, and AI agents that propose new records, enrichments and introductions, always waiting for human approval.',
      'Includes a 3D globe drawn on a plain canvas, a force-directed network graph, spherical k-means grouping in the browser and a full undo history.',
      'Private by design under LGPD: Supabase with Row Level Security, a strict Content Security Policy, Edge Functions that call the Anthropic API without write tools, and 62 Playwright tests. All demo data is fictional.',
    ],
    stack: ['JavaScript', 'Supabase', 'PostgreSQL', 'Claude API', 'Playwright'],
    links: [{ label: 'GitHub', href: 'https://github.com/Raf-Pimentel/sideproject-talentsdemo' }],
    image: '/projects/talents/cover.gif',
    fit: 'contain',
    featured: true,
  },
  {
    slug: 'mri-validation-app',
    title: 'MRI ValidationApp',
    tagline: 'Blind rating of synthetic brain MRI by physicians',
    year: '2026',
    area: 'AI and Data',
    summary:
      'A web platform, built with LIDS at Unicamp, where physicians rate from 1 to 5 how real a 3D brain MRI looks, without knowing which one is real.',
    body: [
      'Each case shows five volumes side by side, the original and four autoencoder reconstructions, in axial, coronal and sagittal views.',
      'Slice scrolling is synchronized across volumes, brightness and contrast are global, and every rating saves automatically.',
    ],
    stack: ['Python', 'FastAPI', 'SQLite', 'TypeScript', 'Niivue'],
    links: [{ label: 'GitHub', href: 'https://github.com/Raf-Pimentel/MRI_ValidationApp' }],
    image: '/projects/mri-validation/cover.gif',
    fit: 'contain',
    featured: true,
  },
  {
    slug: 'erc-night-task',
    title: 'Night-Task Navigation',
    tagline: 'Rover navigation in near-zero light',
    year: '2026',
    area: 'Robotics',
    summary:
      'A sim-to-real pipeline that evaluates ArUco marker detection in near-zero light for the Night Task of the European Rover Challenge.',
    body: [
      'Simulated in ROS2 Jazzy and Gazebo Harmonic and validated against physical experiments at the University of West Bohemia.',
      'Part of the 3D vision work for the autonomous Mars rover of the UWB Robotics team.',
    ],
    stack: ['Python', 'ROS2', 'Gazebo', 'OpenCV'],
    links: [{ label: 'GitHub', href: 'https://github.com/Raf-Pimentel/Paper-ERC-Night-Task-Simulation' }],
    video: '/projects/erc-night-task/visual-odometry.mp4',
    poster: '/projects/erc-night-task/poster.jpg',
    featured: true,
  },
  {
    slug: 'pantanal-burns',
    title: 'PantanalBurns',
    tagline: 'Telling fire apart from flood in the Pantanal',
    year: '2026',
    area: 'Research',
    status: 'Published, Taylor and Francis',
    summary:
      'A reproducible unsupervised framework that separates fire disturbance from seasonal flood-pulse signals in the Brazilian Pantanal.',
    body: [
      'Uses Landsat NDVI and NBR time series from 2020 to 2025, K-means eco-spectral regimes and a Random Forest.',
      'Published in Geomatics, Natural Hazards and Risk in 2026.',
    ],
    stack: ['Python', 'scikit-learn', 'Remote Sensing', 'Landsat'],
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1080/19475705.2026.2660859' },
      { label: 'GitHub', href: 'https://github.com/Raf-Pimentel/Paper-PantanalBurns' },
    ],
    image: '/projects/pantanal-burns/cover.jpg',
    fit: 'contain',
    featured: true,
  },
  {
    slug: 'bearing-ml',
    title: 'Thrust Bearing Surrogates',
    tagline: 'Machine learning in place of a numerical solver',
    year: '2026',
    area: 'Research',
    status: 'Published, MECSOL 2026',
    summary:
      'ML surrogate models that predict the dynamic coefficients of finite-length hydrodynamic thrust bearings.',
    body: [
      'A Reynolds equation solver (Gauss-Seidel and SOR) generated a 4,500-point dataset, used to train Random Forest, XGBoost and neural network models.',
      'Presented at MECSOL 2026 at ITA, in October 2026.',
    ],
    stack: ['Python', 'NumPy', 'scikit-learn', 'XGBoost'],
    links: [
      { label: 'Paper', href: 'https://doi.org/10.26678/ABCM.MECSOL2026.MEC26-0025' },
      { label: 'GitHub', href: 'https://github.com/Raf-Pimentel/Paper--ML-for-Thrust-Bearings-DynamicCoefficients-' },
    ],
    image: '/projects/scientific-initiation/image1.jpg',
    gallery: ['/projects/scientific-initiation/image2.jpg'],
  },
  {
    slug: 'fixed-income-ranking',
    title: 'Fixed-Income Fund Ranking',
    tagline: 'Ranking Brazilian funds from public data',
    year: '2026',
    area: 'Finance',
    summary:
      'A data pipeline that ranks Brazilian fixed-income funds by retail client profile using public data from CVM and the Central Bank.',
    body: [
      'Validates 6.3 million rows and produces reproducible top-five rankings for any reference date, with CI and data quality reports.',
    ],
    stack: ['Python', 'Pandas', 'GitHub Actions'],
    links: [{ label: 'GitHub', href: 'https://github.com/Raf-Pimentel/sideproject-fixed-income-ranking' }],
    image: '/projects/decade-ranking/cover.jpg',
  },
  {
    slug: 'brain-mri',
    title: '3D Brain MRI Synthesis',
    tagline: 'Diffusion models for medical imaging',
    year: '2025 to 2026',
    area: 'AI and Data',
    status: 'Ended',
    summary:
      'NVIDIA-supported research at LIDS on generating synthetic 3D brain MRI with latent diffusion, to address data scarcity in medical imaging.',
    body: [
      'Latent diffusion pipeline with a VAE and ControlNet on the BraTS dataset, advised by Prof. Alexandre Xavier Falcão.',
      'The project has ended. The MRI ValidationApp came out of it.',
    ],
    stack: ['Python', 'PyTorch', 'Diffusion Models'],
    links: [],
    image: '/projects/brain-mri/cover.jpg',
    fit: 'contain',
  },
  {
    slug: 'autonomous-perception',
    title: 'Autonomous Perception',
    tagline: 'Seeing cones at speed',
    year: '2024 to 2025',
    area: 'Robotics',
    summary:
      'Cone detection with YOLO and LiDAR fusion on ROS2 for the driverless electric Formula car of Unicamp E-racing.',
    body: [
      'Went from beginner to advanced in Python, Linux, Git, ROS2 and computer vision in six months.',
      'The team took 3rd place at Robocar Race, the national autonomous vehicle competition.',
    ],
    stack: ['Python', 'ROS2', 'YOLO', 'LiDAR', 'Linux'],
    links: [],
    image: '/projects/autonomous-perception/image1.jpg',
    gallery: ['/projects/autonomous-perception/image2.jpg', '/photos/eracing-robot.jpg', '/photos/robocar-trophy.jpg'],
  },
  {
    slug: 'dark-lands-rpg',
    title: 'Dark Lands',
    tagline: 'A turn-based RPG on the high seas',
    year: '2025',
    area: 'Software',
    summary:
      'A narrative RPG where you fight a mermaid, a fish-man and the Kraken across three stages with random events and dropped weapons.',
    body: ['Built in Java 21 with the Strategy and Builder patterns, Gradle, JAXB and JUnit 5.'],
    stack: ['Java', 'Gradle', 'JUnit 5'],
    links: [{ label: 'GitHub', href: 'https://github.com/Raf-Pimentel/SideProject-Dark-Lands-RPG-Game' }],
    image: '/projects/dark-lands-rpg/cover.jpg',
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)

// Only what has been used in the projects above.
export const toolkit = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL'] },
  { group: 'AI and Data', items: ['PyTorch', 'scikit-learn', 'XGBoost', 'NumPy', 'Pandas', 'OpenCV', 'YOLO', 'Claude API'] },
  { group: 'Robotics', items: ['ROS2', 'Gazebo', 'LiDAR'] },
  { group: 'Software', items: ['FastAPI', 'Supabase', 'PostgreSQL', 'Playwright', 'Git', 'Linux'] },
]
