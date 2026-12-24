---
name: testing
description: Writing automatic tests and fixing a bug for good. Use when adding tests or checking new code.
---
# Tests worth keeping

## Steps
1. Find the test tool of the project: `package.json`, `pyproject.toml`, the test folder. Use it.
2. For a function: one normal case, the edges (empty, 0, very large), one wrong input.
3. For a bug: write the test first and see it fail. Then fix.
4. Run the tests and read the output.

## Example, Node (nothing to install): `price.test.mjs`
```js
import test from 'node:test'
import assert from 'node:assert/strict'

// in a project: import { total } from './price.mjs'
const total = (items, tax) => {
  if (tax < 0) throw new RangeError('tax below zero')
  return Math.round(items.reduce((sum, i) => sum + i.cents * i.count, 0) * (1 + tax))
}

test('adds items and tax', () => assert.equal(total([{ cents: 250, count: 2 }], 0.1), 550))
test('an empty cart costs nothing', () => assert.equal(total([], 0.23), 0))
test('refuses tax below zero', () => assert.throws(() => total([], -1), RangeError))
```
Run: `node --test price.test.mjs`

## Example, Python: `test_slug.py`
```python
import unittest

def slug(text):
    return "-".join(text.lower().split())

class SlugTest(unittest.TestCase):
    def test_spaces_become_one_dash(self):
        self.assertEqual(slug("  Two   Words "), "two-words")

    def test_empty(self):
        self.assertEqual(slug(""), "")

if __name__ == "__main__":
    unittest.main()
```
Run: `python3 -m unittest test_slug`

## Mistakes
| Mistake | Right way |
|---|---|
| `assert.equal` on objects | `assert.deepEqual` |
| Async test without `await` | `await assert.rejects(...)` |
| Test copies the code to compute the expected value | Write the expected value by hand |
| Test needs the network or today's date | Pass them in |
| Changing the test until it passes | Find out which side is wrong |

## Check
- [ ] The test can fail, and all pass now
- [ ] Say what is not tested
