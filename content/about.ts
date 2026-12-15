export const story = [
  'I grew up between Barueri and Osasco, in greater São Paulo. Before engineering, I was writing: three books with classmates and a documentary about inequality in my hometown.',
  'At Unicamp I found two things I could not stop doing. Building systems, from perception for a driverless race car to generative models for medical imaging, and building the communities around them, as President of the largest entrepreneurship organization at the university.',
  'Today I am an NXTP Fellow, working where technology meets venture. I like to remember that everything around us was made by people no smarter than us, and that reality is far more malleable than it looks.',
]

export const threeWords = ['Obsessed', 'Communicative', 'Happy']

export const traits = [
  {
    label: 'Fight',
    title: 'Martial arts',
    detail: '8 years of Muay Thai, 3 of Jiu-Jitsu, and more than 12 martial arts tried along the way.',
  },
  {
    label: 'Play',
    title: 'Music',
    detail:
      'Multi-instrumentalist, more than 12 instruments, the acoustic guitar first. I can talk for hours about Brazilian music: Clube da Esquina, Tom Jobim, Djavan, Cartola.',
  },
  {
    label: 'Think',
    title: 'Chess',
    detail: 'Won more than 6 chess tournaments and still an enthusiast. Also reached Grand Champion in Rocket League as a kid.',
  },
  {
    label: 'Mix',
    title: 'Mixology',
    detail: 'Currently learning cocktails, technique and the history behind the classics.',
  },
]

export const places = ['Barueri', 'Osasco', 'Campinas', 'Plzeň', 'Kraków']
export const travelled = ['Czech Republic (lived 2 months)', 'Poland', 'Austria', 'Chile', 'United States (twice)']

export const reading = {
  shaped: [
    { title: 'Atomic Habits', author: 'James Clear', note: 'Rebuilt my routine' },
    { title: 'David and Goliath', author: 'Malcolm Gladwell' },
  ],
  now: [
    { title: 'Zero to One', author: 'Peter Thiel' },
    { title: 'Sonho Grande', author: 'Cristiane Correa' },
    { title: 'Hands-On Machine Learning with Scikit-Learn and TensorFlow', author: 'Aurélien Géron' },
  ],
  ideas: [
    'You can only connect the dots looking backwards. (Steve Jobs)',
    'Everything around you was made by people no smarter than you.',
  ],
}

export interface Photo {
  src: string
  alt: string
  caption: string
  w: number
  h: number
}

export const gallery: Photo[] = [
  { src: '/photos/behring-mic.jpg', alt: 'Rafael speaking into a microphone at Behring Founders', caption: 'Behring Founders, São Paulo, 2026', w: 1200, h: 1800 },
  { src: '/photos/behring-conversation.jpg', alt: 'Rafael in conversation at a table', caption: 'Behring Founders, 2026', w: 1800, h: 1200 },
  { src: '/photos/eracing-robot.jpg', alt: 'Rafael presenting the E-racing robot', caption: 'Unicamp E-racing, Robocar Race', w: 1280, h: 853 },
  { src: '/photos/music-band.jpg', alt: 'Rafael playing guitar with a band', caption: 'Playing live', w: 960, h: 1280 },
  { src: '/photos/behring-audience.jpg', alt: 'Rafael listening in the audience, hand on his chin', caption: 'Behring Founders at iFood, 2026', w: 1800, h: 1200 },
  { src: '/photos/jiujitsu.jpg', alt: 'Rafael in a Jiu-Jitsu gi', caption: 'Jiu-Jitsu', w: 1280, h: 854 },
  { src: '/photos/teaching-calculus.jpg', alt: 'Rafael speaking in front of a blackboard', caption: 'Calculus class, Unicamp', w: 960, h: 1280 },
  { src: '/photos/eracing-workshop.jpg', alt: 'Rafael working on a robot in the workshop', caption: 'Late night at the workshop', w: 1084, h: 722 },
  { src: '/photos/behring-smile.jpg', alt: 'Rafael smiling in a workshop session', caption: 'Behring Founders, 2026', w: 1800, h: 1200 },
  { src: '/photos/eracing-team.jpg', alt: 'The Robocar team with their robot', caption: 'The Robocar team', w: 1280, h: 720 },
  { src: '/photos/conference-2025.jpg', alt: 'Rafael at Brasa em Casa', caption: 'Brasa em Casa, 2025', w: 1087, h: 721 },
  { src: '/photos/unicamp-acceptance.jpg', alt: 'Rafael celebrating his admission to Unicamp', caption: 'Admitted to Unicamp', w: 960, h: 1280 },
]
