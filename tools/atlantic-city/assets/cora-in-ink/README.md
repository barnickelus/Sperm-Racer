# Cora in Ink
Atlantic City • Three.js r180

Open Cora-in-Ink.html in a WebGL 2 browser. It runs offline. Pause the motion and sweep Light angle from left to right to compare the outer arm, jaw and calf on each side. Drag to orbit, pinch or scroll to zoom, and try Closer and Wireframe while switching detail levels. Cora-Light-Study.jpg shows a matching pair of renders at −73° and +73°.

## Choosing a model

| File | Indexed vertices | Head excluding hair | Triangles | Earlier optimized tier used as a starting point |
|---|---:|---:|---:|---|
| Cora-Ink-Near.glb | 1,816 | 154 | 3,527 | Crowd |
| Cora-Ink-Mid.glb | 1,017 | 90 | 1,915 | Far |
| Cora-Ink-Far.glb | 599 | 56 | 1,102 | Distant |

These counts include UV splits. Each file contains a single skinned mesh, a 27-joint skeleton, a texture atlas and the Idle, Walk, Look and Greet clips. The curved head retains the nose, cheeks and chin. Painted eyes, brows and lips replace fine geometry. Use Near for conversation, Mid for pedestrians, and Far for background figures. Switch at distances suited to your camera. The viewer lets you compare tiers manually.

## Game integration

Use three@0.180.0 with a bundler or an import map that resolves three and three/addons/. Copy the two .mjs files together. Serve the desired GLB from your asset directory.

```js
import * as THREE from 'three';
import { loadCora } from './Cora.mjs';
import { inkCora } from './CoraInk.mjs';

const pack = await loadCora('/models/Cora-Ink-Near.glb');
const actor = pack.spawn({ height: 1.71 });
scene.add(actor.root);
const ink = inkCora(actor, {
  weight: 1,
  light: new THREE.Vector3(-0.9, 0.64, 0.48)
});

function tick(dt, speed) {
  actor.setSpeed(speed);
  actor.update(dt);
}
```

Call tick once per frame with elapsed seconds and travel speed in meters per second. The game controls position and heading. Cora faces +Z with +Y up. The walk cycle covers 1.16 m at default height. Call actor.play('Greet') at rest for a one-shot greeting. Use actor.play('Look') for a looping glance and actor.play('Idle') to resume idle.

The GLBs work with stock glTF materials. CoraInk.mjs adds the illustrated shading, blink and light-sensitive outline. The light vector points toward the key light in world space. Set ink.light.copy(direction) when the light moves. This shader uses its own directional lighting and does not automatically sample Three.js scene lights or shadow maps.

The contour expands the same skinned geometry in a second draw. Its width falls toward the light and grows in shadow. Faces and hands use finer lines. Set ink.weight = 0 to disable the extra draw or ink.weight = 1 to restore it. This cost is per actor and excludes engine shadow passes. Profile on target hardware before choosing crowd density.

Reuse each loaded pack to spawn independent actors. For each actor, call ink.dispose() followed by actor.dispose() on removal. Call pack.dispose() once when the last actor from the pack is gone.

## Credits

Cora builds on MakeHuman Community core assets and starting weights (CC0), with original adjustments, swimsuit, illustrated face, bob, animation and shaders. The earlier skin base used Toigo's Light Skin With Natural Makeup from CC0 Skins 01.

- https://github.com/makehumancommunity/makehuman/tree/master/makehuman/data
- https://static.makehumancommunity.org/assets/assetpacks/skins01.html

The offline viewer embeds Three.js under the MIT license. See THREE-LICENSE.txt.
