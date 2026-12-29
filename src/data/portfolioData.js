// Central Video Editor Portfolio configuration — customize your details, links, and videos here.

export const profile = {
  brandFirst: 'EPHI',
  brandSecond: 'CREATIVE',
  fullName: 'Ephrem Deneke',
  initials: 'ED',
  badgeText: 'EPHREM DENEKE · VIDEO EDITOR & MOTION DESIGNER',
  heroNameLead: 'Ephi',
  heroNameAccent: 'Creative',
  tagline: 'Transforming raw footage into unforgettable, high-voltage visual experiences.',
  bio: 'Specializing in high-retention short-form reels, cinematic commercial edits, and rhythm-driven motion design for creators and global brands.',
  bannerImage: '/images/showreel-hero.jpg',
  bannerVideoUrl: '/videos/main.mp4', // Looping hero background video
  avatarUrl: '/images/logo.png',
  showreel: {
    id: 'showreel',
    title: 'Ephrem Deneke — Official Showreel 2026',
    categoryLabel: 'Director & Editor Reel',
    aspect: '16:9 Widescreen',
    duration: '00:10',
    description:
      'A dynamic showcase of kinetic typography, procedural motion graphics, high-energy commercial pacing, and visual storytelling.',
    client: 'Global Clients & Creators',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    videoUrl: '/videos/main.mp4',
    youtubeId: 'rIFSKrVK4JI',
  },
  stats: [
    { number: '18M+', label: 'Views Edited' },
    { number: '4K DCI', label: 'Master Pipeline' },
    { number: '48 HRS', label: 'Avg. Turnaround' },
    { number: '24 FPS', label: 'Cinema Rhythm' },
  ],
}

export const marqueeItems = [
  'CINEMATIC STORYTELLING',
  '4K DCI MASTERS',
  '24.00 FPS RHYTHM',
  'ACES COLOR SCIENCE',
  'MULTI-CAM PACING',
  'PRORES 422 HQ',
  'KINETIC TYPOGRAPHY',
  'SOUND ARCHITECTURE',
  'HIGH RETENTION REELS',
  'KODAK 2383 FILM LOOK',
]

export const workFilters = [
  { id: 'all', label: 'All work' },
  { id: 'short-form', label: 'Short-form' },
  { id: 'motion', label: 'Motion design' },
]

export const workGroups = [
  {
    id: 'short-form',
    title: 'Short-form',
    note: 'Vertical edits for Reels, TikTok and Shorts',
  },
  {
    id: 'motion',
    title: 'Motion design',
    note: 'Logo animation, title sequences and kinetic type',
  },
]

export const projects = [
  {
    id: 'sf-1',
    title: 'Direct-to-camera commercial',
    client: 'Commercial client',
    type: 'Short-form ad',
    category: 'short-form',
    formatType: 'vertical',
    aspect: '9:16',
    duration: '0:31',
    description:
      'A presenter-led commercial cut for vertical feeds. A fast opening hook, speed ramps on the transitions, layered sound design and a custom grade keep it moving for the full thirty seconds.',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    videoUrl: '/videos/client2-final.mp4',
  },
  {
    id: 'sf-2',
    title: 'Adventure montage',
    client: 'Travel & adventure',
    type: 'Short-form montage',
    category: 'short-form',
    formatType: 'vertical',
    aspect: '9:16',
    duration: '0:19',
    description:
      'High-energy location footage pulled into one fast-paced reel. Masked collage transitions and matched movement carry each shot into the next, timed tightly to the beat.',
    tools: ['Premiere Pro', 'CapCut', 'DaVinci Resolve'],
    videoUrl: '/videos/tour.mp4',
  },
  {
    id: 'sf-3',
    title: 'Kinetic streetwear drop',
    client: 'Apparel brand',
    type: 'Short-form campaign',
    category: 'short-form',
    formatType: 'vertical',
    aspect: '9:16',
    duration: '0:23',
    description:
      'Beat-synced whip pans, dynamic zoom punches, and bold animated subtitles designed to maximize 3-second hold rate on Reels and TikTok.',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    videoUrl: '/videos/tiktokPromo.mp4',
  },
  {
    id: 'sf-4',
    title: 'Hair transplant clinic promo',
    client: 'Medical clinic',
    type: 'Short-form ad',
    category: 'short-form',
    formatType: 'vertical',
    aspect: '9:16',
    duration: '0:21',
    description:
      'A vertical clinic promo built around a clear before-and-after reveal. Clean captions, a warm trust-building grade, and steady pacing keep the procedure approachable and easy to follow.',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    videoUrl: '/videos/hair-transplant.mp4',
  },
  {
    id: 'mg-1',
    title: 'Kinetic title sequence',
    client: 'Creative studio',
    type: 'Kinetic typography',
    category: 'motion',
    formatType: 'landscape',
    aspect: '16:9',
    duration: '0:10',
    description:
      'A kinetic type sequence opening with minimalist spacing into light-beam wipes, oversized bold typography, and a clean full-frame transition.',
    tools: ['After Effects', 'Premiere Pro'],
    videoUrl: '/videos/main.mp4',
  },
  {
    id: 'mg-2',
    title: 'Neon light title loop',
    client: 'Brand campaign',
    type: 'Text animation',
    category: 'motion',
    formatType: 'landscape',
    aspect: '16:9',
    duration: '0:05',
    description:
      'A neon-outline title lit by a moving volumetric light source, with glow and easing tuned to a seamless five-second loop.',
    tools: ['After Effects'],
    videoUrl: '/videos/light-text-animation.mp4',
  },
  {
    id: 'mg-3',
    title: 'YouTube channel intro sting',
    client: 'Creator channel',
    type: 'Logo sting',
    category: 'motion',
    formatType: 'landscape',
    aspect: '16:9',
    duration: '0:03',
    description:
      'A crisp three-second channel intro. Concentric rings pulse outward from the center and resolve cleanly on the mark in a single beat.',
    tools: ['After Effects', 'Premiere Pro'],
    videoUrl: '/videos/youtube-log.mp4',
  },
  {
    id: 'yt-1',
    title: 'Negus Consultants website intro',
    client: 'Negus Consultants',
    type: 'Website intro',
    category: 'motion',
    formatType: 'landscape',
    aspect: '16:9',
    duration: '2:47',
    description:
      'A website intro film for Negus Consultants, shaped through storytelling, rhythm, sound design and color grading.',
    tools: ['Premiere Pro', 'After Effects', 'CapCut'],
    youtubeId: 'rIFSKrVK4JI',
  },
]

