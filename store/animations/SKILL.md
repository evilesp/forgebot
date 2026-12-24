---
name: animations
description: Motion on web pages - entrances, hover, scroll, loading. Use when something should move, or moves badly.
---
# Motion with restraint

## Steps
1. Say why it moves: something arrives, changes, or work is going on. No reason, no motion.
2. Animate only `transform` and `opacity`.
3. Time: 150 ms for hover, 350 ms for arriving. Easing `cubic-bezier(.2,.8,.2,1)`.
4. Add the reduced-motion rule.

## Example (works when copied)
```html
<!doctype html><meta charset="utf-8"><title>Motion</title>
<style>
  body{font:17px system-ui;margin:40px}
  .card{padding:20px;margin:16px 0;border:1px solid #ccc;border-radius:10px;transition:transform .15s cubic-bezier(.2,.8,.2,1)}
  .card:hover{transform:translateY(-3px)}
  .js .card{opacity:0;transform:translateY(16px);transition:opacity .35s,transform .35s cubic-bezier(.2,.8,.2,1)}
  .js .card.in{opacity:1;transform:none}
  @media (prefers-reduced-motion:reduce){.card{transition:none!important}.js .card{opacity:1;transform:none}}
</style>
<div class="card">One</div><div class="card">Two</div><div class="card">Three</div>
<script>
document.documentElement.classList.add('js')
const seen = new IntersectionObserver(list => list.forEach((e, i) => {
  if (!e.isIntersecting) return
  setTimeout(() => e.target.classList.add('in'), i * 70)
  seen.unobserve(e.target)
}), { threshold: 0.2 })
document.querySelectorAll('.card').forEach(el => seen.observe(el))
</script>
```

## Mistakes
| Mistake | Right way |
|---|---|
| Animating `width`, `top`, `margin` | `transform: scale / translate` |
| `transition: all` | Name the properties |
| Content hidden without script | Hide only under `.js`, as above |
| `setInterval` for own movement | `requestAnimationFrame` with the passed time |
| `display:none` to `block` with a transition | Change `opacity` and `visibility` |
| Endless motion beside text | Stop after once or twice |

## Check
- [ ] With reduced motion everything is visible and still
- [ ] Clicks work while it moves
