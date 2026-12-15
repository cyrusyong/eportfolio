import { projectPages } from '../data/career'
import ProjectShowcase, { SectionCard } from './ProjectShowcase'

// Full page for one project, opened at #project/<key> from a More Projects card.
export default function ProjectPage({ slug }) {
  const project = projectPages[slug]

  const back = (
    <a href="#projects" style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 18,
      fontFamily: "'Nunito Sans', sans-serif", fontWeight: 800, fontSize: 14,
      color: '#7a5c3e', padding: '9px 14px', borderRadius: 8,
      border: '1.5px solid #cbb692', background: '#fbf6ec',
    }}>← Back to all projects</a>
  )

  if (!project) {
    return (
      <section style={{ marginBottom: 40 }}>
        {back}
        <p style={{ fontSize: 17, color: '#4a3b30' }}>That project page doesn't exist.</p>
      </section>
    )
  }

  return (
    <section style={{ marginBottom: 40 }}>
      {back}
      <SectionCard number="PROJECT" title="Project Details">
        <ProjectShowcase project={project} documentaryOpen />
      </SectionCard>
    </section>
  )
}
