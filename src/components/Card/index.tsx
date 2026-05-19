'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React, { Fragment } from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'

export type CardPostData = Pick<Post, 'slug' | 'categories' | 'meta' | 'title' | 'heroImage'>

export const Card: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: CardPostData
  relationTo?: 'posts'
  showCategories?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc, relationTo, showCategories, title: titleFromProps } = props

  const { slug, categories, meta, title } = doc || {}
  const { description, image: metaImage } = meta || {}

  const hasCategories = categories && Array.isArray(categories) && categories.length > 0
  const titleToUse = titleFromProps || title
  const sanitizedDescription = description?.replace(/\s/g, ' ')
  const href = `/${relationTo}/${slug}`

  return (
    <article
      className={cn(
        'border-b border-[#333] overflow-hidden bg-transparent group flex flex-col md:flex-row gap-4 hover:cursor-pointer pb-4',
        className,
      )}
      ref={card.ref}
    >
      <div className="relative w-full md:w-[240px] aspect-[4/3] flex-shrink-0 bg-[#222] overflow-hidden rounded">
        {(() => {
          const mediaResource = (typeof doc?.heroImage === 'object' && doc.heroImage) || (typeof metaImage === 'object' && metaImage)
          return mediaResource ? (
            <Media resource={mediaResource} fill imgClassName="object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-[#555] text-sm">Нет фото</div>
          )
        })()}
      </div>
      <div className="flex flex-col pt-1">
        {showCategories && hasCategories && (
          <div className="uppercase text-[10px] font-bold text-blue-500 mb-2">
            {categories?.map((category, index) => {
              if (typeof category === 'object') {
                const { title: titleFromCategory } = category
                const categoryTitle = titleFromCategory || 'Untitled category'
                const isLast = index === categories.length - 1
                return (
                  <Fragment key={index}>
                    {categoryTitle}
                    {!isLast && <Fragment>, &nbsp;</Fragment>}
                  </Fragment>
                )
              }
              return null
            })}
          </div>
        )}
        {titleToUse && (
          <h3 className="text-lg font-bold leading-tight group-hover:text-blue-400 transition-colors text-white">
            <Link href={href} ref={link.ref}>
              {titleToUse}
            </Link>
          </h3>
        )}
        {description && <div className="mt-3 text-sm text-[#aaa] line-clamp-2">{sanitizedDescription}</div>}
      </div>
    </article>
  )
}
