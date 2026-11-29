import { stacks, techIcons } from '../../data/content'
import BrandIcon from '../icons/BrandIcon'
import Section from '../Section'

export default function Stacks() {
  return (
    <Section label="Stacks">
      <ul className="flex flex-wrap gap-5">
        {stacks.map((name) => (
          <li key={name} title={name}>
            <BrandIcon
              name={techIcons[name]}
              className="size-5 text-zinc-800 transition-colors hover:text-zinc-400 dark:text-zinc-200 dark:hover:text-zinc-500"
            />
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
