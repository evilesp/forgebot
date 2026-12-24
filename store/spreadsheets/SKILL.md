---
name: spreadsheets
description: CSV files and tables - read, clean, sum, group, export. Use for price lists, budgets, exports and Excel users.
---
# Tables and CSV

## Steps
1. Read the first 5 lines: find the separator (`,` `;` tab), the header and the decimal sign.
2. Write a script; never add up numbers yourself.
3. Write results to a new file. Leave the original as it is.
4. Print how many rows were read and how many skipped.

## Example: total for each city (Python, nothing to install)
`sales.csv`:
```csv
city;price
Gdansk;1 200,50
Lodz;99,90
Gdansk;10
```
The script:
```python
import csv
from decimal import Decimal, InvalidOperation

totals, read, skipped = {}, 0, 0
with open("sales.csv", newline="", encoding="utf-8-sig") as f:
    for row in csv.DictReader(f, delimiter=";"):
        read += 1
        try:
            price = Decimal(row["price"].replace(" ", "").replace("\u00a0", "").replace(",", "."))
        except InvalidOperation:
            skipped += 1
            continue
        totals[row["city"]] = totals.get(row["city"], 0) + price

with open("by-city.csv", "w", newline="", encoding="utf-8-sig") as f:
    out = csv.writer(f, delimiter=";")
    out.writerow(["city", "total"])
    for city, total in sorted(totals.items(), key=lambda x: -x[1]):
        out.writerow([city, str(total).replace(".", ",")])
print(f"rows: {read}, skipped: {skipped}, total: {sum(totals.values())}")
```

## Mistakes
| Mistake | Right way |
|---|---|
| `line.split(",")` | The `csv` module: fields may hold commas |
| `float` for money | `Decimal` |
| `utf-8` and Excel shows odd letters | `utf-8-sig` |
| Postal code `00123` becomes `123` | Keep codes as text |
| `1,234.50` read with the rule above | Here `,` separates thousands: remove it |
| Text from outside starting with `=` | Put `'` before it: Excel would run it |

## Check
- [ ] Total checked a second way
- [ ] Skipped rows shown to the user
