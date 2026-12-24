---
name: web-design
description: Web pages, landing pages, forms and dashboards that look designed. Load before writing HTML or CSS people will see.
---
# Pages that look designed

## Steps
1. Decide: who looks, and the one thing they should do (book, buy, write).
2. Name one idea for the look from the subject ("a printed timetable", "labels on jars").
3. Choose a background, a text color and one accent. Keep them as variables.
4. Order: headline that says what it is, one button, proof, three details, how it works, questions, the same button.
5. Write real text for the subject. Missing facts stay as `[price]`.
6. Open with check_page, wide and narrow.

## Example: a start that holds up (works when copied)
```html
<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Morning bread, delivered</title>
<style>
  :root{--bg:#fbf7f0;--ink:#221c15;--accent:#8a3b12}
  *{box-sizing:border-box}body{margin:0;font:17px/1.6 system-ui,sans-serif;background:var(--bg);color:var(--ink)}
  main{max-width:68rem;margin:auto;padding:clamp(20px,6vw,72px)}
  h1{font:700 clamp(2.4rem,8vw,5rem)/1.02 Georgia,serif;letter-spacing:-.02em;margin:0 0 .4em;max-width:12ch}
  .go{display:inline-block;padding:14px 28px;border-radius:6px;background:var(--accent);color:#fff;text-decoration:none}
  .go:hover{filter:brightness(1.15)}.go:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  .three{display:grid;gap:40px;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));margin:96px 0;border-top:1px solid #0002;padding-top:32px}
</style>
<main>
  <h1>Bread at your door by seven</h1>
  <p>Sourdough from our own oven, [days].</p>
  <a class="go" href="#order">Order for tomorrow</a>
  <section class="three">
    <article><h2>Baked at night</h2><p>Out of the oven at [time].</p></article>
    <article><h2>Your street</h2><p>We deliver in [district].</p></article>
    <article><h2>No subscription</h2><p>Order when you like.</p></article>
  </section>
  <section id="order"><h2>Order</h2><p>Call [phone] before [time].</p></section>
</main>
```

## Mistakes
| Looks like no one designed it | Do instead |
|---|---|
| Purple gradient, everything centered | One accent, text aligned left |
| Three cards with icons and emoji | Columns of real text |
| "Welcome to our website" | Say what it is |
| Invented customers and numbers | `[to fill in]` |
| Light grey text | Contrast 4.5 : 1 or more |
| Buttons that lead nowhere | Every `href="#x"` has an `id="x"` |

## Check
- [ ] First screen says what it is and what to do
- [ ] No sideways scrolling at 360 px
