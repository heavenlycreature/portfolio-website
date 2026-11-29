import About from '../components/sections/About'
import Experience from '../components/sections/Experience'
import Hero from '../components/sections/Hero'
import Projects from '../components/sections/Projects'
import Stacks from '../components/sections/Stacks'
import Testimonials from '../components/sections/Testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Stacks />
      <Experience />
      <Projects />
      <Testimonials />
    </>
  )
}
