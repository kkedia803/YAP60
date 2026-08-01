import { Link } from 'react-router'
import type { Category } from '../../data/categories'
import { cn } from '../../lib/cn'

type CategoryCardProps = {
  category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <div className="grid h-[190px] w-full md:h-[200px] lg:h-[210px]">
      <div
        className="col-start-1 row-start-1 h-full w-full rounded-[2px] bg-yap-ink"
        aria-hidden="true"
      />

      <Link
        className={cn(
          'col-start-1 row-start-1 flex h-full w-full cursor-pointer flex-col justify-between rounded-[2px] border-2 border-yap-ink p-5 text-left transition-transform duration-150 ease-out hover:-translate-x-[7px] hover:-translate-y-[7px] focus-visible:-translate-x-[7px] focus-visible:-translate-y-[7px] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple active:translate-x-0 active:translate-y-0 motion-reduce:transition-none lg:p-6',
          category.colorClass,
        )}
        to={`/flow/${category.id}/topics`}
        aria-label={`Browse ${category.label} topics`}
      >
        <span className="font-mono text-base leading-none font-normal lg:text-lg">
          {category.number}
        </span>
        <span className="mb-6 max-w-[260px] text-[24px] leading-[0.95] font-bold uppercase lg:mb-7 lg:text-[28px]">
          {category.label}
        </span>
      </Link>
    </div>
  )
}
