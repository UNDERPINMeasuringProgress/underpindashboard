function Timeline({ actions }) {
  const sorted = [...actions].sort((a, b) => a.year - b.year)
  return (
    <div className="timeline">
      {sorted.map((a, i) => (
        <div className="timeline-item" key={i}>
          <div className="timeline-row">
            <span className="timeline-year">{a.year}</span>
            <span className="timeline-name">{a.name}</span>
            <span className="timeline-type">{a.type}</span>
            <span className="timeline-invest">{a.investment}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Timeline
