import { Badge } from 'react-bootstrap'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { localTime } from '../config'
import { scoreLabel, stargazingScore } from '../utils/stargazing'


const StargazingChart = ({ forecast }) => {
  const tz = forecast.city.timezone
  const points = forecast.list
    .filter((s) => s.sys.pod === 'n')
    .map((s) => ({
      t: `${localTime(s.dt, tz, { weekday: 'short' })} - ore: ${localTime(s.dt, tz)}`,
      score: stargazingScore(s),
    }))

  // Caso limite: nessuna fascia notturna nei prossimi 5 giorni (es. sole di mezzanotte)
  if (points.length === 0) {
    return (
      <>
        <h3 className="mb-1">Stargazing Score</h3>
        <div className="text-muted-theme">Nei prossimi giorni non ci sono ore di buio: niente stelle da guardare.</div>
      </>
    )
  }
  const next = points[0]
  const best = points.reduce((a, b) => (b.score > a.score ? b : a))

  return (
    <>
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
        <div>
          <h3 className="mb-1">Osservabilità dei corpi celesti</h3>
          <div className="small text-muted-theme">Solo ore notturne · nuvolosità, visibilità, umidità e vento</div>
        </div>
        <div className="text-end">
          <span className="score-now">{next.score}</span><small className="text-muted-theme"> /100</small>{' '}
          <Badge bg="none" className="badge-score">{scoreLabel(next.score)}</Badge>
          <div className="small text-muted-theme">Prossima fascia buia: {next.t}</div>
          <div className="small text-muted-theme">Momento migliore: {best.t} ({best.score})</div>
        </div>
      </div>
      <div style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={points} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style={{ stopColor: 'var(--accent)', stopOpacity: 0.45 }} />
                <stop offset="100%" style={{ stopColor: 'var(--accent)', stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="4 4" />
            <XAxis dataKey="t" interval="preserveStartEnd" minTickGap={40} tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
            <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
            <Tooltip
              formatter={(v) => [`${v} · ${scoreLabel(v)}`, 'Score']}
              contentStyle={{ background: 'var(--surface-2)', border: 'none', borderRadius: 12, color: 'var(--text)' }}
            />
            <Area type="monotone" dataKey="score" stroke="var(--accent)" strokeWidth={2.5} fill="url(#scoreFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </>
  )
}

export default StargazingChart