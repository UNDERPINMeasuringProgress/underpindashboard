import Sparkline from './Sparkline.jsx'

function ResultTile({ result }) {
  const arrow = result.direction === 'up' ? '↑' : '↓'
  const cls = result.good ? 'good' : 'bad'
  return (
    <div className="result-tile">
      <div className="result-tile__label">{result.label}</div>
      <div className="result-tile__value-row">
        <span className={`result-tile__value ${cls}`}>
          {arrow} {result.deltaText}
        </span>
      </div>
      <div className="result-tile__spark">
        <Sparkline values={result.spark} good={result.good} />
      </div>
    </div>
  )
}

export default ResultTile
