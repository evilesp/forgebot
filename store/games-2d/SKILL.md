---
name: games-2d
description: Small browser games - arcade, platformer, puzzle, snake. Canvas, controls, sound. Use when asked for a game.
---
# Small games

## Steps
1. Choose the smallest version that is fun. One HTML file, one canvas, no picture or sound files.
2. Start from the example. Change what moves, what scores and what ends the game.
3. Add one thing at a time and try it: enemies, then effects, then sound.
4. Open with check_page, press a key, look at the picture.

## Example: catch the falling dots (works when copied)
```html
<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Catch</title>
<style>html,body{margin:0;height:100%;background:#14161f;overflow:hidden}canvas{width:100%;height:100%;touch-action:none}</style>
<canvas id="c"></canvas>
<script>
const c = document.getElementById('c'), g = c.getContext('2d'), keys = new Set()
let W, H, x = 0, dot, score, lives, last = 0
function resize() {
  W = innerWidth; H = innerHeight
  c.width = W * devicePixelRatio; c.height = H * devicePixelRatio
  g.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
}
const drop = () => ({ x: 20 + Math.random() * (W - 40), y: -10 })
function start() { score = 0; lives = 3; x = W / 2; dot = drop() }
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05); last = now
  if (lives > 0) {
    x += ((keys.has('ArrowRight') || keys.has('KeyD')) - (keys.has('ArrowLeft') || keys.has('KeyA'))) * 420 * dt
    x = Math.max(40, Math.min(W - 40, x))
    dot.y += (160 + score * 12) * dt
    if (dot.y > H - 46 && dot.y < H - 20 && Math.abs(dot.x - x) < 50) { score++; dot = drop() }
    if (dot.y > H) { lives--; dot = drop() }
  }
  g.clearRect(0, 0, W, H)
  g.fillStyle = '#6fe0b0'; g.fillRect(x - 40, H - 36, 80, 14)
  g.fillStyle = '#ffd166'; g.beginPath(); g.arc(dot.x, dot.y, 10, 0, 7); g.fill()
  g.fillStyle = '#eee'; g.font = '18px system-ui'
  g.fillText(`Score ${score}   Lives ${lives}`, 16, 28)
  if (lives <= 0) g.fillText('Game over - press Space', 16, 56)
  requestAnimationFrame(frame)
}
addEventListener('keydown', e => { if (/Arrow|Space/.test(e.code)) e.preventDefault(); keys.add(e.code); if (e.code === 'Space' && lives <= 0) start() })
addEventListener('keyup', e => keys.delete(e.code))
addEventListener('blur', () => keys.clear())
c.addEventListener('pointermove', e => (x = e.clientX))
c.addEventListener('pointerdown', () => lives <= 0 && start())
addEventListener('resize', resize)
resize(); start(); requestAnimationFrame(frame)
</script>
```

## Mistakes
| Mistake | Right way |
|---|---|
| Speed per frame (`x += 5`) | Speed per second times `dt` |
| Moving inside `keydown` | Keep a set of pressed keys, move in the loop |
| `localStorage` without `try` | Wrap it: a preview may forbid it |
| A 3D game without import map or lights | Load the skill 3d-scenes |

## Check
- [ ] Start, lose and restart work; nothing leaves the screen
- [ ] No console errors, no missing files
