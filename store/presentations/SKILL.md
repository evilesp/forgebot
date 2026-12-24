---
name: presentations
description: Presentations as one HTML file that opens in any browser - slides with keyboard control, ready to show or to print as PDF.
---
# Presentations

## The story first
Write the headlines of all slides one below the other. Read alone, they must tell the whole story. A headline is a statement ("Half of the visitors leave at the price"), not a label ("Results").
- 6 to 12 slides for ten minutes. One thought for each slide.
- Start with what matters to the listeners, end with what they should do.
- At most about 30 words on a slide. What is spoken goes into the notes.
- Never invent numbers, sources or quotes. Mark missing ones clearly as to be filled in.

## The file
One HTML file with everything inside.
- Each slide is a `<section>` of 1920 × 1080, scaled as a whole to the window with `transform: scale()`, so nothing moves on another screen.
- Keys: right, space and Page Down forward; left and Page Up back; Home, End; F for full screen; N for notes. Also click and swipe. The number of the slide stands in the address (`#4`), so reloading keeps the place.
- `@media print { @page { size: 1920px 1080px; margin: 0 } section { break-after: page } }` and all slides visible, so that printing gives a proper PDF.

## The look
- Headline 72 to 110 px, text never below 32 px.
- Vary the slides: a big number, a picture with one line, a comparison of two columns, a simple diagram, a quote. The same list with dots on every slide puts people to sleep.
- Keep the same margins and the same place for headlines all the way through.
- Diagrams as inline SVG with few, large, labelled parts.

## Check
Go through every slide with check_page and look: does anything overflow, is anything too small, does the last slide end well?
