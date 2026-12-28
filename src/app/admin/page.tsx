import { redirect } from 'next/navigation'
import { isAuthenticated } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import AdminPosts from '@/components/admin/AdminPosts'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
  if (!(await isAuthenticated())) redirect('/admin/login')

  const posts = await prisma.post.findMany({ orderBy: [{ featured: 'desc' }, { id: 'asc' }] })
  return (
    <AdminPosts
      posts={posts.map(p => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        category: p.category,
        author: p.author,
        featured: p.featured,
        createdAt: p.createdAt.toISOString(),
      }))}
    />
  )
}
