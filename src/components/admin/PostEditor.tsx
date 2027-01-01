'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ImagePlus, Loader2, Upload } from 'lucide-react'
import RichTextEditor from '@/components/admin/RichTextEditor'
import { CATEGORIES } from '@/lib/posts'

type ExistingPost = {
  id: number
  slug: string
  title: string
  category: string
  author: string
  imageUrl: string | null
  content: string
  featured: boolean
}

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-400 focus:border-teal focus:shadow-[0_0_0_4px_rgba(15,157,140,0.10)]'

const labelClass = 'mb-1.5 block text-[13px] font-medium text-slate-700'

export default function PostEditor({ post }: { post?: ExistingPost }) {
  const router = useRouter()
  const [title, setTitle] = useState(post?.title ?? '')
  const [category, setCategory] = useState<string>(post?.category ?? CATEGORIES[0])
  const [author, setAuthor] = useState(post?.author ?? 'TAIQON Team')
  const [imageUrl, setImageUrl] = useState(post?.imageUrl ?? '')
  const [featured, setFeatured] = useState(post?.featured ?? false)
  const [content, setContent] = useState(post?.content ?? '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const featuredFileRef = useRef<HTMLInputElement>(null)

  async function uploadImage(file: File): Promise<string | null> {
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.')
      return null
    }
    const body = new FormData()
    body.append('file', file)
    const res = await fetch('/api/admin/upload', { method: 'POST', body })
    const data = await res.json().catch(() => null)
    if (res.ok && data?.url) return data.url as string
    setError(data?.error ?? 'Upload failed.')
    return null
  }

  async function onFeaturedFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setUploading(true)
    setError('')
    const url = await uploadImage(file)
    setUploading(false)
    if (url) setImageUrl(url)
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const plain = content
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .trim()
    if (!title.trim() || !plain) {
      setError('Title and content are required.')
      return
    }
    setSaving(true)
    setError('')
    const payload = { title, category, author, imageUrl, featured, content }
    const res = await fetch(post ? `/api/admin/posts/${post.id}` : '/api/admin/posts', {
      method: post ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    setSaving(false)
    if (res.ok) {
      router.push('/admin')
      router.refresh()
    } else {
      const data = await res.json().catch(() => null)
      setError(data?.error ?? 'Save failed.')
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-4xl px-4 py-10 sm:py-12">
      {/* Page header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 transition-colors hover:text-slate-900"
          >
            <ArrowLeft size={15} strokeWidth={2} />
            Back to posts
          </Link>
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-[-0.02em] text-slate-900">
            {post ? 'Edit post' : 'New post'}
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/admin"
            className="rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink disabled:opacity-60"
          >
            {saving && <Loader2 size={15} strokeWidth={2} className="animate-spin" />}
            {saving ? 'Saving…' : post ? 'Save changes' : 'Publish post'}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Post details */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-7">
          <div className="space-y-5">
            <div>
              <label htmlFor="post-title" className={labelClass}>
                Title
              </label>
              <input
                id="post-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="Post title — the URL slug is generated from this"
                className={`${inputClass} text-base font-medium`}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="post-category" className={labelClass}>
                  Category
                </label>
                <select
                  id="post-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="post-author" className={labelClass}>
                  Author
                </label>
                <input
                  id="post-author"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="post-image" className={labelClass}>
                Featured image
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => featuredFileRef.current?.click()}
                  className="inline-flex h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-[13px] font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
                >
                  {uploading ? (
                    <Loader2 size={15} strokeWidth={2} className="animate-spin" />
                  ) : (
                    <Upload size={15} strokeWidth={2} />
                  )}
                  {uploading ? 'Uploading…' : 'Upload'}
                </button>
                <input
                  id="post-image"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="…or paste an image URL"
                  className={inputClass}
                />
              </div>
              <input
                ref={featuredFileRef}
                type="file"
                accept="image/*"
                hidden
                onChange={onFeaturedFile}
              />
              {imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageUrl}
                  alt="Featured preview"
                  className="mt-3 h-36 w-full rounded-xl border border-slate-200 object-cover"
                />
              )}
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="mt-0.5 size-4 accent-teal"
              />
              <span>
                <span className="block font-medium text-slate-800">Feature this post</span>
                <span className="mt-0.5 block text-[12.5px] text-slate-500">
                  Shown as the large card at the top of the blog listing.
                </span>
              </span>
            </label>
          </div>
        </section>

        {/* Content editor */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-7">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="flex items-center gap-2 text-[13px] font-medium text-slate-700">
                <ImagePlus size={15} strokeWidth={2} className="text-teal-dark" />
                Content
              </p>
              <p className="mt-1 text-[12.5px] text-slate-500">
                Rich text with headings, lists, links and inline images.
              </p>
            </div>
          </div>

          <RichTextEditor
            initialContent={content}
            onChange={setContent}
            onUploadImage={uploadImage}
            placeholder="Write your story…"
          />

          {error && (
            <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <span className="text-xs text-slate-400">
              {post ? `Slug (fixed): /blog/${post.slug}` : 'Slug is generated from the title on publish.'}
            </span>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink disabled:opacity-60"
            >
              {saving && <Loader2 size={15} strokeWidth={2} className="animate-spin" />}
              {saving ? 'Saving…' : post ? 'Save changes' : 'Publish post'}
            </button>
          </div>
        </section>
      </div>
    </form>
  )
}
