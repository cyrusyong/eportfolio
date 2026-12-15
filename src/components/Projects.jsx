import { useState } from 'react'
import { featuredProject, moreProjects } from '../data/career'
import ProjectShowcase, { Lightbox, SectionCard, Chip, Clip } from './ProjectShowcase'
import { openProject } from './ProjectModal'

export default function Projects() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <>
    {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt} video={lightbox.video} onClose={() => setLightbox(null)} />}
    <section id="projects" style={{ scrollMarginTop: 96, marginBottom: 40 }}>
      <SectionCard number="01" title="Projects">

        <ProjectShowcase project={featuredProject} />

        {/* Divider */}
        <div style={{ height: 1, background: '#e2d4ba', margin: '32px 0 26px' }} />

        {/* More Projects */}
        <div style={{
          fontFamily: "'Bitter', serif", fontWeight: 700, fontSize: 17,
          color: 'var(--acc, #c05f2c)', marginBottom: 6,
        }}>More Projects</div>
        <p style={{ margin: '0 0 20px', fontSize: 16, color: '#7a6858' }}>
          Active and recent builds
        </p>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 14,
        }}>
          {moreProjects.map(({ title, date, desc, tags, link, video, image, page }) => (
            <div key={title} className="project-card"
              {...(page ? {
                role: 'link', tabIndex: 0, 'aria-label': `Open the ${title} project page`,
                onClick: () => openProject(page),
                onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(page) } },
              } : {})}
              style={{
              cursor: page ? 'pointer' : undefined,
              border: '1px solid #e2d4ba', background: '#f5eddd', borderRadius: 12, padding: '18px 20px',
              display: 'flex', flexDirection: 'column',
            }}>
              {(video || image) && (
                <div onClick={e => { if (image && !page) { e.stopPropagation(); setLightbox(image) } }}
                  style={{ height: 150, margin: '-4px -6px 14px', border: '1px solid #dccbb0', borderRadius: 10, overflow: 'hidden', cursor: image && !page ? 'zoom-in' : undefined }}>
                  {video
                    ? <Clip src={video.src} poster={video.poster} alt={video.alt} />
                    : <img src={image.src} alt={image.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <span style={{ fontFamily: "'Bitter', serif", fontWeight: 700, fontSize: 17, color: '#4a3b30' }}>
                  {title}
                </span>
                {link && (
                  <a href={link} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                    style={{ fontWeight: 700, fontSize: 13, color: 'var(--acc, #c05f2c)', textDecoration: 'none' }}>
                    GitHub ↗
                  </a>
                )}
              </div>
              <div style={{ fontWeight: 700, fontSize: 13, color: '#a76f2b', margin: '5px 0 9px' }}>{date}</div>
              <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.55, color: '#4a3b30' }}>{desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
                {tags.map(t => <Chip key={t} label={t} small />)}
              </div>
              {page && (
                <div style={{ marginTop: 14, fontWeight: 800, fontSize: 14, color: 'var(--acc, #c05f2c)' }}>
                  View project →
                </div>
              )}
            </div>
          ))}
        </div>

      </SectionCard>
    </section>
    </>
  )
}
