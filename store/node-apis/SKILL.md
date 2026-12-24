---
name: node-apis
description: HTTP APIs, webhooks and small servers with Node.js. Use when building an endpoint or the back end of a page.
---
# Small APIs with Node

## Steps
1. Write the routes: method, path, input, answer.
2. Use the framework of the project; for a new small service `node:http` is enough.
3. Check every input and limit the body size.
4. Listen on `127.0.0.1`.
5. Start it in the background and call every route with `curl`, also wrongly. Then stop it.

## Example: `server.mjs`
```js
import { createServer } from 'node:http'

const notes = []
const send = (res, status, data) => res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(data))

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost')
  if (pathname !== '/notes') return send(res, 404, { error: 'not found' })
  if (req.method === 'GET') return send(res, 200, notes)
  if (req.method !== 'POST') return send(res, 405, { error: 'use GET or POST' })
  try {
    let body = ''
    for await (const chunk of req) {
      body += chunk
      if (body.length > 10_000) return send(res, 413, { error: 'too large' })
    }
    const { text } = JSON.parse(body)
    if (typeof text !== 'string' || !text.trim()) return send(res, 400, { error: 'text is missing' })
    notes.push({ id: notes.length + 1, text: text.trim() })
    send(res, 201, notes.at(-1))
  } catch {
    send(res, 400, { error: 'the body is not valid JSON' })
  }
}).listen(Number(process.env.PORT) || 3456, '127.0.0.1', () => console.log('listening'))
```
Try:
```sh
node server.mjs & pid=$!; sleep 1
curl -i -d '{"text":"hi"}' http://127.0.0.1:3456/notes
curl -i -d 'nonsense' http://127.0.0.1:3456/notes
kill $pid
```

## Mistakes
| Mistake | Right way |
|---|---|
| `req.body` with `node:http` | Read the chunks, as above |
| Two answers to one request | `return` after each `send` |
| `req.url === '/notes'` | Compare `pathname`: there may be a `?query` |
| Keys in the code | `process.env.NAME` |
| Port already taken | Use another port; do not stop unknown programs |

## Check
- [ ] Wrong input gives 4xx and the server keeps running
- [ ] The server you started is stopped
