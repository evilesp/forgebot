---
name: code-review
description: Reviewing code or a change before it is kept - real errors, security holes, missing tests. No remarks about taste.
---
# Reviewing code

## Steps
1. See the change: `git status`, `git diff`, `git diff --staged`.
2. Read the whole function around each changed line, and search for who calls it.
3. Go through the table below, line by line.
4. Prove each suspicion with a concrete input, or run it. Drop what you cannot show.
5. Report, most serious first.

## What to look for
| Code | Problem | Right way |
|---|---|---|
| `if (!count)` | 0 is treated as missing | `if (count === undefined)` |
| `items[items.length]` | one past the end | `items[items.length - 1]` |
| `save(data)` with an async `save` | error lost, order wrong | `await save(data)` |
| `catch {}` | failure is invisible | handle it or pass it on |
| `"... WHERE id = " + id` | SQL injection | parameters: `WHERE id = ?` |
| `join(dir, req.query.name)` | `../` leaves the folder | check the resolved path starts with `dir` |
| `el.innerHTML = userText` | script injection | `el.textContent = userText` |
| `def f(items=[]):` | list is shared between calls | `items=None`, then `items or []` |
| `0.1 + 0.2 === 0.3` | false | money in whole cents |
| renamed field or option | other code or old data breaks | search all uses |

## Example of a report
> Must be fixed
> 1. `cart.js:14` - `if (!qty)` rejects a quantity of 0 with "missing". Input `{qty: 0}` gives error 400. Use `qty === undefined`.
>
> Could be better
> 2. `cart.js:30` - no test for an empty cart.

## Mistakes of reviewers
- Guessing without reading the callers.
- Remarks about spacing, names or style.
- Changing files: report, unless asked to fix.

## Check
- [ ] Each finding has file, line, input, result and fix
- [ ] If nothing was found, say so and name what you looked at
