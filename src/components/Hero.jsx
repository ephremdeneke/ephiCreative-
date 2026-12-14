import { Fragment, useEffect, useState } from 'react'
import { profile } from '../data/portfolioData'

export default function Hero({ onOpenShowreel }) {
  const [loaded, setLoaded] = useState(false)
  const [avatarError, setAvatarError] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setLoaded(true)))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section id="hero" className={`hero ${loaded ? 'hero--loaded' : ''}`}>
      {/* Banner */}
      <div className="hero__banner">
        <div className="hero__banner-media">
          {profile.bannerVideoUrl ? (
            <video
              className="hero__banner-video"
              src={profile.bannerVideoUrl}
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <img
              className="hero__banner-video"
              src={profile.bannerImage}
              alt="Cinema editing suite"
            />
          )}
          <div className="hero__banner-overlay" />
        </div>

        {/* Camera HUD */}
        <div className="hero__hud">
          <div className="hud-pill">
            <span className="hud-rec-dot" />
            <span className="hud-text">REC 24.00 FPS</span>
          </div>
          <div className="hud-codec">PRORES 422 HQ · 4K DCI</div>
        </div>

        {/* Center Showreel Trigger */}
        <button
          type="button"
          className="hero__banner-play-btn"
          onClick={onOpenShowreel}
          aria-label="Play Showreel"
        >
          <div className="banner-play-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </div>
          <span className="banner-play-text">Watch 2026 Showreel</span>
        </button>
      </div>

      {/* Overlapping Profile & Copy */}
      <div className="hero__content">
        <div className="hero__profile">
          <div className="hero__avatar-frame">
            <div className="hero__avatar-inner">
              {!avatarError && profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="hero__avatar-img"
                  onError={() => setAvatarError(true)}
                />
              ) : (
                <span>{profile.initials}</span>
              )}
            </div>
            <div className="hero__status-indicator" title="Available for projects">
              <span className="status-ping" />
              <span className="status-core" />
            </div>
          </div>
        </div>

        <div className="hero__info">
          <div className="hero__badge-pill">
            <span className="badge-glow-dot" />
            <span>{profile.badgeText}</span>
          </div>

          <h1 className="hero__name">
            {profile.heroNameLead}{' '}
            <span className="hero__name-accent">{profile.heroNameAccent}</span>
          </h1>

          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__bio">{profile.bio}</p>

          <div className="hero__actions">
            <a
              href="#work"
              className="hero__btn hero__btn--primary"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span>Explore Work</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </a>

            <a
              href="#contact"
              className="hero__btn hero__btn--glow"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span>Start a Project</span>
              <span className="btn-glow-pulse" />
            </a>
          </div>

          <div className="hero__stats-bar">
            {profile.stats.map((stat, idx) => (
              <Fragment key={stat.label}>
                <div className="stat-item">
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
                {idx < profile.stats.length - 1 && <span className="stat-separator" />}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
