'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type AdminPost = {
  id: number
  slug: string
  title: string
  category: string
  author: string
  featured: boolean
  createdAt: string
}

export default function AdminPosts({ posts }: { posts: AdminPost[] }) {
  const router = useRouter()
  const [deleting, setDeleting] = useState<number | null>(null)

  async function onDelete(id: number, title: string) {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return
    setDeleting(id)
    const res = await fetch(`/api/admin/posts/${id}`, { method: 'DELETE' })
    setDeleting(null)
    if (res.ok) router.refresh()
    else window.alert('Delete failed.')
  }

  async function onLogout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.replace('/admin/login')
    router.refresh()
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-teal-dark">Blog Admin</h1>
          <p className="mt-1 text-sm text-slate-500">{posts.length} post{posts.length === 1 ? '' : 's'} in the database</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/new"
            className="rounded-xl bg-teal px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-dark"
          >
            + New Post
          </Link>
          <button onClick={onLogout} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-200">
            Log out
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Author</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map(p => (
              <tr key={p.id} className="border-b border-slate-100 last:border-0">
                <td className="px-5 py-4">
                  <Link href={`/blog/${p.slug}`} target="_blank" className="font-semibold text-teal-dark hover:text-primary hover:underline">
                    {p.title}
                  </Link>
                  {p.featured && <span className="ml-2 rounded-full bg-teal/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-teal">Featured</span>}
                  <div className="mt-0.5 text-xs text-slate-400">/blog/{p.slug}</div>
                </td>
                <td className="px-5 py-4 text-slate-600">{p.category}</td>
                <td className="px-5 py-4 text-slate-600">{p.author}</td>
                <td className="px-5 py-4 text-slate-600">
                  {new Date(p.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Link href={`/admin/edit/${p.id}`} className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100">
                      Edit
                    </Link>
                    <button
                      onClick={() => onDelete(p.id, p.title)}
                      disabled={deleting === p.id}
                      className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                    >
                      {deleting === p.id ? 'Deleting…' : 'Delete'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-slate-400">No posts yet — create your first one.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
