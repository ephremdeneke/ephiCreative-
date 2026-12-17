import { useCallback, useEffect, useRef } from 'react'

export default function ProjectViewer({ projects, projectId, onNavigate, onClose }) {
  const closeRef = useRef(null)

  const index = projects.findIndex((p) => p.id === projectId)
  const project = projects[index]
  const total = projects.length

  const step = useCallback(
    (delta) => {
      if (index < 0 || total === 0) return
      const next = projects[(index + delta + total) % total]
      if (next) onNavigate(next.id)
    },
    [index, total, projects, onNavigate],
  )

  useEffect(() => {
    const prevActive = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      prevActive?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight' && e.target.tagName !== 'VIDEO') {
        step(1)
      } else if (e.key === 'ArrowLeft' && e.target.tagName !== 'VIDEO') {
        step(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, step])

  if (!project) return null

  const isVertical = project.formatType === 'vertical'

  return (
    <div
      className="viewer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
      onClick={onClose}
    >
      <div
        className={`viewer__panel ${isVertical ? 'viewer__panel--vertical' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="viewer__top">
          <span className="viewer__count tabular">
            {index + 1} of {total}
          </span>
          <button ref={closeRef} type="button" className="viewer__close" onClick={onClose}>
            Close
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>

        <div className="viewer__stage">
          {project.youtubeId ? (
            <iframe
              key={project.id}
              className="viewer__video"
              src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : project.videoUrl ? (
            <video
              key={project.id}
              className="viewer__video"
              src={project.videoUrl}
              controls
              autoPlay
              playsInline
            />
          ) : (
            <div className="viewer__video viewer__video--empty">Video coming soon.</div>
          )}
        </div>

        <div className="viewer__info">
          <div className="viewer__heading">
            <h2 id="viewer-title" className="viewer__title">
              {project.title}
            </h2>
            <p className="viewer__client">{project.client}</p>
          </div>

          <p className="viewer__desc">{project.description}</p>

          <dl className="viewer__facts">
            <div>
              <dt>Type</dt>
              <dd>{project.type}</dd>
            </div>
            <div>
              <dt>Format</dt>
              <dd>{project.aspect}</dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd className="tabular">{project.duration}</dd>
            </div>
            <div>
              <dt>Made with</dt>
              <dd>{project.tools.join(', ')}</dd>
            </div>
          </dl>

          {project.youtubeId && (
            <p className="viewer__external">
              <a
                className="btn btn--line"
                href={`https://www.youtube.com/watch?v=${project.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch on YouTube
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M5 2h7v7M12 2 4 10" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </a>
            </p>
          )}

          <div className="viewer__nav">
            <button type="button" className="btn btn--line" onClick={() => step(-1)}>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M9 2 4 7l5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              Previous
            </button>
            <button type="button" className="btn btn--line" onClick={() => step(1)}>
              Next
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="m5 2 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
