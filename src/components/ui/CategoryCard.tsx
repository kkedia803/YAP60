import { Link } from 'react-router'
import type { Category } from '../../data/categories'
import { cn } from '../../lib/cn'

type CategoryCardProps = {
  category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      className={cn(
        'flex h-[168px] w-full cursor-pointer flex-col justify-between rounded-[2px] border-2 border-yap-ink p-[16px_17px] text-left transition-[transform,box-shadow] duration-150 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_#141416] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple active:translate-x-0 active:translate-y-0 active:shadow-none motion-reduce:transition-none',
        category.colorClass,
      )}
      to={`/flow/${category.id}/topics`}
      aria-label={`Browse ${category.label} topics`}
    >
      <span className="font-mono text-sm leading-none font-normal">
        {category.number}
      </span>
      <span className="mb-[27px] max-w-[220px] text-[20px] leading-[0.95] font-bold uppercase">
        {category.label}
      </span>
    </Link>
  )
}
