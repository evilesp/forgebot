// Units and time zones, reckoned on this computer. Nothing is sent anywhere.
const UNITS = {
  length: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344, nmi: 1852 },
  mass: { mg: 1e-6, g: 0.001, kg: 1, t: 1000, oz: 0.028349523125, lb: 0.45359237, st: 6.35029318 },
  volume: { ml: 0.001, cl: 0.01, l: 1, m3: 1000, tsp: 0.00492892159375, tbsp: 0.01478676478125, cup: 0.2365882365, floz: 0.0295735295625, pt: 0.473176473, gal: 3.785411784, ukgal: 4.54609 },
  area: { cm2: 0.0001, m2: 1, a: 100, ha: 10000, km2: 1e6, ft2: 0.09290304, acre: 4046.8564224, mi2: 2589988.110336 },
  speed: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, kn: 1852 / 3600 },
  time: { ms: 0.001, s: 1, min: 60, h: 3600, day: 86400, week: 604800 },
  data: { bit: 0.125, B: 1, kB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 1024, MiB: 1048576, GiB: 1073741824, TiB: 1099511627776 },
  temperature: { C: 0, F: 0, K: 0 },
}
const ALIAS = { '°c': 'C', celsius: 'C', '°f': 'F', fahrenheit: 'F', kelvin: 'K', kmh: 'km/h', kph: 'km/h', knot: 'kn', knots: 'kn', meter: 'm', meters: 'm', metre: 'm', metres: 'm', kilometer: 'km', kilometers: 'km', kilometre: 'km', kilometres: 'km', kilogram: 'kg', kilograms: 'kg', gram: 'g', grams: 'g', mile: 'mi', miles: 'mi', inch: 'in', inches: 'in', foot: 'ft', feet: 'ft', pound: 'lb', pounds: 'lb', lbs: 'lb', ounce: 'oz', ounces: 'oz', liter: 'l', liters: 'l', litre: 'l', litres: 'l', gallon: 'gal', gallons: 'gal', hour: 'h', hours: 'h', minute: 'min', minutes: 'min', second: 's', seconds: 's', days: 'day', weeks: 'week', 'm²': 'm2', 'km²': 'km2', 'cm²': 'cm2', 'ft²': 'ft2', 'm³': 'm3', 'fl oz': 'floz' }
const all = Object.values(UNITS).flatMap(Object.keys)
function unit(text) {
  const raw = String(text ?? '').trim()
  // As written first, as B and bit differ by their letters only; then without minding capitals.
  const name = all.includes(raw) ? raw : Object.hasOwn(ALIAS, raw.toLowerCase()) ? ALIAS[raw.toLowerCase()] : all.find(u => u.toLowerCase() === raw.toLowerCase())
  const kind = Object.keys(UNITS).find(k => name !== undefined && Object.hasOwn(UNITS[k], name))
  if (!kind) throw new Error(`Unknown unit "${raw}". Known: ${all.join(', ')}.`)
  return { name, kind }
}
const toKelvin = { C: v => v + 273.15, F: v => (v - 32) / 1.8 + 273.15, K: v => v }
const fromKelvin = { C: v => v - 273.15, F: v => (v - 273.15) * 1.8 + 32, K: v => v }
const number = v => String(Number(v.toPrecision(8)))

