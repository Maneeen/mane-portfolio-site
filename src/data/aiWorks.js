// AI creator page: videos for the scroll carousel. Items without `video`
// are grey placeholders until Mane adds the next works.
export const aiWorks = [
  {
    id: 'cream',
    tags: ['ugc', 'skincare', 'beauty', 'aiads'],
    video: '/ai/cream.mp4',
    poster: '/ai/cream.jpg',
    ru: { title: 'Крем для лица', note: 'UGC-реклама ухода за кожей' },
    en: { title: 'Face cream', note: 'UGC skincare ad' },
  },
  {
    id: 'makeup',
    tags: ['glowup', 'makeup', 'transformation', 'aivideo'],
    video: '/ai/makeup.mp4',
    poster: '/ai/makeup.jpg',
    ru: { title: 'Glow up', note: 'Трансформация с макияжем' },
    en: { title: 'Glow up', note: 'Makeup transformation' },
  },
  {
    id: 'lip-oil',
    tags: ['beauty', 'storytelling', 'advert', 'aiads'],
    video: '/ai/lip-oil.mp4',
    poster: '/ai/lip-oil.jpg',
    ru: { title: 'Lip Glow Oil', note: 'Реклама-история для бьюти-бренда' },
    en: { title: 'Lip Glow Oil', note: 'Story-driven beauty ad' },
  },
  {
    id: 'gym',
    tags: ['ugc', 'gym', 'fitness', 'advert'],
    video: '/ai/gym.mp4',
    poster: '/ai/gym.jpg',
    ru: { title: 'Протеин', note: 'UGC-реклама для фитнес-бренда' },
    en: { title: 'Protein', note: 'UGC ad for a fitness brand' },
  },
  {
    id: 'fat-fit',
    tags: ['ugc', 'fitness', 'transformation', 'aivideo'],
    video: '/ai/fat-fit.mp4',
    poster: '/ai/fat-fit.jpg',
    ru: { title: 'Fat → Fit', note: 'UGC-ролик о трансформации' },
    en: { title: 'Fat → Fit', note: 'UGC transformation video' },
  },
];

// Tools shown as chips under the carousel. `icon` is optional.
export const aiTools = [
  { name: 'Seedance 2.0', icon: '/ai/tools/seedance.svg', mono: true },
  { name: 'Kling 3', icon: '/ai/tools/kling.svg', mono: true },
  { name: 'Veo 3.1', icon: '/ai/tools/google.svg', mono: true },
  { name: 'Nano Banana', icon: '/ai/tools/gemini.svg' },
  { name: 'Gemini 3 Pro', icon: '/ai/tools/gemini.svg' },
  { name: 'ElevenLabs', icon: '/ai/tools/elevenlabs.svg', mono: true },
  { name: 'Claude', icon: '/ai/tools/claude.svg' },
  { name: 'Remotion', icon: '/ai/tools/remotion.svg' },
  { name: 'HyperFrames' },
];
