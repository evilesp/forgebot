---
name: svg-icons
description: Icons, favicons and simple logos as SVG. Use when asked to draw or fix an icon or a set of icons.
---
# SVG icons

## Steps
1. Use `viewBox="0 0 24 24"` for every icon. Keep shapes between 2 and 22.
2. Use the same opening tag for the whole set (copy it from the example).
3. Draw with 2 to 5 simple shapes: `circle`, `rect rx`, `line`, `path`.
4. Save one file for each icon, named for what it shows: `search.svg`.
5. Show all icons on one HTML page at 16, 24 and 48 px, on light and dark.

## Example: three icons of one set
```html
<!doctype html><meta charset="utf-8"><title>Icons</title>
<style>body{display:flex;gap:24px;padding:24px;color:#1d1d1f}svg{width:48px;height:48px}</style>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Search"><circle cx="11" cy="11" r="7"/><line x1="16" y1="16" x2="21" y2="21"/></svg>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Delete"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Home"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>
```

A file of its own starts with `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" ...>`.

## Path letters
`M x y` move, `L x y` line, `H x` across, `V y` down, `A rx ry 0 0 1 x y` arc, `Z` close. Small letters count from the last point.

## Mistakes
| Mistake | Right way |
|---|---|
| File without `xmlns` | Add it, or the file shows nothing |
| `stroke="black"` | `currentColor`, so dark mode works |
| `viewBox` different in each icon | Always 0 0 24 24 |
| Shapes at the edge | Stay 2 units inside, or lines are cut |
| Long path with many decimals | Simple shapes, whole or half numbers |
| Icon alone in a button, no name | `aria-label` on the button |

## Check
- [ ] Each icon is readable at 16 px
- [ ] Same stroke width and style everywhere
- [ ] Looked at with check_page
