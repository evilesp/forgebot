---
name: debugging
description: Finding the cause of an error, crash, wrong result or slowness. Load when the first fix did not help.
---
# Finding the cause

## Steps
1. Run the failing command and copy the whole output. No fix before you have seen the error yourself.
2. Read the first error, not the last. Open the file at the line it names.
3. Check what changed: `git log --oneline -5`, `git diff`.
4. Write one guess: "X is wrong because Y; printing Z will show it."
5. Print Z. If the guess is wrong, make a new one. Do not edit code for a guess that was not shown.
6. Fix where the value first becomes wrong, not where it crashes.
7. Run step 1 again. Remove your extra prints.

## Example
```
TypeError: Cannot read properties of undefined (reading 'name')
    at greet (app.js:2:30)
```
Guess: `find` found nothing. Show it:
```js
const users = [{ id: 1, name: 'Ann' }]
const greet = id => {
  const user = users.find(u => u.id === id)
  console.log('id', JSON.stringify(id), 'user', user)
  return `Hello ${user?.name ?? 'stranger'}`
}
greet('1')
```
It prints `id "1" user undefined`: the id arrives as text. Fix at the source: `greet(Number(input))`, not only `?.`.

## Usual causes
| Sign | Look for |
|---|---|
| `undefined` / `None` | a search that found nothing, a missing `await`, a misspelled key |
| `[object Promise]` | missing `await` |
| `"1" + 1 = "11"` | number read as text |
| `ENOENT`, file not found | path relative to another folder |
| `EADDRINUSE` | the port is taken: take another, do not stop unknown programs |
| fails only sometimes | order, time, shared state: run it 50 times |
| slow | measure first; a request or query inside a loop |

## Do not
- Put `try` around the problem to hide it.
- Add waiting time and hope.
- Say "it should work now" without running it.

## Check
- [ ] Tell the user: what was wrong, why, what changed, how you checked it
