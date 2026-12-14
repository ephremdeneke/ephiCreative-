import { marqueeItems } from '../data/portfolioData'

export default function Marquee() {
  return (
    <div className="marquee-wrapper" aria-hidden="true">
      <div className="marquee-track">
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div className="marquee-item" key={`${item}-${idx}`}>
            <span className="marquee-dot" />
            <span className="marquee-text">{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
