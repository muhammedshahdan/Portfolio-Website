export const skills = [
  { name: 'Python', category: 'language' },
  { name: 'Java', category: 'language' },
  { name: 'Object-oriented programming', category: 'foundations' },
  { name: 'Generative AI', category: 'artificial intelligence' },
  { name: 'Agentic AI', category: 'artificial intelligence' },
  { name: 'Prompt engineering', category: 'AI practice' },
  { name: 'Context engineering', category: 'AI practice' },
  { name: 'Linux and open source', category: 'systems' },
  { name: 'Touch typing', category: 'practice' },
] as const;

export const contactLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/muhammedshahdan',
    detail: '@muhammedshahdan',
    icon: 'github',
    external: true,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/fr0zenmeat/',
    detail: '@fr0zenmeat',
    icon: 'instagram',
    external: true,
  },
  {
    name: 'Email',
    href: 'mailto:shahdancarnant@outlook.com',
    detail: 'shahdancarnant@outlook.com',
    icon: 'email',
    external: false,
  },
] as const;
