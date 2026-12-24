---
name: accessibility
description: Forms, menus, dialogs and pages that work by keyboard and screen reader. Use when building or checking them.
---
# Accessible pages

## Steps
1. `button` for actions, `a href` for links, `label` for every field, one `h1`.
2. `<html lang="...">`, `alt` on every picture (`alt=""` if it only decorates).
3. Go through the page with Tab, Enter, Space, Escape.
4. Keep a visible focus ring. Text contrast 4.5 : 1.

## Example: form with an error, and a dialog (works when copied)
```html
<!doctype html><html lang="en"><meta charset="utf-8"><title>Sign up</title>
<style>:focus-visible{outline:3px solid #1a5fd0;outline-offset:2px}[role=alert]{color:#a4161a}</style>
<h1>Sign up</h1>
<form id="f" novalidate>
  <label for="mail">E-mail</label>
  <input id="mail" type="email" autocomplete="email" required aria-describedby="err">
  <p id="err" role="alert"></p>
  <button type="submit">Sign up</button>
</form>
<dialog id="d" aria-labelledby="t"><h2 id="t">Thank you</h2><form method="dialog"><button>Close</button></form></dialog>
<script>
const f = document.getElementById('f'), mail = document.getElementById('mail'), err = document.getElementById('err')
f.addEventListener('submit', e => {
  e.preventDefault()
  const ok = mail.validity.valid
  mail.setAttribute('aria-invalid', String(!ok))
  err.textContent = ok ? '' : 'Write the address like name@example.com.'
  if (ok) document.getElementById('d').showModal()
  else mail.focus()
})
</script>
```

## Mistakes
| Mistake | Right way |
|---|---|
| `<div onclick>` | `<button>` |
| `placeholder` instead of a label | `<label for>` |
| `outline: none` | Keep or replace the ring |
| Own dialog from divs | `<dialog>` with `showModal()` |
| Error shown only in red | Also text, linked by `aria-describedby` |
| Icon button without name | `aria-label="Close"` |
| `tabindex="3"` | Only `0` or `-1` |

## Check
- [ ] Everything works without a mouse
- [ ] Say what was not tried with a real screen reader
