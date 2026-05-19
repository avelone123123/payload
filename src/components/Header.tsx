import Link from 'next/link'
import React from 'react'

const navItems = [
  { href: '/', label: 'Главная' },
  { href: '/news', label: 'Новости' },
  { href: '/about', label: 'О проекте' },
  { href: '/contacts', label: 'Контакты' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#333] bg-[#111] backdrop-blur text-white">
      <div className="container flex min-h-20 flex-col justify-center gap-4 py-4 md:flex-row md:items-center md:justify-between">
        <Link className="flex items-center gap-3" href="/">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <svg aria-hidden="true" className="h-8 w-8 text-white" fill="none" viewBox="0 0 48 48">
              <path d="M8 23.5 24 10l16 13.5V40a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V23.5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="3" />
              <path d="M18 42V28h12v14" stroke="currentColor" strokeLinejoin="round" strokeWidth="3" />
              <path d="M35.5 15.5c4.5 5 6.5 8.5 6.5 11.5a6.5 6.5 0 0 1-13 0c0-3 2-6.5 6.5-11.5Z" fill="white" stroke="currentColor" strokeLinejoin="round" strokeWidth="3" />
            </svg>
          </span>
          <span>
            <span className="block text-xl font-bold leading-tight text-white">ЖКХ Информ</span>
            <span className="block text-xs font-medium uppercase tracking-[0.2em] text-[#888]">Астана, Казахстан</span>
          </span>
        </Link>
        <nav className="flex flex-wrap gap-2 md:justify-end">
          {navItems.map((item) => (
            <Link
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
