export const dailyForecast = (forecast, todayDt) => {
  const tz = forecast.city.timezone
  const localDate = (dt) => new Date((dt + tz) * 1000)
  const key = (dt) => localDate(dt).toISOString().slice(0, 10)
  const oggi = key(todayDt)

  const giorni = {}
  forecast.list.forEach((s) => {
    const k = key(s.dt)
    if (k !== oggi) giorni[k] = [...(giorni[k] ?? []), s]
  })

  return Object.values(giorni)
    .slice(0, 5)
    .map((slots) => {
      const ora = (s) => localDate(s.dt).getUTCHours()
      const rappr = slots.reduce((a, b) => (Math.abs(ora(b) - 12) < Math.abs(ora(a) - 12) ? b : a))
      return {
        dt: rappr.dt,
        min: Math.round(Math.min(...slots.map((s) => s.main.temp_min))),
        max: Math.round(Math.max(...slots.map((s) => s.main.temp_max))),
        pop: Math.round(Math.max(...slots.map((s) => s.pop)) * 100),
        weather: rappr.weather[0],
      }
    })
}