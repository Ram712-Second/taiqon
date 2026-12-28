import { notFound, redirect } from 'next/navigation'
import { isAuthenticated } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import PostEditor from '@/components/admin/PostEditor'

export const dynamic = 'force-dynamic'

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthenticated())) redirect('/admin/login')

  const id = Number.parseInt((await params).id, 10)
  if (!Number.isInteger(id)) notFound()

  const post = await prisma.post.findUnique({ where: { id } })
  if (!post) notFound()

  return (
    <PostEditor
      post={{
        id: post.id,
        slug: post.slug,
        title: post.title,
        category: post.category,
        author: post.author,
        imageUrl: post.imageUrl,
        content: post.content,
        featured: post.featured,
      }}
    />
  )
}
