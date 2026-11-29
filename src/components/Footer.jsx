import { profile } from '../data/content'
import BrandIcon from './icons/BrandIcon'
import { ArrowUp } from './icons/ui'

export default function Footer() {
  return (
    <footer className="overflow-hidden pt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-52 text-sm">{profile.footerNote}</p>
        <a
          href={`mailto:${profile.email}`}
          className="text-xl font-semibold text-zinc-900 hover:underline sm:text-2xl dark:text-white"
        >
          {profile.email}
        </a>
      </div>
      <div className="mt-10 flex items-center justify-between">
        <ul className="flex gap-5">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                <BrandIcon name={s.icon} className="size-3.5" />
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="grid size-8 cursor-pointer place-items-center rounded-full border border-zinc-300 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
        >
          <ArrowUp className="size-4" />
        </button>
      </div>
      <p className="mt-8 text-center text-[11px]">copyright@{new Date().getFullYear()}. All rights reserved</p>
      <p
        aria-hidden="true"
        className="mt-4 -mb-[0.3em] bg-linear-to-b from-zinc-200 to-white bg-clip-text text-center text-6xl leading-none font-extrabold tracking-tight whitespace-nowrap text-transparent select-none sm:text-8xl dark:from-zinc-800 dark:to-zinc-950"
      >
        {profile.footerName}
      </p>
    </footer>
  )
}
