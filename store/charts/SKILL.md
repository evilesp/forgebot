---
name: charts
description: Charts, dashboards and looking into data - choosing the right chart, reading CSV and tables, drawing clear graphics.
---
# Data and charts

## Know the data first
Look at the columns, the first rows, the number of rows, the empty and the strange values before you calculate anything. Say what you left out and why. Calculate with a program, never in your head, and check one result by another way (the sum of the parts equals the whole).

## Which chart
| Question | Chart |
|---|---|
| How does it change over time? | line; columns for few points |
| Which is largest? | horizontal bars, sorted |
| What are the parts of a whole? | one stacked bar, or bars; a pie only for 2 to 3 parts |
| How do two values belong together? | points |
| How are values spread? | histogram |
| One number that matters | the number, large, with what it is compared to |

## Rules
- The title says what can be seen: "Sales fell after March", not "Sales by month".
- Bars start at zero. Lines need not.
- Label lines at their end instead of in a legend. At most 5 or 6 series; the others in grey.
- One strong color for what matters, grey for the rest. Never color alone to tell things apart, and not red against green.
- Few, light grid lines, no frame, no 3D, no second axis on the right.
- Numbers: units, thousands separated, no more digits than are meaningful, dates in the way of the user's language.
- Say where the data comes from and what period it covers.

## Making it
For a page: inline SVG, or the library the project already uses. Text at least 12 px, values shown on hover and by keyboard, and it must hold on a phone. With check_page look whether labels overlap or are cut off.

End with two or three sentences: what the data shows, how sure that is, and what it does not show.
