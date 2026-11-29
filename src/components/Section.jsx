import Reveal from './Reveal'

export default function Section({ id, label, action, side = false, children }) {
  return (
    <Reveal as="section" id={id} className={`scroll-mt-8 py-10 ${side ? 'grid gap-4 sm:grid-cols-[8rem_1fr]' : ''}`}>
      <div className={`flex items-center justify-between ${side ? '' : 'mb-6'}`}>
        <h2 className="text-[11px] font-semibold tracking-widest text-zinc-400 uppercase dark:text-zinc-500">{label}</h2>
        {action}
      </div>
      <div>{children}</div>
    </Reveal>
  )
}
