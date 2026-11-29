import { useState, useSyncExternalStore } from 'react'
import { testimonials } from '../../data/content'
import Section from '../Section'

const query = '(min-width: 640px)'
const subscribe = (callback) => {
  const media = matchMedia(query)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

export default function Testimonials() {
  const perView = useSyncExternalStore(subscribe, () => matchMedia(query).matches) ? 2 : 1
  const positions = testimonials.length - perView + 1
  const [index, setIndex] = useState(0)
  const current = Math.min(index, positions - 1)

  return (
    <Section label="Testimonials">
      <div className="overflow-hidden">
        <div className="-mx-1.5">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${(current * 100) / perView}%)` }}
          >
            {testimonials.map((t) => (
              <figure key={t.name} className="shrink-0 basis-full px-1.5 sm:basis-1/2">
                <div className="flex h-full flex-col justify-between gap-6 rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
                  <blockquote className="text-sm leading-relaxed">{t.quote}</blockquote>
                  <figcaption className="flex items-center gap-2.5">
                    <span className="grid size-7 place-items-center rounded-full bg-zinc-900 text-[10px] font-semibold text-white dark:bg-white dark:text-zinc-900">
                      {t.name[0]}
                    </span>
                    <span>
                      <span className="block text-xs font-semibold text-zinc-900 dark:text-white">{t.name}</span>
                      <span className="block text-[11px]">{t.role}</span>
                    </span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
      {positions > 1 && (
        <div className="mt-5 flex justify-center gap-1.5">
          {Array.from({ length: positions }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${i === current ? 'w-5 bg-zinc-800 dark:bg-zinc-200' : 'w-1.5 bg-zinc-300 dark:bg-zinc-700'}`}
            />
          ))}
        </div>
      )}
    </Section>
  )
}
