---
name: sql-databases
description: SQL and SQLite - make tables, write queries and reports, change data safely, speed up slow queries.
---
# SQL and databases

## Steps
1. Look first: `sqlite3 app.db .schema` and a `SELECT ... LIMIT 5`.
2. Before changing data make a copy: `sqlite3 app.db ".backup copy.db"`.
3. Run the `WHERE` of an `UPDATE` or `DELETE` as a `SELECT` first.
4. Run the query and read the result.

## Example (SQLite, works when copied)
```sql
PRAGMA foreign_keys = ON;
CREATE TABLE customer (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE sale (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customer(id),
                   cents INTEGER NOT NULL CHECK (cents >= 0), day TEXT NOT NULL);
CREATE INDEX sale_customer ON sale(customer_id);
INSERT INTO customer (id, name) VALUES (1, 'Kim'), (2, 'Ola');
INSERT INTO sale (customer_id, cents, day) VALUES (1, 1250, '2026-03-01'), (1, 800, '2026-04-02');

-- every customer, also those who bought nothing
SELECT c.name, COUNT(s.id) AS sales, COALESCE(SUM(s.cents), 0) / 100.0 AS total
FROM customer c LEFT JOIN sale s ON s.customer_id = c.id
GROUP BY c.id ORDER BY total DESC;

-- sales of each month
SELECT substr(day, 1, 7) AS month, SUM(cents) / 100.0 AS total FROM sale GROUP BY month;
```
From a program: `db.execute("SELECT * FROM sale WHERE day >= ?", (day,))`.

## Mistakes
| Mistake | Right way |
|---|---|
| Input glued into the query | `?` parameters |
| `WHERE x = NULL` | `WHERE x IS NULL` |
| `COUNT(*)` with `LEFT JOIN` counts 1 for none | `COUNT(s.id)` |
| Condition on the right table in `WHERE` | Put it into `ON`, or rows disappear |
| `SUM` of no rows is `NULL` | `COALESCE(SUM(x), 0)` |
| Money as `REAL` | Whole cents |
| Slow query | `EXPLAIN QUERY PLAN ...`; `SCAN` means add an index |

## Check
- [ ] Number of changed or returned rows is what you expect
