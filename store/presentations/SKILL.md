---
name: presentations
description: Slides as one HTML file that opens in any browser, with keys and printing to PDF. Use for presentations and talks.
---
# Presentations

## Steps
1. Write only the headlines first, one below the other. Read alone they must tell the story.
2. A headline is a statement ("Half of the visitors leave at the price"), not a label ("Results").
3. 6 to 12 slides for ten minutes, at most 30 words on a slide.
4. Copy the file below and add one `<section>` for each headline.
5. Open with check_page and go through every slide.

## Example (works when copied)
```html
<!doctype html><meta charset="utf-8"><title>Talk</title>
<style>
  html,body{margin:0;height:100%;background:#111;overflow:hidden}
  section{position:absolute;left:50%;top:50%;width:1920px;height:1080px;box-sizing:border-box;padding:140px;background:#faf7f2;color:#1d1b18;font:40px/1.4 system-ui,sans-serif;display:none}
  section.on{display:block}
  h1{font-size:96px;line-height:1.1;margin:0 0 60px}
  .big{font-size:300px;font-weight:700;color:#b4461f;line-height:1}
  @media print{@page{size:1920px 1080px;margin:0}html,body{overflow:visible;height:auto}section{display:block;position:static;transform:none!important;break-after:page}}
</style>
<section><h1>The bakery can open on Mondays</h1><p>A plan for the next three months</p></section>
<section><h1>Most people who ask want bread on Monday</h1><div class="big">[n]</div><p>requests in [month]</p></section>
<section><h1>We start with a short trial</h1><ul><li>four Mondays</li><li>mornings only</li></ul></section>
<script>
const slides = [...document.querySelectorAll('section')]
let n = 0
function show(i) {
  n = Math.max(0, Math.min(slides.length - 1, i))
  const s = Math.min(innerWidth / 1920, innerHeight / 1080)
  slides.forEach((el, k) => { el.classList.toggle('on', k === n); el.style.transform = `translate(-50%,-50%) scale(${s})` })
}
addEventListener('keydown', e => {
  if (['ArrowRight', 'PageDown', ' '].includes(e.key)) show(n + 1)
  if (['ArrowLeft', 'PageUp'].includes(e.key)) show(n - 1)
  if (e.key === 'f') document.documentElement.requestFullscreen()
})
addEventListener('click', () => show(n + 1))
addEventListener('resize', () => show(n))
show(0)
</script>
```

## Mistakes
| Mistake | Right way |
|---|---|
| The same list of dots on every slide | A big number, two columns, a diagram, a quote |
| Text below 32 px | Fewer words, larger type |
| Invented numbers | `[n]` and tell the user what to fill in |

## Check
- [ ] Nothing overflows on any slide
- [ ] The last slide says what the listeners should do
