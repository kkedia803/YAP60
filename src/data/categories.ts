export type Category = {
  id: string
  number: string
  label: string
  colorClass: string
  colorHex: string
}

export const categories: Category[] = [
  {
    id: 'everyday-life',
    number: '01',
    label: 'Everyday Life',
    colorClass: 'bg-yap-cyan',
    colorHex: '#74e8e2',
  },
  {
    id: 'work-ambition',
    number: '02',
    label: 'Work & Ambition',
    colorClass: 'bg-yap-lime',
    colorHex: '#d8ff55',
  },
  {
    id: 'internet-social-life',
    number: '03',
    label: 'Internet & Social Life',
    colorClass: 'bg-yap-lavender',
    colorHex: '#d1bdff',
  },
  {
    id: 'weird-imaginative',
    number: '04',
    label: 'Weird & Imaginative',
    colorClass: 'bg-yap-pink',
    colorHex: '#ffb8d1',
  },
]

export function getCategory(categoryId: string | undefined) {
  return categoryId
    ? categories.find((category) => category.id === categoryId)
    : undefined
}
