import { aboutData } from '../data/portfolioData'
import { useReveal, useStaggerReveal } from '../hooks/useReveal'

export default function AboutSection() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.15 })
  const [quoteRef, quoteVisible] = useReveal({ threshold: 0.15 })
  const { setRef: setPillarRef, isVisible: isPillarVisible } = useStaggerReveal(
    aboutData.pillars.length,
    { threshold: 0.1 },
  )
  const { setRef: setDisciplineRef, isVisible: isDisciplineVisible } = useStaggerReveal(
    aboutData.disciplines.length,
    { threshold: 0.1 },
  )
  const { setRef: setExpRef, isVisible: isExpVisible } = useStaggerReveal(
    aboutData.experience.length,
    { threshold: 0.1 },
  )

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div ref={headerRef} className={`about-header ${headerVisible ? 'is-visible' : ''}`}>
          <span className="section-label">PHILOSOPHY &amp; BACKGROUND</span>
          <h2 className="section-title">{aboutData.heading}</h2>
        </div>

        <div ref={quoteRef} className={`about-quote-box ${quoteVisible ? 'is-visible' : ''}`}>
          <blockquote className="about-quote">{aboutData.quote}</blockquote>
          <span className="quote-author">{aboutData.quoteAuthor}</span>
        </div>

        <div className="about-split-grid">
          <div className="about-bio-column">
            <h3 className="column-title">The Editor</h3>
            {aboutData.bioParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="about-focus-column">
            <h3 className="column-title">Core Disciplines</h3>
            <ul className="focus-list">
              {aboutData.disciplines.map((item, idx) => (
                <li
                  key={item}
                  ref={setDisciplineRef(idx)}
                  className={`focus-item ${isDisciplineVisible(idx) ? 'is-visible' : ''}`}
                  style={{ transitionDelay: `${idx * 80}ms` }}
                >
                  <span className="focus-dot" />
                  <span className="focus-text">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="about-pillars-grid">
          {aboutData.pillars.map((pillar, idx) => (
            <div
              key={pillar.number}
              ref={setPillarRef(idx)}
              className={`pillar-card ${isPillarVisible(idx) ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${idx * 120}ms` }}
            >
              <span className="pillar-num">{pillar.number}</span>
              <h4 className="pillar-title">{pillar.title}</h4>
              <p className="pillar-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Experience Timeline */}
        <div className="experience-block">
          <h3 className="column-title">Experience</h3>
          <div className="experience-list">
            {aboutData.experience.map((exp, idx) => (
              <div
                key={`${exp.period}-${exp.role}`}
                ref={setExpRef(idx)}
                className={`experience-row ${isExpVisible(idx) ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <span className="experience-period">{exp.period}</span>
                <div className="experience-main">
                  <h4 className="experience-role">{exp.role}</h4>
                  <span className="experience-company">{exp.company}</span>
                  <p className="experience-detail">{exp.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
