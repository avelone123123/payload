import { formatDateTime } from 'src/utilities/formatDateTime'
import React from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'
import { formatAuthors } from '@/utilities/formatAuthors'

export const PostHero: React.FC<{
  post: Post
}> = ({ post }) => {
  const { categories, heroImage, populatedAuthors, publishedAt, title } = post

  const hasAuthors =
    populatedAuthors && populatedAuthors.length > 0 && formatAuthors(populatedAuthors) !== ''

  return (
    <div className="container relative pb-8">
      <div className="max-w-[48rem] mx-auto pt-4">
        <div className="uppercase text-sm mb-4 text-blue-500 font-bold">
          {categories?.map((category, index) => {
            if (typeof category === 'object' && category !== null) {
              const { title: categoryTitle } = category
              const titleToUse = categoryTitle || 'Untitled category'
              const isLast = index === categories.length - 1
              return (
                <React.Fragment key={index}>
                  {titleToUse}
                  {!isLast && <React.Fragment>, &nbsp;</React.Fragment>}
                </React.Fragment>
              )
            }
            return null
          })}
        </div>

        <h1 className="mb-6 text-3xl md:text-5xl font-bold leading-tight text-white">{title}</h1>

        <div className="flex items-center gap-4 text-sm text-[#888] mb-8 font-mono border-y border-[#333] py-3">
          {publishedAt && (
            <time dateTime={publishedAt}>{formatDateTime(publishedAt)}</time>
          )}
          {hasAuthors && (
            <>
              <span>•</span>
              <span>{formatAuthors(populatedAuthors)}</span>
            </>
          )}
        </div>
      </div>

      <div className="max-w-[56rem] mx-auto select-none rounded-xl overflow-hidden bg-[#222]">
        {heroImage && typeof heroImage !== 'number' && typeof heroImage !== 'string' ? (
          <Media imgClassName="w-full h-auto max-h-[60vh] object-cover" resource={heroImage} />
        ) : (
          <div className="w-full aspect-video flex items-center justify-center text-[#555]">
            Нет фото
          </div>
        )}
      </div>
    </div>
  )
}
