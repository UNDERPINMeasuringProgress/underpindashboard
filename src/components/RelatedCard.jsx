import { IconArrowRight } from './icons.jsx'

function RelatedCard({ related }) {
  const rel = related
  const arrow = rel.direction === 'up' ? '↑' : '↓'
  const cls = rel.good ? 'good' : 'bad'
  return (
    <div className="related-card">
      <div className="related-card__region">{rel.region}</div>
      <div className="related-card__action">{rel.action}</div>
      <div className="related-card__outcome">
        <span className="related-card__outcome-label">{rel.outcomeLabel}</span>
        <span className={`related-card__outcome-value ${cls}`}>
          {arrow} {rel.deltaText}
        </span>
      </div>
      <span className="related-card__explore" title="Illustrative example, not a live link in this prototype">
        Explore {rel.region.split(',')[0]} <IconArrowRight />
      </span>
    </div>
  )
}

export default RelatedCard
