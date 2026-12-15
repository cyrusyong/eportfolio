import { useState } from 'react'
import { featuredProject, moreProjects } from '../data/career'

function Lightbox({ src, alt, video, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(20,12,6,.85)', backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'zoom-out', padding: 24,
      }}
    >
      {video ? (
        <video
          src={video}
          poster={src}
          aria-label={alt}
          autoPlay muted loop playsInline controls
          onClick={e => e.stopPropagation()}
          style={{
            maxWidth: '100%', maxHeight: '90vh',
            borderRadius: 12, boxShadow: '0 16px 64px rgba(0,0,0,.5)',
            cursor: 'default',
          }}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          onClick={e => e.stopPropagation()}
          style={{
            maxWidth: '100%', maxHeight: '90vh',
            borderRadius: 12, boxShadow: '0 16px 64px rgba(0,0,0,.5)',
            cursor: 'default',
          }}
        />
      )}
      <button
        onClick={onClose}
        style={{
          position: 'absolute', top: 20, right: 24,
          background: 'rgba(251,246,236,.15)', border: '1px solid rgba(251,246,236,.3)',
          color: '#fbf6ec', borderRadius: 8, padding: '6px 12px',
          fontSize: 13, fontWeight: 700, cursor: 'pointer',
          fontFamily: "'Nunito Sans', sans-serif",
        }}
      >✕ Close</button>
    </div>
  )
}

function SectionCard({ number, title, children }) {
  return (
    <div style={{
      border: '1px solid #dccbb0', background: '#fbf6ec', borderRadius: 14,
      boxShadow: '0 2px 16px rgba(90,70,50,.07)', overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 12, background: '#f1e8d6', borderBottom: '1px solid #e2d4ba', padding: '15px 22px',
      }}>
        <span style={{
          display: 'flex', alignItems: 'center', gap: 11,
          fontFamily: "'Bitter', serif", fontWeight: 700, fontSize: 19, color: '#5a4632',
        }}>
          <span style={{ width: 11, height: 11, background: 'var(--acc, #c05f2c)', borderRadius: 3 }} />
          {title}
        </span>
        <span style={{
          fontFamily: "'Nunito Sans', sans-serif", fontWeight: 800,
          fontSize: 12, color: '#b09a7d', letterSpacing: '1px',
        }}>{number}</span>
      </div>
      <div style={{ padding: '30px 34px' }}>{children}</div>
    </div>
  )
}

function Chip({ label, small }) {
  return (
    <span style={{
      fontWeight: 600, fontSize: small ? 12 : 13, color: '#6f5f50',
      border: '1px solid #d8c7aa', background: small ? '#fbf6ec' : '#f6eedd',
      padding: small ? '5px 9px' : '6px 11px', borderRadius: 999,
    }}>{label}</span>
  )
}

// A muted, looping clip that plays like a GIF (much smaller than the GIF itself).
function Clip({ src, poster, alt, style }) {
  return (
    <video
      src={src} poster={poster} aria-label={alt}
      autoPlay muted loop playsInline preload="metadata"
      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', ...style }}
    />
  )
}

