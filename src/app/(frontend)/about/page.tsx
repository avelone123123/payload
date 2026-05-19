export default function AboutPage() {
  return (
    <main className="bg-[#111] min-h-screen text-white">
      <section className="border-b border-zinc-800 bg-[#161616]">
        <div className="container py-16">
          <p className="font-semibold text-red-500 uppercase tracking-wider text-sm">О проекте</p>
          <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl tracking-tight">ЖКХ Информ</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-300">
            «ЖКХ Информ» — информационный портал для жителей Казахстана о жилищно-коммунальном хозяйстве, городских сервисах и коммунальной инфраструктуре Астаны.
          </p>
        </div>
      </section>
      <section className="container grid gap-8 py-16 md:grid-cols-3">
        {[
          ['Прозрачность', 'Публикуем новости, тарифные изменения и объявления коммунальных служб.'],
          ['Оперативность', 'Сообщаем об авариях, ремонтах и плановых отключениях в понятном формате.'],
          ['Доступность', 'Сайт адаптирован для мобильных устройств и удобен для жителей города.'],
        ].map(([title, text]) => (
          <div className="rounded-2xl border border-zinc-800 bg-[#161616] p-6 transition-all duration-300 hover:scale-[1.02] hover:border-zinc-700" key={title}>
            <h2 className="text-xl font-bold text-red-500">{title}</h2>
            <p className="mt-3 leading-relaxed text-zinc-400 text-sm">{text}</p>
          </div>
        ))}
      </section>
    </main>
  )
}

export function generateMetadata() {
  return {
    title: 'О проекте — ЖКХ Информ',
  }
}
