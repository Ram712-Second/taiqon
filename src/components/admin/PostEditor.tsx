'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import TiptapImage from '@tiptap/extension-image'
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

function ToolbarButton({ label, active, onClick, title }: { label: string; active?: boolean; onClick: () => void; title: string }) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`min-w-9 rounded-lg px-2.5 py-1.5 text-sm font-semibold transition ${
        active ? 'bg-teal text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
      }`}
    >
      {label}
    </button>
  )
}

export default function PostEditor({ post }: { post?: ExistingPost }) {
  const router = useRouter()
  const [title, setTitle] = useState(post?.title ?? '')
  const [category, setCategory] = useState<string>(post?.category ?? CATEGORIES[0])
  const [author, setAuthor] = useState(post?.author ?? 'TAIQON Team')
  const [imageUrl, setImageUrl] = useState(post?.imageUrl ?? '')
  const [featured, setFeatured] = useState(post?.featured ?? false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState<'featured' | 'inline' | null>(null)
  const featuredFileRef = useRef<HTMLInputElement>(null)
  const inlineFileRef = useRef<HTMLInputElement>(null)

  const editor = useEditor({
    extensions: [StarterKit, TiptapImage],
    content: post?.content ?? '<p></p>',
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none min-h-72 focus:outline-none px-4 py-3',
      },
    },
  })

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
    setUploading('featured')
    setError('')
    const url = await uploadImage(file)
    setUploading(null)
    if (url) setImageUrl(url)
  }

  async function onInlineFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setUploading('inline')
    setError('')
    const url = await uploadImage(file)
    setUploading(null)
    if (url) editor?.chain().focus().setImage({ src: url }).run()
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const content = editor?.getHTML() ?? ''
    if (!title.trim() || !content.replace(/<[^>]+>/g, '').trim()) {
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
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-heading text-3xl font-bold text-teal-dark">{post ? 'Edit Post' : 'New Post'}</h1>
        <Link href="/admin" className="text-sm font-semibold text-slate-500 hover:text-slate-800">← Back to posts</Link>
      </div>

      <div className="space-y-5 rounded-2xl bg-white p-6 shadow-sm">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">Title</label>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            placeholder="Post title — the URL slug is generated from this"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:border-teal focus:outline-none"
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">Author</label>
            <input
              value={author}
              onChange={e => setAuthor(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">Featured image</label>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={uploading === 'featured'}
                onClick={() => featuredFileRef.current?.click()}
                className="shrink-0 rounded-xl border border-slate-300 px-3 py-3 text-xs font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
              >
                {uploading === 'featured' ? 'Uploading…' : '⬆ Upload'}
              </button>
              <input
                value={imageUrl}
                onChange={e => setImageUrl(e.target.value)}
                placeholder="…or paste an image URL"
                className="w-full rounded-xl border border-slate-300 px-3 py-3 text-xs focus:border-teal focus:outline-none"
              />
            </div>
            <input ref={featuredFileRef} type="file" accept="image/*" hidden onChange={onFeaturedFile} />
            {imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={imageUrl} alt="Featured preview" className="mt-2 h-24 w-full rounded-lg object-cover" />
            )}
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
          <input type="checkbox" checked={featured} onChange={e => setFeatured(e.target.checked)} className="size-4 accent-teal" />
          Featured (shown as the large card on the blog listing)
        </label>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">Content</label>
          <div className="mb-1.5 flex flex-wrap gap-1.5">
            <ToolbarButton title="Heading 2" label="H2" active={editor?.isActive('heading', { level: 2 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} />
            <ToolbarButton title="Heading 3" label="H3" active={editor?.isActive('heading', { level: 3 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()} />
            <ToolbarButton title="Bold" label="B" active={editor?.isActive('bold')} onClick={() => editor?.chain().focus().toggleBold().run()} />
            <ToolbarButton title="Italic" label="I" active={editor?.isActive('italic')} onClick={() => editor?.chain().focus().toggleItalic().run()} />
            <ToolbarButton title="Bullet list" label="• List" active={editor?.isActive('bulletList')} onClick={() => editor?.chain().focus().toggleBulletList().run()} />
            <ToolbarButton title="Numbered list" label="1. List" active={editor?.isActive('orderedList')} onClick={() => editor?.chain().focus().toggleOrderedList().run()} />
            <ToolbarButton title="Insert image (uploads to Vercel Blob)" label="🖼 Image" onClick={() => inlineFileRef.current?.click()} />
            <ToolbarButton title="Undo" label="↺" onClick={() => editor?.chain().focus().undo().run()} />
            <ToolbarButton title="Redo" label="↻" onClick={() => editor?.chain().focus().redo().run()} />
          </div>
          <input ref={inlineFileRef} type="file" accept="image/*" hidden onChange={onInlineFile} />
          <div className="rounded-xl border border-slate-300 focus-within:border-teal focus-within:ring-2 focus-within:ring-teal/30">
            <EditorContent editor={editor} />
          </div>
          {uploading === 'inline' && <p className="mt-1.5 text-xs font-medium text-slate-500">Uploading image…</p>}
        </div>

        {error && <p className="text-sm font-medium text-red-600">{error}</p>}

        <div className="flex items-center gap-3 border-t border-slate-100 pt-5">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-teal px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-dark disabled:opacity-60"
          >
            {saving ? 'Saving…' : post ? 'Save Changes' : 'Publish Post'}
          </button>
          {post && <span className="text-xs text-slate-400">Slug (fixed): /blog/{post.slug}</span>}
        </div>
      </div>
    </form>
  )
}