function Checklist({ items }) {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {items.map(({ done, text, label = 'in progress' }, i) => (
        <li key={text} style={{
          display: 'flex', gap: 11, alignItems: 'flex-start', padding: '11px 0',
          borderBottom: i < items.length - 1 ? '1px dashed #dccbb0' : 'none',
          fontSize: 15, lineHeight: 1.4, color: done ? '#4a3b30' : '#7a6858',
        }}>
          <span style={{
            flexShrink: 0, width: 18, height: 18, marginTop: 1, borderRadius: 5,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 800, color: '#fbf6ec',
            background: done ? 'var(--acc, #c05f2c)' : 'transparent',
            border: done ? '1.5px solid var(--acc, #c05f2c)' : '1.5px dashed #cbb692',
          }}>{done ? '✓' : ''}</span>
          <span>
            {text}
            {!done && <span style={{ color: '#a76f2b', fontWeight: 700 }}> · {label}</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}

const { tags: featuredTags, keyMap, progress, timeline, skillsGained: skills } = featuredProject

export default function Projects() {
  const [lightbox, setLightbox] = useState(null)
  const [showDetails, setShowDetails] = useState(false)

  return (
    <>
    {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt} video={lightbox.video} onClose={() => setLightbox(null)} />}
    <section id="projects" style={{ scrollMarginTop: 96, marginBottom: 40 }}>
      <SectionCard number="03" title="Projects">

        {/* Featured badge + title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
          <span style={{
            fontFamily: "'Nunito Sans', sans-serif", fontWeight: 800, fontSize: 11,
            letterSpacing: '1px', textTransform: 'uppercase', color: '#fbf6ec',
            background: 'var(--acc, #c05f2c)', padding: '6px 11px', borderRadius: 999,
          }}>{featuredProject.badge}</span>
          <h3 style={{
            margin: 0, fontFamily: "'Bitter', serif", fontWeight: 800,
            fontSize: 26, color: 'var(--acc, #c05f2c)',
          }}>{featuredProject.title}</h3>
          {featuredProject.link && (
            <a href={featuredProject.link} target="_blank" rel="noopener noreferrer"
              style={{ fontWeight: 700, fontSize: 14, color: 'var(--acc, #c05f2c)', textDecoration: 'none', marginLeft: 'auto' }}>
              GitHub ↗
            </a>
          )}
        </div>

        <p style={{
          margin: '0 0 8px', fontFamily: "'Bitter', serif", fontWeight: 600,
          fontSize: 18, color: '#7a5c3e',
        }}>{featuredProject.subtitle}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {featuredTags.map(t => <Chip key={t} label={t} />)}
        </div>

        {/* Hero image */}
        {featuredProject.heroVideo ? (
          <figure style={{ margin: '0 0 16px' }}>
            <div style={{ border: '1px solid #dccbb0', borderRadius: 12, overflow: 'hidden', background: '#f5eddd' }}>
              <video
                src={featuredProject.heroVideo.src} poster={featuredProject.heroVideo.poster}
                aria-label={featuredProject.heroVideo.alt}
                autoPlay muted loop playsInline controls preload="metadata"
                style={{ width: '100%', maxHeight: 620, display: 'block', background: '#f5eddd' }}
              />
            </div>
            {featuredProject.heroCaption && (
              <figcaption style={{ fontSize: 14, color: '#7a6858', marginTop: 8 }}>{featuredProject.heroCaption}</figcaption>
            )}
          </figure>
        ) : (
          <div onClick={() => setLightbox(featuredProject.heroImage)}
            style={{ height: 560, border: '1px solid #dccbb0', borderRadius: 12, overflow: 'hidden', background: '#f5eddd', marginBottom: 12, cursor: 'zoom-in' }}>
            <img src={featuredProject.heroImage.src} alt={featuredProject.heroImage.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        )}

        {/* Gallery grid */}
        <div style={{
          display: 'grid',
          // Clip galleries form a 2 x 2 grid like the README demos table; photo galleries stay compact.
          gridTemplateColumns: featuredProject.video ? 'repeat(auto-fit, minmax(180px, 1fr))' : 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: 14, marginBottom: 28,
        }}>
          {featuredProject.gallery.map(img => (
            <figure key={img.src} style={{ margin: 0 }}>
              <div onClick={() => setLightbox(img)}
                style={{ height: img.video ? undefined : 190, aspectRatio: img.video ? '4 / 3' : undefined, border: '1px solid #dccbb0', borderRadius: 12, overflow: 'hidden', background: '#f5eddd', cursor: 'zoom-in' }}>
                {img.video
                  ? <Clip src={img.video} poster={img.src} alt={img.alt} />
                  : <img src={img.src} alt={img.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
              </div>
              {img.video && (
                <figcaption style={{ fontFamily: "'Bitter', serif", fontWeight: 700, fontSize: 14, color: '#5a4632', textAlign: 'center', marginTop: 7 }}>
                  {img.alt}
                </figcaption>
              )}
            </figure>
          ))}
          {featuredProject.video && (
            <div style={{ height: 190, border: '1px solid #dccbb0', borderRadius: 12, overflow: 'hidden', background: '#f5eddd' }}>
              <video
                src={featuredProject.video}
                controls
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          )}
        </div>

        {/* Description + Key Map */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px 42px' }}>

          <div style={{ flex: '2 1 380px', minWidth: 300 }}>
            {featuredProject.paragraphs.map((text, i) => (
              <p key={i} style={{ margin: i < featuredProject.paragraphs.length - 1 ? '0 0 14px' : 0, fontSize: 17, lineHeight: 1.68, color: '#4a3b30' }}>
                {text}
              </p>
            ))}
          </div>

          {/* Side panel: Key Map or Progress */}
          <div style={{ flex: '1 1 240px', minWidth: 240, alignSelf: 'flex-start' }}>
            <div style={{ border: '1px solid #e2d4ba', background: '#f5eddd', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{
                fontFamily: "'Bitter', serif", fontWeight: 700, fontSize: 15,
                color: '#7a5c3e', padding: '14px 16px', borderBottom: '1px solid #e2d4ba',
              }}>
                {featuredProject.sidePanel === 'progress'
                  ? `Progress · ${progress.filter(p => p.done).length} of ${progress.length}`
                  : 'Key Map'}
              </div>
              {featuredProject.sidePanel === 'progress' ? (
                <div style={{ padding: '4px 16px 8px' }}>
                  <Checklist items={progress} />
                </div>
              ) : (
                <div style={{ padding: '4px 16px 12px' }}>
                {keyMap.map(({ key, desc, danger }, i) => (
                  <div key={key} style={{
                    display: 'flex', gap: 13, alignItems: 'center', padding: '13px 0',
                    borderBottom: i < keyMap.length - 1 ? '1px dashed #dccbb0' : 'none',
                  }}>
                    <span style={{
                      fontFamily: "'Bitter', serif", fontWeight: 800, fontSize: 15,
                      color: '#fbf6ec', background: danger ? '#b0472e' : 'var(--acc, #c05f2c)',
                      padding: '8px 11px', borderRadius: 8,
                    }}>{key}</span>
                    <span style={{ fontSize: 15, color: '#4a3b30', lineHeight: 1.35 }}>{desc}</span>
                  </div>
                ))}
              </div>
              )}
            </div>
          </div>

        </div>

        {/* Build Documentary toggle */}
        <div style={{ margin: '32px 0 0', display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={() => setShowDetails(v => !v)}
            style={{
              fontFamily: "'Nunito Sans', sans-serif", fontWeight: 800, fontSize: 15,
              color: showDetails ? '#7a5c3e' : '#fbf6ec',
              background: showDetails ? 'transparent' : 'var(--acc, #c05f2c)',
              border: showDetails ? '1.5px solid #cbb692' : '1.5px solid transparent',
              padding: '13px 28px', borderRadius: 9, cursor: 'pointer',
              boxShadow: showDetails ? 'none' : '0 3px 12px rgba(160,73,42,.28)',
              transition: 'all .15s ease',
            }}
          >
            {showDetails ? '▲ Hide Build Documentary' : '▼ View Build Documentary'}
          </button>
        </div>

        {/* Documentary panel */}
        {showDetails && (
          <div style={{ marginTop: 36 }}>
            <div style={{ height: 1, background: '#e2d4ba', marginBottom: 36 }} />

            {/* Section header helper */}
            {[
              {
                label: '01', title: 'The Process',
                content: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                    {timeline.map(({ date, text, img, imgAlt, video }, i) => (
                      <div key={i} style={{ display: 'flex', gap: 0 }}>
                        {/* Left spine */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 32, flexShrink: 0 }}>
                          <div style={{
                            width: 11, height: 11, borderRadius: '50%', flexShrink: 0, marginTop: 3,
                            background: img ? 'var(--acc, #c05f2c)' : '#cbb692',
                            border: img ? '2px solid #f7d7c0' : '2px solid #e2d4ba',
                          }} />
                          {i < timeline.length - 1 && (
                            <div style={{ width: 2, flex: 1, background: '#e2d4ba', minHeight: 24 }} />
                          )}
                        </div>

                        {/* Entry content */}
                        <div style={{ paddingLeft: 16, paddingBottom: i < timeline.length - 1 ? 28 : 0, flex: 1 }}>
                          <div style={{
                            fontFamily: "'Nunito Sans', sans-serif", fontWeight: 800, fontSize: 12,
                            color: '#a76f2b', letterSpacing: '.5px', textTransform: 'uppercase', marginBottom: 5,
                          }}>{date}</div>
                          <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: '#4a3b30', flex: '1 1 260px' }}>
                              {text}
                            </p>
                            {img && (
                              <div
                                onClick={() => setLightbox({ src: img, alt: imgAlt, video })}
                                style={{
                                  flexShrink: 0, cursor: 'zoom-in',
                                  border: '1px solid #dccbb0', borderRadius: 10, overflow: 'hidden',
                                  boxShadow: '0 2px 10px rgba(90,70,50,.1)',
                                }}
                              >
                                {video
                                  ? <Clip src={video} poster={img} alt={imgAlt} style={{ width: 220, height: 160 }} />
                                  : <img
                                      src={img}
                                      alt={imgAlt}
                                      style={{ display: 'block', width: 220, height: 160, objectFit: 'cover', background: '#fff' }}
                                    />}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ),
              },
              {
                label: '02', title: featuredProject.skillsTitle || 'Skills Gained',
                content: (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
                    {skills.map(({ label, desc }) => (
                      <div key={label} style={{
                        border: '1px solid #e2d4ba', background: '#f5eddd',
                        borderRadius: 12, padding: '16px 18px',
                      }}>
                        <div style={{
                          fontFamily: "'Bitter', serif", fontWeight: 700, fontSize: 15,
                          color: 'var(--acc, #c05f2c)', marginBottom: 6,
                        }}>{label}</div>
                        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: '#4a3b30' }}>{desc}</p>
                      </div>
                    ))}
                  </div>
                ),
              },
            ].map(({ label, title, content }) => (
              <div key={label} style={{ marginBottom: 48 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
                  <span style={{
                    fontFamily: "'Nunito Sans', sans-serif", fontWeight: 800, fontSize: 11,
                    color: '#b09a7d', letterSpacing: '1.5px', textTransform: 'uppercase',
                  }}>{label}</span>
                  <h4 style={{
                    margin: 0, fontFamily: "'Bitter', serif", fontWeight: 700,
                    fontSize: 21, color: '#5a4632',
                  }}>{title}</h4>
                </div>
                {content}
              </div>
            ))}
          </div>
        )}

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
          {moreProjects.map(({ title, date, desc, tags, link, video, image }) => (
            <div key={title} style={{
              border: '1px solid #e2d4ba', background: '#f5eddd', borderRadius: 12, padding: '18px 20px',
              display: 'flex', flexDirection: 'column',
            }}>
              {(video || image) && (
                <div onClick={() => image && setLightbox(image)}
                  style={{ height: 150, margin: '-4px -6px 14px', border: '1px solid #dccbb0', borderRadius: 10, overflow: 'hidden', cursor: image ? 'zoom-in' : undefined }}>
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
                  <a href={link} target="_blank" rel="noopener noreferrer"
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
            </div>
          ))}
        </div>

      </SectionCard>
    </section>
    </>
  )
}
