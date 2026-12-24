// Exchange rates of the European Central Bank through frankfurter.dev: free, without a key.
const get = async path => {
  const res = await fetch(`https://api.frankfurter.dev/v1/${path}`, { headers: { 'user-agent': 'ForgeBot' }, signal: AbortSignal.timeout(15000) }).catch(e => {
    throw new Error(`The rate service cannot be reached (${e.name === 'TimeoutError' ? 'no answer in time' : e.message}).`)
  })
  if (!res.ok) throw new Error(res.status === 404 || res.status === 422 ? 'Unknown currency or day. Use codes such as EUR, PLN, USD.' : `The rate service answered ${res.status}.`)
  return res.json()
}
const SIGNS = { '€': 'EUR', '$': 'USD', '£': 'GBP', 'zł': 'PLN', '¥': 'JPY' }
const code = c => {
  const text = String(c ?? '').trim()
  const out = SIGNS[text.toLowerCase()] ?? text.toUpperCase()
  if (!/^[A-Z]{3}$/.test(out)) throw new Error(`"${c}" is not a currency code. Use codes such as EUR, PLN, USD.`)
  return out
}
export const tools = {
  convert: {
    description: 'Convert money at the official rate of the European Central Bank, today or on a past day.',
    input: { amount: { type: 'number', description: 'How much' }, from: { type: 'string', description: 'Currency code, e.g. EUR' }, to: { type: 'string', description: 'Code wanted, e.g. PLN, or several: "PLN, USD"' }, day: { type: 'string', description: 'Past day as YYYY-MM-DD; leave out for today' } },
    required: ['amount', 'from', 'to'],
    run: async ({ amount, from, to, day }) => {
      const sum = typeof amount === 'string' ? Number(amount.replace(/\s/g, '').replace(',', '.') || NaN) : amount
      if (typeof sum !== 'number' || !Number.isFinite(sum)) throw new Error(`"${amount}" is not an amount.`)
      const a = code(from)
      const list = [to].flat().flatMap(x => String(x ?? '').split(/[,;]/)).filter(x => x.trim()).map(code)
      if (!list.length) throw new Error('Give the currency wanted in "to".')
      const others = [...new Set(list)].filter(c => c !== a)
      if (!others.length) return `${sum} ${a} = ${sum} ${a}`
      if (day && !/^\d{4}-\d\d-\d\d$/.test(day)) throw new Error('Write the day as YYYY-MM-DD.')
      const r = await get(`${day || 'latest'}?base=${a}&symbols=${others.join(',')}`)
      return [...others.map(c => (r.rates[c] ? `${sum} ${a} = ${(sum * r.rates[c]).toFixed(2)} ${c} (1 ${a} = ${r.rates[c]} ${c})` : `${c}: the bank has no rate for this currency`)), `ECB reference rate of ${r.date}. Banks and exchange offices charge other rates.`].join('\n')
    },
  },
}
