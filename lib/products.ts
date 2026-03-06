export interface Video {
  id: string
  title: string
  description: string
  priceInCents: number
  duration: string
  thumbnail: string
  category: string
}

// Video product catalog - server-side source of truth for pricing
export const VIDEOS: Video[] = [
  {
    id: 'masterclass-design',
    title: 'Design Systems Masterclass',
    description: 'Learn how to build scalable design systems from scratch. Covers tokens, components, documentation, and team workflows.',
    priceInCents: 4900,
    duration: '2h 45m',
    thumbnail: '/thumbnails/design-systems.jpg',
    category: 'Design',
  },
  {
    id: 'motion-fundamentals',
    title: 'Motion Design Fundamentals',
    description: 'Master the principles of motion design. From easing curves to complex animations that delight users.',
    priceInCents: 3900,
    duration: '1h 52m',
    thumbnail: '/thumbnails/motion-design.jpg',
    category: 'Animation',
  },
  {
    id: 'typography-deep-dive',
    title: 'Typography Deep Dive',
    description: 'Everything you need to know about typography. Type selection, pairing, hierarchy, and responsive type systems.',
    priceInCents: 2900,
    duration: '1h 20m',
    thumbnail: '/thumbnails/typography.jpg',
    category: 'Design',
  },
  {
    id: 'prototyping-workshop',
    title: 'Advanced Prototyping',
    description: 'Create high-fidelity interactive prototypes. Variables, conditions, and complex micro-interactions.',
    priceInCents: 5900,
    duration: '3h 15m',
    thumbnail: '/thumbnails/prototyping.jpg',
    category: 'Prototyping',
  },
]
