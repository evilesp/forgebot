---
name: 3d-scenes
description: 3D on a web page with three.js - scenes, product views, animated backgrounds, small worlds. Not for objects to print.
---
# 3D scenes for the web

## Steps
1. Write one complete HTML file. Build shapes and textures in code: never name model or picture files that do not exist.
2. Copy the example below, keep the import map as it is, change the objects.
3. Keep the lights, the `resize` function and the loop.
4. Open it with check_page and look at the picture.

## Example (works when copied)
```html
<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Scene</title>
<style>html,body{margin:0;height:100%;overflow:hidden;background:#1b2030}canvas{display:block}</style>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
renderer.toneMapping = THREE.ACESFilmicToneMapping
document.body.append(renderer.domElement)

const scene = new THREE.Scene()
scene.background = new THREE.Color('#1b2030')
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
camera.position.set(3, 2.5, 4)
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true

const sun = new THREE.DirectionalLight('#fff0dd', 2.5)
sun.position.set(3, 5, 2)
scene.add(sun, new THREE.HemisphereLight('#bcd4ff', '#40302a', 1.2))

const box = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial({ color: '#e8734a', roughness: 0.5 }))
scene.add(box)

function resize() {
  renderer.setSize(innerWidth, innerHeight)
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
}
addEventListener('resize', resize)
resize()

const clock = new THREE.Clock()
renderer.setAnimationLoop(() => {
  box.rotation.y += Math.min(clock.getDelta(), 0.05) * 0.6
  controls.update()
  renderer.render(scene, camera)
})
</script>
```

## Mistakes
| Mistake | Right way |
|---|---|
| `<script src=".../three.min.js">` or old `examples/js/` paths | Import map and `import`, as above |
| Black objects | `MeshStandardMaterial` needs lights |
| Empty picture | Camera inside the object, or `lookAt` forgotten |
| `THREE.Geometry`, `OrbitControls` from `THREE.` | `BufferGeometry`; import OrbitControls from addons |
| Stretched picture after resize | Set size, `aspect`, then `updateProjectionMatrix()` |
| Hundreds of meshes of one shape | `InstancedMesh` |

## Check
- [ ] Import map with three 0.170.0, no missing files
- [ ] Lights and resize present
- [ ] check_page: not black, no console errors
