import configPromise from '@payload-config'
import { config as loadEnv } from 'dotenv'
import { getPayload, type Payload } from 'payload'

loadEnv()

type RichText = {
  root: {
    type: string
    children: Array<{
      type: string
      version: number
      [key: string]: unknown
    }>
    direction: 'ltr' | 'rtl' | null
    format: ''
    indent: number
    version: number
  }
}

const categories = [
  { title: 'Новости', slug: 'novosti' },
  { title: 'Объявления', slug: 'obyavleniya' },
  { title: 'Тарифы', slug: 'tarify' },
  { title: 'Аварии', slug: 'avarii' },
]

const posts = [
  {
    title: 'В Астане обновляют график вывоза твердых бытовых отходов',
    slug: 'astana-grafik-vyvoza-othodov',
    category: 'novosti',
    description: 'Коммунальные службы столицы уточнили графики обслуживания жилых массивов и дворовых территорий.',
    body: [
      'В Астане продолжается обновление графика вывоза твердых бытовых отходов с учетом обращений жителей и сезонной нагрузки.',
      'Акимат напоминает, что актуальная информация по районам города публикуется в официальных каналах и доступна для редактирования через Payload CMS.',
    ],
  },
  {
    title: 'Плановая промывка водопроводных сетей пройдет в районе Есиль',
    slug: 'promyvka-vodoprovodnyh-setey-esil',
    category: 'obyavleniya',
    description: 'Жителей района Есиль предупреждают о возможном кратковременном снижении давления воды.',
    body: [
      'Плановые работы направлены на повышение качества водоснабжения и профилактику аварийных ситуаций.',
      'Жителям рекомендуется заранее подготовить необходимый запас воды на период технологических работ.',
    ],
  },
  {
    title: 'Опубликованы разъяснения по начислению коммунальных платежей',
    slug: 'razyasneniya-po-kommunalnym-platezham',
    category: 'tarify',
    description: 'Специалисты подготовили ответы на частые вопросы по начислениям за отопление, воду и содержание дома.',
    body: [
      'Начисления формируются на основании утвержденных тарифов, показаний приборов учета и площади жилого помещения.',
      'При обнаружении расхождений жители могут обратиться в обслуживающую организацию или направить заявку через электронные каналы.',
    ],
  },
  {
    title: 'Аварийная бригада восстановила теплоснабжение в жилом комплексе',
    slug: 'vosstanovleno-teplosnabzhenie-zhk',
    category: 'avarii',
    description: 'После оперативных работ подача тепла восстановлена в штатном режиме.',
    body: [
      'Аварийная заявка была принята диспетчерской службой утром, после чего специалисты выехали на место.',
      'Причиной сбоя стало повреждение участка внутриквартальной сети. Работы завершены, параметры теплоснабжения стабилизированы.',
    ],
  },
  {
    title: 'В столице усиливают контроль за состоянием лифтового хозяйства',
    slug: 'kontrol-liftovogo-hozyaystva',
    category: 'novosti',
    description: 'Проверки направлены на безопасность жителей многоквартирных домов Астаны.',
    body: [
      'Управляющие организации получили рекомендации по своевременному техническому обслуживанию лифтового оборудования.',
      'Особое внимание уделяется домам с высоким пассажиропотоком и обращениям жителей по качеству обслуживания.',
    ],
  },
]

function richText(paragraphs: string[]): RichText {
  return {
    root: {
      type: 'root',
      children: paragraphs.map((text) => ({
        type: 'paragraph',
        children: [
          {
            type: 'text',
            detail: 0,
            format: 0,
            mode: 'normal',
            style: '',
            text,
            version: 1,
          },
        ],
        direction: 'ltr',
        format: '',
        indent: 0,
        textFormat: 0,
        version: 1,
      })),
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
    },
  }
}

