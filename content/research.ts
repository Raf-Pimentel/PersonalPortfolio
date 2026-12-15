export type PubStatus = 'Published' | 'Presented' | 'In preparation'

export interface Publication {
  id: string
  title: string
  venue: string
  year: string
  status: PubStatus
  authorship: string
  summary: string
  doi?: string
  url?: string
  code?: string
  project?: string // slug in content/projects.ts
}

export const publications: Publication[] = [
  {
    id: 'pantanal',
    title:
      'A reproducible regime-aware unsupervised framework to reduce flood-pulse confounding in wetland disturbance monitoring: Pantanal (2020 to 2025)',
    venue: 'Geomatics, Natural Hazards and Risk (Taylor and Francis)',
    year: '2026',
    status: 'Published',
    authorship: 'Second author',
    summary:
      'Separates fire disturbance from seasonal flood-pulse signals in the Pantanal, the largest tropical wetland in the world, using Landsat time series, unsupervised eco-spectral regimes and a Random Forest.',
    doi: 'https://doi.org/10.1080/19475705.2026.2660859',
    code: 'https://github.com/Raf-Pimentel/Paper-PantanalBurns',
    project: 'pantanal-burns',
  },
  {
    id: 'mecsol',
    title:
      'Machine learning based surrogate modeling for dynamic coefficients of finite-length hydrodynamic thrust bearings',
    venue: 'MECSOL 2026, International Symposium on Solid Mechanics, ITA',
    year: '2026',
    status: 'Published',
    authorship: 'First author and presenter, with Thales Freitas Peixoto',
    summary:
      'Replaces an expensive Reynolds equation solver with ML surrogates that predict the stiffness and damping coefficients of thrust bearings, trained on a 4,500-point numerical dataset.',
    doi: 'https://doi.org/10.26678/ABCM.MECSOL2026.MEC26-0025',
    url: 'https://mecsol2026.abcm.org.br/proceedings/MEC26-0025',
    code: 'https://github.com/Raf-Pimentel/Paper--ML-for-Thrust-Bearings-DynamicCoefficients-',
    project: 'bearing-ml',
  },
  {
    id: 'uwb-conference',
    title: 'Sensor Selection for Autonomous Competition Rovers: A Comparative Analysis of Depth and RGB Technologies',
    venue: 'University of West Bohemia conference (pi.zcu.cz), October',
    year: '2026',
    status: 'Presented',
    authorship: 'Co-author',
    summary:
      'Compares depth and RGB sensing for the perception stack of autonomous competition rovers, based on the European Rover Challenge work with the UWB Robotics team in Plzeň.',
    url: 'https://pi.zcu.cz',
  },
  {
    id: 'uwb-robotics',
    title: 'Paper with the UWB Robotics team',
    venue: 'To be submitted',
    year: '',
    status: 'In preparation',
    authorship: 'Co-author',
    summary: 'In preparation with the UWB Robotics team in the Czech Republic.',
  },
]

export const unpublishedResearch = [
  {
    title: 'Synthesis of 3D brain MRI with diffusion models',
    where: 'LIDS, Unicamp, supported by NVIDIA',
    period: 'Jun 2025 to Sep 2026',
    summary:
      'Undergraduate research advised by Prof. Alexandre Xavier Falcão on generating synthetic 3D brain MRI to address data scarcity in medical imaging. The project has ended.',
    project: 'brain-mri',
  },
]
