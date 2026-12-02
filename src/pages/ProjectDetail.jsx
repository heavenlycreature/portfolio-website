import { Link, useParams } from 'react-router-dom'
import TechChip from '../components/TechChip'
import { ArrowLeft, ExternalLink, Globe } from '../components/icons/ui'
import { projects } from '../data/content'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="py-24 text-center text-sm">
        <p>Project not found.</p>
        <Link to="/" className="mt-4 inline-block font-medium text-zinc-900 hover:underline dark:text-white">
          Back home
        </Link>
      </div>
    )
  }

  return (
    <article className="pt-10 pb-8">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
      >
        <ArrowLeft className="size-3.5" />
        Back to projects
      </Link>
      <div className="mt-8 flex items-center justify-between text-[11px] tracking-wider uppercase">
        <span>{project.period}</span>
        <span className="flex items-center gap-1">
          <Globe className="size-3" />
          {project.type}
        </span>
      </div>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">{project.title}</h1>
      <p className="mt-2 text-sm">{project.summary}</p>
      <div className="mt-8 space-y-4">
        {[project.gallery].flat().map((src) => (
          <img
            key={src}
            src={src}
            alt={project.title}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800"
          />
        ))}
      </div>
      <div className="mt-8 space-y-4 text-sm leading-relaxed">
        {project.details.map((d) => (
          <p key={d}>{d}</p>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((name) => (
          <TechChip key={name} name={name} />
        ))}
      </div>
      <dl className="mt-8 grid gap-6 border-t border-zinc-200 pt-6 text-sm sm:grid-cols-2 dark:border-zinc-800">
        <div>
          <dt className="text-[11px] font-semibold tracking-widest text-zinc-400 uppercase dark:text-zinc-500">My role</dt>
          <dd className="mt-2 text-zinc-900 dark:text-white">{project.role}</dd>
        </div>
        {project.team.length > 0 && (
          <div>
            <dt className="text-[11px] font-semibold tracking-widest text-zinc-400 uppercase dark:text-zinc-500">Team</dt>
            {project.team.map((t) => (
              <dd key={t.role} className="mt-2">
                <span className="text-zinc-900 dark:text-white">{t.role}</span> — {t.members.join(', ')}
              </dd>
            ))}
          </div>
        )}
      </dl>
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {project.linkLabel}
          <ExternalLink className="size-3.5" />
        </a>
      )}
    </article>
  )
}