async function findBySlug(payload: Payload, collection: 'categories' | 'posts' | 'pages', slug: string) {
  const result = await payload.find({
    collection,
    limit: 1,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs[0] || null
}

async function seed() {
  const payload = await getPayload({ config: configPromise })

  payload.logger.info('Seeding ЖКХ Информ data...')

  const userResult = await payload.find({
    collection: 'users',
    limit: 1,
    pagination: false,
    where: {
      email: {
        equals: 'admin@zhkh-inform.kz',
      },
    },
  })

  const demoUser =
    userResult.docs[0] ||
    (await payload.create({
      collection: 'users',
      data: {
        name: 'Редакция ЖКХ Информ',
        email: 'admin@zhkh-inform.kz',
        password: 'password',
      },
    }))

  const categoryDocs = await Promise.all(
    categories.map(async (category) => {
      const existing = await findBySlug(payload, 'categories', category.slug)

      if (existing) {
        return payload.update({
          collection: 'categories',
          id: existing.id,
          context: {
            disableRevalidate: true,
          },
          data: category,
        })
      }

      return payload.create({
        collection: 'categories',
        context: {
          disableRevalidate: true,
        },
        data: category,
      })
    }),
  )

  const categoriesBySlug = new Map(categoryDocs.map((category) => [category.slug, category]))

  for (const post of posts) {
    const category = categoriesBySlug.get(post.category)
    const data = {
      title: post.title,
      slug: post.slug,
      _status: 'published' as const,
      authors: [demoUser.id],
      categories: category ? [category.id] : [],
      publishedAt: new Date().toISOString(),
      content: richText(post.body),
      meta: {
        title: post.title,
        description: post.description,
      },
    }
    const existing = await findBySlug(payload, 'posts', post.slug)

    if (existing) {
      await payload.update({
        collection: 'posts',
        id: existing.id,
        context: {
          disableRevalidate: true,
        },
        data,
      })
    } else {
      await payload.create({
        collection: 'posts',
        context: {
          disableRevalidate: true,
        },
        data,
      })
    }
  }

  const pages = [
    {
      title: 'О проекте',
      slug: 'about',
      text: 'ЖКХ Информ публикует новости, объявления, тарифы и аварийные уведомления для жителей Казахстана и города Астана.',
    },
    {
      title: 'Контакты',
      slug: 'contacts',
      text: 'Адрес: 010000, г. Астана, пр. Мәңгілік Ел, 8. Телефон: +7 (7172) 12-34-56. Email: info@zhkh-inform.kz.',
    },
  ]

  // Pre-fetch all posts to use in home page
  const allPosts = await payload.find({ collection: 'posts', limit: 10 })
  const mainPost = allPosts.docs[0]
  const sidePosts = allPosts.docs.slice(1, 5)

  const homePageData = {
    title: 'Главная',
    slug: 'home',
    _status: 'published' as const,
    hero: { type: 'none' as const },
    layout: [
      {
        blockType: 'newsHero' as const,
        featuredPost: mainPost?.id,
        sidePosts: sidePosts.map((p) => p.id),
      },
      {
        blockType: 'archive' as const,
        populateBy: 'collection' as const,
        relationTo: 'posts' as const,
        limit: 12,
        categories: [],
      },
    ],
    meta: {
      title: 'ЖКХ Информ — Новости ЖКХ',
      description: 'Новости, тарифы и объявления ЖКХ.',
    },
  }

  const existingHome = await findBySlug(payload, 'pages', 'home')
  if (existingHome) {
    await payload.update({ collection: 'pages', id: existingHome.id, data: homePageData, context: { disableRevalidate: true } })
  } else {
    await payload.create({ collection: 'pages', data: homePageData, context: { disableRevalidate: true } })
  }


  for (const page of pages) {
    const data = {
      title: page.title,
      slug: page.slug,
      _status: 'published' as const,
      hero: {
        type: 'lowImpact' as const,
        richText: richText([page.title]),
      },
      layout: [
        {
          blockType: 'content' as const,
          columns: [
            {
              size: 'full' as const,
              richText: richText([page.text]),
            },
          ],
        },
      ],
      meta: {
        title: `${page.title} — ЖКХ Информ`,
        description: page.text,
      },
    }
    const existing = await findBySlug(payload, 'pages', page.slug)

    if (existing) {
      await payload.update({
        collection: 'pages',
        id: existing.id,
        context: {
          disableRevalidate: true,
        },
        data,
      })
    } else {
      await payload.create({
        collection: 'pages',
        context: {
          disableRevalidate: true,
        },
        data,
      })
    }
  }

  await payload.updateGlobal({
    slug: 'header',
    context: {
      disableRevalidate: true,
    },
    data: {
      navItems: [
        { link: { type: 'custom', label: 'Главная', url: '/' } },
        { link: { type: 'custom', label: 'Новости', url: '/news' } },
        { link: { type: 'custom', label: 'О проекте', url: '/about' } },
        { link: { type: 'custom', label: 'Контакты', url: '/contacts' } },
      ],
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    context: {
      disableRevalidate: true,
    },
    data: {
      navItems: [
        { link: { type: 'custom', label: 'Новости', url: '/news' } },
        { link: { type: 'custom', label: 'Тарифы', url: '/news?category=tarify' } },
        { link: { type: 'custom', label: 'Контакты', url: '/contacts' } },
        { link: { type: 'custom', label: 'Админ-панель', url: '/admin' } },
      ],
    },
  })

  payload.logger.info('ЖКХ Информ seed completed.')
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
