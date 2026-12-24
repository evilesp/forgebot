// Articles of Wikipedia in any language.
const get = async (lang, params) => {
  const res = await fetch(`https://${/^[a-z-]{2,12}$/.test(lang) ? lang : 'en'}.wikipedia.org/w/api.php?${new URLSearchParams({ format: 'json', formatversion: '2', ...params })}`, { headers: { 'user-agent': 'ForgeBot plugin' }, signal: AbortSignal.timeout(15000) })
  if (!res.ok) throw new Error(`Wikipedia answered ${res.status}.`)
  return res.json()
}
const language = { type: 'string', description: 'Code of the language, e.g. en, pl, de' }
export const tools = {
  search: {
    description: 'Search Wikipedia. Gives titles with a short extract.',
    input: { query: { type: 'string', description: 'What to look for' }, language },
    required: ['query'],
    run: async ({ query, language = 'en' }) => {
      const { query: found } = await get(language, { action: 'query', list: 'search', srsearch: query, srlimit: '8' })
      return found?.search?.length ? found.search.map(r => `- ${r.title}: ${r.snippet.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&')}`).join('\n') : 'Nothing found.'
    },
  },
  article: {
    description: 'Read an article of Wikipedia as plain text.',
    input: { title: { type: 'string', description: 'Exact title' }, language, whole: { type: 'boolean', description: 'The whole article instead of the introduction' } },
    required: ['title'],
    run: async ({ title, language = 'en', whole }) => {
      const { query } = await get(language, { action: 'query', prop: 'extracts|info', inprop: 'url', explaintext: '1', redirects: '1', titles: title, ...(whole ? {} : { exintro: '1' }) })
      const page = query?.pages?.[0]
      if (!page || page.missing || !page.extract) throw new Error(`There is no article "${title}". Use search first.`)
      return `${page.title}\n${page.fullurl}\n\n${page.extract.slice(0, 24000)}${page.extract.length > 24000 ? '\n[The rest was cut off.]' : ''}`
    },
  },
}
