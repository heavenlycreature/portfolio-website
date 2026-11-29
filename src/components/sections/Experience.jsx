import { experience } from '../../data/content'
import Section from '../Section'
import TechChip from '../TechChip'

export default function Experience() {
  return (
    <Section id="experience" label="Experience">
      <ol className="ml-1 border-l border-zinc-300 dark:border-zinc-700">
        {experience.map((job) => (
          <li key={job.company + job.period} className="relative pb-10 pl-7 last:pb-0">
            <span className="absolute top-1 -left-[5px] size-2.5 rounded-full border border-zinc-400 bg-white dark:border-zinc-500 dark:bg-zinc-950" />
            <p className="text-[11px] tracking-wider uppercase">{job.period}</p>
            <h3 className="mt-1.5 flex flex-wrap items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-white">
              {job.role} at
              <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-1.5 py-0.5 text-xs font-medium dark:border-zinc-800">
                <img src={job.logo} alt="" className="size-4 rounded-sm bg-white object-contain p-px" />
                {job.company}
              </span>
            </h3>
            <ul className="mt-3 list-disc space-y-1 pl-4 text-sm marker:text-zinc-400">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.stack.map((name) => (
                <TechChip key={name} name={name} />
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
