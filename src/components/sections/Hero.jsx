import { profile } from '../../data/content'
import Reveal from '../Reveal'

export default function Hero() {
  return (
    <Reveal as="section" className="pt-14 pb-10">
      <p className="flex items-center gap-2 text-[11px] font-semibold tracking-widest text-zinc-500 uppercase">
        <span className="relative flex size-2">
          <span className="absolute size-full animate-ping rounded-full bg-green-400 opacity-75" />
          <span className="relative size-2 rounded-full bg-green-500" />
        </span>
        Open to work
      </p>
      <h1 className="mt-4 text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
        {profile.greeting}{' '}
        <img src={profile.avatar} alt="" className="-mt-1 inline-block size-8 rounded-full align-middle ml-2 sm:size-9" />{' '}
        lifian Lepin
        <br />
        {profile.role}
      </h1>
      <p className="mt-3 text-sm">{profile.tagline}</p>
      <a
        href={profile.bookCallUrl}
        className="mt-6 inline-flex rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Book a call
      </a>
    </Reveal>
  )
}
