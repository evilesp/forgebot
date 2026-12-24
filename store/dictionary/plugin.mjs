// Meanings of words from Wiktionary (texts under CC BY-SA). The explanations are in English, the words may be of any language.
const clean = html => String(html ?? '')
  .replace(/<style[\s\S]*?<\/style>/g, '')
  .replace(/<[^>]*>/g, '')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Math.min(Number(n), 0x10ffff)))
  .replace(/&(amp|lt|gt|quot|nbsp);/g, (_, n) => ({ amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ' })[n])
  .replace(/\s+/g, ' ')
  .trim()

const look = async word => {
  const res = await fetch(`https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(word.replace(/ /g, '_'))}`, { headers: { 'user-agent': 'ForgeBot' }, signal: AbortSignal.timeout(15000) }).catch(e => {
    throw new Error(`Wiktionary cannot be reached (${e.name === 'TimeoutError' ? 'no answer in time' : e.message}).`)
  })
  if (res.status === 404) return undefined
  if (!res.ok) throw new Error(`Wiktionary answered ${res.status}.`)
  return res.json()
}

export const tools = {
  define: {
    description: 'What a word means: part of speech, meanings in English, examples.',
    input: { word: { type: 'string', description: 'One word or a short expression' }, language: { type: 'string', description: 'Language of the word, e.g. en, pl, de' } },
    required: ['word'],
    run: async ({ word, language }) => {
      let w = String(word ?? '').trim()
      if (!w || w.length > 80 || /[#<>[\]{}|\n]/.test(w)) throw new Error('Give one word or a short expression.')
      let data = await look(w)
      // "Serendipity" at the start of a sentence means the word written small.
      if (!data && w !== w.toLowerCase()) data = await look((w = w.toLowerCase()))
      if (!data) throw new Error(`Wiktionary has no entry "${w}". Check the spelling.`)
      const code = language ? String(language).trim().toLowerCase() : ''
      const found = Object.entries(data).filter(([key]) => !code || key === code)
      if (code && !found.length) throw new Error(`"${w}" has no entry for the language "${code}". There are: ${Object.keys(data).join(', ')}.`)
      const out = []
      // Without a language, English first and few meanings of each.
      found.sort(([a], [b]) => (b === 'en') - (a === 'en'))
      for (const [, parts] of found.slice(0, code ? 1 : 3))
        for (const part of parts.slice(0, 4)) {
          const meanings = (part.definitions ?? []).map(d => ({ text: clean(d.definition), example: clean(d.examples?.[0]) })).filter(d => d.text).slice(0, code ? 5 : 3)
          if (meanings.length) out.push(`${part.language}, ${part.partOfSpeech}`, ...meanings.map((d, i) => `  ${i + 1}. ${d.text}${d.example && d.example.length < 160 ? ` Example: ${d.example}` : ''}`))
        }
      if (!out.length) throw new Error(`There is an entry "${w}", but without a readable meaning.`)
      const text = out.join('\n')
      return `${w}\n${text.length > 3000 ? `${text.slice(0, 3000)}\n[The rest was cut off.]` : text}\nSource: Wiktionary (CC BY-SA)`
    },
  },
}
