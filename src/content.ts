export type ImageAsset = {
  src: string
  alt: string
  width: number
  height: number
}

export type MediaItem = {
  id: string
  title: string
  caption: string
  image: ImageAsset
  kind: 'image' | 'video'
  video?: string
}

const asset = (
  file: string,
  alt: string,
  width: number,
  height: number,
): ImageAsset => ({
  src: `/media/${file}`,
  alt,
  width,
  height,
})

export const profile = {
  brand: 'Rhandhixs',
  name: 'Randy Jr. D. Racadag',
  role: 'BS Information Technology Student',
  location: 'Guinobatan, Albay, Philippines',
  degree: 'Bachelor of Science in Information Technology',
  school: 'Infotech Development Systems Colleges, Inc.',
  email: 'racadagds@gmail.com',
  // Only enable this after deciding to make the phone number public.
  showPhone: false,
  phone: '09519288329',
  phoneHref: '+639519288329',
  intro:
    'Exploring technology through my studies, and telling stories through visual design and video. This is a collection of what I’m learning and creating along the way.',
  about:
    'I’m Randy, an Information Technology student at Infotech Development Systems Colleges, Inc. Alongside my studies, my academic work gives me space to explore promotional design, visual communication, and cinematic video assignments.',
  aboutClosing:
    'From shaping a classroom brand concept to finding the right camera shot, each assignment is an opportunity to learn, experiment, and see things from a new perspective.',
  portrait: asset(
    'randy-racadag-portrait.webp',
    'Randy Jr. D. Racadag wearing glasses and a dark green shirt, with a leafy background.',
    1086,
    1449,
  ),
}

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'seminars', label: 'Seminars' },
  { id: 'contact', label: 'Contact' },
]

export const practices = [
  'Promotional content creation',
  'Branding and visual layout',
  'Video editing',
  'Camera shots and composition',
  'Academic presentations',
]

export const education = [
  {
    years: '2023–2027',
    school: profile.school,
    study: profile.degree,
    note: 'Currently studying · Expected completion 2027',
    current: true,
  },
  {
    years: '2020–2023',
    school: 'Ligao City National Technical Vocational High School',
    study: 'Senior High School — Humanities and Social Sciences (HUMSS)',
  },
  {
    years: '2016–2020',
    school: 'Ligao City National Technical Vocational High School',
    study: 'Junior High School',
  },
  {
    years: '2011–2016',
    school: 'Muladbucad Grande Elementary School',
    study: 'Elementary education',
  },
]

export const projects: (MediaItem & {
  category: string
  number: string
  tags: string[]
  duration?: string
})[] = [
  {
    id: 'matcha-bloom',
    number: '01',
    kind: 'image',
    title: 'Matcha Bloom Café',
    category: 'Branding & promotional design',
    caption:
      'A classroom branding concept for a matcha café, brought together in one design board: the business concept, logo, color palette, typography selection, and a promotional poster / social post.',
    image: asset(
      'matcha-bloom-design-board.webp',
      'Complete Matcha Bloom Café academic design board, including the business concept, logo, four-color palette, typography, and promotional poster.',
      1224,
      686,
    ),
    tags: ['Academic concept', 'Visual identity', 'Promotional design'],
  },
  {
    id: 'promotional-video',
    number: '02',
    kind: 'video',
    title: 'Promotional Content Video',
    category: 'Visual storytelling',
    caption:
      'A portrait-format promotional assignment featuring matcha being whisked, poured over ice, and served. Close-up drink footage and on-screen text come together in a short promotional sequence.',
    image: asset(
      'promotional-video-poster.webp',
      'Matcha being poured over ice into a glass, from the supplied promotional video.',
      720,
      1280,
    ),
    video: '/media/promotional-content.mp4',
    duration: '0:37',
    tags: ['Academic assignment', 'Promotional content'],
  },
  {
    id: 'cinematic-video',
    number: '03',
    kind: 'video',
    title: 'Camera Shots & Composition',
    category: 'Cinematic video',
    caption:
      'A cinematic classroom assignment built around a quiet study scene. Wide views, over-the-shoulder framing, and close-ups of writing explore different camera shots and visual composition.',
    image: asset(
      'cinematic-video-poster.webp',
      'A wide view of a person studying at a desk with a laptop and notebook, from the cinematic assignment.',
      1280,
      566,
    ),
    video: '/media/cinematic-camera-shots.mp4',
    duration: '1:00',
    tags: ['Academic assignment', 'Camera composition'],
  },
]

