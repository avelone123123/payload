import type { Category, Post } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import Link from 'next/link'

type PayloadList<T> = {
  docs: T[]
}

type Args = {
  searchParams: Promise<{
    category?: string
  }>
}

const apiURL = getServerSideURL()

export const dynamic = 'force-dynamic'

async function fetchCollection<T>(path: string): Promise<T[]> {
  const response = await fetch(`${apiURL}${path}`, {
    next: { revalidate: 300 },
  })

  if (!response.ok) return []

  const data = (await response.json()) as PayloadList<T>

  return data.docs || []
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

export default async function NewsPage({ searchParams }: Args) {
  const { category } = await searchParams
  const [posts, categories] = await Promise.all([
    fetchCollection<Post>('/api/posts?depth=1&limit=30&sort=-publishedAt&where[_status][equals]=published'),
    fetchCollection<Category>('/api/categories?limit=20'),
  ])

  const activeCategory = categories.find((item) => item.slug === category)
  const filteredPosts = activeCategory
    ? posts.filter((post) =>
        post.categories?.some((postCategory) => typeof postCategory === 'object' && postCategory.slug === activeCategory.slug),
      )
    : posts

  return (
    <main className="bg-[#111] min-h-screen text-white">
      <section className="border-b border-zinc-800 bg-[#161616]">
        <div className="container py-16">
          <p className="font-semibold text-red-500 uppercase tracking-wider text-sm">ЖКХ Информ</p>
          <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl tracking-tight">Новости и объявления</h1>
          <p className="mt-4 max-w-2xl text-zinc-400 text-lg leading-relaxed">
            Актуальная информация по коммунальным услугам, тарифам и аварийным работам в Астане и Казахстане.
          </p>
        </div>
      </section>
      <section className="container py-12">
        <div className="mb-10 flex flex-wrap gap-3">
          <Link className={`rounded-full px-5 py-2 font-semibold text-sm transition-all duration-200 border ${!activeCategory ? 'bg-red-600 text-white border-red-600' : 'bg-[#1a1a1a] text-zinc-300 border-zinc-800 hover:bg-zinc-800 hover:text-white'}`} href="/news">
            Все
          </Link>
          {categories.map((item) => (
            <Link
              className={`rounded-full px-5 py-2 font-semibold text-sm transition-all duration-200 border ${item.slug === activeCategory?.slug ? 'bg-red-600 text-white border-red-600' : 'bg-[#1a1a1a] text-zinc-300 border-zinc-800 hover:bg-zinc-800 hover:text-white'}`}
              href={`/news?category=${item.slug}`}
              key={item.id}
            >
              {item.title}
            </Link>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <article className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#161616] p-6 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:border-zinc-700 hover:shadow-lg" key={post.id}>
              <div>
                <div className="mb-4 flex flex-wrap gap-2">
                  {post.categories?.map((postCategory) => (
                    <span className="rounded-full bg-red-950/40 border border-red-900/40 px-3 py-1 text-xs font-semibold text-red-400" key={typeof postCategory === 'object' ? postCategory.id : postCategory}>
                      {getCategoryTitle(postCategory)}
                    </span>
                  ))}
                </div>
                <time className="text-sm text-zinc-500">{formatDate(post.publishedAt || post.createdAt)}</time>
                <h2 className="mt-3 text-xl font-bold text-white transition-colors duration-200 group-hover:text-red-500">{post.title}</h2>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-400">{post.meta?.description}</p>
              </div>
              <Link className="mt-6 inline-flex items-center gap-1 font-semibold text-red-500 hover:text-red-400 transition-colors duration-200 text-sm" href={`/news/${post.slug}`}>
                Подробнее →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export function generateMetadata() {
  return {
    title: 'Новости — ЖКХ Информ',
  }
}
