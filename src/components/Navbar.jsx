import { useState } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../data/content'
import { Briefcase, Folder, Moon, Sun, User } from './icons/ui'

const links = [
  { label: 'About', to: '/#about', Icon: User },
  { label: 'Experience', to: '/#experience', Icon: Briefcase },
  { label: 'Projects', to: '/#projects', Icon: Folder },
]

export default function Navbar() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  const toggleTheme = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
    setDark(next)
  }

  return (
    <header className="flex items-center justify-between py-6">
      <Link to="/" aria-label="Home">
        <img src={profile.signature} alt={profile.name} className="h-10 dark:invert" />
      </Link>
      <nav className="flex items-center gap-4 sm:gap-5">
        {links.map(({ label, to, Icon }) => (
          <Link
            key={label}
            to={to}
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            <Icon className="hidden size-3.5 sm:block" />
            {label}
          </Link>
        ))}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="grid size-7 cursor-pointer place-items-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
        >
          {dark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
        </button>
      </nav>
    </header>
  )
}
