export function slugify(title: string): string {
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
  return slug || 'post'
}

/** Appends -2, -3, … until the slug is free. */
export async function uniqueSlug(base: string, exists: (s: string) => Promise<boolean>): Promise<string> {
  let slug = base
  let n = 2
  while (await exists(slug)) slug = `${base}-${n++}`
  return slug
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

export function deriveExcerpt(html: string): string {
  const text = stripHtml(html)
  if (text.length <= 155) return text
  return text.slice(0, 152).replace(/\s+\S*$/, '') + '…'
}

export function deriveReadTime(html: string): string {
  const words = stripHtml(html).split(' ').filter(Boolean).length
  return `${Math.max(1, Math.ceil(words / 200))} min read`
}

export const CATEGORIES = ['AI & Technology', 'Development', 'Training'] as const
