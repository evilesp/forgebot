// Books from Open Library (openlibrary.org): free, without a key. Only what is searched for is sent.
const get = async path => {
  const res = await fetch(`https://openlibrary.org/${path}`, { headers: { 'user-agent': 'ForgeBot' }, signal: AbortSignal.timeout(20000) }).catch(e => {
    throw new Error(`Open Library cannot be reached (${e.name === 'TimeoutError' ? 'no answer in time' : e.message}).`)
  })
  if (res.status === 404) return undefined
  if (!res.ok) throw new Error(`Open Library answered ${res.status}. Try again later.`)
  return res.json()
}
/** The last digit of an ISBN follows from the others, which catches typing mistakes. */
const right = n => [...n].reduce((sum, c, i) => sum + (c === 'X' ? 10 : Number(c)) * (n.length === 10 ? 10 - i : i % 2 ? 3 : 1), 0) % (n.length === 10 ? 11 : 10) === 0
const line = b => `- ${b.title}${b.author_name?.length ? ` by ${b.author_name.slice(0, 3).join(', ')}` : ''}${b.first_publish_year ? `, ${b.first_publish_year}` : ''} https://openlibrary.org${b.key}`

export const tools = {
  find_books: {
    description: 'Search books by words of the title, by author, or both.',
    input: { query: { type: 'string', description: 'Words of the title or subject' }, author: { type: 'string', description: 'Name of the author' } },
    run: async ({ query, author }) => {
      const q = String(query ?? '').trim().slice(0, 200)
      const who = String(author ?? '').trim().slice(0, 100)
      if (!q && !who) throw new Error('Give query or author.')
      const found = await get(`search.json?${new URLSearchParams({ ...(q && { q }), ...(who && { author: who }), limit: '8', fields: 'key,title,author_name,first_publish_year' })}`)
      return found?.docs?.length ? [...found.docs.map(line), `${found.docs.length} of ${found.numFound}. Source: openlibrary.org`].join('\n') : 'No book found. Try fewer words, or the original title.'
    },
  },
  book_by_isbn: {
    description: 'Title, author, publisher and pages of the book with an ISBN.',
    input: { isbn: { type: 'string', description: '10 or 13 digits' } },
    required: ['isbn'],
    run: async ({ isbn }) => {
      const n = String(isbn ?? '').replace(/[\s-]/g, '').toUpperCase()
      if (!/^(\d{9}[\dX]|\d{13})$/.test(n)) throw new Error('An ISBN has 10 or 13 digits.')
      if (!right(n)) throw new Error(`The last digit of ${n} does not fit: one of the digits is wrong.`)
      const book = await get(`isbn/${n}.json`)
      if (!book) throw new Error(`Open Library does not know the ISBN ${n}.`)
      // The edition names its authors only by their address.
      const keys = (book.authors ?? []).map(a => a.key).filter(k => /^\/authors\/OL\d+A$/.test(k))
      let authors = (await Promise.all(keys.slice(0, 3).map(k => get(`${k.slice(1)}.json`).catch(() => undefined)))).map(a => a?.name).filter(Boolean)
      if (!authors.length) authors = (await get(`search.json?${new URLSearchParams({ isbn: n, fields: 'author_name', limit: '1' })}`).catch(() => undefined))?.docs?.[0]?.author_name ?? []
      return [`Title: ${book.title}${book.subtitle ? `: ${book.subtitle}` : ''}`, authors.length && `Author: ${authors.join(', ')}`, book.publishers?.length && `Publisher: ${book.publishers.join(', ')}`, book.publish_date && `Published: ${book.publish_date}`, book.number_of_pages && `Pages: ${book.number_of_pages}`, `ISBN: ${n}`, `https://openlibrary.org${book.key}`].filter(Boolean).join('\n')
    },
  },
}
