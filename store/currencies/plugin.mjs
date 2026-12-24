// Exchange rates of the European Central Bank through frankfurter.dev: free, without a key.
const get = async path => {
  const res = await fetch(`https://api.frankfurter.dev/v1/${path}`, { signal: AbortSignal.timeout(15000) })
  if (!res.ok) throw new Error(res.status === 404 || res.status === 422 ? 'Unknown currency or day. Use codes such as EUR, PLN, USD.' : `The rate service answered ${res.status}.`)
  return res.json()
}
const code = c => {
  const out = String(c).trim().toUpperCase()
  if (!/^[A-Z]{3}$/.test(out)) throw new Error(`"${c}" is not a currency code. Use codes such as EUR, PLN, USD.`)
  return out
}
export const tools = {
  convert: {
    description: 'Convert money between currencies at the reference rate of the European Central Bank, today or on a past day.',
    input: { amount: { type: 'number', description: 'Amount' }, from: { type: 'string', description: 'Code, e.g. EUR' }, to: { type: 'array', items: { type: 'string' }, description: 'One or more codes' }, day: { type: 'string', description: 'YYYY-MM-DD, for a past day' } },
    required: ['amount', 'from', 'to'],
    run: async ({ amount, from, to, day }) => {
      const a = code(from)
      const list = [to].flat().map(code)
      const others = list.filter(c => c !== a)
      if (!others.length) return `${amount} ${a}`
      if (day && !/^\d{4}-\d\d-\d\d$/.test(day)) throw new Error('Write the day as YYYY-MM-DD.')
      const r = await get(`${day ?? 'latest'}?base=${a}&symbols=${others.join(',')}`)
      return [...others.map(c => (r.rates[c] ? `${amount} ${a} = ${(amount * r.rates[c]).toFixed(2)} ${c} (1 ${a} = ${r.rates[c]} ${c})` : `${c}: no rate`)), `Reference rate of the European Central Bank for ${r.date}. Banks and exchange offices take their own rates.`].join('\n')
    },
  },
}