export const colorLooks = [
  {
    id: 'kodak',
    name: 'Kodak 2383 Print',
    subtitle: 'Classic 35mm warm highlights & rich film skin tones',
    rawImage: '/images/commercial-grade.jpg',
    gradedImage: '/images/commercial-grade.jpg',
    rawFilter: 'grayscale(0.65) contrast(0.6) brightness(1.22) saturate(0.4)',
    gradedFilter: 'contrast(1.18) brightness(0.96) saturate(1.28) sepia(0.08)',
  },
  {
    id: 'neon',
    name: 'Cyberpunk Neon',
    subtitle: 'High-contrast cyan & magenta split toning',
    rawImage: '/images/showreel-hero.jpg',
    gradedImage: '/images/showreel-hero.jpg',
    rawFilter: 'grayscale(0.7) contrast(0.6) brightness(1.2) saturate(0.4)',
    gradedFilter: 'contrast(1.25) brightness(1.02) saturate(1.5) hue-rotate(-8deg)',
  },
  {
    id: 'noir',
    name: 'Monochrome Noir',
    subtitle: 'Punchy Tri-X 400 push-processed black & white',
    rawImage: '/images/youtube-doc.jpg',
    gradedImage: '/images/youtube-doc.jpg',
    rawFilter: 'grayscale(0.55) contrast(0.65) brightness(1.15)',
    gradedFilter: 'grayscale(1) contrast(1.4) brightness(0.92)',
  },
]

export const softwareTools = [
  {
    id: 'premiere',
    name: 'Premiere Pro',
    fullName: 'Adobe Premiere Pro',
    category: 'NLE Master Timeline',
    brandColor: '#9999FF',
    brandBg: 'rgba(153, 153, 255, 0.08)',
    brandBorder: 'rgba(153, 153, 255, 0.3)',
    brandGlow: 'rgba(153, 153, 255, 0.25)',
    logoType: 'pr',
    spec: 'Multi-Cam · Dynamic Link · 4K/8K RAW',
    skills: ['Timeline Pacing', 'ProRes Masters', 'Multi-Angle Sync', 'Dialogue Cleanup'],
  },
  {
    id: 'ae',
    name: 'After Effects',
    fullName: 'Adobe After Effects',
    category: 'Motion Design & VFX',
    brandColor: '#D291FF',
    brandBg: 'rgba(210, 145, 255, 0.08)',
    brandBorder: 'rgba(210, 145, 255, 0.3)',
    brandGlow: 'rgba(210, 145, 255, 0.25)',
    logoType: 'ae',
    spec: '3D Tracking · Kinetic Type · Compositing',
    skills: ['Kinetic Typography', '3D Camera Tracking', 'Rotoscoping', 'Screen Replacements'],
  },
  {
    id: 'davinci',
    name: 'DaVinci Resolve',
    fullName: 'DaVinci Resolve Studio',
    category: 'Color Science & Finishing',
    brandColor: '#FF4D4D',
    brandBg: 'rgba(255, 77, 77, 0.08)',
    brandBorder: 'rgba(255, 77, 77, 0.3)',
    brandGlow: 'rgba(255, 77, 77, 0.25)',
    logoType: 'davinci',
    spec: 'ACES 1.3 · Film Print Emulation · HDR',
    skills: ['Kodak 2383 LUTs', 'Skin Tone Isolation', 'Shot Matching', 'Noise Reduction'],
  },
  {
    id: 'capcut',
    name: 'CapCut Pro',
    fullName: 'CapCut Pro Desktop',
    category: 'Short-Form Viral',
    brandColor: '#00E5FF',
    brandBg: 'rgba(0, 229, 255, 0.08)',
    brandBorder: 'rgba(0, 229, 255, 0.3)',
    brandGlow: 'rgba(0, 229, 255, 0.25)',
    logoType: 'capcut',
    spec: 'Retention Hooks · Speed Ramps · SFX',
    skills: ['Sound Pacing', 'Dynamic Zooms', 'Auto-Captions', 'High-Energy Reels'],
  },
]