const ZONES = Intl.supportedValuesOf('timeZone')
/** Large cities that are not in the name of their zone, or only under an old name. */
const CITIES = { beijing: 'Asia/Shanghai', delhi: 'Asia/Kolkata', new_delhi: 'Asia/Kolkata', mumbai: 'Asia/Kolkata', kolkata: 'Asia/Kolkata', kyiv: 'Europe/Kyiv', san_francisco: 'America/Los_Angeles', washington: 'America/New_York', boston: 'America/New_York', seattle: 'America/Los_Angeles', montreal: 'America/Toronto', sao_paulo: 'America/Sao_Paulo', hanoi: 'Asia/Ho_Chi_Minh', kraków: 'Europe/Warsaw', krakow: 'Europe/Warsaw', munich: 'Europe/Berlin', barcelona: 'Europe/Madrid', milan: 'Europe/Rome' }
/** Whether this computer knows a zone by that name, also a newer or older name. */
const known = name => {
  try {
    return new Intl.DateTimeFormat('en-US', { timeZone: name }).resolvedOptions().timeZone && name
  } catch {
    return undefined
  }
}
function zone(text) {
  const raw = String(text ?? '').trim()
  const wanted = raw.toLowerCase().replace(/ /g, '_')
  if (wanted === 'utc' || wanted === 'gmt') return 'UTC'
  const found = ZONES.find(z => z.toLowerCase() === wanted) ?? ZONES.find(z => z.toLowerCase().split('/').pop() === wanted)
  const other = found ?? (Object.hasOwn(CITIES, wanted) ? known(CITIES[wanted]) : raw.includes('/') ? known(raw.replace(/ /g, '_')) : undefined)
  if (other) return other
  throw new Error(`Unknown time zone "${raw}". Use a name such as Europe/Warsaw or America/New_York, or the large city in it.`)
}
/** The clock of a zone at a moment, as numbers. */
const wall = (ms, timeZone) => Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(ms).map(p => [p.type, p.value]))
const offset = (ms, timeZone) => {
  const w = wall(ms, timeZone)
  return Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute) - Math.floor(ms / 60000) * 60000
}
const show = (ms, timeZone) => {
  const minutes = offset(ms, timeZone) / 60000
  const abs = Math.abs(minutes)
  return `${new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(ms)} in ${timeZone} (UTC${minutes < 0 ? '-' : '+'}${String(Math.floor(abs / 60)).padStart(2, '0')}:${String(abs % 60).padStart(2, '0')})`
}

export const tools = {
  convert_units: {
    description: 'Convert a number between units: length, mass, volume, area, speed, time, data, temperature.',
    input: { value: { type: 'number', description: 'Number to convert' }, from: { type: 'string', description: 'e.g. km, lb, C, GiB' }, to: { type: 'string', description: 'e.g. mi, kg, F, GB' } },
    required: ['value', 'from', 'to'],
    run: async ({ value, from, to }) => {
      const v = typeof value === 'string' ? Number(value.trim().replace(',', '.')) : value
      if (typeof v !== 'number' || !Number.isFinite(v) || String(value).trim() === '') throw new Error(`"${value}" is not a number.`)
      const a = unit(from)
      const b = unit(to)
      if (a.kind !== b.kind) throw new Error(`${a.name} is a unit of ${a.kind}, ${b.name} of ${b.kind}. They cannot be converted.`)
      if (a.kind === 'temperature' && toKelvin[a.name](v) < -1e-9) throw new Error('That is below absolute zero.')
      const out = a.kind === 'temperature' ? fromKelvin[b.name](toKelvin[a.name](v)) : (v * UNITS[a.kind][a.name]) / UNITS[a.kind][b.name]
      return `${number(v)} ${a.name} = ${number(out)} ${b.name}`
    },
  },
  time_in: {
    description: 'The date and time now in a city or time zone.',
    input: { zone: { type: 'string', description: 'e.g. Tokyo, Europe/Warsaw, UTC' } },
    required: ['zone'],
    run: async args => show(Date.now(), zone(args.zone)),
  },
  convert_time: {
    description: 'A clock time of one city as the clock of another, summer time included.',
    input: { time: { type: 'string', description: 'HH:MM for today, or YYYY-MM-DD HH:MM' }, from: { type: 'string', description: 'City or zone of that time' }, to: { type: 'string', description: 'City or zone wanted' } },
    required: ['time', 'from', 'to'],
    run: async ({ time, from, to }) => {
      const a = zone(from)
      const b = zone(to)
      const m = /^(?:(\d{4})-(\d\d)-(\d\d)[ T])?(\d{1,2}):(\d\d)$/.exec(String(time ?? '').trim())
      if (!m || m[4] > 23 || m[5] > 59) throw new Error('Write the time as HH:MM or YYYY-MM-DD HH:MM, in 24 hours.')
      const today = wall(Date.now(), a)
      const [y, mo, d] = m[1] ? [+m[1], +m[2], +m[3]] : [+today.year, +today.month, +today.day]
      const local = Date.UTC(y, mo - 1, d, +m[4], +m[5])
      const check = new Date(local)
      if (check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) throw new Error('There is no such date.')
      // The difference to UTC depends on the moment, so it is looked up again at the first guess.
      const ms = local - offset(local - offset(local, a), a)
      const w = wall(ms, a)
      const skipped = +w.hour !== +m[4] || +w.minute !== +m[5] ? '\nThat time does not exist there: the clocks skip it when they go forward.' : ''
      return `${show(ms, a)}\n= ${show(ms, b)}${skipped}`
    },
  },
}
