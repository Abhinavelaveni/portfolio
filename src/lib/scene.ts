import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { shockwave } from "./story";

// Matches --cinema-bg; three.js cannot parse the oklch() value in the CSS.
const GROUND = 0x030409;

const smooth = (n: number) => n * n * (3 - 2 * n);

function haloTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const fade = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, "rgba(255,255,255,0.9)");
  fade.addColorStop(0.12, "rgba(190,220,255,0.45)");
  fade.addColorStop(0.5, "rgba(80,130,220,0.1)");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = fade;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// Dark glass beads lit by the heart of the cloud; `core` turns them into one soft warm-to-blue ball.
const beadShader = {
  vertexShader: `
    uniform vec3 heart;
    varying vec3 vNormal; varying vec3 vWorld; varying float vDist; varying float vAcross; varying float vSeed;
    void main(){
      mat4 m = modelMatrix * instanceMatrix;
      vec4 centre = m * vec4(0.0, 0.0, 0.0, 1.0);
      vec4 world = m * vec4(position, 1.0);
      vWorld = world.xyz;
      vNormal = normalize(mat3(m) * normal);
      vDist = distance(centre.xyz, heart);
      vAcross = length((viewMatrix * centre).xy - (viewMatrix * vec4(heart, 1.0)).xy);
      vSeed = fract(sin(float(gl_InstanceID) * 12.9898) * 43758.5453);
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragmentShader: `
    uniform vec3 heart; uniform float core;
    varying vec3 vNormal; varying vec3 vWorld; varying float vDist; varying float vAcross; varying float vSeed;
    void main(){
      vec3 n = normalize(vNormal);
      vec3 v = normalize(cameraPosition - vWorld);
      vec3 l = normalize(heart - vWorld);
      float facing = max(dot(n, v), 0.0);
      float rim = pow(1.0 - facing, 3.0);
      float near = exp(-vDist * 0.55);
      vec3 sky = normalize(vec3(-0.4, 0.75, 0.5));
      vec3 tint = mix(vec3(0.02, 0.16, 0.8), vec3(0.03, 0.75, 0.28), smoothstep(0.55, 0.95, vSeed) + near * 0.4);
      vec3 glass = vec3(0.002, 0.004, 0.01) + vec3(0.004, 0.012, 0.038) * facing;
      glass += tint * pow(max(dot(n, l), 0.0), 2.5) * (0.18 + near * 3.0);
      glass += vec3(0.04, 0.2, 0.75) * rim * max(dot(n, sky) + 0.35, 0.0) * 0.65;
      glass += vec3(0.02, 0.1, 0.7) * pow(1.0 - facing, 2.0) * pow(max(-n.y, 0.0), 2.0) * 1.4;
      glass += vec3(0.7, 0.85, 1.0) * pow(max(dot(reflect(-v, n), sky), 0.0), 90.0) * 0.55;
      float hot = 1.0 - smoothstep(0.35, 1.25, vDist);
      glass = mix(glass, vec3(1.3, 0.1, 0.03) * (0.25 + facing * 0.9), hot);
      vec3 ball = mix(vec3(1.2, 0.85, 0.68), vec3(0.22, 0.62, 0.85), smoothstep(0.1, 0.75, vAcross));
      ball = mix(ball, vec3(0.025, 0.09, 0.24), smoothstep(0.7, 1.55, vAcross));
      ball *= 0.55 + 0.45 * facing + rim * 0.5;
      vec3 col = mix(glass, ball, core);
      float depth = distance(cameraPosition, vWorld);
      gl_FragColor = vec4(mix(col, vec3(0.001, 0.0012, 0.0027), smoothstep(10.0, 19.0, depth)), 1.0);
    }`,
};

// Liquid glass: flowing bands of reflected sky and water, drawn rather than sampled.
const orbShader = {
  vertexShader: `varying vec3 vNormal; varying vec3 vWorld;
    void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; vNormal = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `
    uniform float time; varying vec3 vNormal; varying vec3 vWorld;
    void main(){
      vec3 n = normalize(vNormal);
      vec3 v = normalize(cameraPosition - vWorld);
      vec3 r = reflect(-v, n);
      float flow = sin(r.x * 5.0 + sin(r.y * 6.0 + time * 0.5) * 1.8) * sin(r.y * 4.0 - time * 0.35 + sin(r.z * 5.0 + r.x * 3.0) * 1.7);
      vec3 col = vec3(0.002, 0.006, 0.018) + vec3(0.006, 0.022, 0.065) * smoothstep(-0.4, 0.9, r.y);
      col += vec3(0.12, 0.24, 0.46) * smoothstep(0.45, 0.85, flow) * smoothstep(0.15, 0.85, r.y);
      col += vec3(0.04, 0.13, 0.36) * smoothstep(0.6, 0.92, abs(flow)) * smoothstep(-0.05, -0.75, r.y);
      col += vec3(0.05, 0.17, 0.42) * pow(1.0 - max(dot(n, v), 0.0), 3.0);
      col += vec3(0.1, 0.3, 0.7) * pow(max(dot(n, v), 0.0), 9.0) * 0.5;
      col += vec3(1.4, 1.8, 2.4) * pow(max(dot(n, normalize(v + vec3(-0.08, 0.14, 0.0))), 0.0), 220.0);
      gl_FragColor = vec4(col, 1.0);
    }`,
};

