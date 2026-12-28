export type CategoryArt = {
  gradientClass: string
  from: string
  to: string
  icon: string
  accent: string
}

// Visual identity per blog category — used for placeholder card art until a
// post has a real featured image, and for category accents on the detail page.
const CATEGORY_ART: Record<string, CategoryArt> = {
  'AI & Technology': {
    gradientClass: 'from-[#1e40af] to-[#7c3aed]',
    from: '#1e40af',
    to: '#7c3aed',
    icon: '🤖',
    accent: '#6d28d9',
  },
  Development: {
    gradientClass: 'from-[#0f766e] to-[#16a34a]',
    from: '#0f766e',
    to: '#16a34a',
    icon: '💻',
    accent: '#0f766e',
  },
  Training: {
    gradientClass: 'from-[#c2410c] to-[#f59e0b]',
    from: '#c2410c',
    to: '#f59e0b',
    icon: '🎓',
    accent: '#c2410c',
  },
}

const DEFAULT_ART: CategoryArt = {
  gradientClass: 'from-[#1a6f8a] to-[#2c8cac]',
  from: '#1a6f8a',
  to: '#2c8cac',
  icon: '📝',
  accent: '#1a6f8a',
}

export function getCategoryArt(category: string): CategoryArt {
  return CATEGORY_ART[category] ?? DEFAULT_ART
}
