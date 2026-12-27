// Three.js r180. Share one prototype across independent animated actors.
import { AnimationMixer, LoopOnce, LoopRepeat } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';

export async function loadCora(url, loader = new GLTFLoader()) {
  const { scene, animations } = await loader.loadAsync(url);
  const clips = Object.fromEntries(animations.map(clip => [clip.name, clip]));
  const actors = new Set();
  let disposed = false;
  function spawn({ height = 1.71, phase = Math.random() } = {}) {
    if (disposed) throw new Error('Cora prototype was disposed');
    const root = clone(scene);
    const scale = height / 1.71;
    root.scale.setScalar(scale);
    root.traverse(node => {
      if (!node.isSkinnedMesh) return;
      node.castShadow = true;
      // Allow for movement beyond the bounds of the bind pose.
      node.computeBoundingSphere();
      node.boundingSphere.radius += 0.35;
    });
    const mixer = new AnimationMixer(root);
    const actions = Object.fromEntries(animations.map(clip => [clip.name, mixer.clipAction(clip)]));
    let current, moving = false;
    function play(name, { fade = 0.2, once = name === 'Greet', offset = 0 } = {}) {
      const next = actions[name];
      if (!next) throw new Error('Unknown Cora clip ' + name);
      if (current && current !== next) {
        if (fade > 0) current.fadeOut(fade);
        else current.stop();
      }
      next.reset().setEffectiveWeight(1).setEffectiveTimeScale(1);
      next.time = ((offset % 1 + 1) % 1) * clips[name].duration;
      next.setLoop(once ? LoopOnce : LoopRepeat, once ? 1 : Infinity);
      next.clampWhenFinished = once;
      if (current && current !== next && fade > 0) next.fadeIn(fade);
      current = next.play();
      return current;
    }
    function onEnd(event) {
      if (event.action === current) play(moving ? 'Walk' : 'Idle');
    }
    mixer.addEventListener('finished', onEnd);
    play('Idle', { offset: phase });
    mixer.update(0);
    const actor = {
      root, mixer, play,
      get clip() { return current.getClip().name; },
      get action() { return current; },
      // The game owns position and heading. Pass world units per second.
      setSpeed(speed) {
        if (!Number.isFinite(speed)) throw new TypeError('Expected a finite speed');
        const magnitude = Math.abs(speed);
        const walk = magnitude > scale * 0.02;
        if (walk !== moving || (walk && current !== actions.Walk)) {
          moving = walk;
          play(walk ? 'Walk' : 'Idle', { offset: walk ? phase : 0 });
        }
        actions.Walk.timeScale = walk ? magnitude / (1.16 * scale) * clips.Walk.duration : 1;
      },
      update(dt) { mixer.update(dt); },
      dispose() {
        if (!actors.delete(actor)) return;
        mixer.removeEventListener('finished', onEnd);
        mixer.stopAllAction();
        mixer.uncacheRoot(root);
        root.removeFromParent();
        root.traverse(node => { if (node.isSkinnedMesh) node.skeleton.dispose(); });
      }
    };
    actors.add(actor);
    return actor;
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    for (const actor of actors) actor.dispose();
    scene.traverse(node => {
      if (!node.isSkinnedMesh) return;
      node.skeleton.dispose();
      node.geometry.dispose();
      node.material.map?.dispose();
      node.material.dispose();
    });
  }
  return { spawn, dispose, clips };
}
