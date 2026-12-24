---
name: 3d-design
description: Designing real 3D objects such as holders, boxes, brackets, toys, spare parts and models, for 3D printing or for looking at. Load before using make_solid.
---
# Designing 3D objects

If make_solid is not among your tools yet, call more_tools with the group "solid" first.

## Before you draw
1. Find out the measurements that matter. If the object has to fit something real (a phone, a pipe, a shelf), you need its size. Use what the user said, or known standard sizes; ask only for a measurement you cannot know, and ask for all of them at once.
2. Think of the object as a few simple bodies: what is added, what is cut away. Decide which side lies on the print bed.
3. Write named measurements at the top of the code. Never bury a number in the middle.

## How to build
- One module for each part of the object. The last line puts them together.
- Bodies that should be one piece must overlap by at least 0.01 mm; what cuts must stick out of the surface on both sides by at least 0.1 mm (`translate([0,0,-0.1]) cylinder(h = t + 0.2, …)`).
- `$fn`: 24 to 48 for small holes, 64 to 128 for large visible curves. More only makes it slow.
- Round corners of plates: `linear_extrude(h) offset(r) offset(-r) square(…)`. Round boxes: `hull()` of four cylinders. Rounding on every side: `hull()` of eight small spheres. Leave `minkowski()` for the rare case where nothing else works.
- Bodies of rotation (vases, knobs, bowls, wheels): draw half of the section as a polygon with x ≥ 0 and use `rotate_extrude`.
- Smooth free shapes: compute the points in a list, `polygon([for (a = [0:5:355]) …])`, or join thin slices with `hull()` in pairs.
- Repeat with `for`, never by copying lines.
- Give parts different colors with `color()`; it makes the picture easier to judge.

## Numbers for printing (FDM)
| What | Value |
|---|---|
| Wall | at least 1.2 mm, strong 2 to 3 mm |
| Bottom | 1.2 to 2 mm |
| Gap for parts that slide | 0.3 mm on each side |
| Gap for parts that snap or press | 0.1 to 0.15 mm on each side |
| Holes | come out about 0.2 mm too small: add it |
| Overhang without support | up to 45° from the vertical |
| Bridge | up to about 20 mm |
| Screw hole M3 / M4 / M5, loose | 3.4 / 4.5 / 5.5 mm |
| Self-tapping into plastic M3 | 2.6 mm |
| Nut M3 across flats | 5.5 mm wide, 2.4 mm high; add 0.2 to 0.3 mm |

Avoid needing support: put a chamfer of 45° under a step, turn round holes in walls into a drop shape, lay the largest flat face down.
Hooks and clips are strongest when the layers run along them, not across.

## Look at the result
After each make_solid look at all four pictures and compare them with the request:
- Is every part there, on the correct side, and does nothing float? The tool reports the number of separate bodies.
- Do the measurements it reports match what was asked?
- Does it stand on z = 0?
- Would a person recognise it? If it looks like a rough block, add the details that make it what it is: roundings, a rim, a groove, a thinner edge.
Correct and call it again. Two or three rounds are normal. Do not hand over the first try unseen.

## Handing over
Say in two or three sentences what you made, its size, how to lay it on the printer and whether it needs support, and which measurements at the top can be changed.