// Caustics: the bright seams between drifting cells.
const floorShader = {
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform float time; uniform float alpha; varying vec2 vUv;
    vec2 hash(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
    void main(){
      vec2 p = vUv * 30.0;
      p += vec2(sin(p.y * 0.9 + time * 0.5), cos(p.x * 0.8 - time * 0.4)) * 0.6;
      p += vec2(sin(p.y * 2.3 - time * 0.7), cos(p.x * 2.1 + time * 0.6)) * 0.28;
      vec2 cell = floor(p); vec2 f = fract(p);
      float a = 8.0; float b = 8.0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 o = vec2(float(x), float(y));
        vec2 point = o + 0.5 + 0.46 * sin(time * 0.6 + 6.2831 * hash(cell + o));
        float d = length(point - f);
        if (d < a) { b = a; a = d; } else if (d < b) { b = d; }
      }
      float seam = 1.0 - smoothstep(0.0, 0.34, b - a);
      float edge = smoothstep(0.36, 0.04, distance(vUv, vec2(0.5)));
      gl_FragColor = vec4((vec3(0.22, 0.42, 0.95) * seam * seam + vec3(0.7, 0.8, 1.0) * pow(seam, 7.0) * 0.5) * edge * alpha, 1.0);
    }`,
};

export interface Effects {
  intro: number; // 0..1 fly-in after load
  speed: number; // 0..1 how fast the page is scrolling
  travel: number; // distance scrolled, in scene units
  pointer: boolean; // a mouse is over the page
  burst: number; // seconds since the last click
}

/**
 * One cloud of beads that changes shape with the story:
 * 0 scattered noise, 1 dense core, 2 liquid orb over water, 3 living spiral.
 */
export function createScene(canvas: HTMLCanvasElement, still: boolean) {
  const lowPower = window.matchMedia("(pointer: coarse)").matches;
  const ratio = Math.min(window.devicePixelRatio, lowPower ? 1.25 : 1.5);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(ratio);
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(GROUND);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
  const stage = new THREE.Group();
  scene.add(stage);

  const count = lowPower ? 360 : 620;
  const beads = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 28, 20),
    new THREE.ShaderMaterial({ ...beadShader, uniforms: { heart: { value: new THREE.Vector3() }, core: { value: 0 } } }),
    count,
  );
  beads.frustumCulled = false;
  // Each bead: [x, y, z, size] in the noise, core and spiral formations.
  const shapes = [0, 1, 2].map(() => new Float32Array(count * 4));
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const r = () => Math.random() - 0.5;
    // A few big beads crowd the heart; the rest drift outwards.
    const close = i < 26;
    const spread = close ? 0.35 + Math.random() * 1.7 : 1.4 + Math.pow(Math.random(), 0.8) * 5.6;
    const dir = new THREE.Vector3(r(), r(), r()).normalize().multiplyScalar(spread);
    const size = close ? 0.13 + Math.random() * 0.16 : 0.05 + Math.pow(Math.random(), 2) * 0.2;
    shapes[0].set([dir.x, dir.y * 0.68, dir.z, size], i * 4);

    const y = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    const shell = 1.55 - (i % 3) * 0.22;
    shapes[1].set([Math.cos(i * golden) * ring * shell, y * shell, Math.sin(i * golden) * ring * shell, 0.13], i * 4);

    const u = i / count;
    const turn = u * Math.PI * 4 + ((i % 3) * Math.PI * 2) / 3;
    const radius = 0.25 + Math.sin(u * Math.PI) * 1.5;
    shapes[2].set(
      [Math.cos(turn) * radius + r() * 0.15, (u - 0.5) * 5.4, Math.sin(turn) * radius + r() * 0.15, 0.02 + Math.sin(u * Math.PI) * 0.055],
      i * 4,
    );
  }
  stage.add(beads);

  const orbGeo = new THREE.SphereGeometry(1.65, 96, 64);
  const orbBase = Float32Array.from(orbGeo.attributes.position.array);
  const orb = new THREE.Mesh(orbGeo, new THREE.ShaderMaterial({ ...orbShader, uniforms: { time: { value: 0 } } }));
  stage.add(orb);

  const water = new THREE.ShaderMaterial({
    ...floorShader,
    uniforms: { time: { value: 0 }, alpha: { value: 0 } },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), water);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -2.7;
  stage.add(floor);

  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: haloTexture(), blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  halo.position.z = -0.4;
  stage.add(halo);
  const glow = () => new THREE.SpriteMaterial({ map: halo.material.map, blending: THREE.AdditiveBlending, depthWrite: false });
  const glint = new THREE.Sprite(glow());
  glint.position.set(-0.12, 0.22, 1.9);
  glint.scale.setScalar(0.8);
  const horizon = new THREE.Sprite(glow());
  horizon.position.set(0, -0.55, -5);
  horizon.scale.set(24, 0.9, 1);
  stage.add(glint, horizon);
  // Fine dust gives the dark ground some depth.
  const dust = new THREE.Points(
    new THREE.BufferGeometry().setAttribute(
      "position",
      new THREE.Float32BufferAttribute(Array.from({ length: 2400 }, () => (Math.random() - 0.5) * 20), 3),
    ),
    new THREE.PointsMaterial({ color: 0x6f9ee8, size: 0.032, transparent: true, opacity: 0.65, depthWrite: false }),
  );
  scene.add(dust);

  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(ratio);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.45, 0.45, 0.82);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  let narrow = false;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
    narrow = camera.aspect < 0.9;
  };

  const dummy = new THREE.Object3D();
  /** Value at `position` of a track holding one number per chapter. */
  const track = (position: number, values: number[]) => {
    const i = Math.min(values.length - 2, Math.floor(position));
    return THREE.MathUtils.lerp(values[i], values[i + 1], smooth(position - i));
  };

  const dustBase = Float32Array.from(dust.geometry.attributes.position.array);
  const ray = new THREE.Ray();
  const inverse = new THREE.Matrix4();
  const near = new THREE.Vector3();

  /** position 0..3 through the story; px/py pointer in -1..1; time in seconds. */
  const render = (position: number, px: number, py: number, time: number, fx: Effects) => {
    const t = still ? 0 : time;
    // Between two chapters the camera dives into the cloud, then settles again.
    const dive = still ? 0 : Math.sin((position - Math.floor(position)) * Math.PI);

    stage.position.set(narrow ? 0 : 1.1, narrow ? 0.5 : 0, 0);
    beads.rotation.y = t * 0.08 + position * 0.9;
    const distance = (narrow ? 14 : 9) - track(position, [0, 0.6, 0, -0.4]) - dive * 3.4 + (1 - fx.intro) * 16;
    camera.position.set(px * 1.5 + Math.sin(position * 1.4) * dive * 1.8, track(position, [0.35, 0.1, 1, -0.1]) - py * 0.9, distance);
    camera.lookAt(0, 0, 0);
    camera.rotateZ(Math.sin(position * Math.PI * 0.5) * dive * 0.1 + px * 0.025);
    camera.fov = 42 + dive * 7 + fx.speed * 16;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    stage.updateMatrixWorld(true);
    // The pointer, as a ray in the bead cloud's own space.
    ray.origin.copy(camera.position);
    ray.direction.set(px, -py, 0.5).unproject(camera).sub(camera.position).normalize();
    ray.applyMatrix4(inverse.copy(beads.matrixWorld).invert());

    // Dust streams past the camera as the page scrolls.
    const motes = dust.geometry.attributes.position;
    for (let i = 0; i < motes.count; i++) {
      motes.setZ(i, ((dustBase[i * 3 + 2] + 10 + (still ? 0 : fx.travel + t * 0.25)) % 20) - 10);
    }
    motes.needsUpdate = true;
    // Beads hold the core shape while they vanish into the orb, then leave it as the spiral.
    const from = shapes[position < 1 ? 0 : 1];
    const to = shapes[position < 1 ? 1 : 2];
    const mix = smooth(position < 1 ? position : Math.max(0, position - 2));
    const visible = track(position, [1, 1, 0, 1]);
    for (let i = 0; i < count; i++) {
      const k = i * 4;
      const wobble = track(position, [0.18, 0.025, 0, 0.06]);
      dummy.position.set(
        THREE.MathUtils.lerp(from[k], to[k], mix) + Math.sin(t * 0.7 + i) * wobble,
        THREE.MathUtils.lerp(from[k + 1], to[k + 1], mix) + Math.cos(t * 0.6 + i * 1.7) * wobble,
        THREE.MathUtils.lerp(from[k + 2], to[k + 2], mix) + Math.sin(t * 0.5 + i * 2.3) * wobble,
      );
      const p0 = dummy.position.multiplyScalar(1 + (1 - fx.intro) * 1.4);
      if (fx.pointer) {
        ray.closestPointToPoint(p0, near);
        const gap = p0.distanceTo(near);
        if (gap < 1.2) p0.addScaledVector(near.sub(p0).normalize(), -((1.2 - gap) ** 2) * 0.75);
      }
      const reach = p0.length();
      const kick = shockwave(reach, fx.burst);
      if (kick > 0.01) p0.multiplyScalar(1 + (kick * 1.5) / Math.max(reach, 0.6));
      dummy.scale.setScalar(Math.max(0.0001, THREE.MathUtils.lerp(from[k + 3], to[k + 3], mix) * visible));
      dummy.updateMatrix();
      beads.setMatrixAt(i, dummy.matrix);
    }
    beads.instanceMatrix.needsUpdate = true;

    const liquid = Math.max(0, 1 - Math.abs(position - 2));
    orb.visible = water.visible = liquid > 0.01;
    if (orb.visible) {
      orb.scale.setScalar(smooth(liquid));
      const p = orbGeo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = orbBase[i * 3];
        const y = orbBase[i * 3 + 1];
        const z = orbBase[i * 3 + 2];
        const s = 1 + 0.085 * Math.sin(x * 1.9 + t * 1.1) * Math.sin(y * 1.7 - t * 0.8) + 0.05 * Math.sin(z * 2.6 + y + t * 0.7);
        const r = s + 0.09 * shockwave(0, fx.burst / 3) * Math.sin(y * 8 - Math.min(fx.burst, 10) * 14);
        p.setXYZ(i, x * r, y * r, z * r);
      }
      p.needsUpdate = true;
      orbGeo.computeVertexNormals();
      water.uniforms.time.value = t;
      orb.material.uniforms.time.value = t;
      water.uniforms.alpha.value = smooth(liquid);
    }

    halo.scale.setScalar(track(position, [7, 7, 5, 5]));
    halo.material.opacity = track(position, [1, 0.35, 0.1, 0.3]);
    glint.material.opacity = smooth(liquid) * 0.75;
    horizon.material.opacity = smooth(liquid) * 0.3;
    glint.visible = horizon.visible = orb.visible;

    // In the opening noise the light at the heart follows the pointer.
    const free = Math.max(0, 1 - position);
    halo.position.set(px * 2.4 * free, -py * 1.5 * free, -0.4);
    beads.material.uniforms.heart.value.set(stage.position.x + halo.position.x, stage.position.y + halo.position.y, 0);
    beads.material.uniforms.core.value = smooth(Math.max(0, 1 - Math.abs(position - 1)));
    composer.render();
  };

  const dispose = () => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      const mat = m.material as (THREE.Material & { map?: THREE.Texture }) | undefined;
      mat?.map?.dispose();
      mat?.dispose();
    });
    beads.dispose();
    bloom.dispose();
    composer.dispose();
    renderer.dispose();
  };

  return { resize, render, dispose };
}
