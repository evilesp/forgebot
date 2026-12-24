---
name: charts
description: Charts and dashboards - pick the chart, read the data, draw it on a web page. Use for numbers, CSV and tables.
---
# Data and charts

## Steps
1. Look at the columns, row count and odd or empty values. Calculate with a program, not in your head.
2. Pick the chart from the table.
3. Write one HTML file with the data inside: the page cannot read files next to it.
4. Title = what can be seen ("Sales fell after March"). Name units, source and period.

| Question | Chart |
|---|---|
| Change over time | line; bars for few points |
| Which is largest | horizontal bars, sorted |
| Parts of a whole | one stacked bar; pie only for 2 or 3 parts |
| Two values together | points |
| Spread of values | histogram |

## Example (works when copied)
```html
<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sales</title>
<body style="font:15px system-ui;margin:24px">
<h1 style="font-size:20px">Sales fell after March</h1>
<div style="position:relative;height:60vh"><canvas id="c" role="img" aria-label="Sales: January 12, February 19, March 21, April 9"></canvas></div>
<p>Thousand EUR, January to April. Source: own accounts.</p>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
<script>
new Chart(document.getElementById('c'), {
  type: 'bar',
  data: { labels: ['Jan', 'Feb', 'Mar', 'Apr'], datasets: [{ data: [12, 19, 21, 9], backgroundColor: ['#9aa5b1', '#9aa5b1', '#9aa5b1', '#c2410c'] }] },
  options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } },
})
</script>
```

For data in 3D use three.js: load the skill 3d-scenes and keep its import map (three 0.170.0 from cdn.jsdelivr.net), its lights and its resize handling.

## Mistakes
| Mistake | Right way |
|---|---|
| `fetch('data.csv')` in the page | Put the data into the script |
| Canvas without a sized parent | `position:relative` and a height on the parent |
| Bars not starting at zero | `beginAtZero: true` |
| A color for every bar | Grey, and one color for what matters |
| Numbers as text `"12"` | Convert to numbers before drawing |

## Check
- [ ] Totals checked a second way
- [ ] Looked at with check_page, wide and narrow; no overlapping labels
- [ ] Say in two sentences what the data shows and what it does not
