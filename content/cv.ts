// Wording for the one-page CV (app/cv). Facts come from the other content files;
// this file only holds the condensed bullets. **bold** and _italic_ are supported.

export const cvAwards = [
  '**Behring Founders:** Semi-finalist, one of **50 selected from more than 1,200 applicants** across Brazil (2026).',
  '**NXTP Fellowship:** The **second student from a Brazilian university** ever selected for the NXTP Fellows program (2026).',
  '**Academic Ranking:** **Top 3 in class**, Top 4% of Mechatronics Engineering at Unicamp, with perfect grades in Algorithms, Data Structures, Calculus and Linear Algebra.',
  '**Super Liga X:** **1st place nationally** in an entrepreneurship competition with more than 90 universities and 290 participants (2025).',
  '**Robocar Race:** **3rd place nationally** in autonomous vehicles against the 20 best engineering universities in Brazil (2025).',
]

/** Bullets per work item id, in the order they appear on the CV. */
export const cvWork: { id: string; org?: string; role?: string; bullets: string[] }[] = [
  {
    id: 'nxtp',
    bullets: ['Selected as the **second student from a Brazilian university** ever to join the NXTP Fellows program.'],
  },
  {
    id: 'liga',
    role: 'President (Advisor since Oct 2026)',
    bullets: [
      'Led a **50-person team** at the largest entrepreneurship organization at Unicamp, impacting **more than 4,000 students** and reaching **500,000+ views**.',
      'Raised **more than US$23,000** and organized **Hack2L**, the League hackathon with partners including Itaú, XP and Nubank.',
    ],
  },
  {
    id: 'tivio',
    bullets: ['Developed **machine learning models** to support **quantitative investment strategies**.'],
  },
  {
    id: 'uwb',
    org: 'University of West Bohemia, UWB Robotics',
    role: 'Visiting Researcher, merit-based exchange',
    bullets: [
      'Built the **3D vision system** of an autonomous Mars rover for the **European Rover Challenge**; co-authored a paper on depth and RGB sensor selection, presented in October 2026.',
    ],
  },
  {
    id: 'lids',
    org: 'LIDS, Laboratory of Image Data Science (Unicamp), supported by NVIDIA',
    bullets: [
      'Researched **3D brain MRI synthesis** with a **latent diffusion pipeline** (VAE and ControlNet) on BraTS, advised by Prof. Alexandre Xavier Falcão.',
      'Built **MRI ValidationApp**, a blind rating platform for physicians to judge synthetic MRIs (FastAPI, TypeScript).',
    ],
  },
  {
    id: 'lamar',
    bullets: [
      'Built a **4,500-point dataset** with a Reynolds equation solver and trained **Random Forest, XGBoost and neural network** surrogates for thrust bearing coefficients.',
      '**First author and presenter** at MECSOL 2026 (ITA), advised by Prof. Thales Freitas Peixoto.',
    ],
  },
  {
    id: 'eracing',
    role: 'Perception Engineer, Autonomous Vehicles',
    bullets: ['Built the **cone detection pipeline** (YOLO and LiDAR fusion on **ROS2**) for a driverless electric Formula car.'],
  },
]

export const cvProjects = [
  {
    title: 'Talents',
    bullets: ['Database to track and connect a curated network of university talent, where **AI agents propose and humans approve** (Supabase, PostgreSQL, Claude API, 62 Playwright tests).'],
  },
  {
    title: 'Fixed-Income Fund Ranking',
    bullets: ['Automated **data pipeline** that ranks Brazilian fixed-income funds by investor profile using public CVM and Central Bank data (Python, Pandas, GitHub Actions).'],
  },
]

export const cvPublications = [
  '**Second author.** A reproducible regime-aware unsupervised framework to reduce flood-pulse confounding in wetland disturbance monitoring: Pantanal (2020 to 2025). _Geomatics, Natural Hazards and Risk_, Taylor and Francis, 2026.',
  '**First author.** Machine learning based surrogate modeling for dynamic coefficients of finite-length hydrodynamic thrust bearings. _MECSOL 2026_, ITA, 2026.',
  '**Co-author.** Sensor Selection for Autonomous Competition Rovers: A Comparative Analysis of Depth and RGB Technologies. _University of West Bohemia conference_, 2026.',
]

export const cvSkills = [
  { group: 'Languages and Libraries', items: 'Python, TypeScript, JavaScript, Java, SQL, PyTorch, scikit-learn, XGBoost, NumPy, Pandas, OpenCV, YOLO' },
  { group: 'Tools', items: 'ROS2, Gazebo, LiDAR, FastAPI, Supabase, PostgreSQL, Playwright, Claude API, Git, Linux' },
]

export const cvExtra = [
  '**Google Student Ambassador:** Volunteer at Unicamp, sharing Google programs with the student community (since Oct 2026).',
  '**Aspire Leaders Program:** Global leadership program with faculty from Harvard, MIT and Stanford (2025).',
  '**Author:** Co-authored **three published books** with about 50 writers each, coordinating two; led a team of 10 on a **feature-length documentary** about inequality in Barueri.',
  '**Interests:** 8 years of Muay Thai and 3 of Jiu-Jitsu, winner of 6+ chess tournaments, plays 12+ instruments.',
]
