// Public repositories of GitHub, without signing in: 60 questions an hour. Only the name of the repository is sent.
const get = async path => {
  const res = await fetch(`https://api.github.com/${path}`, { headers: { 'user-agent': 'ForgeBot', accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(15000) }).catch(e => {
    throw new Error(`GitHub cannot be reached (${e.name === 'TimeoutError' ? 'no answer in time' : e.message}).`)
  })
  if (res.status === 404) return undefined
  if (res.status === 403 || res.status === 429) throw new Error('GitHub allows no more questions for now. Try again in an hour.')
  if (!res.ok) throw new Error(`GitHub answered ${res.status}.`)
  return res.json()
}
const repo = text => {
  const m = /^(?:https?:\/\/(?:www\.)?github\.com\/)?([A-Za-z0-9][A-Za-z0-9-]{0,38})\/([\w.-]{1,100}?)(?:\.git)?(?:[/?#].*)?$/.exec(String(text ?? '').trim())
  if (!m || /^\.+$/.test(m[2])) throw new Error('Write the repository as owner/name, e.g. nodejs/node.')
  return `${m[1]}/${m[2]}`
}
/** Notes without their links and marks, which take room and say little. */
const plain = text => text.replace(/\[((?:\\.|[^\]\\]|\[[^\]]*\])*)\]\(https?:[^)]*\)/g, '$1').replace(/\\([[\]()])/g, '$1').replace(/<!--[\s\S]*?-->/g, '').replace(/\r/g, '').trim()
const input = { repository: { type: 'string', description: 'owner/name or its github.com address' } }
const missing = name => `There is no public repository "${name}".`

export const tools = {
  repo_info: {
    description: 'About a public GitHub repository: description, language, stars, licence, last change.',
    input,
    required: ['repository'],
    run: async args => {
      const name = repo(args.repository)
      const r = await get(`repos/${name}`)
      if (!r) throw new Error(missing(name))
      return [r.full_name, r.description ?? 'No description.', `Language: ${r.language ?? 'not named'}`, `Stars: ${r.stargazers_count}, forks: ${r.forks_count}, open issues and pull requests: ${r.open_issues_count}`, `Licence: ${r.license?.spdx_id && r.license.spdx_id !== 'NOASSERTION' ? r.license.spdx_id : r.license ? 'own text, see the repository' : 'none given'}`, `Created: ${r.created_at?.slice(0, 10)}, last push: ${r.pushed_at?.slice(0, 10)}${r.archived ? ', archived (no longer maintained)' : ''}`, r.html_url].join('\n')
    },
  },
  repo_releases: {
    description: 'The newest releases of a public GitHub repository, with the notes of the newest.',
    input,
    required: ['repository'],
    run: async args => {
      const name = repo(args.repository)
      const list = await get(`repos/${name}/releases?per_page=4`)
      if (!list) throw new Error(missing(name))
      if (!list.length) return `${name} has no releases.`
      const notes = plain(list[0].body ?? '')
      return list.map((r, i) => `${r.tag_name} (${r.published_at?.slice(0, 10) ?? 'draft'}${r.prerelease ? ', pre-release' : ''}) ${r.html_url}${i === 0 && notes ? `\n${notes.slice(0, 1500)}${notes.length > 1500 ? '\n[Notes cut off.]' : ''}` : ''}`).join('\n')
    },
  },
}
