import { useCallback, useEffect, useRef, useState } from 'react'
import { colorLooks } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'

export default function ColorLabSection() {
  const [splitPos, setSplitPos] = useState(50)
  const [activeLookId, setActiveLookId] = useState(colorLooks[0].id)
  const [dragging, setDragging] = useState(false)
  const [headerRef, headerVisible] = useReveal({ threshold: 0.15 })
  const stageRef = useRef(null)

  const activeLook = colorLooks.find((l) => l.id === activeLookId) || colorLooks[0]

  const updatePosition = useCallback((clientX) => {
    if (!stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    if (!rect.width) return
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
    setSplitPos(pct)
  }, [])

  useEffect(() => {
    if (!dragging) return
    const onMouseUp = () => setDragging(false)
    const onMouseMove = (e) => updatePosition(e.clientX)

    window.addEventListener('mouseup', onMouseUp)
    window.addEventListener('mousemove', onMouseMove)
    return () => {
      window.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [dragging, updatePosition])

  const handleKeyDown = (e) => {
    const step = e.shiftKey ? 1 : 5
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setSplitPos((prev) => Math.max(0, prev - step))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setSplitPos((prev) => Math.min(100, prev + step))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setSplitPos(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setSplitPos(100)
    }
  }

  return (
    <section id="grade-studio" className="colorlab-section">
      <div className="colorlab-container">
        <div
          ref={headerRef}
          className={`colorlab-header ${headerVisible ? 'is-visible' : ''}`}
        >
          <div className="colorlab-header-left">
            <span className="section-label">INTERACTIVE COLOR SUITE</span>
            <h2 className="section-title">Color Grading Lab</h2>
            <p className="colorlab-desc">
              Drag the interactive split handle to compare flat S-Log RAW camera footage against
              finished ACES color-graded masters.
            </p>
          </div>

          <div className="look-presets" role="group" aria-label="Color grading look presets">
            {colorLooks.map((look) => (
              <button
                key={look.id}
                type="button"
                className={`look-btn ${activeLookId === look.id ? 'active' : ''}`}
                aria-pressed={activeLookId === look.id}
                onClick={() => setActiveLookId(look.id)}
              >
                <span className="look-dot" />
                <span className="look-name">{look.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div
          ref={stageRef}
          className="comparison-stage"
          role="slider"
          tabIndex={0}
          aria-label="Color grading before and after comparison"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(splitPos)}
          aria-valuetext={`${Math.round(splitPos)}% RAW log, ${100 - Math.round(splitPos)}% graded`}
          onKeyDown={handleKeyDown}
          onMouseDown={(e) => {
            setDragging(true)
            updatePosition(e.clientX)
          }}
          onTouchStart={(e) => {
            if (e.touches && e.touches[0]) {
              updatePosition(e.touches[0].clientX)
            }
          }}
          onTouchMove={(e) => {
            if (e.touches && e.touches[0]) {
              updatePosition(e.touches[0].clientX)
            }
          }}
        >
          {/* Graded Layer */}
          <div
            className="stage-layer stage-layer--graded"
            style={{
              backgroundImage: `url(${activeLook.gradedImage})`,
              filter: activeLook.gradedFilter,
            }}
          >
            <div className="stage-label stage-label--graded">
              <span className="badge-dot badge-dot--green" />
              <span>FINAL GRADED · REC.709</span>
            </div>
          </div>

          {/* RAW Layer */}
          <div
            className="stage-layer stage-layer--raw"
            style={{
              clipPath: `inset(0 ${100 - splitPos}% 0 0)`,
              backgroundImage: `url(${activeLook.rawImage})`,
              filter: activeLook.rawFilter,
            }}
          >
            <div className="stage-label stage-label--raw">
              <span className="badge-dot badge-dot--yellow" />
              <span>RAW CAMERA FLAT LOG</span>
            </div>
          </div>

          {/* Divider Handle */}
          <div className="slider-divider" style={{ left: `${splitPos}%` }}>
            <div className="divider-line" />
            <div className="slider-handle" title="Drag to compare">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
            <div className="divider-line" />
          </div>

          {/* Stage HUD */}
          <div className="stage-hud">
            <div className="hud-pill-mini">
              <span>COLOR SPACE: ACEScc AP1</span>
            </div>
            <div className="hud-pill-mini">
              <span>LUT: {activeLook.name.toUpperCase()}</span>
            </div>
          </div>
        </div>

        <div className="colorlab-footer-bar">
          <span className="hint-text">
            ← Drag, tap, or use arrow keys to reveal color pass →
          </span>
          <span className="specs-text">
            Full 10-Bit 4:2:2 Workflow · DaVinci Resolve Studio Finishing
          </span>
        </div>
      </div>
    </section>
  )
}
