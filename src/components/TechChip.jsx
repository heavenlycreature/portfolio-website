import { techIcons } from '../data/content'
import BrandIcon from './icons/BrandIcon'

export default function TechChip({ name }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 px-2 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
      {techIcons[name] && <BrandIcon name={techIcons[name]} className="size-3" />}
      {name}
    </span>
  )
}
