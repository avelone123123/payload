export default function ContactsPage() {
  return (
    <main className="bg-[#111] min-h-screen text-white">
      <section className="border-b border-zinc-800 bg-[#161616]">
        <div className="container py-16">
          <p className="font-semibold text-red-500 uppercase tracking-wider text-sm">Контакты</p>
          <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl tracking-tight">Связаться с ЖКХ Информ</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-300">
            По вопросам публикаций, объявлений и обращений жителей Астаны используйте контакты ниже.
          </p>
        </div>
      </section>
      <section className="container grid gap-8 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-red-800/40 bg-gradient-to-br from-red-950/60 to-[#1e0a0a] p-8 text-white">
          <h2 className="text-2xl font-bold tracking-tight text-white">Контактная информация</h2>
          <div className="mt-6 grid gap-5 text-red-200">
            <div>
              <p className="font-semibold text-white text-sm uppercase tracking-wider">Адрес</p>
              <p className="mt-1 text-zinc-300 text-sm">010000, Республика Казахстан, г. Астана, пр. Мәңгілік Ел, 8</p>
            </div>
            <div>
              <p className="font-semibold text-white text-sm uppercase tracking-wider">Телефон</p>
              <a className="mt-1 block text-red-400 hover:text-red-300 transition-colors text-lg font-bold" href="tel:+77172123456">+7 (7172) 12-34-56</a>
            </div>
            <div>
              <p className="font-semibold text-white text-sm uppercase tracking-wider">Email</p>
              <a className="mt-1 block text-red-400 hover:text-red-300 transition-colors text-lg font-bold" href="mailto:info@zhkh-inform.kz">info@zhkh-inform.kz</a>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-zinc-800 bg-[#161616] p-8">
          <h2 className="text-2xl font-bold tracking-tight text-white">График работы</h2>
          <div className="mt-6 grid gap-4 text-zinc-400 text-sm leading-relaxed">
            <p className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500"></span>
              Понедельник — пятница: 09:00–18:00
            </p>
            <p className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-zinc-600"></span>
              Обеденный перерыв: 13:00–14:00
            </p>
            <p className="mt-4 border-t border-zinc-800 pt-4 text-zinc-500">
              Аварийные сообщения публикуются на сайте по мере поступления информации от коммунальных служб.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export function generateMetadata() {
  return {
    title: 'Контакты — ЖКХ Информ',
  }
}
