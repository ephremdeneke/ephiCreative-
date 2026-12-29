import { useRef, useState } from 'react'
import { projects, workFilters, workGroups } from '../data/portfolioData'

const formatTime = (seconds) => {
  const s = Math.max(0, Math.floor(seconds || 0))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

const canHoverPreview = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

function ProjectCard({ project, onOpen }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)

  const startPreview = () => {
    const vid = videoRef.current
    if (vid && canHoverPreview()) {
      vid.currentTime = 0
      vid.play().catch(() => {})
    }
  }

  const stopPreview = () => {
    const vid = videoRef.current
    if (vid) {
      vid.pause()
      setPlaying(false)
    }
  }

  return (
    <button
      type="button"
      className="card"
      onClick={() => onOpen(project.id)}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
      aria-label={`${project.title}, ${project.type}, ${project.duration}. Play video`}
    >
      <span className={`card__frame card__frame--${project.formatType}`}>
        {project.youtubeId && (
          <img
            className="card__preview card__thumbnail"
            src={`https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
          />
        )}
        {project.videoUrl && (
          <video
            ref={videoRef}
            className="card__preview"
            src={project.videoUrl}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onPlaying={() => setPlaying(true)}
            onTimeUpdate={(e) => {
              const sec = Math.floor(e.currentTarget.currentTime || 0)
              setElapsed((prev) => (prev === sec ? prev : sec))
            }}
          />
        )}
        <span className="card__chip tabular" aria-hidden="true">
          {playing ? `${formatTime(elapsed)} / ${project.duration}` : project.duration}
        </span>
        <span className="card__play" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 12 12">
            <path d="M2.5 1v10l8-5z" fill="currentColor" />
          </svg>
          Play
        </span>
      </span>

      <span className="card__credits">
        <span className="card__title">{project.title}</span>
        <span className="card__meta">
          <span>{project.client}</span>
          <span>{project.type}</span>
        </span>
      </span>
    </button>
  )
}

export default function WorkSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const visibleGroups = workGroups.filter((g) => activeFilter === 'all' || activeFilter === g.id)

  return (
    <section id="work" className="section work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="section-label">PORTFOLIO CUTS</span>
            <h2 className="section-title">Selected work</h2>
          </div>
          <p className="section-intro">
            Reels built to hold attention, and motion pieces built to be remembered. Hover a frame
            to preview it, select it to watch with sound.
          </p>
        </div>

        <div className="work__filters" role="group" aria-label="Filter projects">
          {workFilters.map((filter) => {
            const count =
              filter.id === 'all'
                ? projects.length
                : projects.filter((p) => p.category === filter.id).length
            return (
              <button
                key={filter.id}
                type="button"
                className={`work__filter ${activeFilter === filter.id ? 'is-active' : ''}`}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
                <span className="work__count tabular">{count}</span>
              </button>
            )
          })}
        </div>

        {visibleGroups.map((group) => {
          const groupProjects = projects.filter((p) => p.category === group.id)
          return (
            <div className="work__group" key={group.id}>
              <div className="work__group-head">
                <h3 className="work__group-title">{group.title}</h3>
                <p className="work__group-note">{group.note}</p>
              </div>
              <div className={`work__grid work__grid--${group.id}`}>
                {groupProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} onOpen={onSelectProject} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
