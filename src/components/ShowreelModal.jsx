import { useCallback, useEffect, useRef, useState } from 'react'
import { profile, projects } from '../data/portfolioData'

function RingVideo({ src, shouldPlay, unmuted }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    if (shouldPlay) {
      vid.play().catch(() => {})
    } else {
      vid.pause()
    }
  }, [shouldPlay])

  return (
    <video
      ref={videoRef}
      src={src}
      loop
      muted={!unmuted}
      playsInline
      preload={shouldPlay ? 'auto' : 'metadata'}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  )
}

export default function ShowreelModal({ isOpen, onClose, onOpenProject }) {
  const [unmutedIndex, setUnmutedIndex] = useState(null)
  const [angle, setAngle] = useState(0)
  const [dragging, setDragging] = useState(false)
  const closeRef = useRef(null)
  const dragRef = useRef({ active: false, startX: 0, startAngle: 0, moved: false })

  const items = projects
  const count = items.length
  const step = 360 / Math.max(1, count)
  const activeIndex = count > 0 ? ((Math.round(-angle / step) % count) + count) % count : 0

  const focusIndex = useCallback(
    (idx) => {
      const targetAngle = -idx * step
      setAngle((prev) => {
        const turns = Math.round((prev - targetAngle) / 360)
        return targetAngle + turns * 360
      })
    },
    [step],
  )

  useEffect(() => {
    if (!isOpen) return
    const prevActive = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      prevActive?.focus?.()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight') {
        focusIndex((activeIndex + 1) % count)
      } else if (e.key === 'ArrowLeft') {
        focusIndex((activeIndex - 1 + count) % count)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose, focusIndex, activeIndex, count])

  // Gentle auto-rotation when idle (paused when reduced motion is preferred)
  useEffect(() => {
    if (!isOpen || dragging || unmutedIndex !== null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let rafId
    let last = performance.now()
    const tick = (now) => {
      const dt = (now - last) / 1000
      last = now
      setAngle((prev) => prev - dt * 9)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isOpen, dragging, unmutedIndex])

  if (!isOpen || count === 0) return null

  const handleChipClick = (idx) => {
    focusIndex(idx)
    setUnmutedIndex((prev) => (prev === idx ? null : idx))
  }

  const activeItem = items[activeIndex] || items[0]
  const unmutedTitle = unmutedIndex !== null ? items[unmutedIndex]?.title : null
  const radius = Math.max(290, count * 44)

  const circularDistance = (idx) => {
    const diff = Math.abs(idx - activeIndex)
    return Math.min(diff, count - diff)
  }

  return (
    <div
      className="showreel-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="showreel-modal-title"
    >
      <div className="showreel-modal" onClick={(e) => e.stopPropagation()}>
        <div className="showreel-modal-header">
          <div className="showreel-header-badge">
            <span className="badge-live-pulse" />
            <span id="showreel-modal-title" className="badge-title">
              2026 SHOWREEL · CIRCULAR VIDEO RING
            </span>
          </div>

          <div className="showreel-header-controls">
            {unmutedTitle && (
              <button
                type="button"
                className="sound-indicator-btn"
                onClick={() => setUnmutedIndex(null)}
                title="Mute all"
              >
                <span className="sound-wave-icon">🔊</span>
                <span>Selected: {unmutedTitle}</span>
                <span className="sound-close-cross">✕</span>
              </button>
            )}
            <button
              ref={closeRef}
              type="button"
              className="showreel-close-btn"
              onClick={onClose}
              aria-label="Close Showreel"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="showreel-carousel-stage">
          <div className="creator-profile-badge intro-docked">
            <div className="creator-avatar-wrap">
              <img src={profile.avatarUrl} alt={profile.fullName} />
              <span className="creator-online-dot" />
            </div>
            <div className="creator-text">
              <span className="creator-name">{profile.fullName}</span>
              <span className="creator-role">
                Video Editor &amp; Motion Designer · {profile.brandFirst} {profile.brandSecond}
              </span>
            </div>
          </div>

          <div className="stage-top-bar is-visible">
            <span className="carousel-instruction-pill">
              <span className="instruction-icon">✦</span>
              <span>
                Drag to spin 3D ring · Click a card to unmute or open the front card
              </span>
            </span>
          </div>

          {/* 3D Cylindrical Stage */}
          <div
            className="showreel-ring-container is-active"
            onPointerDown={(e) => {
              dragRef.current = {
                active: true,
                startX: e.clientX,
                startAngle: angle,
                moved: false,
              }
              setDragging(true)
            }}
            onPointerMove={(e) => {
              if (!dragRef.current.active) return
              const dx = e.clientX - dragRef.current.startX
              if (Math.abs(dx) > 4) dragRef.current.moved = true
              setAngle(dragRef.current.startAngle + dx * 0.28)
            }}
            onPointerUp={() => {
              dragRef.current.active = false
              setDragging(false)
            }}
            onPointerLeave={() => {
              dragRef.current.active = false
              setDragging(false)
            }}
            style={{ cursor: dragging ? 'grabbing' : 'grab', perspective: '1400px' }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transformStyle: 'preserve-3d',
                transform: `translateZ(-${radius}px) rotateX(-8deg) rotateY(${angle}deg)`,
                transition: dragging ? 'none' : 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {items.map((item, idx) => {
                const itemAngle = idx * step
                const isSelected = unmutedIndex === idx
                const isNearFront = circularDistance(idx) <= 1 || isSelected
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (dragRef.current.moved) return
                      if (activeIndex === idx) {
                        onClose()
                        onOpenProject(item.id)
                      } else {
                        handleChipClick(idx)
                      }
                    }}
                    style={{
                      position: 'absolute',
                      width: 220,
                      height: 195,
                      borderRadius: 12,
                      overflow: 'hidden',
                      border: isSelected
                        ? '2px solid #00f0ff'
                        : '1px solid rgba(0, 240, 255, 0.28)',
                      boxShadow: isSelected
                        ? '0 0 28px rgba(0, 240, 255, 0.55)'
                        : '0 10px 28px rgba(0, 0, 0, 0.75)',
                      transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)`,
                      backfaceVisibility: 'hidden',
                      cursor: 'pointer',
                      background: '#0d0d12',
                    }}
                  >
                    {item.videoUrl ? (
                      <RingVideo
                        src={item.videoUrl}
                        shouldPlay={isNearFront}
                        unmuted={isSelected}
                      />
                    ) : item.youtubeId ? (
                      <img
                        src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`}
                        alt=""
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <div style={{ width: '100%', height: '100%', background: '#0d0d12' }} />
                    )}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 55%)',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 10,
                        left: 12,
                        right: 12,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.76rem',
                          fontWeight: 600,
                          color: '#fff',
                          lineHeight: 1.2,
                        }}
                      >
                        {item.title}
                      </span>
                      <span
                        className="tabular"
                        style={{ fontSize: '0.68rem', color: '#00f0ff', flexShrink: 0 }}
                      >
                        {item.duration}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Bottom Active Caption */}
            <div className="circular-carousel__caption">
              <span className="circular-carousel__title">
                {activeItem.title}
                <span className="circular-carousel__subtitle">
                  {activeItem.type} · {activeItem.duration}
                </span>
              </span>
              <span className="circular-carousel__count">
                <span>{String(activeIndex + 1).padStart(2, '0')}</span>
                <span className="circular-carousel__slash">/</span>
                <span>{String(count).padStart(2, '0')}</span>
              </span>
            </div>
          </div>

          <div className="showreel-cuts-shelf is-visible">
            <div className="shelf-header-row">
              <span className="shelf-label">
                ALL PORTFOLIO CUTS (CLICK TO FOCUS &amp; LISTEN):
              </span>
              <button
                type="button"
                className="shelf-open-btn"
                onClick={() => {
                  onClose()
                  onOpenProject(activeItem.id)
                }}
              >
                Open Full Player ↗
              </button>
            </div>
            <div className="shelf-chips">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`shelf-chip-btn ${unmutedIndex === idx ? 'has-audio-chip' : ''}`}
                  onClick={() => handleChipClick(idx)}
                >
                  <span className="chip-badge">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="chip-name">{item.title}</span>
                  {unmutedIndex === idx && <span className="chip-speaker">🔊</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
