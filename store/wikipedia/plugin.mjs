// Articles of Wikipedia in any language.
const get = async (language, params) => {
  const lang = String(language ?? 'en').trim().toLowerCase()
  if (!/^[a-z]{2,3}(-[a-z]{2,8})?$/.test(lang) && lang !== 'simple') throw new Error(`"${language}" is not a language code. Use e.g. en, pl, de.`)
  const res = await fetch(`https://${lang}.wikipedia.org/w/api.php?${new URLSearchParams({ format: 'json', formatversion: '2', ...params })}`, { headers: { 'user-agent': 'ForgeBot' }, signal: AbortSignal.timeout(15000) }).catch(e => {
    throw new Error(`Wikipedia in "${lang}" cannot be reached (${e.name === 'TimeoutError' ? 'no answer in time' : 'is the language code right?'}).`)
  })
  if (!res.ok) throw new Error(`Wikipedia answered ${res.status}. Try again later.`)
  const data = await res.json()
  if (data.error) throw new Error(`Wikipedia refused the question: ${data.error.info ?? data.error.code}`)
  return data
}
const plain = text => text.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
const language = { type: 'string', description: 'Code of the language, e.g. en, pl, de. Default en' }
const find = async (query, lang, limit) => (await get(lang, { action: 'query', list: 'search', srsearch: query, srlimit: String(limit) })).query?.search ?? []

export const tools = {
  search: {
    description: 'Find articles of Wikipedia. Gives titles with one line each.',
    input: { query: { type: 'string', description: 'What to look for' }, language },
    required: ['query'],
    run: async ({ query, language }) => {
      const q = String(query ?? '').trim().slice(0, 250)
      if (!q) throw new Error('Give words to look for.')
      const found = await find(q, language, 5)
      return found.length ? `${found.map(r => `- ${r.title}: ${plain(r.snippet)}`).join('\n')}\nRead one with the tool "article" and its exact title.` : 'Nothing found. Try other words, or another language.'
    },
  },
  article: {
    description: 'Read the introduction of a Wikipedia article, or the whole text.',
    input: { title: { type: 'string', description: 'Title of the article' }, language, whole: { type: 'boolean', description: 'true for the whole article' } },
    required: ['title'],
    run: async ({ title, language, whole }) => {
      const name = String(title ?? '').trim()
      if (!name || /[|#<>[\]{}]/.test(name)) throw new Error('Give one title of an article.')
      const all = whole === true || whole === 'true'
      const read = async titles => (await get(language, { action: 'query', prop: 'extracts|info', inprop: 'url', explaintext: '1', redirects: '1', titles, ...(all ? {} : { exintro: '1' }) })).query?.pages?.[0]
      let page = await read(name)
      if (!page || page.missing || !page.extract) {
        const close = await find(name, language, 3)
        throw new Error(close.length ? `There is no article "${name}". Close titles: ${close.map(r => r.title).join('; ')}.` : `There is no article "${name}".`)
      }
      const limit = all ? 12000 : 4000
      return `${page.title}\n${page.fullurl}\n\n${page.extract.slice(0, limit)}${page.extract.length > limit ? '\n[The rest was cut off.]' : ''}`
    },
  },
}
