---
name: diagrams
description: Flow charts, architecture, sequences and timelines as SVG in HTML. Use when something is easier to show than to tell.
---
# Diagrams

## Steps
1. List the boxes and the arrows as text first. At most 8 boxes.
2. Put box number i at `x = 20 + i * 180`, width 140, height 50. A second row is 120 lower.
3. An arrow starts at the right edge of one box (`x + 140`) and ends at the left edge of the next.
4. Set the `viewBox` so that all boxes fit: last x + 160 wide.
5. Label an arrow with one or two words above its middle.

## Example (works when copied)
```html
<!doctype html><meta charset="utf-8"><title>Sign in</title>
<svg viewBox="0 0 540 110" width="100%" style="max-width:810px;font:14px system-ui" role="img" aria-label="The page sends the password to the server, which asks the database">
  <defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#555"/></marker></defs>
  <g stroke="#555" stroke-width="1.5" marker-end="url(#a)">
    <line x1="160" y1="55" x2="200" y2="55"/>
    <line x1="340" y1="55" x2="380" y2="55"/>
  </g>
  <g fill="#fff" stroke="#222"><rect x="20" y="30" width="140" height="50" rx="8"/><rect x="200" y="30" width="140" height="50" rx="8"/><rect x="380" y="30" width="140" height="50" rx="8"/></g>
  <g text-anchor="middle" dominant-baseline="central" fill="#111"><text x="90" y="55">Page</text><text x="270" y="55">Server</text><text x="450" y="55">Database</text></g>
  <g text-anchor="middle" fill="#555" font-size="11"><text x="180" y="22">password</text><text x="360" y="22">lookup</text></g>
</svg>
```

## Mistakes
| Mistake | Right way |
|---|---|
| Text runs out of the box | At most 16 letters, else two `<text>` lines |
| Arrow head hidden under the box | End the line at the edge, `refX="9"` |
| `<br>` inside `<text>` | SVG has none: use `<tspan x="..." dy="18">` |
| Arrows cross boxes | Move a box to a second row |
| `&` or `<` in a label | Write `&amp;` and `&lt;` |

## Check
- [ ] Every arrow goes from the right box to the right box
- [ ] Looked at with check_page: nothing cut off or on top of each other
