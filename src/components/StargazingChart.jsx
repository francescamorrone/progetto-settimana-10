import { Badge } from 'react-bootstrap'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { localTime } from '../config'
import { scoreLabel, stargazingScore } from '../utils/stargazing'

const StargazingChart = ({ forecast }) => {
  const tz = forecast.city.timezone

  const points = forecast.list.map((s) => ({
    t: localTime(s.dt, tz, { weekday: 'short', hour: '2-digit' }),
    score: stargazingScore(s),
  }))

  const now = points[0].score

  const best = points.reduce((a, b) => (b.score > a.score ? b : a))

  return (
    <>
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">

        <div>
          <h3 className="mb-1">Osservabilità dei corpi celesti</h3>
          <div className="small text-muted-theme">Nuvolosità, visibilità, umidità e vento nei prossimi 5 giorni</div>
        </div>

        <div className="text-end">
          <span className="score-now">{now}</span><small className="text-muted-theme"> /100</small>{' '}
          <Badge bg="none" className="badge-score"> {scoreLabel(now)} </Badge>
          <div className="small text-muted-theme">Il momento migliore: {best.t} ({best.score})</div>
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
            <XAxis dataKey="t" interval={7} tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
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
