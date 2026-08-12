import { Link } from 'react-router'
import type { Category } from '../../data/categories'
import { cn } from '../../lib/cn'

type CategoryCardProps = {
  category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <div className="grid h-[clamp(70px,10.5dvh,92px)] w-full sm:h-[180px] md:h-[190px] lg:h-[clamp(130px,19dvh,186px)]">
      <div
        className="col-start-1 row-start-1 h-full w-full rounded-[2px] bg-yap-ink"
        aria-hidden="true"
      />

      <Link
        className={cn(
          'relative col-start-1 row-start-1 flex h-full w-full cursor-pointer rounded-[2px] border-2 border-yap-ink text-left transition-transform duration-150 ease-out hover:-translate-x-[7px] hover:-translate-y-[7px] focus-visible:-translate-x-[7px] focus-visible:-translate-y-[7px] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple active:translate-x-0 active:translate-y-0 motion-reduce:transition-none sm:flex-col sm:justify-between sm:p-5 lg:p-[22px]',
          category.colorClass,
        )}
        to={`/flow/${category.id}/topics`}
        aria-label={`Browse ${category.label} topics`}
      >
        <span className="absolute top-[16px] left-[10px] font-mono text-xs leading-none font-normal sm:static sm:text-base lg:text-lg">
          {category.number}
        </span>
        <span className="absolute top-[28px] left-[52px] text-[15px] leading-[17px] font-bold uppercase sm:static sm:mb-6 sm:max-w-[260px] sm:text-[24px] sm:leading-[0.95] lg:mb-0 lg:text-[27px]">
          {category.label}
        </span>
      </Link>
    </div>
  )
}
