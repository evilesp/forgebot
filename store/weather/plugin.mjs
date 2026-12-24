// Weather from open-meteo.com: free, without a key.
const get = async url => {
  const res = await fetch(url, { headers: { 'user-agent': 'ForgeBot' }, signal: AbortSignal.timeout(15000) }).catch(e => {
    throw new Error(`The weather service cannot be reached (${e.name === 'TimeoutError' ? 'no answer in time' : e.message}).`)
  })
  if (!res.ok) throw new Error(`The weather service answered ${res.status}.`)
  return res.json()
}
const SKY = { 0: 'clear', 1: 'mostly clear', 2: 'partly cloudy', 3: 'overcast', 45: 'fog', 48: 'freezing fog', 51: 'light drizzle', 53: 'drizzle', 55: 'heavy drizzle', 56: 'freezing drizzle', 57: 'freezing drizzle', 61: 'light rain', 63: 'rain', 65: 'heavy rain', 66: 'freezing rain', 67: 'freezing rain', 71: 'light snow', 73: 'snow', 75: 'heavy snow', 77: 'snow grains', 80: 'light showers', 81: 'showers', 82: 'heavy showers', 85: 'snow showers', 86: 'heavy snow showers', 95: 'thunderstorm', 96: 'thunderstorm with hail', 99: 'thunderstorm with hail' }

export const tools = {
  forecast: {
    description: 'Weather now and for the next days in a city, with weekdays.',
    input: { place: { type: 'string', description: 'City, best with the country: "Kraków, Poland"' }, days: { type: 'integer', description: '1 to 14, default 3 (today and two more)' } },
    required: ['place'],
    run: async ({ place, days = 3 }) => {
      const [name, ...rest] = String(place ?? '').split(',').map(s => s.trim())
      if (!name) throw new Error('Give the name of a city.')
      const { results = [] } = await get(`https://geocoding-api.open-meteo.com/v1/search?count=10&name=${encodeURIComponent(name)}`)
      const hint = rest.join(' ').toLowerCase()
      const at = (hint && results.find(r => [r.country, r.admin1, r.country_code].some(x => x && hint.includes(x.toLowerCase())))) || results[0]
      if (!at) throw new Error(`There is no place called "${name}". Try the English or the local name.`)
      const n = Math.min(14, Math.max(1, Math.round(Number(days)) || 3))
      const w = await get(`https://api.open-meteo.com/v1/forecast?latitude=${at.latitude}&longitude=${at.longitude}&timezone=auto&forecast_days=${n}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,precipitation&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset`)
      const c = w.current
      const d = w.daily
      return [
        `${at.name}${at.admin1 ? `, ${at.admin1}` : ''}, ${at.country}. Local time ${c.time.replace('T', ' ')}.`,
        `Now: ${c.temperature_2m} °C, feels like ${c.apparent_temperature} °C, ${SKY[c.weather_code] ?? 'unknown'}, wind ${c.wind_speed_10m} km/h, humidity ${c.relative_humidity_2m} %.`,
        ...d.time.map((day, i) => `${day} ${new Date(`${day}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' })}: ${SKY[d.weather_code[i]] ?? 'unknown'}, ${d.temperature_2m_min[i]} to ${d.temperature_2m_max[i]} °C, precipitation ${d.precipitation_sum[i]} mm (chance ${d.precipitation_probability_max[i] ?? '?'} %), wind up to ${d.wind_speed_10m_max[i]} km/h, sun ${d.sunrise[i].slice(11)} to ${d.sunset[i].slice(11)}`),
        'Source: open-meteo.com',
      ].join('\n')
    },
  },
}
