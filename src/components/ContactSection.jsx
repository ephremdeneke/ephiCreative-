import { useState } from 'react'
import { contactData } from '../data/portfolioData'
import { useReveal, useStaggerReveal } from '../hooks/useReveal'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [headerRef, headerVisible] = useReveal({ threshold: 0.2 })
  const { setRef: setChannelRef, isVisible: isChannelVisible } = useStaggerReveal(
    contactData.channels.length,
    { threshold: 0.1, staggerDelay: 80 },
  )

  const handleCopy = (e) => {
    e.preventDefault()
    navigator.clipboard?.writeText(contactData.email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div
          ref={headerRef}
          className={`contact-header ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="section-label">GET IN TOUCH</span>
          <h2 className="contact-heading">
            <span>{contactData.headingLead}</span>
            <span className="heading-accent">{contactData.headingAccent}</span>
          </h2>
          <p className="contact-desc">{contactData.description}</p>

          <div className="contact-cta-bar">
            <a href={`mailto:${contactData.email}`} className="contact-email-btn">
              <span>Send Project Inquiry</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>

            <button type="button" className="contact-copy-btn" onClick={handleCopy}>
              {copied ? '✓ Email Copied' : 'Copy Email Address'}
            </button>
          </div>
        </div>

        <div className="contact-channels-grid">
          {contactData.channels.map((ch, idx) => (
            <a
              key={ch.label}
              ref={setChannelRef(idx)}
              href={ch.href}
              className={`channel-row ${isChannelVisible(idx) ? 'is-visible' : ''}`}
              target={ch.external ? '_blank' : undefined}
              rel={ch.external ? 'noopener noreferrer' : undefined}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div className="channel-left">
                <span className="channel-label">{ch.label}</span>
                <span className="channel-value">{ch.value}</span>
              </div>
              <div className="channel-arrow">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        <div className="contact-qr-section">
          {contactData.qrCards.map((qr) => (
            <div className="qr-card" key={qr.label}>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                  qr.qrData,
                )}&color=e8e8e8&bgcolor=1a1a1a`}
                alt={`${qr.label} QR Code`}
                className="qr-image"
              />
              <span className="qr-label">{qr.label}</span>
              <span className="qr-value">{qr.value}</span>
            </div>
          ))}
        </div>
      </div>

      <footer className="footer">
        <div className="footer-inner">
          <p className="footer-copyright">
            © {new Date().getFullYear()} {contactData.copyrightName}. All rights reserved.
          </p>
          <p className="footer-credit">{contactData.footerCredit}</p>
        </div>
      </footer>
    </section>
  )
}
