import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../../data/content'
import { Globe } from '../icons/ui'
import Section from '../Section'

const INITIAL_COUNT = 4

export default function Projects() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT)

  const toggle = projects.length > INITIAL_COUNT && (
    <button
      type="button"
      onClick={() => setShowAll(!showAll)}
      className="cursor-pointer text-xs font-medium text-zinc-900 hover:underline dark:text-white"
    >
      {showAll ? 'Show Less' : 'View All Projects'}
    </button>
  )

  return (
    <Section id="projects" label="Projects" action={toggle}>
      <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2">
        {visible.map((p) => (
          <Link key={p.slug} to={`/projects/${p.slug}`} className="group">
            <div className="relative aspect-[20/13] overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <img
                src={p.image}
                alt={p.title}
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {p.live && (
                <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-zinc-700 shadow-sm">
                  <span className="size-1.5 rounded-full bg-green-500" />
                  Live
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between text-[10px] tracking-wider uppercase">
              <span>{p.period}</span>
              <span className="flex items-center gap-1">
                <Globe className="size-3" />
                {p.type}
              </span>
            </div>
            <h3 className="mt-2 text-sm font-semibold text-zinc-900 group-hover:underline dark:text-white">{p.title}</h3>
            <p className="mt-1 text-xs leading-relaxed">{p.summary}</p>
          </Link>
        ))}
      </div>
    </Section>
  )
}
