export type Category = {
  id: string
  number: string
  label: string
  colorClass: string
}

export const categories: Category[] = [
  {
    id: 'everyday-life',
    number: '01',
    label: 'Everyday Life',
    colorClass: 'bg-yap-cyan',
  },
  {
    id: 'work-ambition',
    number: '02',
    label: 'Work & Ambition',
    colorClass: 'bg-yap-lime',
  },
  {
    id: 'internet-social-life',
    number: '03',
    label: 'Internet & Social Life',
    colorClass: 'bg-yap-lavender',
  },
  {
    id: 'weird-imaginative',
    number: '04',
    label: 'Weird & Imaginative',
    colorClass: 'bg-yap-pink',
  },
]

export function getCategory(categoryId: string | undefined) {
  return categoryId
    ? categories.find((category) => category.id === categoryId)
    : undefined
}
