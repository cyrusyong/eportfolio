import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Background from './components/Background'
import Projects from './components/Projects'
import Goals from './components/Goals'
import Resume from './components/Resume'
import Contact from './components/Contact'
import ProjectPage from './components/ProjectPage'
import { useEffect, useState } from 'react'

// Project pages live at #project/<key>; every other hash is a section on the home page.
function projectFromHash() {
  const m = window.location.hash.match(/^#project\/(.+)$/)
  return m ? decodeURIComponent(m[1]) : null
}

export default function App() {
  const [project, setProject] = useState(projectFromHash)

  useEffect(() => {
    const onHash = () => setProject(projectFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // After switching views, jump to the top of a project page, or to the section named in the hash.
  useEffect(() => {
    if (project) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const id = window.location.hash.slice(1)
    const el = id && document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'instant' })
  }, [project])

  return (
    <div style={{
      '--acc': '#c05f2c',
      '--bgTop': '#faf4e8',
      '--bgBase': '#efe6d6',
      position: 'relative',
      minHeight: '100vh',
      background: 'radial-gradient(120% 90% at 50% -10%, var(--bgTop, #faf4e8) 0%, var(--bgBase, #efe6d6) 62%, #eadfcc 100%)',
    }}>
      <Nav />
      <main style={{ maxWidth: 1120, margin: '0 auto', padding: '104px 24px 64px' }}>
        {project ? (
          <ProjectPage slug={project} />
        ) : (
          <>
            <Hero />
            <Projects />
            <Background />
            <About />
            <Goals />
            <Resume />
            <Contact />
          </>
        )}
      </main>
    </div>
  )
}
