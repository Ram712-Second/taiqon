import { NextResponse } from 'next/server'
import { put } from '@vercel/blob'
import { isAuthenticated } from '@/lib/auth'

const EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/avif': '.avif',
}
const MAX_BYTES = 5 * 1024 * 1024

export async function POST(req: Request) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: 'Uploads not configured yet: BLOB_READ_WRITE_TOKEN is missing (Vercel → Storage → Blob). Until then, paste an image URL instead.' },
      { status: 503 },
    )
  }

  const form = await req.formData().catch(() => null)
  const file = form?.get('file')
  if (!(file instanceof File)) return NextResponse.json({ error: 'No file provided.' }, { status: 400 })

  const ext = EXT[file.type]
  if (!ext) return NextResponse.json({ error: 'Unsupported image type (use JPEG, PNG, WebP, GIF or AVIF).' }, { status: 415 })
  if (file.size > MAX_BYTES) return NextResponse.json({ error: 'Image exceeds the 5MB limit.' }, { status: 413 })

  const blob = await put(`blog/${crypto.randomUUID()}${ext}`, file, {
    access: 'public',
    contentType: file.type,
  })
  return NextResponse.json({ url: blob.url }, { status: 201 })
}
