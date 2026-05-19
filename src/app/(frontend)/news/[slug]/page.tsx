import RichText from '@/components/RichText'
import type { Category, Post } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

type PayloadList<T> = {
  docs: T[]
}

type Args = {
  params: Promise<{
    slug: string
  }>
}

const apiURL = getServerSideURL()

export const dynamic = 'force-dynamic'

async function fetchPost(slug: string): Promise<Post | null> {
  const response = await fetch(
    `${apiURL}/api/posts?depth=2&limit=1&where[slug][equals]=${encodeURIComponent(slug)}&where[_status][equals]=published`,
    { next: { revalidate: 300 } },
  )

  if (!response.ok) return null

  const data = (await response.json()) as PayloadList<Post>

  return data.docs?.[0] || null
}

function getCategoryTitle(category: number | Category): string {
  return typeof category === 'object' ? category.title : ''
}

function formatDate(date?: string | null) {
  return date
    ? new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(
        new Date(date),
      )
    : 'Сегодня'
}

export default async function NewsPostPage({ params }: Args) {
  const { slug } = await params
  const post = await fetchPost(decodeURIComponent(slug))

  if (!post) notFound()

  return (
    <main className="bg-[#111] min-h-screen text-white">
      <article className="container py-16">
        <Link className="mb-8 inline-flex items-center gap-1 font-semibold text-red-500 hover:text-red-400 transition-colors duration-200" href="/news">
          ← Все новости
        </Link>
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex flex-wrap gap-2">
            {post.categories?.map((category) => (
              <span className="rounded-full bg-red-950/40 border border-red-900/40 px-3 py-1 text-sm font-semibold text-red-400" key={typeof category === 'object' ? category.id : category}>
                {getCategoryTitle(category)}
              </span>
            ))}
          </div>
          <time className="text-sm text-zinc-500">{formatDate(post.publishedAt || post.createdAt)}</time>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white md:text-5xl tracking-tight">{post.title}</h1>
          {post.meta?.description && <p className="mt-6 text-xl leading-8 text-zinc-300">{post.meta.description}</p>}
          <div className="mt-10 rounded-3xl border border-zinc-800 bg-[#161616] p-6">
            <p className="font-semibold text-red-500 uppercase tracking-wider text-sm">Астана, Казахстан</p>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Материал подготовлен для жителей столицы и содержит сведения, редактируемые через Payload CMS.
            </p>
          </div>
          <div className="mt-10 max-w-none prose prose-invert">
            <RichText data={post.content} enableGutter={false} />
          </div>
        </div>
      </article>
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const post = await fetchPost(decodeURIComponent(slug))

  return {
    title: post ? `${post.title} — ЖКХ Информ` : 'Новость — ЖКХ Информ',
    description: post?.meta?.description || undefined,
  }
}