export const aboutData = {
  heading: 'Crafting edits that demand attention and evoke emotion.',
  quote:
    '"You write to communicate to the hearts and minds of others what\'s burning inside you, and we edit to let the fire show through the smoke."',
  quoteAuthor: '— Arthur Plotnik',
  bioParagraphs: [
    'Focused exclusively on video editing, motion design, and color finishing, I bring an obsessive commitment to visual rhythm, cinematic tone, and dynamic pacing. Every timeline is approached with fresh eyes and precision in every frame.',
    'Whether it’s a 30-second vertical reel built to hold attention or a 15-minute documentary that tells an intimate human story, every frame is treated like a still photograph and every cut is locked to the emotional heartbeat of the piece.',
  ],
  disciplines: [
    'High-Retention Shorts & Reels',
    'Documentary & Narrative Cuts',
    'Music Videos & Commercials',
    'Kinetic Typography & Motion',
    'ACES Color Grading & Finishing',
  ],
  pillars: [
    {
      number: '01',
      title: 'Rhythm & Retention',
      desc: 'Every millisecond matters. Pacing cuts to music transients, hook crafting for the first 3 seconds, and seamless match zooms that keep viewers locked in.',
    },
    {
      number: '02',
      title: 'Color & Texture',
      desc: 'Transforming flat digital sensor footage into textured, moody 35mm film aesthetics with authentic grain, halation, and rich film-print contrast.',
    },
    {
      number: '03',
      title: 'Sound Architecture',
      desc: 'Sound is 60% of the cinematic experience. Layered foley, riser buildups, low-end sub drops, and audio mastering that give every impact physical weight.',
    },
  ],
  // Add or edit your real Video Editing experience below
  experience: [
    {
      period: '2024 — Present',
      role: 'Lead Video Editor & Motion Designer',
      company: 'Ephi Creative (Freelance)',
      detail:
        'Editing high-retention Reels/Shorts, YouTube long-form episodes, commercial spots, and ACES color grades for creators and brands.',
    },
    {
      period: '2022 — 2024',
      role: 'Video Editor & Colorist',
      company: 'Commercial & Creator Productions',
      detail:
        'Delivered multi-cam narrative cuts, kinetic typography packages, and DaVinci Resolve color finishing on tight 48-hour turnarounds.',
    },
    {
      period: '2020 — 2022',
      role: 'Junior Editor & Motion Assistant',
      company: 'Digital Media & Studio Projects',
      detail:
        'Logged raw camera footage, built rough assemblies, synced dialogue/SFX, and crafted custom title stings in After Effects.',
    },
  ],
}

export const contactData = {
  headingLead: 'Got raw footage?',
  headingAccent: 'Let’s cut something unforgettable.',
  description:
    'Currently accepting commissions for commercial projects, high-retention video edits, YouTube episodes, and documentary films.',
  email: 'ephremdeneke047@gmail.com',
  channels: [
    {
      label: 'Direct Email',
      value: 'ephremdeneke047@gmail.com',
      href: 'mailto:ephremdeneke047@gmail.com',
      external: false,
    },
    {
      label: 'Telegram Direct',
      value: '@ephremdeneke',
      href: 'https://t.me/ephremdeneke',
      external: true,
    },
    {
      label: 'Instagram',
      value: '@ephrem_deneke',
      href: 'https://www.instagram.com/ephrem_deneke/',
      external: true,
    },
    {
      label: 'Phone',
      value: '+251 992 238 736',
      href: 'tel:+251992238736',
      external: false,
    },
  ],
  qrCards: [
    {
      label: 'Telegram',
      value: '@ephremdeneke',
      qrData: 'https://t.me/ephremdeneke',
    },
    {
      label: 'Phone',
      value: '+251 992 238 736',
      qrData: 'tel:+251992238736',
    },
  ],
  copyrightName: 'Ephi Creative',
  footerCredit: 'Video Editing, Motion Design & Visual Direction',
}
