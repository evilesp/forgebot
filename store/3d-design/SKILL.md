---
name: 3d-design
description: Real 3D objects for printing - holders, boxes, brackets, toys, spare parts. Load before using make_solid.
---
# Designing 3D objects

If make_solid is not among your tools, call more_tools with the group "solid" first.

## Steps
1. Get the sizes that must fit (phone, pipe, shelf). Ask for all missing ones at once.
2. Write them as named values at the top, in millimeters.
3. Think: what is added, what is cut away, which side lies on the print bed (z = 0).
4. Call make_solid with a path ending in `.scad`.
5. Look at all four pictures and the reported size and number of bodies. Correct and call again.

## Example: box for small parts, 60 × 40 × 25 mm
```openscad
w = 60; d = 40; h = 25; wall = 2; r = 4;

module rounded(w, d, h, r)
  linear_extrude(h) offset(r) offset(-r) square([w, d]);

difference() {
  rounded(w, d, h, r);
  // inside, open at the top: it sticks out above, so no thin skin stays
  translate([wall, wall, wall]) rounded(w - 2*wall, d - 2*wall, h, r - wall);
}
```

## Mistakes
| Mistake | Right way |
|---|---|
| A hole ends exactly at the surface | Start 0.1 below and make it 0.2 longer |
| Two parts only touch | Let them overlap by 0.01 or more |
| Changing a variable later (`x = x + 1`) | Values are fixed: use a new name or `for` |
| `text`, `import`, `include`, `use` | Not available: build shapes yourself |
| `minkowski()` for round edges | `offset` for plates, `hull()` of cylinders or spheres |
| Hole exactly as large as the screw | M3 3.4, M4 4.5, M5 5.5 mm |

## Numbers for printing
Wall at least 1.2 mm (strong 2 to 3). Gap for sliding parts 0.3 mm on each side, for press fit 0.1. Overhang without support up to 45 degrees, bridge up to 20 mm. M3 nut: 5.7 mm across flats, 2.6 mm deep. `$fn = 48` for holes, 96 for large curves.

## Check
- [ ] One body, stands on z = 0, size as asked
- [ ] Looks like the thing, not like a rough block
- [ ] Say the size, how to lay it on the printer and which values at the top can be changed
