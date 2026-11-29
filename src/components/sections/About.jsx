import { about, profile } from '../../data/content'
import Section from '../Section'

export default function About() {
  return (
    <Section id="about" label="About" side>
      <div className="space-y-4 text-sm leading-relaxed">
        {about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <img src={profile.signature} alt="" className="mt-6 h-16 dark:invert" />
      <p className="mt-1 text-xs">{profile.name}</p>
    </Section>
  )
}
