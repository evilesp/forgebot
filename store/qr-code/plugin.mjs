// QR codes as SVG, made on this computer. Nothing is sent anywhere. Byte mode, level M, versions 1 to 40.
import { writeFileSync } from 'node:fs'
import { isAbsolute } from 'node:path'

// Level M, which survives some damage. Per version: error correction bytes of one block, and the number of blocks.
const ECC = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28]
const BLOCKS = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49]

/** How many bytes a version holds, data and error correction together. */
const room = v => {
  let bits = (16 * v + 128) * v + 64
  if (v >= 2) {
    const n = Math.floor(v / 7) + 2
    bits -= (25 * n - 10) * n - 55
    if (v >= 7) bits -= 36
  }
  return Math.floor(bits / 8)
}
const dataRoom = v => room(v) - ECC[v - 1] * BLOCKS[v - 1]

// Arithmetic of the field GF(256) that Reed and Solomon use.
const times = (a, b) => {
  let out = 0
  for (let i = 7; i >= 0; i--) {
    out = (out << 1) ^ ((out >>> 7) * 0x11d)
    out ^= ((b >>> i) & 1) * a
  }
  return out
}
const divisor = n => {
  const d = Array(n).fill(0)
  d[n - 1] = 1
  let root = 1
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) d[j] = times(d[j], root) ^ (d[j + 1] ?? 0)
    root = times(root, 2)
  }
  return d
}
const remainder = (data, d) => {
  const r = Array(d.length).fill(0)
  for (const byte of data) {
    const f = byte ^ r.shift()
    r.push(0)
    d.forEach((c, i) => (r[i] ^= times(c, f)))
  }
  return r
}

/** The bytes of the text, cut into blocks, with their error correction, in the order they are drawn. */
function codewords(bytes, v) {
  const bits = []
  const put = (value, n) => {
    for (let i = n - 1; i >= 0; i--) bits.push((value >>> i) & 1)
  }
  put(4, 4)
  put(bytes.length, v < 10 ? 8 : 16)
  for (const b of bytes) put(b, 8)
  const capacity = dataRoom(v) * 8
  put(0, Math.min(4, capacity - bits.length))
  put(0, (8 - (bits.length % 8)) % 8)
  for (let pad = 0xec; bits.length < capacity; pad ^= 0xec ^ 0x11) put(pad, 8)
  const data = []
  for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2))

  const count = BLOCKS[v - 1]
  const ecc = ECC[v - 1]
  const short = count - (room(v) % count)
  const size = Math.floor(room(v) / count) - ecc
  const d = divisor(ecc)
  let at = 0
  const blocks = Array.from({ length: count }, (_, i) => {
    const part = data.slice(at, (at += size + (i < short ? 0 : 1)))
    return { part, check: remainder(part, d) }
  })
  const out = []
  for (let i = 0; i <= size; i++) for (const b of blocks) if (i < b.part.length) out.push(b.part[i])
  for (let i = 0; i < ecc; i++) for (const b of blocks) out.push(b.check[i])
  return out
}

const MASKS = [
  (x, y) => (x + y) % 2,
  (_, y) => y % 2,
  x => x % 3,
  (x, y) => (x + y) % 3,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2,
  (x, y) => ((x * y) % 2) + ((x * y) % 3),
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2,
]

/** How hard a picture is to read: long runs, blocks, shapes like the corner marks, uneven share of dark. */
function penalty(grid) {
  const n = grid.length
  let score = 0
  let dark = 0
  for (const line of [...grid, ...grid.map((_, x) => grid.map(row => row[x]))]) {
    const text = line.map(Number).join('')
    for (const run of text.match(/0{5,}|1{5,}/g) ?? []) score += run.length - 2
    score += 40 * (text.match(/(?=10111010000|00001011101)/g)?.length ?? 0)
  }
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      if (grid[y][x]) dark++
      if (x && y && grid[y][x] === grid[y - 1][x] && grid[y][x] === grid[y][x - 1] && grid[y][x] === grid[y - 1][x - 1]) score += 3
    }
  return score + 10 * Math.floor(Math.abs((dark * 100) / (n * n) - 50) / 5)
}

