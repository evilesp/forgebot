---
name: web-design
description: Designing web pages and interfaces that look made by a good designer - landing pages, dashboards, forms, portfolios, shops. Load before writing HTML or CSS that people will look at.
---
# Pages that look designed

## Decide first, in a few lines for yourself
1. Who looks at it and what should they do there? One main action for each screen.
2. One idea for the look that comes from the subject. A bakery, a law firm and a synthesizer shop must not share a page. Name the idea in one sentence ("a printed train timetable", "labels on spice jars").
3. Type: one typeface with character for headings and one quiet one for text, or one family in two clearly different weights.
4. Color: a background, a text color, one accent. Neutrals get a small tint of the accent. The accent is used for few things.

## What gives away a page nobody designed
Avoid: a purple to blue gradient on white, everything centered, three equal cards with an icon in each, a rounded box around every single thing, emojis as icons, a badge above the headline, headline words in gradient color, shadows on everything, "Welcome to …" as a headline, invented numbers and invented quotes from customers.

## Rules that carry
- **Scale:** few sizes with clear jumps, for example 14, 16, 20, 28, 44, 72. Large headings: line height 1.0 to 1.15, tracking slightly negative. Text: 1.5 to 1.65, 60 to 75 characters in a line.
- **Space:** steps of 4 or 8. Things that belong together stand close, groups stand far apart. When unsure, double the space between sections and halve it within them.
- **Alignment:** choose a grid and stay with it. Left edges line up over the whole page.
- **Contrast:** text at least 4.5 : 1. Light grey on white is not elegance.
- **States:** hover, focus-visible, active, disabled, loading, empty, error. An interface without them is unfinished.
- **Movement:** 150 to 250 ms, `cubic-bezier(.2,.8,.2,1)`, only transform and opacity. One well made entrance is better than ten small effects. Respect `prefers-reduced-motion`.
- **Phones:** build it narrow first. Touch targets of at least 44 px, no sideways scrolling, `clamp()` for headings.
- **Words:** write real text for the real subject. Buttons say what happens ("Book a table", not "Submit").
- **HTML:** button for actions, a for links, label for every field, one h1, alt texts.

## Check
Open it with check_page in a wide and a narrow window and look at the pictures. Ask yourself: what does the eye meet first, and is that the right thing? Does anything touch, overflow or wrap badly? What can go? Click everything that can be clicked. Fix what you find before you hand it over.
