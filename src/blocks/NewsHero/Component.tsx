import type { Post, NewsHeroBlock as NewsHeroBlockProps } from '@/payload-types'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import Link from 'next/link'
import { Media } from '@/components/Media'

export const NewsHeroBlock: React.FC<
  NewsHeroBlockProps & {
    id?: string
  }
> = async (props) => {
  const { id, featuredPost, sidePosts } = props

  const payload = await getPayload({ config: configPromise })

  const latestPostsRes = await payload.find({
    collection: 'posts',
    depth: 2,
    limit: 6,
    sort: '-publishedAt',
  })

  const latestPosts = latestPostsRes.docs

  const mainPost = typeof featuredPost === 'object' ? featuredPost : null
  const smallPosts = sidePosts?.map((p) => (typeof p === 'object' ? p : null)).filter(Boolean) as Post[]

  const formatDate = (date?: string | null) => {
    if (!date) return ''
    const d = new Date(date)
    return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="bg-[#1a1a1a] text-white py-8" id={`block-${id}`}>
      <div className="container grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8">
        
        <aside className="bg-[#2a2a2a] rounded-lg p-4 h-fit">
          <div className="flex items-center justify-between mb-4 border-b border-[#444] pb-2">
            <h3 className="text-sm font-bold uppercase tracking-wider">Последнее</h3>
            <span className="flex space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white opacity-50"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-white opacity-50"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-white opacity-50"></span>
            </span>
          </div>
          <div className="flex flex-col space-y-4">
            {latestPosts.map((post) => (
              <div key={post.id} className="group cursor-pointer border-b border-[#333] pb-3 last:border-0 last:pb-0">
                <div className="text-xs text-[#888] mb-1 font-mono">{formatDate(post.publishedAt || post.createdAt)}</div>
                <Link href={`/posts/${post.slug}`} className="text-sm font-medium leading-snug group-hover:text-blue-400 transition-colors">
                  {post.title}
                </Link>
              </div>
            ))}
          </div>
        </aside>

        <div>
          <div className="flex items-center mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider border-l-4 border-blue-500 pl-2">Выбор редакции</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-6">
            {mainPost && (
              <div className="relative group cursor-pointer flex flex-col">
                <Link href={`/posts/${mainPost.slug}`} className="flex flex-col h-full">
                  <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black/20 mb-4">
                    {(() => {
                      const mediaResource = (typeof mainPost.heroImage === 'object' && mainPost.heroImage) || (typeof mainPost.meta?.image === 'object' && mainPost.meta?.image)
                      return mediaResource ? (
                        <Media resource={mediaResource} fill imgClassName="object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-[#555]">Нет фото</div>
                      )
                    })()}
                  </div>
                  <div className="text-xs text-blue-400 font-bold uppercase mb-2">Главная новость</div>
                  <h3 className="text-2xl font-bold leading-tight group-hover:text-blue-400 transition-colors">
                    {mainPost.title}
                  </h3>
                  {mainPost.meta?.description && (
                    <p className="mt-3 text-sm text-[#aaa] line-clamp-3">
                      {mainPost.meta.description}
                    </p>
                  )}
                </Link>
              </div>
            )}

            {smallPosts && smallPosts.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
                {smallPosts.map((post) => (
                  <div key={post.id} className="flex flex-col group cursor-pointer border-b border-[#333] pb-4 last:border-0 last:pb-0">
                    <Link href={`/posts/${post.slug}`}>
                      {(() => {
                        const mediaResource = (typeof post.heroImage === 'object' && post.heroImage) || (typeof post.meta?.image === 'object' && post.meta?.image)
                        return mediaResource ? (
                          <div className="relative w-full h-32 rounded bg-black/20 overflow-hidden mb-2 hidden md:block">
                            <Media resource={mediaResource} fill imgClassName="object-cover transition-transform duration-500 group-hover:scale-105" />
                          </div>
                        ) : null
                      })()}
                      <div className="text-[10px] text-blue-400 font-bold uppercase mb-1">
                        {post.categories && post.categories[0] && typeof post.categories[0] === 'object' ? post.categories[0].title : 'Новость'}
                      </div>
                      <h4 className="text-sm font-bold leading-snug group-hover:text-blue-400 transition-colors">
                        {post.title}
                      </h4>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
