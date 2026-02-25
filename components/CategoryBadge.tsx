import { Category, CATEGORY_STYLES, CategoryStyleSet } from '../data/notes'

interface CategoryBadgeProps {
  category: Category
}

export default function CategoryBadge({ category }: CategoryBadgeProps) {
  const style: CategoryStyleSet =
    CATEGORY_STYLES[category] || CATEGORY_STYLES.emotions
  return (
    <span
      className={`inline-block text-[10px] font-medium px-1.5 py-0.5 rounded-full border ${style.badge}`}
    >
      {category}
    </span>
  )
}
