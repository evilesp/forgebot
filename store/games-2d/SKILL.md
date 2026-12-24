---
name: games-2d
description: Small 2D games for the browser that feel good to play - arcade, platformer, puzzle, snake, cards. Canvas, sound, controls, balance.
---
# Small games that feel good

Agree on the smallest version that is already fun, build that, play it, then add.

## Skeleton
- One HTML file, one canvas. Logic in fixed steps of 1/60 s with an accumulator, drawing in `requestAnimationFrame`; the time that is caught up is limited to 0.1 s.
- States: title, playing, paused, over. Pausing when the window is left. Starting again with one key, at once.
- Keys through a set of pressed `event.code` values, `preventDefault` for arrows and space. Also touch and mouse. Both WASD and arrows.
- Canvas in real pixels: size × `devicePixelRatio`, scaled in the context.

## Feel
- Jumping: hold for higher, 80 ms of grace after leaving an edge, 100 ms of memory for a jump pressed too early, gravity stronger on the way down.
- Speed up quickly (about 0.1 s), stop even faster.
- An answer to everything: a flash of 60 ms, 6 to 12 particles, a squeeze and stretch of the figure, a very short shake of the picture for heavy hits. Make shaking and flashing optional.
- Sounds from WebAudio without files: short tones with a falling pitch, a little noise for hits. Start the audio with the first key. M turns it off.
- Hit areas of the player slightly smaller than the picture, of rewards slightly larger.

## Balance
The first 30 seconds teach one thing at a time without text. It gets harder in waves with short rests, not in a straight line. The player must understand why they lost. Keep the best score in localStorage.

## Look
Three to five colors, one style, large clear shapes. The player's figure has the strongest contrast.

## Check
Open it with check_page, start it with a key, let it run for some seconds and look at the picture. Test: losing, starting again, pausing, both edges of the field, two keys at once. No messages in the console.
