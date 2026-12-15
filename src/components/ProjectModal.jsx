import { useEffect, useRef } from 'react'
import { projectPages } from '../data/career'
import ProjectShowcase from './ProjectShowcase'

// Project windows are addressed by #project/<key>, so a link to one opens it over the home page.
export function projectFromHash() {
  const m = window.location.hash.match(/^#project\/(.+)$/)
  return m ? decodeURIComponent(m[1]) : null
}

// Open a project window without moving the page underneath. The browser Back button closes it.
export function openProject(key) {
  window.history.pushState({ projectModal: true }, '', `#project/${encodeURIComponent(key)}`)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function closeProject() {
  if (window.history.state?.projectModal) {
    window.history.back()
  } else {
    // Opened from a shared link: drop the hash without adding a history entry.
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
}

// A window over the current page showing one project's full write-up.
export default function ProjectModal({ slug }) {
  const project = projectPages[slug]
  const closeRef = useRef(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = e => { if (e.key === 'Escape') closeProject() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div
      onClick={closeProject}
      style={{
        position: 'fixed', inset: 0, zIndex: 150,
        background: 'rgba(40,28,18,.45)', backdropFilter: 'blur(3px)',
        display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
        padding: 'clamp(12px, 4vh, 48px) clamp(8px, 3vw, 40px)',
        overflowY: 'auto', animation: 'modal-fade .18s ease-out',
      }}
    >
      <div
        role="dialog" aria-modal="true" aria-label={project ? project.title : 'Project'}
        onClick={e => e.stopPropagation()}
        style={{
          position: 'relative', width: '100%', maxWidth: 1040,
          background: '#fbf6ec', border: '1px solid #dccbb0', borderRadius: 16,
          boxShadow: '0 24px 80px rgba(40,28,18,.35)',
          padding: 'clamp(22px, 4vw, 38px)',
          animation: 'modal-pop .2s ease-out',
        }}
      >
        <button
          ref={closeRef}
          onClick={closeProject}
          aria-label="Close project"
          style={{
            position: 'sticky', top: 0, float: 'right', zIndex: 2, marginLeft: 12,
            width: 38, height: 38, borderRadius: 999, cursor: 'pointer',
            border: '1.5px solid #cbb692', background: '#fbf6ec', color: '#7a5c3e',
            fontSize: 18, fontWeight: 800, lineHeight: 1,
            boxShadow: '0 2px 10px rgba(90,70,50,.15)',
          }}
        >✕</button>
        {project
          ? <ProjectShowcase project={project} documentaryOpen />
          : <p style={{ fontSize: 17, color: '#4a3b30', margin: 0 }}>That project doesn't exist.</p>}
      </div>
    </div>
  )
}
