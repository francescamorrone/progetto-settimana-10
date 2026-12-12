const OWM = 'https://api.openweathermap.org'
const KEY = import.meta.env.VITE_OWM_KEY
export const ME_URL = 'https://dummyjson.com/auth/me'

export const geoUrl = (q, limit = 3) => `${OWM}/geo/1.0/direct?${new URLSearchParams({ q, limit, appid: KEY })}`

export const owmUrl = (endpoint, lat, lon) =>
    `${OWM}/data/2.5/${endpoint}?${new URLSearchParams({ lat, lon, units: 'metric', lang: 'it', appid: KEY })}`

export const LOGIN_URL = 'https://dummyjson.com/auth/login'

export const cityPath = (c) =>
    `/meteo/${encodeURIComponent(c.name)}?${new URLSearchParams({ lat: c.lat, lon: c.lon, country: c.country ?? '' })}`

export const localTime = (dt, tz, opts = { hour: '2-digit', minute: '2-digit' }) =>
    new Date((dt + tz) * 1000).toLocaleString('it-IT', { ...opts, timeZone: 'UTC' })

export const countryName = (code) => {
    try { return new Intl.DisplayNames(['it'], { type: 'region' }).of(code) } catch { return code }
}
