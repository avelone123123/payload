import type { Field } from 'payload'

const cyrillicToLatinMap: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i',
  й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't',
  у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y',
  ь: '', э: 'e', ю: 'yu', я: 'ya',
  А: 'A', Б: 'B', В: 'V', Г: 'G', Д: 'D', Е: 'E', Ё: 'Yo', Ж: 'Zh', З: 'Z', И: 'I',
  Й: 'Y', К: 'K', Л: 'L', М: 'M', Н: 'N', О: 'O', П: 'P', Р: 'R', С: 'S', Т: 'T',
  У: 'U', Ф: 'F', Х: 'Kh', Ц: 'Ts', Ч: 'Ch', Ш: 'Sh', Щ: 'Shch', Ъ: '', Ы: 'Y',
  Ь: '', Э: 'E', Ю: 'Yu', Я: 'Ya'
}

function transliterate(text: string): string {
  return text
    .split('')
    .map((char) => cyrillicToLatinMap[char] ?? char)
    .join('')
}

export function formatSlug(val: string): string {
  return transliterate(val)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const slugField = (
  fieldToUseOrOverrides?: string | Partial<Field>,
  overrides: Partial<Field> = {}
): Field => {
  const fieldToUse = typeof fieldToUseOrOverrides === 'string' ? fieldToUseOrOverrides : 'title'
  const finalOverrides = typeof fieldToUseOrOverrides === 'object' ? fieldToUseOrOverrides : overrides

  return {
    name: 'slug',
    type: 'text',
    index: true,
    admin: {
      position: 'sidebar',
      ...(finalOverrides?.admin || {}),
    },
    hooks: {
      beforeValidate: [
        ({ value, data }) => {
          if (value && typeof value === 'string') {
            return formatSlug(value)
          }
          const fallbackData = data?.[fieldToUse]
          if (fallbackData && typeof fallbackData === 'string') {
            return formatSlug(fallbackData)
          }
          return value
        },
      ],
    },
    ...finalOverrides,
  }
}
