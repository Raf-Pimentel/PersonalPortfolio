// Single source of truth for everything about Rafael.
// The pages, llms.txt, llms-full.txt, resume.json and JSON-LD are all generated from these files.
// Last reviewed: 2026-12-15.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portfolio-academico-ruby.vercel.app'

export const profile = {
  name: 'Rafael Melo',
  fullName: 'Rafael Rodrigues Pimentel de Melo',
  headline: 'Engineer building AI systems, and the people and ecosystems around them.',
  shortBio:
    'Mechatronics Engineering student at Unicamp (Top 3 in class), NXTP Fellow and former President of the Unicamp Entrepreneurship League. I have built perception for autonomous race cars, generative models for medical imaging, ML surrogates for mechanical systems and quantitative models for investing.',
  location: 'Campinas, Brazil',
  email: 'rafaelrpm10@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/rafael-rodrigues-pimentel-de-melo-9588a02b3/',
    github: 'https://github.com/Raf-Pimentel',
  },
  now: [
    { role: 'NXTP Fellow', org: 'NXTP', note: 'Main focus' },
    { role: 'Advisor', org: 'Unicamp Entrepreneurship League', note: 'Since Oct 2026' },
    { role: 'B.Eng. Mechatronics Engineering', org: 'Unicamp', note: '2024 to 2029' },
  ],
  stats: [
    { value: 4000, prefix: '', suffix: '+', label: 'Students impacted' },
    { value: 23, prefix: 'US$', suffix: 'k+', label: 'Raised for the League' },
    { value: 3, prefix: '', suffix: '', label: 'Papers' },
    { value: 3, prefix: 'Top ', suffix: '', label: 'In class at Unicamp' },
  ],
  motto: 'People only dream in colors they have already seen.',
  ambition: 'To positively impact the lives of more than a billion people.',
  openTo: ['Research collaborations', 'Founders building in AI, robotics or deep tech', 'Venture and ecosystem conversations'],
}

export const education = [
  {
    degree: 'B.Eng. Mechatronics Engineering (Control and Automation)',
    school: 'State University of Campinas (Unicamp)',
    location: 'Campinas, Brazil',
    period: '2024 to 2029',
    highlights: [
      'Top 3 in class, Top 4% of the program, GPA 3.6 / 4.0',
      'Perfect grades in Algorithms and Programming (Python), Data Structures (C), Calculus I, II and III, and Linear Algebra',
    ],
  },
  {
    degree: 'Visiting Researcher, merit-based exchange',
    school: 'University of West Bohemia',
    location: 'Plzeň, Czech Republic',
    period: 'Jan 2026 to Mar 2026',
    highlights: ['Robotics and computer vision for the European Rover Challenge'],
  },
]

export const languages = [
  { name: 'Portuguese', level: 'Native' },
  { name: 'English', level: 'Fluent (C1)' },
  { name: 'French', level: 'Intermediate' },
  { name: 'Spanish', level: 'Intermediate' },
]

export const awards = [
  {
    title: 'Behring Founders, Semi-finalist',
    year: '2026',
    detail:
      'One of 50 semi-finalists selected from more than 1,200 applicants across Brazil. Four days at Google, iFood and Gamahouse (Monashees) with founders of Decade, Tako and Pax, the president of Endeavor Brazil and more than 10 venture capital funds.',
  },
  {
    title: 'Top 3 in class, Mechatronics Engineering',
    year: '2024 to 2026',
    detail: 'Top 4% of the program at Unicamp, GPA 3.6 / 4.0.',
  },
  {
    title: 'Super Liga X, 1st place nationally',
    year: '2025',
    detail: 'Entrepreneurship competition with more than 90 universities and 290 participants across Brazil.',
  },
  {
    title: 'Robocar Race, 3rd place nationally',
    year: '2025',
    detail: 'Autonomous vehicle competition against the 20 best engineering universities in Brazil, with Unicamp E-racing.',
  },
  {
    title: 'Merit-based research selections',
    year: '2025',
    detail:
      'Invited to computer vision research after the highest grade in Data Structures, and to machine learning research after ranking 2nd of 71 in Statics.',
  },
]