export const awards: { year: string; title: string; media?: MediaItem }[] = [
  { year: '2023–2024', title: 'Bronze Awardee' },
  {
    year: '2024–2025',
    title: 'Outstanding Level (Bronze)',
    media: {
      id: 'deans-list-2025',
      kind: 'image',
      title: 'Dean’s Lister — AY 2024–2025',
      caption:
        'Outstanding Level (Bronze). Congratulatory image from Infotech Development Systems Colleges, Inc.',
      image: asset(
        'deans-lister-2024-2025.webp',
        'Congratulatory image recognizing Randy as a Dean’s Lister, Outstanding Level (Bronze), AY 2024–2025.',
        1080,
        764,
      ),
    },
  },
  {
    year: '2025–2026',
    title: 'Bronze Awardee',
    media: {
      id: 'deans-list-2026',
      kind: 'image',
      title: 'Dean’s Lister — AY 2025–2026',
      caption:
        'Bronze Awardee. Photographed Dean’s List certificate from Infotech Development Systems Colleges, Inc. Signatures concealed in this public copy.',
      image: asset(
        'deans-list-2025-2026-redacted.webp',
        'Photographed Dean’s List certificate for Randy Jr. D. Racadag, AY 2025–2026, with signatures concealed.',
        960,
        1280,
      ),
    },
  },
]

export const presenter: MediaItem & { date: string; venue: string } = {
  id: 'natmilcon',
  kind: 'image',
  title: '2nd National Media and Information Literacy Conference',
  caption:
    'Recognized as a presenter at NatMILCon, held at Ateneo de Naga University, Naga City, Philippines, on October 23–24, 2026. Signatures and background QR codes concealed in this public copy.',
  date: 'October 23–24, 2026',
  venue: 'Ateneo de Naga University, Naga City, Philippines',
  image: asset(
    'natmilcon-presenter-2026-redacted.webp',
    'Certificate of Recognition naming Randy Jr. Racadag as a presenter at the 2nd NatMILCon, with signatures and QR codes concealed.',
    1893,
    831,
  ),
}

export const assessments: (MediaItem & {
  level: number
  score: number
  date: string
})[] = [
  {
    id: 'topcit-1',
    kind: 'image',
    title: 'TOPCIT Level 1',
    level: 1,
    score: 108,
    date: 'December 10, 2025',
    caption:
      'Randy Jr. D. Racadag — TOPCIT assessment result: Level 1, 108/1000, December 10, 2025. Birthdate, certificate number, verification marks, and seal concealed in this public copy.',
    image: asset(
      'topcit-level-1-redacted.webp',
      'TOPCIT Level 1 assessment result showing a score of 108 out of 1000, with personal and verification details concealed.',
      1222,
      1724,
    ),
  },
  {
    id: 'topcit-2',
    kind: 'image',
    title: 'TOPCIT Level 2',
    level: 2,
    score: 255,
    date: 'July 23, 2026',
    caption:
      'Randy Jr. D. Racadag — TOPCIT assessment result: Level 2, 255/1000, July 23, 2026. The supplied certificate mistakenly uses “Senior”; its original name wording is preserved. Personal and verification details are concealed.',
    image: asset(
      'topcit-level-2-redacted.webp',
      'TOPCIT Level 2 assessment result showing a score of 255 out of 1000, with personal and verification details concealed.',
      1224,
      1718,
    ),
  },
]

export const seminars: (MediaItem & {
  date: string
  heading: string
  type: string
  organizer: string
  venue: string
})[] = [
  {
    id: 'serverless',
    kind: 'image',
    heading: 'Serverless Architecture',
    title:
      'Serverless Architecture for enhance Public Service Delivery: Use Cases for Government Agency',
    caption:
      'Certificate of Attendance — September 30, 2025. Full seminar title is preserved as written on the certificate. Signature concealed in this public copy.',
    date: 'September 30, 2025',
    type: 'Certificate of Attendance',
    organizer:
      'Department of Information and Communications Technology, Camarines Norte Provincial Office, Region V',
    venue: 'Online via Zoom',
    image: asset(
      'serverless-seminar-2025-redacted.webp',
      'Certificate of Attendance for the September 30, 2025 serverless architecture seminar, with signature concealed.',
      1224,
      862,
    ),
  },
  {
    id: 'cybersecurity',
    kind: 'image',
    heading: 'AI in Cybersecurity',
    title: 'AI in Cybersecurity: Defending the Digital Frontier',
    caption:
      'Certificate of Participation — January 8, 2026, G-Hall, Infotech Development Systems Colleges, Inc., Ligao City. Signatures concealed in this public copy.',
    date: 'January 8, 2026',
    type: 'Certificate of Participation',
    organizer:
      'Infotech Development Systems Colleges, Inc. — College of Information Technology and College of Information Technology Organization; PSITE Bicol Region appears on the certificate',
    venue: 'G-Hall, Infotech Development Systems Colleges, Inc., Ligao City',
    image: asset(
      'ai-cybersecurity-2026-redacted.webp',
      'Certificate of Participation in AI in Cybersecurity: Defending the Digital Frontier, with signatures concealed.',
      1218,
      948,
    ),
  },
]
