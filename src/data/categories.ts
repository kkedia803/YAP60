export type Category = {
  id: string
  number: string
  label: string
  colorClass: string
  colorHex: string
}

export const categories: Category[] = [
  {
    id: 'work-ambition',
    number: '01',
    label: 'Work & Ambition',
    colorClass: 'bg-yap-lime',
    colorHex: '#d8ff55',
  },
  {
    id: 'weird-imaginative',
    number: '02',
    label: 'Weird & Imaginative',
    colorClass: 'bg-yap-pink',
    colorHex: '#ffb8d1',
  },
  {
    id: 'taarak-mehta',
    number: '03',
    label: 'Taarak Mehta',
    colorClass: 'bg-yap-marigold',
    colorHex: '#ffc247',
  },
  {
    id: 'marvel-pop-culture',
    number: '04',
    label: 'Marvel & Pop-Culture',
    colorClass: 'bg-yap-coral',
    colorHex: '#ff8f6b',
  },
  {
    id: 'desi-parents-metaverse',
    number: '05',
    label: 'Desi Parents Ka Metaverse',
    colorClass: 'bg-yap-mint',
    colorHex: '#9ff2b4',
  },
]

export function getCategory(categoryId: string | undefined) {
  return categoryId
    ? categories.find((category) => category.id === categoryId)
    : undefined
}