/** The dark and light squares of a QR code, as rows of booleans. */
function matrix(text) {
  const bytes = [...new TextEncoder().encode(text)]
  let v = 1
  while (v <= 40 && 4 + (v < 10 ? 8 : 16) + bytes.length * 8 > dataRoom(v) * 8) v++
  if (v > 40) throw new Error('The text is too long for a QR code.')
  const size = v * 4 + 17
  const grid = Array.from({ length: size }, () => Array(size).fill(false))
  const fixed = Array.from({ length: size }, () => Array(size).fill(false))
  const set = (x, y, on) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return
    grid[y][x] = !!on
    fixed[y][x] = true
  }
  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0)
    set(i, 6, i % 2 === 0)
  }
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]])
    for (let y = -4; y <= 4; y++)
      for (let x = -4; x <= 4; x++) {
        const d = Math.max(Math.abs(x), Math.abs(y))
        set(cx + x, cy + y, d !== 2 && d !== 4)
      }
  if (v > 1) {
    const n = Math.floor(v / 7) + 2
    const step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2
    const at = [6]
    for (let p = size - 7; at.length < n; p -= step) at.splice(1, 0, p)
    for (const cy of at)
      for (const cx of at) {
        if ((cx === 6 && cy === 6) || (cx === 6 && cy === size - 7) || (cx === size - 7 && cy === 6)) continue
        for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(cx + x, cy + y, Math.max(Math.abs(x), Math.abs(y)) !== 1)
      }
  }
  if (v >= 7) {
    let rest = v
    for (let i = 0; i < 12; i++) rest = (rest << 1) ^ ((rest >>> 11) * 0x1f25)
    const bits = (v << 12) | rest
    for (let i = 0; i < 18; i++) {
      const on = (bits >>> i) & 1
      const a = size - 11 + (i % 3)
      const b = Math.floor(i / 3)
      set(a, b, on)
      set(b, a, on)
    }
  }
  const format = mask => {
    // The two bits of the level are 00 for M.
    let rest = mask
    for (let i = 0; i < 10; i++) rest = (rest << 1) ^ ((rest >>> 9) * 0x537)
    const bits = ((mask << 10) | rest) ^ 0x5412
    const bit = i => (bits >>> i) & 1
    for (let i = 0; i <= 5; i++) set(8, i, bit(i))
    set(8, 7, bit(6))
    set(8, 8, bit(7))
    set(7, 8, bit(8))
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i))
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i))
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i))
    set(8, size - 8, true)
  }
  format(0)

  const words = codewords(bytes, v)
  let i = 0
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let step = 0; step < size; step++)
      for (let j = 0; j < 2; j++) {
        const x = right - j
        const y = (right + 1) & 2 ? step : size - 1 - step
        if (!fixed[y][x] && i < words.length * 8) {
          grid[y][x] = !!((words[i >>> 3] >>> (7 - (i & 7))) & 1)
          i++
        }
      }
  }

  const flip = mask => {
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && MASKS[mask](x, y) === 0) grid[y][x] = !grid[y][x]
  }
  let best = 0
  let low = Infinity
  for (let mask = 0; mask < 8; mask++) {
    flip(mask)
    format(mask)
    const score = penalty(grid)
    if (score < low) [low, best] = [score, mask]
    flip(mask)
  }
  flip(best)
  format(best)
  return grid
}

const svg = grid => {
  const n = grid.length + 8
  let d = ''
  grid.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (!row[x]) continue
      let end = x
      while (row[end + 1]) end++
      d += `M${x + 4} ${y + 4}h${end - x + 1}v1h-${end - x + 1}z`
      x = end
    }
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" width="${n * 8}" height="${n * 8}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path fill="#000" d="${d}"/></svg>`
}

export const tools = {
  qr_code: {
    description: 'Make a QR code of a link or text and save it as an SVG picture.',
    input: { text: { type: 'string', description: 'Link or text for the code' }, file: { type: 'string', description: 'Full path of a new .svg file in the working directory' } },
    required: ['text'],
    run: async ({ text, file }) => {
      const t = String(text ?? '')
      if (!t) throw new Error('Give the text of the code.')
      // Longer texts give a code that phones can hardly read.
      if (t.length > 800) throw new Error('Keep the text under 800 characters.')
      const picture = svg(matrix(t))
      if (!file) return picture
      const to = String(file)
      // Only a new picture: nothing that is already there is ever written over.
      if (!isAbsolute(to) || !/\.svg$/i.test(to)) throw new Error('file must be a full path that ends with .svg')
      try {
        writeFileSync(to, picture, { flag: 'wx' })
      } catch (e) {
        throw new Error(e.code === 'EEXIST' ? `${to} already exists. Give another name.` : e.code === 'ENOENT' ? 'That folder does not exist.' : `The file cannot be written (${e.code}).`)
      }
      return `Saved the QR code to ${to}`
    },
  },
}
