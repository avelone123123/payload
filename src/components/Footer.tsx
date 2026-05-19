import Link from 'next/link'
import React from 'react'

export function Footer() {
  return (
    <footer className="mt-auto bg-[#111] text-white">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Link className="mb-4 flex items-center gap-3" href="/">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
              <svg aria-hidden="true" className="h-7 w-7 text-[#111]" fill="none" viewBox="0 0 48 48">
                <path d="M8 23.5 24 10l16 13.5V40a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V23.5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="3" />
                <path d="M18 42V28h12v14" stroke="currentColor" strokeLinejoin="round" strokeWidth="3" />
                <path d="M35.5 15.5c4.5 5 6.5 8.5 6.5 11.5a6.5 6.5 0 0 1-13 0c0-3 2-6.5 6.5-11.5Z" fill="white" stroke="currentColor" strokeLinejoin="round" strokeWidth="3" />
              </svg>
            </span>
            <span className="text-xl font-bold">ЖКХ Информ</span>
          </Link>
          <p className="max-w-md text-sm leading-6 text-blue-100">
            Информационный портал о жилищно-коммунальном хозяйстве Казахстана: новости, тарифы, объявления и оперативные сообщения по Астане.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-semibold">Разделы</h3>
          <nav className="grid gap-2 text-sm text-blue-100">
            <Link href="/news">Новости</Link>
            <Link href="/news?category=obyavleniya">Объявления</Link>
            <Link href="/news?category=tarify">Тарифы</Link>
            <Link href="/news?category=avarii">Аварии</Link>
          </nav>
        </div>
        <div>
          <h3 className="mb-4 font-semibold">Контакты</h3>
          <div className="grid gap-2 text-sm text-blue-100">
            <span>010000, г. Астана, пр. Мәңгілік Ел, 8</span>
            <a href="tel:+77172123456">+7 (7172) 12-34-56</a>
            <a href="mailto:info@zhkh-inform.kz">info@zhkh-inform.kz</a>
          </div>
        </div>
      </div>
      <div className="border-t border-[#333]">
        <div className="container flex flex-col gap-3 py-5 text-xs text-blue-100 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} ЖКХ Информ. Все права защищены.</span>
          <Link href="/admin">Вход в админ-панель Payload</Link>
        </div>
      </div>
    </footer>
  )
}
