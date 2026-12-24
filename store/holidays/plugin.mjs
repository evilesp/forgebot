// Public holidays from date.nager.at: free, without a key. Only the country code and the year are sent.
const get = async path => {
  const res = await fetch(`https://date.nager.at/api/v3/${path}`, { headers: { 'user-agent': 'ForgeBot' }, signal: AbortSignal.timeout(15000) }).catch(e => {
    throw new Error(`The holiday service cannot be reached (${e.name === 'TimeoutError' ? 'no answer in time' : e.message}).`)
  })
  if (res.status === 204 || res.status === 404) return []
  if (!res.ok) throw new Error(`The holiday service answered ${res.status}.`)
  return res.json()
}
const code = c => {
  const out = String(c ?? '').trim().toUpperCase()
  if (!/^[A-Z]{2}$/.test(out)) throw new Error(`"${c}" is not a country code. Use two letters such as PL, DE, US, GB.`)
  return out
}
const none = c => `No holidays on record for "${c}". The tool holiday_countries lists the codes that work.`
const weekday = day => new Date(`${day}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' })
const line = h => `${h.date} ${weekday(h.date)}: ${h.name}${h.localName && h.localName !== h.name ? ` (${h.localName})` : ''}${h.global ? '' : `, only in ${(h.counties ?? []).join(', ') || 'some regions'}`}${h.types?.length && !h.types.includes('Public') ? `, not a day off (${h.types.join(', ')})` : ''}`

export const tools = {
  holidays: {
    description: 'All public holidays of a country in one year, with the weekday.',
    input: { country: { type: 'string', description: 'Two letters, e.g. PL, DE, US' }, year: { type: 'integer', description: 'Default: this year' } },
    required: ['country'],
    run: async ({ country, year = new Date().getFullYear() }) => {
      const c = code(country)
      const y = Number(year)
      if (!Number.isInteger(y) || y < 1900 || y > 2200) throw new Error(`"${year}" is not a year.`)
      const list = await get(`PublicHolidays/${y}/${c}`)
      if (!list.length) throw new Error(none(c))
      return [`Holidays in ${c}, ${y}:`, ...list.map(line), 'Source: date.nager.at'].join('\n')
    },
  },
  next_holidays: {
    description: 'The next public holidays of a country from today on.',
    input: { country: { type: 'string', description: 'Two letters, e.g. PL' } },
    required: ['country'],
    run: async ({ country }) => {
      const c = code(country)
      const list = await get(`NextPublicHolidays/${c}`)
      if (!list.length) throw new Error(none(c))
      return [`Next holidays in ${c}:`, ...list.slice(0, 6).map(line), 'Source: date.nager.at'].join('\n')
    },
  },
  holiday_countries: {
    description: 'The country codes that have holidays on record.',
    input: {},
    run: async () => (await get('AvailableCountries')).map(c => `${c.countryCode} ${c.name}`).join(', '),
  },
}
