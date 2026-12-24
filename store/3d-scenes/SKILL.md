---
name: 3d-scenes
description: 3D on a web page - scenes, product views, animated backgrounds and small worlds with three.js. Not for objects to print.
---
# 3D scenes for the web

Use three.js as modules with an import map, or the package if the project has a bundler. Look up the current version before you write it down.

## Set-up that looks good from the start
- `antialias: true`, `setPixelRatio(Math.min(devicePixelRatio, 2))`, `toneMapping = ACESFilmicToneMapping`, `outputColorSpace` left as it is (sRGB).
- Light: one strong warm directional light from the upper front side, a hemisphere light as fill, and a cool weak light from behind for the edge. A `RoomEnvironment` through `PMREMGenerator` makes metal and glass look right without any files.
- Shadows: `PCFSoftShadowMap`, `mapSize` 2048, and a shadow camera only as large as the scene. `normalBias` about 0.02 against stripes.
- `MeshStandardMaterial` for nearly everything, `MeshPhysicalMaterial` for glass and lacquer. Roughness between 0.35 and 0.8; pure 0 or 1 looks artificial.
- Camera angle of 30 to 45 degrees. Wide angles make small things look cheap.
- A background that belongs to the scene: a soft gradient, or fog in the same color as the background so that the ground has no edge.

## Movement
- Everything by time: `delta = Math.min(clock.getDelta(), 0.05)`. Never a fixed step for each frame.
- Ease towards the goal with `value += (goal - value) * (1 - Math.exp(-k * delta))`.
- OrbitControls with damping, limits for the distance and for the angle below the ground.
- Respect `prefers-reduced-motion`.

## Speed
- The same thing many times: `InstancedMesh`. Never hundreds of separate meshes.
- Share geometries and materials. Draw only when something moves, if the scene can stand still.
- Handle a changed window size, and dispose of geometry, material and textures when a scene is replaced.

## Check
Open the page with check_page and look at the picture. Black or empty usually means: no light, the camera inside an object, or a wrong import. Read the messages of the page, fix the cause and look again. Do not say it works before you have seen it.
