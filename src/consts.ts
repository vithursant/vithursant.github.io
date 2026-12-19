// Site-wide settings. Page content lives in src/data/*.yaml and src/content/writing/*.md.

export const SITE = {
  name: 'Vithursan Thangarasa',
  // Shown in the home page heading and browser title. `name` stays the formal
  // name used on papers, which is what gets emphasized in author lists.
  displayName: 'Vithursan “Vithu” Thangarasa',
  role: 'Co-founder and Chief AI Architect, Exstill',
  title: 'Vithursan Thangarasa',
  tagline: 'AI researcher and co-founder of Exstill',
  description:
    'Vithursan Thangarasa is co-founder and chief AI architect of Exstill. He works on efficient AI inference: speculative decoding, model compression and ML–hardware co-design.',
  url: 'https://vithursant.com',
  email: 'vithursan.thangarasa@gmail.com',
  location: 'San Francisco Bay Area',
  // Put your CV at public/cv.pdf and set this to '/cv.pdf' to show a download link.
  cvPdf: '',
  // Default social-card image (1200×630 works best).
  ogImage: '/images/thesix.jpg',
};

export const NAV = [
  { label: 'Research', href: '/research/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Code', href: '/code/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'Press', href: '/press/' },
];

export const SOCIAL = [
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=UUKxm4gAAAAJ' },
  { label: 'GitHub', href: 'https://github.com/vithursant' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vithursant' },
  { label: 'X', href: 'https://x.com/vithursant19' },
  { label: 'Email', href: `mailto:${SITE.email}` },
];

// Research topics used to tag publications (src/data/publications.yaml).
export const TOPICS: Record<string, string> = {
  'efficient-inference': 'Efficient inference',
  'speculative-decoding': 'Speculative decoding',
  compression: 'Compression and sparsity',
  'efficient-training': 'Efficient training',
  multimodal: 'Multimodal models',
  'co-design': 'ML–hardware co-design',
  'continual-learning': 'Continual learning',
  vision: 'Computer vision',
  evaluation: 'AI safety evaluation',
};

export const PUB_TYPES: Record<string, string> = {
  conference: 'Conference',
  workshop: 'Workshop',
  preprint: 'Preprint',
  report: 'Technical report',
  thesis: 'Thesis',
};

// Labels for the keys under `links:` in publications.yaml.
export const LINK_LABELS: Record<string, string> = {
  paper: 'Paper',
  arxiv: 'arXiv',
  code: 'Code',
  docs: 'Documentation',
  project: 'Project page',
  poster: 'Poster',
  slides: 'Slides',
  video: 'Video',
  workshop: 'Workshop intro (video)',
  post: 'Blog post',
};
