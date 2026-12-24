// Passwords and ids, made on this computer with its random numbers. Nothing is sent anywhere.
import { randomBytes, randomInt, randomUUID } from 'node:crypto'

// Without signs that are easily taken for one another: 0 O, 1 l I.
const SETS = { lower: 'abcdefghijkmnopqrstuvwxyz', upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ', digits: '23456789', symbols: '!#$%&*+-=?@_' }
const whole = (value, fallback, min, max, what) => {
  const n = value === undefined || value === null || value === '' ? fallback : Number(value)
  if (!Number.isInteger(n) || n < min || n > max) throw new Error(`${what} must be a whole number from ${min} to ${max}.`)
  return n
}
const password = (length, sets) => {
  const all = sets.join('')
  // One of each kind, then any, then shuffled.
  const chars = sets.map(s => s[randomInt(s.length)])
  while (chars.length < length) chars.push(all[randomInt(all.length)])
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }
  return chars.join('')
}
/** Version 7 begins with the time, so ids sort in the order they were made. */
const uuid7 = () => {
  const b = randomBytes(16)
  b.writeUIntBE(Date.now(), 0, 6)
  b[6] = (b[6] & 0x0f) | 0x70
  b[8] = (b[8] & 0x3f) | 0x80
  return b.toString('hex').replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5')
}

export const tools = {
  password: {
    description: 'Random passwords made on this computer. Use it instead of inventing one.',
    input: { length: { type: 'integer', description: '8 to 128, default 20' }, count: { type: 'integer', description: '1 to 20, default 1' }, symbols: { type: 'boolean', description: 'With signs like ! # ?, default true' } },
    run: async ({ length, count, symbols = true }) => {
      const n = whole(length, 20, 8, 128, 'length')
      const sets = [SETS.lower, SETS.upper, SETS.digits, ...(symbols === false || symbols === 'false' ? [] : [SETS.symbols])]
      return `${Array.from({ length: whole(count, 1, 1, 20, 'count') }, () => password(n, sets)).join('\n')}\nSave it in a password manager. It is now part of this chat.`
    },
  },
  uuid: {
    description: 'New random UUIDs. Use it instead of inventing one.',
    input: { count: { type: 'integer', description: '1 to 100, default 1' }, sortable: { type: 'boolean', description: 'Version 7, which sorts by time' } },
    run: async ({ count, sortable }) => Array.from({ length: whole(count, 1, 1, 100, 'count') }, sortable === true || sortable === 'true' ? uuid7 : () => randomUUID()).join('\n'),
  },
}
