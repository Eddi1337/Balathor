/*
 * render3d.mjs — optional Three.js renderer for Balathor ("3D view").
 *
 * A parallel view of the same authoritative game state the 2D canvas draws. It
 * owns nothing about gameplay: main.js feeds it a per-frame payload (camera,
 * visible chunks, buildings, entities, ships, effects) and this module turns
 * that into a chunky voxel world in a Cube World-like style: terraced hills that
 * flatten out around roads and towns, block-built trees and rocks, voxel houses
 * with stepped roofs, big-headed characters with swinging limbs, a gradient sky
 * with drifting voxel clouds, and screen-space god rays + bloom.
 *
 * Heights here are purely visual. The game itself is flat 2D, so anything that
 * stands on the ground (entities, chests, ships) is lifted onto the same
 * heights the terrain mesh uses (heightAt()).
 *
 * Loaded as an ES module (Three.js via the index.html import map); exposes one
 * global for the classic main.js script: `Render3D`.
 */
import * as THREE from "three";

(function () {
  "use strict";

  const T = THREE;

  // ── module state ───────────────────────────────────────────────────────────
  let renderer = null;
  let scene = null;
  let camera = null;
  let ready = false;
  let canvasEl = null;

  let terrainGroup = null;
  let waterGroup = null;
  let glowGroup = null;
  let buildingGroup = null;
  let entityGroup = null;
  let propGroup = null;
  let fxGroup = null;
  let cloudGroup = null;
  let baseGround = null;
  let sky = null;
  let sun = null;
  let hemi = null;
  let torch = null; // warm light that follows the player in dark worlds
  let fill = null;  // soft shadowless light from the side of the sky opposite the sun
  let composer = null;
  let godRaysPass = null;
  let bloomPass = null;

  // ── adaptive quality ──────────────────────────────────────────────────────────
  // 3: soft shadows, MSAA, bloom, god rays, full pixel ratio   2: no MSAA, smaller shadows
  // 1: no shadows/bloom, god rays, pixel ratio 1               0: no post-processing, ratio 0.75
  // Drops when frames run slow for ~2 s, climbs back after ~8 s of headroom. A saved choice
  // (localStorage "balathor.render3dQuality" = 0..3) pins it.
  const QUALITY_KEY = "balathor.render3dQuality";
  let quality = 3;
  let qualityPinned = false;
  let frameEma = 16;
  let slowFor = 0, fastFor = 0, lastFrameAt = 0;
  try {
    const saved = localStorage.getItem(QUALITY_KEY);
    if (saved !== null && /^[0-3]$/.test(saved)) { quality = Number(saved); qualityPinned = true; }
    else if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) quality = 1;
  } catch { /* storage blocked */ }

  function applyQuality() {
    if (!renderer) return;
    const dpr = window.devicePixelRatio || 1;
    const pr = quality >= 3 ? Math.min(dpr, 2) : quality === 2 ? Math.min(dpr, 1.5) : quality === 1 ? 1 : 0.75;
    renderer.setPixelRatio(pr);
    if (sun) {
      sun.castShadow = quality >= 2;
      const size = quality >= 3 ? 2048 : 1024;
      if (sun.shadow.mapSize.x !== size) {
        sun.shadow.mapSize.set(size, size);
        if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
      }
    }
    if (composer) {
      composer.setPixelRatio(pr);
      const samples = quality >= 3 ? 4 : 0;
      for (const rt of [composer.renderTarget1, composer.renderTarget2]) {
        if (rt.samples !== samples) { rt.samples = samples; rt.dispose(); }
      }
      if (bloomPass) bloomPass.enabled = quality >= 2;
      if (godRaysPass) godRaysPass.enabled = quality >= 1;
    }
    setSize(viewW, viewH);
  }

  function trackFrameTime(now) {
    if (lastFrameAt) {
      const dt = Math.min(250, now - lastFrameAt);
      frameEma += (dt - frameEma) * 0.08;
      if (!qualityPinned) {
        if (frameEma > 38) { slowFor += dt; fastFor = 0; } else if (frameEma < 19) { fastFor += dt; slowFor = 0; } else { slowFor = 0; fastFor = 0; }
        if (slowFor > 2000 && quality > 0) { quality -= 1; slowFor = 0; frameEma = 25; applyQuality(); }
        else if (fastFor > 8000 && quality < 3) { quality += 1; fastFor = 0; applyQuality(); }
      }
    }
    lastFrameAt = now;
  }

  function setQuality(q, pin = true) {
    quality = Math.max(0, Math.min(3, Math.round(Number(q) || 0)));
    qualityPinned = pin;
    try { if (pin) localStorage.setItem(QUALITY_KEY, String(quality)); else localStorage.removeItem(QUALITY_KEY); } catch { /* ignore */ }
    applyQuality();
  }

  const chunkMeshes = new Map();   // "cx,cy" -> { terrain, water, glow }
  const chunkHeights = new Map();  // "cx,cy" -> Float32Array(CS*CS) of ground heights
  const buildingMeshes = new Map(); // "x,y" -> { mesh, bld, fade }
  const entityFigures = new Map();  // id -> Group
  const shipModels = new Map();     // id -> Group
  const propMeshes = new Map();     // id -> Mesh/Group (chests, loot)
  const labelCache = new Map();     // text|color -> CanvasTexture
  const fxMeshes = [];

  const buildQueue = [];            // chunk keys waiting to be (re)built
  const queued = new Set();

  let chunkSize = 16;
  let TILE = null;
  let currentTheme = null;
  let tileColorsFn = null;
  let getTileFn = null;

  const sunDir = new THREE.Vector3(-0.45, 0.34, -0.83).normalize(); // from the ground toward the sun (north-west, low)
  const _v = new THREE.Vector3();
  const _c = new THREE.Color();
  const _c2 = new THREE.Color();
  const _c3 = new THREE.Color();
  const _ao = new THREE.Color();
  const VIEW_CHUNKS = 6;            // build terrain this many chunks around the camera

  // Memoised: a WebGL probe must NOT run per frame (each call creates a real GL context).
  let _supported = null;
  function isSupported() {
    if (_supported !== null) return _supported;
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl2") || c.getContext("webgl");
      _supported = !!gl;
      if (gl && gl.getExtension) gl.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      _supported = false;
    }
    return _supported;
  }

  // ── deterministic noise (visual only) ──────────────────────────────────────
  function hash2(x, y) {
    let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  }
  function valueNoise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y) {
    return valueNoise(x, y) * 0.62 + valueNoise(x * 2.07 + 17.3, y * 2.07 - 9.1) * 0.27 + valueNoise(x * 4.31 - 5.7, y * 4.31 + 3.3) * 0.11;
  }

  // ── geometry buffers ─────────────────────────────────────────────────────────
  function newBuffers() { return { pos: [], col: [], nor: [] }; }

  function pushTriC(b, a, bb, c, ca, cb, cc) {
    const nx = (bb[1] - a[1]) * (c[2] - a[2]) - (bb[2] - a[2]) * (c[1] - a[1]);
    const ny = (bb[2] - a[2]) * (c[0] - a[0]) - (bb[0] - a[0]) * (c[2] - a[2]);
    const nz = (bb[0] - a[0]) * (c[1] - a[1]) - (bb[1] - a[1]) * (c[0] - a[0]);
    const nl = Math.hypot(nx, ny, nz) || 1;
    b.pos.push(a[0], a[1], a[2], bb[0], bb[1], bb[2], c[0], c[1], c[2]);
    for (let i = 0; i < 3; i++) b.nor.push(nx / nl, ny / nl, nz / nl);
    b.col.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cc.r, cc.g, cc.b);
  }
  // Quad p0..p3 (counter-clockwise seen from outside); colours per corner.
  function pushQuad4(b, p0, p1, p2, p3, c0, c1, c2, c3) {
    pushTriC(b, p0, p1, p2, c0, c1, c2);
    pushTriC(b, p0, p2, p3, c0, c2, c3);
  }
  function pushQuad(b, p0, p1, p2, p3, col) { pushQuad4(b, p0, p1, p2, p3, col, col, col, col); }
  // Per-corner brightness a0..a3 (voxel ambient occlusion). The diagonal is chosen so the
  // darker corners don't smear across the quad (the classic voxel AO "anisotropy" fix).
  function pushQuadAO(b, p0, p1, p2, p3, col, a0, a1, a2, a3) {
    const c0 = col.clone().multiplyScalar(a0), c1 = col.clone().multiplyScalar(a1);
    const c2 = col.clone().multiplyScalar(a2), c3 = col.clone().multiplyScalar(a3);
    if (a0 + a2 >= a1 + a3) { pushTriC(b, p0, p1, p2, c0, c1, c2); pushTriC(b, p0, p2, p3, c0, c2, c3); }
    else { pushTriC(b, p1, p2, p3, c1, c2, c3); pushTriC(b, p1, p3, p0, c1, c3, c0); }
  }

  // Axis-aligned box from min corner to max corner; sides fade darker toward the bottom (fake AO).
  function pushBoxMinMax(b, x0, y0, z0, x1, y1, z1, col, colTop, aoBottom = 0.78) {
    const top = colTop || col;
    const bot = _ao.copy(col).multiplyScalar(aoBottom).clone();
    pushQuad(b, [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], top);
    pushQuad(b, [x0, y0, z1], [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], bot);
    pushQuad4(b, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], bot, bot, col, col);
    pushQuad4(b, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], bot, bot, col, col);
    pushQuad4(b, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], bot, bot, col, col);
    pushQuad4(b, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], bot, bot, col, col);
  }
  function pushBox(b, cx, cy, cz, sx, sy, sz, col, colTop, ao) {
    pushBoxMinMax(b, cx - sx / 2, cy - sy / 2, cz - sz / 2, cx + sx / 2, cy + sy / 2, cz + sz / 2, col, colTop, ao);
  }

  function buffersToGeometry(b) {
    if (!b.pos.length) return null;
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(b.pos, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(b.col, 3));
    geo.setAttribute("normal", new T.Float32BufferAttribute(b.nor, 3));
    geo.computeBoundingSphere();
    return geo;
  }

  // Shared materials (one per role; meshes share them so draw state stays cheap).
  let matTerrain = null, matWater = null, matGlow = null, matFigure = null, matCloud = null, matTall = null;
  // Trees, rocks and walls: fragments between the camera and the player are dithered away so
  // a forest canopy never hides you (their shadows stay, the shadow pass uses its own material).
  const cutoutUniforms = { uCam: { value: new THREE.Vector3() }, uPlayer: { value: new THREE.Vector3() }, uCutRadius: { value: 2.4 } };
  function makeMaterials() {
    matTerrain = new T.MeshLambertMaterial({ vertexColors: true });
    matTall = new T.MeshLambertMaterial({ vertexColors: true });
    matTall.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, cutoutUniforms);
      shader.vertexShader = "varying vec3 vCutWorld;\n" + shader.vertexShader.replace(
        "#include <project_vertex>",
        "#include <project_vertex>\n  vCutWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;"
      );
      shader.fragmentShader = "uniform vec3 uCam; uniform vec3 uPlayer; uniform float uCutRadius; varying vec3 vCutWorld;\n" + shader.fragmentShader.replace(
        "#include <clipping_planes_fragment>",
        `#include <clipping_planes_fragment>
        {
          vec3 seg = uPlayer - uCam;
          float L = length(seg);
          vec3 dir = seg / max(L, 0.001);
          float t = dot(vCutWorld - uCam, dir);
          if (t > 0.0 && t < L - 0.7) {
            float d = length(vCutWorld - (uCam + dir * t));
            float r = uCutRadius * clamp(t / L + 0.35, 0.0, 1.0);
            if (d < r) {
              vec2 a = floor(gl_FragCoord.xy);
              vec2 h1 = floor(a * 0.5);
              float b2a = fract(dot(a, vec2(0.5, a.y * 0.75)));
              float b2b = fract(dot(h1, vec2(0.5, h1.y * 0.75)));
              float n = b2b * 0.25 + b2a; // ordered 4x4 dither
              n = fract(n);
              if (n > (d / r) * (d / r)) discard;
            }
          }
        }`
      );
    };
    addVoxelGrain(matTerrain, 3.0, 0.1, "terrain");
    addVoxelGrain(matTall, 3.0, 0.16, "tall");
    matWater = new T.MeshPhongMaterial({ color: 0x3aa2d6, transparent: true, opacity: 0.74, shininess: 260, specular: 0x2c4658, depthWrite: false });
    matGlow = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
    matGlow.color.setScalar(2.4); // glows run hot so the bloom pass picks them up
    matFigure = new T.MeshLambertMaterial({ vertexColors: true });
    matCloud = new T.MeshLambertMaterial({ color: 0xffffff, emissive: 0x9aa6b8, emissiveIntensity: 0.35 });
  }

  // Cube World is built from small voxels. Our blocks are a whole tile, so each fragment is
  // shaded by a hash of the small voxel cell it falls in (world space, nudged inside the face):
  // big faces read as many little cubes at zero geometry cost.
  function addVoxelGrain(mat, scale, amount, key) {
    const prev = mat.onBeforeCompile;
    mat.onBeforeCompile = (shader, r) => {
      if (prev) prev.call(mat, shader, r);
      shader.vertexShader = "varying vec3 vGrainPos;\nvarying vec3 vGrainNor;\n" + shader.vertexShader.replace(
        "#include <project_vertex>",
        "#include <project_vertex>\n  vGrainPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\n  vGrainNor = normalize(mat3(modelMatrix) * objectNormal);"
      );
      shader.fragmentShader = "varying vec3 vGrainPos;\nvarying vec3 vGrainNor;\nfloat grainHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }\n" + shader.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        {
          vec3 cell = floor(vGrainPos * ${scale.toFixed(2)} - vGrainNor * 0.02);
          diffuseColor.rgb *= ${(1 - amount * 0.5).toFixed(3)} + ${amount.toFixed(3)} * grainHash(cell);
        }`
      );
    };
    // Materials with different shader edits must not share a cached program.
    mat.customProgramCacheKey = () => "voxel-grain-" + key;
  }

  function disposeObject(obj) {
    if (!obj) return;
    obj.traverse?.((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material && o.userData.ownMaterial) {
        if (o.material.map && o.userData.ownMap) o.material.map.dispose();
        o.material.dispose();
      }
    });
  }

  // ── init ───────────────────────────────────────────────────────────────────
  function attach(el) {
    if (ready) return true;
    if (!isSupported()) return false;
    canvasEl = el;
    try {
      renderer = new T.WebGLRenderer({ canvas: el, antialias: true, powerPreference: "high-performance" });
    } catch {
      return false;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    if ("outputColorSpace" in renderer) renderer.outputColorSpace = T.SRGBColorSpace;

    makeMaterials();
    scene = new T.Scene();
    camera = new T.PerspectiveCamera(58, 1, 0.1, 3200);

    hemi = new T.HemisphereLight(0xcfe8ff, 0x5a6b3a, 0.95);
    scene.add(hemi);
    sun = new T.DirectionalLight(0xffe7c2, 2.5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.05;
    const sc = sun.shadow.camera;
    sc.near = 1; sc.far = 400; sc.left = -55; sc.right = 55; sc.top = 55; sc.bottom = -55;
    sc.updateProjectionMatrix();
    scene.add(sun, sun.target);
    // The sun sits in the northern sky (so its god rays are in the default view), which leaves
    // every face turned to the camera in shade. A soft fill from the other side lifts them.
    fill = new T.DirectionalLight(0xdfe9ff, 0);
    scene.add(fill, fill.target);

    sky = makeSky();
    scene.add(sky);
    torch = new T.PointLight(0xffb36b, 0, 24, 1.05);
    scene.add(torch);

    terrainGroup = new T.Group();
    waterGroup = new T.Group();
    glowGroup = new T.Group();
    buildingGroup = new T.Group();
    entityGroup = new T.Group();
    propGroup = new T.Group();
    fxGroup = new T.Group();
    cloudGroup = new T.Group();
    scene.add(terrainGroup, waterGroup, glowGroup, buildingGroup, entityGroup, propGroup, fxGroup, cloudGroup);
    makeClouds();

    // Ground far below loaded terrain so unloaded areas read as land, not void.
    baseGround = new T.Mesh(new T.PlaneGeometry(6000, 6000), new T.MeshLambertMaterial({ color: 0x4f8b49 }));
    baseGround.userData.ownMaterial = true;
    baseGround.rotation.x = -Math.PI / 2;
    baseGround.position.y = -0.7;
    baseGround.receiveShadow = true;
    scene.add(baseGround);

    ready = true;
    applyQuality();
    setupPostprocessing().then(applyQuality);
    return true;
  }

  // ── sky dome: horizon-to-zenith gradient, sun disc + halo, stars on dark themes ──
  function makeSky() {
    const mat = new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        zenith: { value: new T.Color(0x3d8fe0) },
        horizon: { value: new T.Color(0xcfe9ff) },
        sunColor: { value: new T.Color(0xfff1c9) },
        sunDir: { value: sunDir.clone() },
        sunStrength: { value: 1 },
        stars: { value: 0 }
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_Position = p.xyww;
        }`,
      fragmentShader: `
        uniform vec3 zenith; uniform vec3 horizon; uniform vec3 sunColor; uniform vec3 sunDir;
        uniform float sunStrength; uniform float stars;
        varying vec3 vDir;
        float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        void main() {
          vec3 d = normalize(vDir);
          float up = clamp(d.y, -0.2, 1.0);
          vec3 col = mix(horizon, zenith, pow(max(up, 0.0), 0.55));
          col = mix(col, horizon * 0.82, clamp(-up * 4.0, 0.0, 1.0));
          float s = max(dot(d, normalize(sunDir)), 0.0);
          col += sunColor * (pow(s, 900.0) * 6.0 + pow(s, 24.0) * 0.45 + pow(s, 4.0) * 0.12) * sunStrength;
          if (stars > 0.0) {
            vec3 g = floor(d * 220.0);
            float st = step(0.9965, h3(g)) * smoothstep(0.0, 0.25, up);
            col += vec3(st) * stars;
          }
          gl_FragColor = vec4(col, 1.0);
        }`
    });
    const mesh = new T.Mesh(new T.SphereGeometry(1500, 32, 16), mat);
    mesh.userData.ownMaterial = true;
    mesh.frustumCulled = false;
    mesh.renderOrder = -10;
    return mesh;
  }

  // ── voxel clouds drifting high above ──────────────────────────────────────────
  const clouds = [];
  function makeClouds() {
    for (let i = 0; i < 16; i++) {
      const b = newBuffers();
      const white = new T.Color(0xffffff);
      const shade = new T.Color(0xe6edf5);
      const n = 3 + Math.floor(hash2(i, 7) * 4);
      for (let k = 0; k < n; k++) {
        const w = 6 + hash2(i, k * 3) * 9, d = 5 + hash2(i, k * 5) * 7, h = 2 + hash2(i, k * 7) * 2.5;
        const ox = (hash2(i, k * 11) - 0.5) * 14, oz = (hash2(i, k * 13) - 0.5) * 9;
        pushBox(b, ox, h / 2, oz, w, h, d, shade, white, 0.9);
      }
      const mesh = new T.Mesh(buffersToGeometry(b), new T.MeshLambertMaterial({ vertexColors: true, emissive: 0x8090a8, emissiveIntensity: 0.45, transparent: true, opacity: 0.94 }));
      mesh.userData.ownMaterial = true;
      mesh.castShadow = false;
      mesh.scale.setScalar(1.3 + hash2(i, 5) * 0.6);
      clouds.push({ mesh, ox: (hash2(i, 1) - 0.5) * 520, oz: (hash2(i, 2) - 0.5) * 520, y: 26 + hash2(i, 3) * 14, speed: 0.6 + hash2(i, 4) * 0.9 });
      cloudGroup.add(mesh);
    }
  }
  function updateClouds(cx, cz, t) {
    for (const c of clouds) {
      // Wrap within a 520-tile square around the camera so they never run out.
      let x = c.ox + t * c.speed;
      x = ((x % 520) + 520) % 520 - 260;
      let z = c.oz;
      c.mesh.position.set(cx + x, c.y, cz + z);
    }
  }

  // ── postprocessing: god rays (screen-space light scattering from the sky) + bloom + grade ──
  async function setupPostprocessing() {
    try {
      const [{ EffectComposer }, { RenderPass }, { UnrealBloomPass }, { OutputPass }, { Pass, FullScreenQuad }] = await Promise.all([
        import("three/addons/postprocessing/EffectComposer.js"),
        import("three/addons/postprocessing/RenderPass.js"),
        import("three/addons/postprocessing/UnrealBloomPass.js"),
        import("three/addons/postprocessing/OutputPass.js"),
        import("three/addons/postprocessing/Pass.js")
      ]);
      const w = viewW, h = viewH;
      const depth = new T.DepthTexture(w, h);
      depth.type = T.UnsignedIntType;
      const target = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, depthTexture: depth, samples: 4 });
      const comp = new EffectComposer(renderer, target);
      // The second ping-pong target needs its OWN depth texture: clone() shares the image source,
      // and three.js gives textures with one source one GPU texture. Sharing it made the god-ray
      // pass read the depth attached to the target it draws into (a feedback loop WebGL drops),
      // which turned the screen black in some places (dungeons).
      const d2 = new T.DepthTexture(w, h);
      d2.type = T.UnsignedIntType;
      comp.renderTarget2.depthTexture = d2;
      comp.addPass(new RenderPass(scene, camera));

      class GodRaysPass extends Pass {
        constructor() {
          super();
          this.material = new T.ShaderMaterial({
            depthTest: false,
            depthWrite: false,
            uniforms: {
              tDiffuse: { value: null },
              tDepth: { value: null },
              sunUv: { value: new T.Vector2(0.5, 0.2) },
              strength: { value: 0 },
              rayColor: { value: new T.Color(0xffe2a8) },
              aspect: { value: 1 }
            },
            vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
            fragmentShader: `
              uniform sampler2D tDiffuse; uniform sampler2D tDepth; uniform vec2 sunUv;
              uniform float strength; uniform vec3 rayColor; uniform float aspect;
              varying vec2 vUv;
              const int SAMPLES = 56;
              float lightAt(vec2 uv) {
                if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
                float sky = step(0.99995, texture2D(tDepth, uv).x);
                vec2 dd = (uv - sunUv) * vec2(aspect, 1.0);
                return sky * exp(-dot(dd, dd) * 9.0);
              }
              void main() {
                vec4 base = texture2D(tDiffuse, vUv);
                if (strength <= 0.0) { gl_FragColor = base; return; }
                vec2 delta = (vUv - sunUv) * (0.92 / float(SAMPLES));
                vec2 uv = vUv;
                float illum = 1.0, acc = 0.0;
                for (int i = 0; i < SAMPLES; i++) {
                  uv -= delta;
                  acc += lightAt(uv) * illum;
                  illum *= 0.968;
                }
                acc /= float(SAMPLES);
                gl_FragColor = vec4(base.rgb + rayColor * acc * strength, base.a);
              }`
          });
          this.fsQuad = new FullScreenQuad(this.material);
        }
        render(r, writeBuffer, readBuffer) {
          this.material.uniforms.tDiffuse.value = readBuffer.texture;
          this.material.uniforms.tDepth.value = readBuffer.depthTexture;
          r.setRenderTarget(this.renderToScreen ? null : writeBuffer);
          this.fsQuad.render(r);
        }
        dispose() { this.material.dispose(); this.fsQuad.dispose(); }
      }
      godRaysPass = new GodRaysPass();
      comp.addPass(godRaysPass);

      bloomPass = new UnrealBloomPass(new T.Vector2(w, h), 0.42, 0.55, 0.86);
      comp.addPass(bloomPass);

      // Gentle grade: a touch more saturation and warmth, soft vignette (Cube World's punchy palette).
      class GradePass extends Pass {
        constructor() {
          super();
          this.material = new T.ShaderMaterial({
            depthTest: false,
            depthWrite: false,
            uniforms: { tDiffuse: { value: null }, vignette: { value: 0.32 }, saturation: { value: 1.1 } },
            vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
            fragmentShader: `
              uniform sampler2D tDiffuse; uniform float vignette; uniform float saturation; varying vec2 vUv;
              void main() {
                vec4 c = texture2D(tDiffuse, vUv);
                float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
                c.rgb = mix(vec3(l), c.rgb, saturation);
                c.rgb *= vec3(1.03, 1.0, 0.97);
                vec2 q = vUv - 0.5;
                c.rgb *= 1.0 - dot(q, q) * vignette * 1.6;
                gl_FragColor = c;
              }`
          });
          this.fsQuad = new FullScreenQuad(this.material);
        }
        render(r, writeBuffer, readBuffer) {
          this.material.uniforms.tDiffuse.value = readBuffer.texture;
          r.setRenderTarget(this.renderToScreen ? null : writeBuffer);
          this.fsQuad.render(r);
        }
      }
      comp.addPass(new GradePass());
      comp.addPass(new OutputPass());
      comp.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      comp.setSize(w, h);
      composer = comp;
    } catch (err) {
      composer = null;
      if (window.console) console.warn("3D postprocessing unavailable, rendering without it:", err && err.message);
    }
  }

  let viewW = 1280, viewH = 720;   // CSS-pixel size of the view (canvas.width is that times the pixel ratio)
  function setSize(w, h) {
    if (!w || !h) return;
    viewW = w; viewH = h;
    if (!renderer || !camera) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (composer) composer.setSize(w, h);
  }

  // ── per-theme atmosphere ────────────────────────────────────────────────────
  const THEMES = {
    fantasy:  { zenith: 0x2f86e6, horizon: 0xb4dbf8, ground: 0x5aae3e, fog: [58, 108], sun: 2.5, hemi: 1.15, rays: 1.0, stars: 0, clouds: true, cycle: true, cubeWorld: true },
    nautical: { zenith: 0x2a80d8, horizon: 0xb8e0fa, ground: 0x2a7fb0, fog: [58, 110], sun: 2.5, hemi: 1.15, rays: 1.0, stars: 0, clouds: true, cycle: true, cubeWorld: true },
    alien:    { zenith: 0x2a1446, horizon: 0x8a4fb0, ground: 0x2b3a2e, fog: [36, 96], sun: 1.6, hemi: 0.7, rays: 0.7, stars: 0.6, clouds: false },
    "sci-fi": { zenith: 0x03040a, horizon: 0x162034, ground: 0x10161f, fog: [36, 96], sun: 1.0, hemi: 0.65, rays: 0, stars: 1.0, clouds: false, torch: 12 },
    dungeon:  { zenith: 0x020203, horizon: 0x0c0a08, ground: 0x0b0908, fog: [22, 70], sun: 0.6, hemi: 0.85, rays: 0, stars: 0, clouds: false, torch: 20 }
  };
  let themeCfg = THEMES.fantasy;
  function applyTheme(theme) {
    themeCfg = THEMES[theme] || THEMES.fantasy;
    const horizon = new T.Color(themeCfg.horizon);
    sky.material.uniforms.zenith.value.setHex(themeCfg.zenith);
    sky.material.uniforms.horizon.value.copy(horizon);
    sky.material.uniforms.sunStrength.value = themeCfg.rays > 0 ? 1 : 0;
    sky.material.uniforms.stars.value = themeCfg.stars;
    scene.fog = new T.Fog(horizon, themeCfg.fog[0], themeCfg.fog[1]);
    scene.background = horizon.clone();
    sun.color.setHex(0xfff1d6);
    hemi.color.setHex(0xd4ebff);
    hemi.groundColor.setHex(themeCfg.cubeWorld ? 0x6f8a3c : 0x5a6b3a);
    baseGround.material.color.setHex(themeCfg.ground);
    sun.intensity = themeCfg.sun;
    hemi.intensity = themeCfg.hemi;
    cloudGroup.visible = themeCfg.clouds;
    torch.intensity = themeCfg.torch || 0;
    matWater.color.setHex(themeCfg.cubeWorld ? 0x34b9e4 : 0x3aa2d6);
    matWater.opacity = themeCfg.cubeWorld ? 0.8 : 0.74;
  }

  // ── terrain: voxel columns ──────────────────────────────────────────────────
  function isNatural(tile) {
    return tile === TILE.GRASS || tile === TILE.DARK_GRASS || tile === TILE.FLOWERS || tile === TILE.TREE
      || tile === TILE.SAND || tile === TILE.SNOW || tile === TILE.STONE;
  }
  const WATER_SURFACE = -0.2;
  const WATER_BED = -0.62;

  // Ground height (top of the column) for a tile, given how far it is from man-made ground.
  function groundHeight(tile, x, y, distToBuilt) {
    if (tile == null || tile === TILE.VOID) return WATER_BED;
    if (tile === TILE.WATER) return WATER_BED;
    if (tile === TILE.LAVA) return -0.25;
    if (!isNatural(tile)) return 0;
    const n = fbm(x * 0.038, y * 0.038);
    let hill = Math.max(0, (n - 0.38) / 0.62) * 3.4;
    if (tile === TILE.SAND) hill *= 0.3;
    hill *= Math.min(1, distToBuilt / 4);
    return Math.round(hill * 2) / 2; // whole half-block terraces, like stacked voxels
  }

  function chunkKeyOf(cx, cy) { return cx + "," + cy; }

  // Heights for a chunk plus a one-tile border, so faces against neighbours know how far to drop.
  function computeChunkHeights(chunk) {
    const CS = chunkSize;
    const PAD = 5;           // 4 for the built-distance search + 1 for the border
    const W = CS + PAD * 2;
    const minX = chunk.cx * CS - PAD, minY = chunk.cy * CS - PAD;
    const tiles = new Int16Array(W * W);
    for (let y = 0; y < W; y++) {
      for (let x = 0; x < W; x++) {
        const lx = x - PAD, ly = y - PAD;
        let t;
        if (lx >= 0 && ly >= 0 && lx < CS && ly < CS) t = chunk.tiles[ly * CS + lx];
        else t = getTileFn ? getTileFn(minX + x, minY + y) : TILE.GRASS;
        tiles[y * W + x] = t == null ? -1 : t;
      }
    }
    const B = CS + 2;
    const heights = new Float32Array(B * B);
    const tileGrid = new Int16Array(B * B);
    for (let by = 0; by < B; by++) {
      for (let bx = 0; bx < B; bx++) {
        const gx = bx + PAD - 1, gy = by + PAD - 1;
        const t = tiles[gy * W + gx];
        tileGrid[by * B + bx] = t;
        let dist = 5;
        if (isNatural(t)) {
          for (let dy = -4; dy <= 4 && dist > 1; dy++) {
            for (let dx = -4; dx <= 4; dx++) {
              const nt = tiles[(gy + dy) * W + (gx + dx)];
              if (nt >= 0 && !isNatural(nt) && nt !== TILE.WATER && nt !== TILE.VOID) {
                const d = Math.max(Math.abs(dx), Math.abs(dy));
                if (d < dist) dist = d;
              }
            }
          }
        }
        heights[by * B + bx] = groundHeight(t < 0 ? null : t, minX + gx, minY + gy, dist);
      }
    }
    return { heights, tileGrid, B };
  }

  function jitter(col, x, y, amt) {
    const j = (hash2(x * 3 + 1, y * 5 + 2) - 0.5) * amt;
    col.r = Math.min(1, Math.max(0, col.r * (1 + j)));
    col.g = Math.min(1, Math.max(0, col.g * (1 + j)));
    col.b = Math.min(1, Math.max(0, col.b * (1 + j)));
    return col;
  }

  const EARTH = new THREE.Color("#7b5a3a");
  const AO_LEVELS = [0.56, 0.7, 0.85, 1];
  const FOAM = new THREE.Color("#eef9fc");
  const nbrs4 = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const ROCK = new THREE.Color("#8b9196");
  const TRUNK = new THREE.Color("#6e4a2c");

  function palette(tile) {
    return (tileColorsFn && tileColorsFn(tile, currentTheme)) || ["#4f8b49", "#6ba85c", "#35723d"];
  }

  // Cube World's ground is bright and saturated, drifting between yellow-green meadows and
  // bluer greens over tens of tiles (not per-tile noise). Open-sky worlds only; the others keep
  // their 2D palettes.
  const CW = {
    grassA: new THREE.Color("#86cc45"), grassB: new THREE.Color("#4fae3f"),
    darkA: new THREE.Color("#66b845"), darkB: new THREE.Color("#459c45"),
    sandA: new THREE.Color("#f1dc9f"), sandB: new THREE.Color("#e2c47e"),
    pathA: new THREE.Color("#d8b27a"), pathB: new THREE.Color("#c19a62"),
    snow: new THREE.Color("#f4f9fc"), stone: new THREE.Color("#a7adb2"),
    earth: new THREE.Color("#916a44")
  };
  function cubeWorldTop(tile, wx, wz, out) {
    const biome = fbm(wx * 0.021 + 31.7, wz * 0.021 - 12.3);
    const m = Math.max(0, Math.min(1, (biome - 0.3) / 0.45));
    if (tile === TILE.GRASS || tile === TILE.FLOWERS) out.copy(CW.grassA).lerp(CW.grassB, m);
    else if (tile === TILE.DARK_GRASS || tile === TILE.TREE) out.copy(CW.darkA).lerp(CW.darkB, m);
    else if (tile === TILE.SAND) out.copy(CW.sandA).lerp(CW.sandB, m * 0.6);
    else if (tile === TILE.PATH) out.copy(CW.pathA).lerp(CW.pathB, hash2(wx * 3, wz * 7) * 0.5);
    else if (tile === TILE.SNOW) out.copy(CW.snow);
    else if (tile === TILE.STONE) out.copy(CW.stone);
    else return false;
    return true;
  }

  function buildChunk(chunk) {
    const CS = chunkSize;
    const { heights, tileGrid, B } = computeChunkHeights(chunk);
    const local = new Float32Array(CS * CS);
    const terrain = newBuffers();
    const tall = newBuffers();
    const water = newBuffers();
    const glow = newBuffers();
    const minX = chunk.cx * CS, minY = chunk.cy * CS;
    const hAt = (lx, ly) => heights[(ly + 1) * B + (lx + 1)];
    const tAt = (lx, ly) => tileGrid[(ly + 1) * B + (lx + 1)];
    // What a neighbour occludes up to: its ground, or the top of a wall standing on it.
    const occAt = (lx, ly) => {
      const t = tAt(lx, ly);
      const hh = hAt(lx, ly);
      return t === TILE.WALL || t === TILE.HULL || t === TILE.WINDOW ? hh + 1.7 : hh;
    };
    const top = new T.Color(), side = new T.Color(), lip = new T.Color(), dark = new T.Color();

    for (let ly = 0; ly < CS; ly++) {
      for (let lx = 0; lx < CS; lx++) {
        const tile = tAt(lx, ly);
        const wx = minX + lx, wz = minY + ly;
        const h = hAt(lx, ly);
        local[ly * CS + lx] = tile === TILE.WATER ? WATER_SURFACE : h;
        if (tile < 0 || tile === TILE.VOID) continue;
        const pal = palette(tile);
        const cw = themeCfg.cubeWorld && cubeWorldTop(tile, wx, wz, top);
        if (!cw) {
          top.set(pal[0]);
          if (tile === TILE.GRASS || tile === TILE.FLOWERS || tile === TILE.TREE) {
            top.set(pal[0]).lerp(_c.set(pal[1] || pal[0]), hash2(wx, wz) * 0.35);
          }
        }
        jitter(top, wx, wz, cw ? 0.07 : 0.12);

        // Column top, with voxel ambient occlusion: each corner darkens for every higher
        // neighbour touching it (both sides => fully dark crease, like Cube World's soft steps).
        const occ = (dx, dy) => occAt(lx + dx, ly + dy) > h + 0.01 ? 1 : 0;
        const aoAt = (sx, sz) => {
          const s1 = occ(sx, 0), s2 = occ(0, sz), c = occ(sx, sz);
          return AO_LEVELS[s1 && s2 ? 0 : 3 - (s1 + s2 + c)];
        };
        pushQuadAO(terrain, [wx, h, wz], [wx, h, wz + 1], [wx + 1, h, wz + 1], [wx + 1, h, wz], top,
          aoAt(-1, -1), aoAt(-1, 1), aoAt(1, 1), aoAt(1, -1));

        // Sides where a neighbour sits lower: grass gets a green lip over earth, others a darker shade.
        const natural = isNatural(tile);
        side.copy(natural && tile !== TILE.SAND && tile !== TILE.SNOW && tile !== TILE.STONE ? (cw ? CW.earth : EARTH) : top).multiplyScalar(natural ? 1 : 0.78);
        jitter(side, wx + 7, wz + 3, 0.1);
        lip.copy(top).multiplyScalar(0.9);
        const nbrs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        for (const [dx, dy] of nbrs) {
          const nh = hAt(lx + dx, ly + dy);
          if (nh >= h - 0.001) continue;
          const y0 = nh, y1 = h;
          const lipY = Math.max(y0, y1 - 0.14);
          dark.copy(side).multiplyScalar(0.68);
          let a, bb, c, d;
          if (dy === -1) { a = [wx + 1, 0, wz]; bb = [wx, 0, wz]; }
          else if (dy === 1) { a = [wx, 0, wz + 1]; bb = [wx + 1, 0, wz + 1]; }
          else if (dx === 1) { a = [wx + 1, 0, wz + 1]; bb = [wx + 1, 0, wz]; }
          else { a = [wx, 0, wz]; bb = [wx, 0, wz + 1]; }
          const q = (ya, yb, cb, ct) => pushQuad4(terrain, [a[0], ya, a[2]], [bb[0], ya, bb[2]], [bb[0], yb, bb[2]], [a[0], yb, a[2]], cb, cb, ct, ct);
          if (natural && tile !== TILE.STONE && tile !== TILE.SAND && tile !== TILE.SNOW && y1 - y0 > 0.2) {
            q(y0, lipY, dark, side);
            q(lipY, y1, lip, lip);
          } else {
            q(y0, y1, dark, side);
          }
        }

        // Props per tile.
        if (tile === TILE.WATER) {
          pushQuad(water, [wx, WATER_SURFACE, wz], [wx, WATER_SURFACE, wz + 1], [wx + 1, WATER_SURFACE, wz + 1], [wx + 1, WATER_SURFACE, wz], top);
          if (cw || themeCfg.cubeWorld) {
            // White foam where the water meets land.
            const fy = WATER_SURFACE + 0.035, fw = 0.16 + hash2(wx * 3, wz * 5) * 0.08;
            for (const [dx, dy] of nbrs4) {
              const nt = tAt(lx + dx, ly + dy);
              if (nt < 0 || nt === TILE.WATER || nt === TILE.VOID) continue;
              if (dy === -1) pushQuad(terrain, [wx, fy, wz], [wx, fy, wz + fw], [wx + 1, fy, wz + fw], [wx + 1, fy, wz], FOAM);
              else if (dy === 1) pushQuad(terrain, [wx, fy, wz + 1 - fw], [wx, fy, wz + 1], [wx + 1, fy, wz + 1], [wx + 1, fy, wz + 1 - fw], FOAM);
              else if (dx === -1) pushQuad(terrain, [wx, fy, wz], [wx, fy, wz + 1], [wx + fw, fy, wz + 1], [wx + fw, fy, wz], FOAM);
              else pushQuad(terrain, [wx + 1 - fw, fy, wz], [wx + 1 - fw, fy, wz + 1], [wx + 1, fy, wz + 1], [wx + 1, fy, wz], FOAM);
            }
          }
        } else if (tile === TILE.TREE || tile === TILE.HOME_TREE) {
          let crowd = 0;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            if ((dx || dy) && (tAt(lx + dx, ly + dy) === TILE.TREE || tAt(lx + dx, ly + dy) === TILE.HOME_TREE)) crowd++;
          }
          pushTree(tall, wx + 0.5, h, wz + 0.5, pal, wx, wz, crowd);
        } else if (tile === TILE.STONE) {
          pushRock(tall, wx + 0.5, h, wz + 0.5, pal, wx, wz);
        } else if (tile === TILE.FLOWERS) {
          pushFlowers(terrain, wx, h, wz, pal);
        } else if (tile === TILE.GRASS || tile === TILE.DARK_GRASS) {
          const roll = hash2(wx * 7, wz * 11);
          if (cw && roll < 0.025) pushBush(terrain, wx, h, wz);
          else if (roll < (cw ? 0.3 : 0.16)) pushTuft(terrain, wx, h, wz, top);
        } else if (tile === TILE.WALL || tile === TILE.HULL || tile === TILE.WINDOW) {
          pushWall(tall, glow, wx, h, wz, tile, pal);
        } else if (tile === TILE.LAVA || tile === TILE.ENERGY || tile === TILE.PORTAL) {
          _c.set(pal[1] || pal[0]);
          const gy = h + 0.02;
          pushQuad(glow, [wx + 0.04, gy, wz + 0.04], [wx + 0.04, gy, wz + 0.96], [wx + 0.96, gy, wz + 0.96], [wx + 0.96, gy, wz + 0.04], _c);
          if (tile === TILE.PORTAL) pushPortalPillar(glow, wx + 0.5, h, wz + 0.5, pal);
        } else if (tile === TILE.FIREPLACE) {
          pushBox(terrain, wx + 0.5, h + 0.45, wz + 0.5, 0.9, 0.9, 0.9, _c.set("#5a4a42"), null);
          pushBox(glow, wx + 0.5, h + 0.32, wz + 0.5, 0.5, 0.4, 0.95, _c2.set("#ff8a2a"), null, 1);
        } else if (tile === TILE.TABLE) {
          pushBox(terrain, wx + 0.5, h + 0.62, wz + 0.5, 0.86, 0.12, 0.86, _c.set(pal[1]), null);
          pushBox(terrain, wx + 0.5, h + 0.3, wz + 0.5, 0.16, 0.6, 0.16, _c.set(pal[2] || pal[0]), null);
        } else if (tile === TILE.BED) {
          pushBox(terrain, wx + 0.5, h + 0.22, wz + 0.5, 0.9, 0.44, 0.96, _c.set(pal[0]), _c2.set(pal[1]));
          pushBox(terrain, wx + 0.5, h + 0.5, wz + 0.2, 0.7, 0.14, 0.28, _c.set("#f2efe6"), null);
        } else if (tile === TILE.SHELF) {
          pushBox(terrain, wx + 0.5, h + 0.8, wz + 0.3, 0.92, 1.6, 0.36, _c.set(pal[0]), _c2.set(pal[1]));
        } else if (tile === TILE.CHAIR) {
          pushBox(terrain, wx + 0.5, h + 0.24, wz + 0.5, 0.5, 0.48, 0.5, _c.set(pal[1]), null);
          pushBox(terrain, wx + 0.5, h + 0.6, wz + 0.28, 0.5, 0.5, 0.1, _c.set(pal[0]), null);
        } else if (tile === TILE.CHEST) {
          pushChestGeo(terrain, wx + 0.5, h, wz + 0.5);
        } else if (tile === TILE.STAIRS) {
          for (let s = 0; s < 4; s++) pushBox(terrain, wx + 0.5, h + s * 0.12 + 0.06, wz + 0.15 + s * 0.22, 0.92, 0.12 + s * 0.24, 0.22, _c.set(pal[0] || "#8a6a4a"), null);
        }
      }
    }

    const make = (b, mat, shadows) => {
      const geo = buffersToGeometry(b);
      if (!geo) return null;
      const m = new T.Mesh(geo, mat);
      m.castShadow = shadows;
      m.receiveShadow = shadows;
      return m;
    };
    return { terrain: make(terrain, matTerrain, true), tall: make(tall, matTall, true), water: make(water, matWater, false), glow: make(glow, matGlow, false), heights: local };
  }

  // Cube World trees: bright, rounded canopies stepped out of blocks (light on top, shaded
  // underneath), tiered pines, and palms by the sea.
  const LEAF_A = new THREE.Color("#4cb848"), LEAF_B = new THREE.Color("#2f9a46"), LEAF_TOP = new THREE.Color("#8bd95c");
  const PINE = new THREE.Color("#2f8c58"), PINE_TOP = new THREE.Color("#58b36a");
  const PALM_TRUNK = new THREE.Color("#b08a5a"), PALM_LEAF = new THREE.Color("#5cc44a");
  const CW_TRUNK = new THREE.Color("#7c5534");
  function pushTree(b, x, h, z, pal, wx, wz, crowd = 0) {
    const r = hash2(wx * 13, wz * 17);
    // In thick woods every tile is a tree: smaller crowns at more varied heights (and more
    // pines) keep the canopy a field of separate trees instead of one flat green carpet.
    const dense = Math.min(1, Math.max(0, (crowd - 2) / 4));
    const cw = themeCfg.cubeWorld;
    const base = cw ? new T.Color().copy(LEAF_A).lerp(LEAF_B, hash2(wx * 5, wz * 3)) : new T.Color(pal[1] || "#2f7a4e");
    jitter(base, wx, wz, 0.14);
    const under = base.clone().multiplyScalar(0.72);
    const light = base.clone().lerp(cw ? LEAF_TOP : base.clone().offsetHSL(0, 0.02, 0.08), 0.5);
    const trunk = cw ? CW_TRUNK : TRUNK;
    const snowy = currentTheme === "fantasy" && pal[0] && _c3.set(pal[0]).getHSL({}).l > 0.7;
    const ox = (hash2(wx, wz * 9) - 0.5) * 0.24, oz = (hash2(wx * 9, wz) - 0.5) * 0.24;
    x += ox; z += oz;
    if (cw && currentTheme === "nautical" && r < 0.7) {
      // Palm: a leaning segmented trunk, four drooping fronds, coconuts.
      const lean = hash2(wx * 3, wz * 5) < 0.5 ? -1 : 1;
      let tx = x, ty = h;
      for (let i = 0; i < 5; i++) {
        pushBox(b, tx, ty + 0.3, z, 0.3 - i * 0.02, 0.62, 0.3 - i * 0.02, i % 2 ? PALM_TRUNK : _c.copy(PALM_TRUNK).multiplyScalar(0.86), null, 0.9);
        ty += 0.58; tx += lean * 0.09 * (i + 1) * 0.5;
      }
      const leaf = _c2.copy(PALM_LEAF); jitter(leaf, wx, wz, 0.15);
      const leafTop = leaf.clone().offsetHSL(0, 0, 0.08);
      pushBox(b, tx, ty + 0.12, z, 0.7, 0.3, 0.7, leaf, leafTop);
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        pushBox(b, tx + dx * 0.7, ty + 0.1, z + dz * 0.7, dx ? 0.9 : 0.36, 0.16, dz ? 0.9 : 0.36, leaf, leafTop);
        pushBox(b, tx + dx * 1.35, ty - 0.12, z + dz * 1.35, dx ? 0.7 : 0.32, 0.14, dz ? 0.7 : 0.32, leaf, leafTop);
        pushBox(b, tx + dx * 1.8, ty - 0.4, z + dz * 1.8, dx ? 0.36 : 0.26, 0.3, dz ? 0.36 : 0.26, leaf, leafTop);
      }
      pushBox(b, tx + 0.22, ty - 0.18, z + 0.1, 0.2, 0.2, 0.2, _c3.set("#6b4a2a"), null);
      pushBox(b, tx - 0.12, ty - 0.2, z - 0.2, 0.2, 0.2, 0.2, _c3.set("#6b4a2a"), null);
      return;
    }
    if (r < 0.35 + dense * 0.2 || snowy) {
      // Pine: tiers that step in, each with a shaded skirt and a lighter (or snowy) top.
      const pine = cw ? _c.copy(PINE) : _c.copy(base);
      jitter(pine, wx * 3, wz, 0.12);
      const pineTop = snowy ? _c3.set("#f4f8fb") : cw ? _c3.copy(PINE_TOP) : light;
      const th = 0.7 + r * 0.8 + dense * hash2(wx * 3, wz * 7) * 1.4;
      pushBox(b, x, h + th / 2, z, 0.34, th, 0.34, trunk, null);
      let y = h + th;
      const tiers = 4;
      const pw = 1 - dense * 0.3;
      for (let i = 0; i < tiers; i++) {
        const w = (2.0 - i * 0.42) * pw;
        pushBox(b, x, y + 0.16, z, w, 0.32, w, pine.clone().multiplyScalar(0.8), pine);
        pushBox(b, x, y + 0.45, z, w * 0.82, 0.26, w * 0.82, pine, pineTop);
        y += 0.6;
      }
      pushBox(b, x, y + 0.2, z, 0.34, 0.4, 0.34, pine, pineTop);
      return;
    }
    // Round tree: a root flare, a thick trunk and a stepped dome of leaf blocks.
    const th = 1.0 + r * 0.7 + dense * hash2(wx * 7, wz * 3) * 1.6;
    pushBox(b, x, h + 0.12, z, 0.7, 0.24, 0.7, trunk.clone().multiplyScalar(0.85), trunk);
    pushBox(b, x, h + th / 2, z, 0.46, th, 0.46, trunk, null);
    const cy = h + th + 0.75;
    const sc = (0.85 + hash2(wx * 7, wz * 7) * 0.35) * (1 - dense * 0.38);
    const j = (k) => (hash2(wx + k * 17, wz - k * 11) - 0.5) * 0.16;
    pushBox(b, x + j(1), cy - 0.62 * sc, z + j(2), 1.55 * sc, 0.34 * sc, 1.55 * sc, under, base);
    pushBox(b, x, cy, z, 2.15 * sc, 0.95 * sc, 2.15 * sc, base, light);
    pushBox(b, x + j(3), cy + 0.62 * sc, z + j(4), 1.6 * sc, 0.4 * sc, 1.6 * sc, base, light);
    pushBox(b, x + j(5), cy + 0.95 * sc, z + j(6), 0.9 * sc, 0.28 * sc, 0.9 * sc, light, light);
    // A couple of leafy bumps on the sides break up the outline.
    const n = dense > 0.5 ? 0 : 2 + Math.floor(hash2(wx * 3, wz * 5) * 2);
    for (let i = 0; i < n; i++) {
      const a = hash2(wx + i * 7, wz * 3 + i) * Math.PI * 2;
      pushBox(b, x + Math.cos(a) * 1.05 * sc, cy + (hash2(i, wx) - 0.4) * 0.5, z + Math.sin(a) * 1.05 * sc, 0.55, 0.5, 0.55, base, light);
    }
  }

  // Small round bushes dotted over meadows.
  function pushBush(b, wx, h, wz) {
    const x = wx + 0.3 + hash2(wx * 5, wz) * 0.4, z = wz + 0.3 + hash2(wx, wz * 5) * 0.4;
    const base = new T.Color().copy(LEAF_A).lerp(LEAF_B, hash2(wx, wz * 2));
    jitter(base, wx, wz, 0.12);
    const light = base.clone().lerp(LEAF_TOP, 0.5);
    pushBox(b, x, h + 0.22, z, 0.7, 0.44, 0.7, base.clone().multiplyScalar(0.85), base);
    pushBox(b, x, h + 0.5, z, 0.48, 0.2, 0.48, base, light);
  }

  // Boulders: low stepped stones, light grey with a lighter top (Cube World rocks), not pillars.
  const CW_ROCK = new THREE.Color("#a3a8ad");
  function pushRock(b, x, h, z, pal, wx, wz) {
    const r = hash2(wx * 5, wz * 9);
    const base = themeCfg.cubeWorld ? new T.Color().copy(CW_ROCK).lerp(_c.set(pal[0]), 0.25) : new T.Color().set(pal[0]).lerp(ROCK, 0.3);
    jitter(base, wx, wz, 0.12);
    const topc = base.clone().offsetHSL(0, 0, 0.09);
    const side = base.clone().multiplyScalar(0.92);
    const tall = 0.55 + r * 0.7;
    const ox = (hash2(wx, wz * 3) - 0.5) * 0.2, oz = (hash2(wx * 3, wz) - 0.5) * 0.2;
    pushBox(b, x + ox, h + tall * 0.35, z + oz, 0.98, tall * 0.7, 0.92, side, topc, 0.75);
    pushBox(b, x + ox * 0.5 + 0.05, h + tall * 0.7 + 0.12, z + oz * 0.5, 0.74, tall * 0.4, 0.7, base, topc, 0.85);
    if (r > 0.55) pushBox(b, x + ox - 0.08, h + tall + 0.22, z + oz + 0.05, 0.42, 0.26, 0.42, base, topc, 0.9);
    // A pebble or two at the foot.
    if (r < 0.5) pushBox(b, x + 0.42, h + 0.1, z + 0.36, 0.26, 0.2, 0.24, side, topc, 0.8);
  }

  function pushFlowers(b, wx, h, wz, pal) {
    for (let i = 0; i < 3; i++) {
      const fx = wx + 0.2 + hash2(wx + i, wz * 3) * 0.6, fz = wz + 0.2 + hash2(wx * 5, wz + i) * 0.6;
      pushBox(b, fx, h + 0.12, fz, 0.05, 0.24, 0.05, _c.set("#3f7a3a"), null);
      pushBox(b, fx, h + 0.27, fz, 0.16, 0.12, 0.16, _c2.set(i % 2 ? (pal[1] || "#f2d46f") : (pal[2] || "#de6f99")), null, 1);
    }
  }

  function pushTuft(b, wx, h, wz, col) {
    const c = col.clone().offsetHSL(0, 0.05, 0.08);
    const fx = wx + 0.25 + hash2(wx, wz * 7) * 0.5, fz = wz + 0.25 + hash2(wx * 3, wz) * 0.5;
    pushBox(b, fx, h + 0.1, fz, 0.08, 0.2, 0.08, c, null, 0.85);
    pushBox(b, fx + 0.1, h + 0.07, fz + 0.06, 0.07, 0.14, 0.07, c, null, 0.85);
  }

  function pushWall(b, glow, wx, h, wz, tile, pal) {
    const wallH = 1.7;
    const base = _c.set(pal[0]);
    jitter(base, wx, wz, 0.1);
    const topc = _c2.set(pal[1] || pal[0]);
    if (tile === TILE.WINDOW) {
      pushBox(b, wx + 0.5, h + 0.3, wz + 0.5, 1, 0.6, 1, base, null);
      pushBox(glow, wx + 0.5, h + 0.95, wz + 0.5, 0.96, 0.7, 0.4, _c3.set(pal[1] || "#7cc7ff").multiplyScalar(0.8), null, 1);
      pushBox(b, wx + 0.5, h + wallH - 0.2, wz + 0.5, 1, 0.4, 1, base, topc);
      return;
    }
    // Stone-block wall: two courses of slightly offset blocks.
    pushBox(b, wx + 0.5, h + wallH * 0.25, wz + 0.5, 1, wallH * 0.5, 1, base, null);
    const upper = base.clone().multiplyScalar(0.94 + hash2(wx, wz * 3) * 0.1);
    pushBox(b, wx + 0.5, h + wallH * 0.75, wz + 0.5, 1, wallH * 0.5, 1, upper, topc);
  }

  function pushPortalPillar(glow, x, h, z, pal) {
    const c = _c.set(pal[1] || "#75f0ff").multiplyScalar(0.55);
    pushBox(glow, x, h + 1.2, z, 0.18, 2.4, 0.18, c, null, 1);
  }

  function pushChestGeo(b, x, h, z) {
    pushBox(b, x, h + 0.25, z, 0.7, 0.5, 0.5, _c.set("#7a5230"), _c2.set("#8f6238"));
    pushBox(b, x, h + 0.52, z, 0.74, 0.08, 0.54, _c.set("#d4af37"), null, 1);
    pushBox(b, x, h + 0.32, z + 0.26, 0.12, 0.16, 0.04, _c.set("#d4af37"), null, 1);
  }

  function enqueueChunk(key, front) {
    if (queued.has(key)) return;
    queued.add(key);
    if (front) buildQueue.unshift(key); else buildQueue.push(key);
  }

  function syncTerrain(ctx, budgetMs) {
    const seen = new Set();
    const byKey = new Map();
    const pcx = Math.floor(ctx.camX / chunkSize), pcy = Math.floor(ctx.camY / chunkSize);
    for (const chunk of ctx.chunks) {
      if (Math.abs(chunk.cx - pcx) > VIEW_CHUNKS || Math.abs(chunk.cy - pcy) > VIEW_CHUNKS) continue;
      const key = chunkKeyOf(chunk.cx, chunk.cy);
      seen.add(key);
      byKey.set(key, chunk);
      if (!chunkMeshes.has(key)) {
        chunkMeshes.set(key, null);
        enqueueChunk(key);
        // A new neighbour changes this chunk's edge faces and hill fades: rebuild the ones around it.
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nk = chunkKeyOf(chunk.cx + dx, chunk.cy + dy);
          if (chunkMeshes.get(nk)) enqueueChunk(nk);
        }
      }
    }
    for (const [key, entry] of chunkMeshes) {
      if (seen.has(key)) continue;
      removeChunkMeshes(entry);
      chunkMeshes.delete(key);
      chunkHeights.delete(key);
    }
    // Build nearest-first within a small time budget so entering an area never hitches.
    if (buildQueue.length > 1) {
      const fx = ctx.camX / chunkSize, fy = ctx.camY / chunkSize;
      buildQueue.sort((a, b) => {
        const [ax, ay] = a.split(",").map(Number), [bx, by] = b.split(",").map(Number);
        return Math.hypot(ax + 0.5 - fx, ay + 0.5 - fy) - Math.hypot(bx + 0.5 - fx, by + 0.5 - fy);
      });
    }
    const t0 = performance.now();
    while (buildQueue.length && performance.now() - t0 < budgetMs) {
      const key = buildQueue.shift();
      queued.delete(key);
      const chunk = byKey.get(key);
      if (!chunk || !chunk.tiles) continue;
      const built = buildChunk(chunk);
      removeChunkMeshes(chunkMeshes.get(key));
      if (built.terrain) terrainGroup.add(built.terrain);
      if (built.tall) terrainGroup.add(built.tall);
      if (built.water) waterGroup.add(built.water);
      if (built.glow) glowGroup.add(built.glow);
      chunkMeshes.set(key, built);
      chunkHeights.set(key, built.heights);
    }
  }

  function removeChunkMeshes(entry) {
    if (!entry) return;
    for (const k of ["terrain", "tall", "water", "glow"]) {
      const m = entry[k];
      if (!m) continue;
      m.parent?.remove(m);
      m.geometry.dispose();
    }
  }

  // Ground height under a world point (what entities stand on).
  function heightAt(x, y) {
    const cx = Math.floor(x / chunkSize), cy = Math.floor(y / chunkSize);
    const hts = chunkHeights.get(chunkKeyOf(cx, cy));
    if (!hts) return 0;
    const lx = Math.floor(x) - cx * chunkSize, ly = Math.floor(y) - cy * chunkSize;
    const h = hts[ly * chunkSize + lx];
    return Number.isFinite(h) ? Math.max(h, WATER_SURFACE - 0.25) : 0;
  }

  // ── buildings: timber-framed voxel houses with stepped roofs ───────────────────
  const BUILDING_STYLE = {
    hut:        { wall: "#caa882", roof: "#9c5a3c", trim: "#6b4a2c", h: 2.0 },
    house:      { wall: "#e4d0a4", roof: "#b54a3a", trim: "#6b4a2c", h: 2.6 },
    big_house:  { wall: "#ecdcb6", roof: "#9c3f55", trim: "#5d3d26", h: 3.1 },
    pub:        { wall: "#d1ab72", roof: "#6e4a8a", trim: "#5b3a22", h: 2.9 },
    fletcher:   { wall: "#c39b6a", roof: "#7a5230", trim: "#4f3420", h: 2.5 },
    treehouse:  { wall: "#8a6a44", roof: "#3f7a52", trim: "#4f3420", h: 3.4 },
    tower:      { wall: "#a2a8ae", roof: "#3a4a8a", trim: "#6c7278", h: 5.4, tower: true },
    castle:     { wall: "#adb3ba", roof: "#5a6470", trim: "#7c838a", h: 5.6, castle: true },
    "harbour-building":   { wall: "#bfa77f", roof: "#4f6f8f", trim: "#5b4632", h: 2.8 },
    "harbour-lighthouse": { wall: "#eee8da", roof: "#c0392b", trim: "#c0392b", h: 6.4, lighthouse: true }
  };

  // Cube World villages: bright roofs that vary from house to house, pale plaster walls on a
  // stone footing, shuttered windows.
  const CW_ROOFS = ["#d9553b", "#3f7fc4", "#2f9e8a", "#e0873a", "#8a5bc4", "#4f9e46", "#c4463f"];
  const CW_VARIED = new Set(["hut", "house", "big_house", "pub", "fletcher", "harbour-building"]);
  function buildBuildingMesh(bld) {
    const base = BUILDING_STYLE[bld.type] || BUILDING_STYLE.house;
    const s = { ...base };
    if (themeCfg.cubeWorld && CW_VARIED.has(bld.type)) {
      s.roof = CW_ROOFS[Math.floor(hash2(Math.round(bld.x) * 7, Math.round(bld.y) * 13) * CW_ROOFS.length)];
      s.wall = new T.Color(base.wall).lerp(new T.Color("#fbf3e2"), 0.45).getStyle();
    }
    const w = Math.max(1, bld.w || 4);
    const d = Math.max(1, bld.h || 4);
    const x0 = bld.x, z0 = bld.y, x1 = bld.x + w, z1 = bld.y + d;
    const b = newBuffers();
    const glow = newBuffers();
    const wall = new T.Color(s.wall), trim = new T.Color(s.trim), roof = new T.Color(s.roof);
    const H = s.h;

    if (s.lighthouse) {
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      const r = Math.min(w, d) * 0.42;
      for (let i = 0; i < 6; i++) {
        const sz = r * 2 * (1 - i * 0.07);
        pushBox(b, cx, i * (H / 6) + H / 12, cz, sz, H / 6, sz, i % 2 ? roof : wall, null, 0.9);
      }
      pushBox(glow, cx, H + 0.5, cz, r * 1.1, 0.9, r * 1.1, _c.set("#fff2a8"), null, 1);
      pushBox(b, cx, H + 1.15, cz, r * 1.4, 0.4, r * 1.4, roof, null);
      return finishBuilding(b, glow);
    }

    // Walls on a stone footing.
    pushBoxMinMax(b, x0, 0, z0, x1, H, z1, wall, wall);
    const stone = _c3.set("#9a9690");
    pushBoxMinMax(b, x0 - 0.06, 0, z0 - 0.06, x1 + 0.06, 0.34, z1 + 0.06, stone, stone.clone().offsetHSL(0, 0, 0.06), 0.8);
    // Corner posts + a beam at mid height and under the roof (timber frame).
    for (const [px, pz] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) {
      pushBox(b, px, H / 2, pz, 0.32, H + 0.02, 0.32, trim, null);
    }
    for (const yy of [H * 0.45, H - 0.12]) {
      pushBoxMinMax(b, x0 - 0.06, yy - 0.09, z1 - 0.02, x1 + 0.06, yy + 0.09, z1 + 0.06, trim, null);
      pushBoxMinMax(b, x0 - 0.06, yy - 0.09, z0 - 0.06, x1 + 0.06, yy + 0.09, z0 + 0.02, trim, null);
      pushBoxMinMax(b, x0 - 0.06, yy - 0.09, z0, x0 + 0.02, yy + 0.09, z1, trim, null);
      pushBoxMinMax(b, x1 - 0.02, yy - 0.09, z0, x1 + 0.06, yy + 0.09, z1, trim, null);
    }
    // Door (south face) and windows that glow softly.
    const doorX = Number.isFinite(bld.doorCenterX) ? bld.doorCenterX : x0 + w / 2;
    pushBoxMinMax(b, doorX - 0.5, 0, z1, doorX + 0.5, 1.5, z1 + 0.1, _c.set("#4a2c16"), null);
    pushBoxMinMax(b, doorX - 0.62, 1.5, z1, doorX + 0.62, 1.66, z1 + 0.12, trim, null);
    const winY = Math.min(H - 0.7, 1.55);
    const winCol = _c2.set("#ffd98a").multiplyScalar(0.55);
    const shutter = new T.Color(s.roof).multiplyScalar(0.8);
    for (let wx = x0 + 1; wx < x1 - 0.5; wx += 2) {
      if (Math.abs(wx + 0.5 - doorX) < 1.1) continue;
      pushBoxMinMax(glow, wx + 0.15, winY - 0.3, z1 - 0.02, wx + 0.85, winY + 0.3, z1 + 0.05, winCol, null, 1);
      pushBoxMinMax(glow, wx + 0.15, winY - 0.3, z0 - 0.05, wx + 0.85, winY + 0.3, z0 + 0.02, winCol, null, 1);
      if (themeCfg.cubeWorld) {
        // Shutters and a sill on the street side.
        pushBoxMinMax(b, wx - 0.02, winY - 0.34, z1, wx + 0.14, winY + 0.34, z1 + 0.09, shutter, null, 0.9);
        pushBoxMinMax(b, wx + 0.86, winY - 0.34, z1, wx + 1.02, winY + 0.34, z1 + 0.09, shutter, null, 0.9);
        pushBoxMinMax(b, wx + 0.08, winY - 0.42, z1, wx + 0.92, winY - 0.32, z1 + 0.14, trim, null, 0.9);
      }
    }
    for (let wz = z0 + 1; wz < z1 - 0.5; wz += 2) {
      pushBoxMinMax(glow, x0 - 0.05, winY - 0.3, wz + 0.15, x0 + 0.02, winY + 0.3, wz + 0.85, winCol, null, 1);
      pushBoxMinMax(glow, x1 - 0.02, winY - 0.3, wz + 0.15, x1 + 0.05, winY + 0.3, wz + 0.85, winCol, null, 1);
    }

    if (s.tower || s.castle) {
      // Crenellations around the top.
      const step = 1;
      for (let x = x0; x < x1; x += step) {
        if (Math.round((x - x0) / step) % 2) continue;
        pushBox(b, x + 0.5, H + 0.3, z0 + 0.25, 0.9, 0.6, 0.5, wall, null);
        pushBox(b, x + 0.5, H + 0.3, z1 - 0.25, 0.9, 0.6, 0.5, wall, null);
      }
      for (let z = z0; z < z1; z += step) {
        if (Math.round((z - z0) / step) % 2) continue;
        pushBox(b, x0 + 0.25, H + 0.3, z + 0.5, 0.5, 0.6, 0.9, wall, null);
        pushBox(b, x1 - 0.25, H + 0.3, z + 0.5, 0.5, 0.6, 0.9, wall, null);
      }
      if (s.tower) {
        const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
        for (let i = 0; i < 4; i++) {
          const sz = Math.min(w, d) * (0.8 - i * 0.18);
          pushBox(b, cx, H + 0.6 + i * 0.55, cz, sz, 0.55, sz, i % 2 ? roof.clone().multiplyScalar(0.85) : roof, null);
        }
      }
      return finishBuilding(b, glow);
    }

    // Stepped voxel roof along the longer axis, with an overhang.
    const alongX = w >= d;
    const span = alongX ? d + 0.8 : w + 0.8;
    const len = alongX ? w + 0.8 : d + 0.8;
    const steps = Math.max(2, Math.ceil(span / 1.1));
    const stepH = 0.42;
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    for (let i = 0; i < steps; i++) {
      const width = span * (1 - i / steps);
      if (width < 0.3) break;
      const rc = (i % 2 ? roof.clone().multiplyScalar(0.88) : roof);
      const y = H + i * stepH + stepH / 2;
      if (alongX) pushBox(b, cx, y, cz, len, stepH, width, rc, rc.clone().offsetHSL(0, 0, 0.05));
      else pushBox(b, cx, y, cz, width, stepH, len, rc, rc.clone().offsetHSL(0, 0, 0.05));
    }
    // Chimney on some houses.
    if (hash2(bld.x, bld.y) > 0.45) {
      const chx = alongX ? x0 + w * 0.75 : cx + w * 0.22;
      const chz = alongX ? cz + d * 0.22 : z0 + d * 0.75;
      pushBox(b, chx, H + steps * stepH * 0.6, chz, 0.5, steps * stepH * 1.1, 0.5, _c.set("#7d6f66"), null);
    }
    return finishBuilding(b, glow);
  }

  function finishBuilding(b, glow) {
    const group = new T.Group();
    const mat = new T.MeshLambertMaterial({ vertexColors: true, transparent: false, opacity: 1 });
    addVoxelGrain(mat, 3.0, 0.08, "building");
    const mesh = new T.Mesh(buffersToGeometry(b), mat);
    mesh.userData.ownMaterial = true;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    const gg = buffersToGeometry(glow);
    if (gg) {
      const gmat = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false, transparent: false });
      gmat.color.setScalar(1.9);
      const gm = new T.Mesh(gg, gmat);
      gm.userData.ownMaterial = true;
      group.add(gm);
    }
    return group;
  }

  function syncBuildings(ctx) {
    const seen = new Set();
    const range = (VIEW_CHUNKS + 1) * chunkSize;
    for (const bld of ctx.buildings) {
      if (Math.abs(bld.x - ctx.camX) > range || Math.abs(bld.y - ctx.camY) > range) continue;
      const key = bld.x + "," + bld.y;
      seen.add(key);
      if (!buildingMeshes.has(key)) {
        const group = buildBuildingMesh(bld);
        buildingGroup.add(group);
        buildingMeshes.set(key, { group, bld, fade: 1 });
      }
    }
    for (const [key, entry] of buildingMeshes) {
      if (seen.has(key)) continue;
      buildingGroup.remove(entry.group);
      disposeObject(entry.group);
      buildingMeshes.delete(key);
    }
  }

  // Buildings between the camera and the player (or around the player) turn see-through.
  function fadeOccluders(px, pz) {
    const cx = camera.position.x, cz = camera.position.z;
    for (const entry of buildingMeshes.values()) {
      const b = entry.bld;
      const x0 = b.x - 0.4, z0 = b.y - 0.4, x1 = b.x + (b.w || 4) + 0.4, z1 = b.y + (b.h || 4) + 0.4;
      let occluding = px > x0 && px < x1 && pz > z0 && pz < z1;
      if (!occluding) occluding = segmentHitsBox(cx, cz, px, pz, x0, z0, x1, z1);
      const target = occluding ? 0.22 : 1;
      entry.fade += (target - entry.fade) * 0.18;
      const faded = entry.fade < 0.98;
      entry.group.traverse((o) => {
        if (!o.material) return;
        o.material.transparent = faded;
        o.material.opacity = faded ? entry.fade : 1;
        o.material.depthWrite = !faded;
      });
    }
  }

  function segmentHitsBox(ax, az, bx, bz, x0, z0, x1, z1) {
    let t0 = 0, t1 = 1;
    const dx = bx - ax, dz = bz - az;
    for (const [p, q] of [[-dx, ax - x0], [dx, x1 - ax], [-dz, az - z0], [dz, z1 - az]]) {
      if (p === 0) { if (q < 0) return false; continue; }
      const r = q / p;
      if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
      else { if (r < t0) return false; if (r < t1) t1 = r; }
    }
    return t1 > t0 && t0 < 0.96;
  }

  // ── characters: Cube World style ────────────────────────────────────────────────
  // A big head sitting on a small rounded body, and no arms or legs: hands and feet are
  // floating blocks that stride and swing. Every part is vertex-coloured and shares one
  // material, so a crowd costs geometry, not material switches.
  function figureMat(color) {
    const m = new T.MeshLambertMaterial({ color });
    return m;
  }
  function partMesh(build) {
    const b = newBuffers();
    build(b);
    const mesh = new T.Mesh(buffersToGeometry(b), matFigure);
    mesh.userData.shared = true;
    return mesh;
  }
  function strHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967295;
  }
  const HAIR = ["#3b2a20", "#6b4a2b", "#d8b25a", "#a8452a", "#26252d", "#e7e0d2", "#8a5a3a"];

  function makeHumanoid(ent) {
    const g = new T.Group();
    const inner = new T.Group(); // faces +x like the 2D facing angle
    g.add(inner);
    const body = new T.Color(ent.body || "#6f7b8a");
    const accent = new T.Color(ent.accent || ent.body || "#d8d8d8");
    const skin = new T.Color(ent.skin || "#e8b98a");
    const boots = accent.clone().offsetHSL(0, -0.1, -0.28);
    const belt = accent.clone().offsetHSL(0, -0.05, -0.18);
    const hair = new T.Color(HAIR[Math.floor(strHash(String(ent.id)) * HAIR.length)]);
    const eye = new T.Color(0x1d1a22), white = new T.Color(0xffffff);
    const cheek = skin.clone().offsetHSL(0.98, 0.2, -0.05);

    // Feet: floating boots that stride.
    const feet = [];
    for (const fz of [-0.15, 0.15]) {
      const foot = partMesh((b) => pushBox(b, 0.02, 0, 0, 0.3, 0.15, 0.21, boots, boots.clone().offsetHSL(0, 0, 0.06), 0.8));
      foot.position.set(0, 0.075, fz);
      inner.add(foot);
      feet.push(foot);
    }
    // Upper body: torso, head, hair/headgear and shoulder pads in ONE mesh (draw calls matter
    // with a forest full of goblins); hands float separately.
    const upper = new T.Group();
    inner.add(upper);
    const hy = 1.1; // head centre
    upper.add(partMesh((b) => {
      pushBox(b, 0, 0.5, 0, 0.46, 0.44, 0.56, body, body.clone().offsetHSL(0, 0, 0.07));
      pushBox(b, 0.005, 0.33, 0, 0.48, 0.07, 0.58, belt, belt);
      pushBox(b, 0.235, 0.55, 0, 0.02, 0.22, 0.3, body.clone().offsetHSL(0, 0.02, 0.1), null, 1);
      pushBox(b, 0, hy, 0, 0.8, 0.72, 0.8, skin, skin.clone().offsetHSL(0, 0, 0.04), 0.86);
      for (const ez of [-0.16, 0.16]) {
        pushBox(b, 0.405, hy + 0.02, ez, 0.02, 0.21, 0.11, eye, null, 1);
        pushBox(b, 0.418, hy + 0.08, ez - 0.025, 0.02, 0.06, 0.045, white, null, 1);
        pushBox(b, 0.405, hy - 0.2, ez * 1.5, 0.02, 0.06, 0.1, cheek, null, 1);
      }
      if (ent.classId === "mage") {
        pushBox(b, 0, hy + 0.4, 0, 1.06, 0.08, 1.06, accent, accent.clone().offsetHSL(0, 0, 0.06));
        for (let i = 0; i < 3; i++) {
          const w = 0.66 - i * 0.18;
          pushBox(b, -0.05 * i, hy + 0.56 + i * 0.2, 0.03 * i, w, 0.22, w, accent, accent.clone().offsetHSL(0, 0, 0.06));
        }
        pushBox(b, -0.2, hy + 1.08, 0.08, 0.14, 0.14, 0.14, accent, null);
      } else if (ent.classId === "knight") {
        const steel = accent.clone().lerp(new T.Color(0xd4dae2), 0.4);
        pushBox(b, -0.02, hy + 0.18, 0, 0.88, 0.46, 0.88, steel, steel.clone().offsetHSL(0, 0, 0.06));
        pushBox(b, 0.43, hy + 0.04, 0, 0.04, 0.06, 0.52, eye, null, 1);
        pushBox(b, -0.06, hy + 0.5, 0, 0.5, 0.14, 0.12, body, body.clone().offsetHSL(0, 0, 0.08));
        for (const pz of [-0.38, 0.38]) pushBox(b, 0, 0.75, pz, 0.32, 0.14, 0.24, accent, accent.clone().offsetHSL(0, 0, 0.08));
      } else if (ent.classId === "ranger") {
        pushBox(b, -0.04, hy + 0.24, 0, 0.88, 0.4, 0.88, accent, accent.clone().offsetHSL(0, 0, 0.05));
        pushBox(b, -0.4, hy - 0.06, 0, 0.12, 0.6, 0.86, accent, null);
        pushBox(b, -0.3, hy + 0.46, 0, 0.3, 0.14, 0.3, accent, null);
      } else {
        pushBox(b, -0.03, hy + 0.38, 0, 0.86, 0.16, 0.86, hair, hair.clone().offsetHSL(0, 0, 0.06));
        pushBox(b, -0.36, hy + 0.06, 0, 0.14, 0.6, 0.86, hair, null);
        pushBox(b, 0.36, hy + 0.28, -0.24, 0.12, 0.12, 0.36, hair, null);
      }
    }));
    // Hands, each one mesh with whatever it holds.
    const hands = [];
    for (const [hz, right] of [[-0.39, false], [0.39, true]]) {
      const hand = new T.Group();
      hand.position.set(0.04, 0.46, hz);
      hand.add(partMesh((b) => {
        pushBox(b, 0, 0, 0, 0.17, 0.17, 0.17, skin, null, 0.85);
        if (right && ent.classId === "knight") {
          const blade = new T.Color(0xdfe4ea);
          pushBox(b, 0, 0.42, 0, 0.06, 0.66, 0.12, blade, blade, 0.9);
          pushBox(b, 0, 0.08, 0, 0.08, 0.05, 0.3, new T.Color(0xc9a24a), null, 1);
        } else if (right && ent.classId === "mage") {
          pushBox(b, 0, 0.3, 0, 0.07, 1.2, 0.07, new T.Color(0x7a5230), null, 0.9);
        } else if (!right && ent.classId === "knight") {
          pushBox(b, 0.1, 0.02, -0.04, 0.08, 0.5, 0.42, accent, accent.clone().offsetHSL(0, 0, 0.08));
        } else if (!right && ent.classId === "ranger") {
          const wood = new T.Color(0x8a5a2c);
          pushBox(b, 0.08, 0, 0, 0.06, 0.44, 0.06, wood, null);
          pushBox(b, 0.02, 0.3, 0, 0.06, 0.22, 0.06, wood, null);
          pushBox(b, 0.02, -0.3, 0, 0.06, 0.22, 0.06, wood, null);
          pushBox(b, -0.03, 0, 0, 0.015, 0.8, 0.015, new T.Color(0xe8e2d0), null, 1);
        }
      }));
      if (right && ent.classId === "mage") {
        const orb = new T.Mesh(new T.BoxGeometry(0.17, 0.17, 0.17), new T.MeshBasicMaterial({ color: accent.clone().offsetHSL(0, 0.2, 0.2), toneMapped: false }));
        orb.userData.ownMaterial = true;
        orb.position.y = 0.96;
        hand.add(orb);
      }
      upper.add(hand);
      hands.push(hand);
    }
    const [handL, handR] = hands;
    g.userData.parts = { feet, hands, handL, handR, inner, upper };
    if (ent.mounted) addMount(g, ent);
    return g;
  }

  // Mounts: a Cube World horse (floating hooves that gallop) or, in sci-fi worlds, a hoverboard.
  const HORSE_COATS = ["#8a5a36", "#5a3a26", "#d9c9a8", "#2e2a2a", "#b07a46", "#e8e2d8"];
  function addMount(g, ent) {
    const p = g.userData.parts;
    const mount = new T.Group();
    g.add(mount);
    if (ent.hover) {
      mount.add(partMesh((b) => {
        const metal = new T.Color("#9aa6b8");
        pushBox(b, 0, 0.16, 0, 1.25, 0.08, 0.56, metal, metal.clone().offsetHSL(0, 0, 0.1), 0.85);
        pushBox(b, 0.58, 0.2, 0, 0.14, 0.06, 0.5, new T.Color(ent.accent || "#5cc8ff"), null, 1);
      }));
      const glow = newBuffers();
      pushBox(glow, 0, 0.09, 0, 1.0, 0.04, 0.4, new T.Color(ent.accent || "#5cc8ff").multiplyScalar(0.7), null, 1);
      mount.add(new T.Mesh(buffersToGeometry(glow), matGlow));
      p.inner.position.y = 0.2;
      p.mount = { group: mount, hover: true, feet: [] };
      return;
    }
    const coat = new T.Color(HORSE_COATS[Math.floor(strHash(String(ent.id) + "h") * HORSE_COATS.length)]);
    const dark = coat.clone().multiplyScalar(0.6);
    const mane = coat.clone().offsetHSL(0, -0.1, -0.25);
    const saddle = new T.Color(ent.accent || "#7a4a2a").offsetHSL(0, -0.05, -0.12);
    const eye = new T.Color(0x16131a);
    const body = new T.Group();
    mount.add(body);
    body.add(partMesh((b) => {
      pushBox(b, 0, 0.82, 0, 1.3, 0.56, 0.58, coat, coat.clone().offsetHSL(0, 0, 0.06));
      pushBox(b, 0.62, 1.18, 0, 0.34, 0.5, 0.34, coat, coat);                 // neck
      pushBox(b, 0.86, 1.4, 0, 0.56, 0.34, 0.34, coat, coat.clone().offsetHSL(0, 0, 0.05)); // head
      pushBox(b, 1.15, 1.34, 0, 0.06, 0.08, 0.2, dark, null, 1);              // muzzle
      for (const ez of [-0.13, 0.13]) {
        pushBox(b, 0.98, 1.46, ez * 1.32, 0.1, 0.08, 0.02, eye, null, 1);
        pushBox(b, 0.72, 1.62, ez, 0.08, 0.14, 0.08, coat, null);              // ears
      }
      pushBox(b, 0.5, 1.3, 0, 0.42, 0.62, 0.12, mane, mane);                   // mane
      pushBox(b, -0.72, 0.82, 0, 0.16, 0.5, 0.14, mane, mane);                 // tail
      pushBox(b, -0.05, 1.12, 0, 0.5, 0.06, 0.62, saddle, saddle.clone().offsetHSL(0, 0, 0.08), 0.9);
    }));
    const hooves = [];
    for (const [hx, hz] of [[0.45, -0.2], [0.45, 0.2], [-0.45, -0.2], [-0.45, 0.2]]) {
      const hoof = partMesh((b) => pushBox(b, 0, 0, 0, 0.2, 0.36, 0.2, dark, dark.clone().offsetHSL(0, 0, 0.05), 0.85));
      hoof.position.set(hx, 0.2, hz);
      hoof.userData.homeX = hx;
      mount.add(hoof);
      hooves.push(hoof);
    }
    // The rider sits on the saddle, boots dangling at the horse's sides.
    p.inner.position.y = 0.72;
    p.feet[0].position.set(0, -0.05, -0.36);
    p.feet[1].position.set(0, -0.05, 0.36);
    p.mount = { group: mount, body, feet: hooves };
  }

  function makeBeast(ent) {
    const g = new T.Group();
    const inner = new T.Group();
    g.add(inner);
    const body = new T.Color(ent.body || "#7a5a3c");
    const dark = body.clone().multiplyScalar(0.72);
    const acc = new T.Color(ent.accent || "#d8c8b0");
    const eye = new T.Color(0x16131a), white = new T.Color(0xffffff);
    const upper = new T.Group();
    inner.add(upper);
    const hx = 0.56, hy = 0.86;
    upper.add(partMesh((b) => {
      pushBox(b, 0, 0.56, 0, 0.92, 0.52, 0.62, body, body.clone().offsetHSL(0, 0, 0.06));
      pushBox(b, -0.52, 0.72, 0, 0.18, 0.16, 0.16, dark, null); // tail
      pushBox(b, hx, hy, 0, 0.58, 0.54, 0.58, body, body.clone().offsetHSL(0, 0, 0.06));
      pushBox(b, hx + 0.34, hy - 0.1, 0, 0.18, 0.22, 0.3, acc, null);
      pushBox(b, hx + 0.44, hy - 0.02, 0, 0.03, 0.07, 0.1, eye, null, 1);
      for (const ez of [-0.15, 0.15]) {
        pushBox(b, hx + 0.295, hy + 0.08, ez, 0.02, 0.15, 0.08, eye, null, 1);
        pushBox(b, hx + 0.305, hy + 0.12, ez - 0.02, 0.02, 0.05, 0.035, white, null, 1);
        pushBox(b, hx - 0.08, hy + 0.33, ez, 0.12, 0.16, 0.12, dark, null);
      }
    }));
    const feet = [];
    for (const [fx, fz] of [[0.3, -0.2], [0.3, 0.2], [-0.3, -0.2], [-0.3, 0.2]]) {
      const foot = partMesh((b) => pushBox(b, 0, 0, 0, 0.22, 0.16, 0.2, dark, dark.clone().offsetHSL(0, 0, 0.05), 0.8));
      foot.position.set(fx, 0.08, fz);
      foot.userData.homeX = fx;
      inner.add(foot);
      feet.push(foot);
    }
    g.userData.parts = { feet, inner, upper };
    return g;
  }

  // Birds: a round body with the head merged in, a beak, floating wings that flap, tiny feet.
  function makeBird(ent) {
    const g = new T.Group();
    const inner = new T.Group();
    g.add(inner);
    const body = new T.Color(ent.body || "#8a7a5a");
    const belly = body.clone().lerp(new T.Color("#f2ead8"), 0.5);
    const beak = new T.Color("#f0a93a"), eye = new T.Color(0x16131a), white = new T.Color(0xffffff);
    const upper = new T.Group();
    inner.add(upper);
    upper.add(partMesh((b) => {
      pushBox(b, 0, 0.42, 0, 0.5, 0.44, 0.44, body, body.clone().offsetHSL(0, 0, 0.06));
      pushBox(b, 0.18, 0.36, 0, 0.16, 0.28, 0.34, belly, null, 0.9);
      pushBox(b, 0.3, 0.5, 0, 0.14, 0.08, 0.1, beak, null, 1);
      pushBox(b, -0.3, 0.5, 0, 0.16, 0.1, 0.24, body.clone().multiplyScalar(0.85), null); // tail
      for (const ez of [-0.13, 0.13]) {
        pushBox(b, 0.255, 0.56, ez, 0.02, 0.1, 0.07, eye, null, 1);
        pushBox(b, 0.262, 0.59, ez - 0.015, 0.02, 0.035, 0.03, white, null, 1);
      }
    }));
    const wings = [];
    for (const wz of [-0.3, 0.3]) {
      const wing = new T.Group();
      wing.position.set(-0.02, 0.48, wz);
      wing.add(partMesh((b) => pushBox(b, 0, 0, wz > 0 ? 0.08 : -0.08, 0.32, 0.06, 0.2, body.clone().multiplyScalar(0.9), body.clone().offsetHSL(0, 0, 0.05))));
      upper.add(wing);
      wings.push(wing);
    }
    const feet = [];
    for (const fz of [-0.09, 0.09]) {
      const foot = partMesh((b) => pushBox(b, 0.02, 0, 0, 0.12, 0.06, 0.08, beak, null, 0.9));
      foot.position.set(0, 0.05, fz);
      inner.add(foot);
      feet.push(foot);
    }
    g.userData.parts = { feet, inner, upper, wings };
    return g;
  }

  function makeSlime(ent) {
    const g = new T.Group();
    const col = new T.Color(ent.body || "#6fd06a");
    const mat = new T.MeshLambertMaterial({ color: col, transparent: true, opacity: 0.86, emissive: col.clone().multiplyScalar(0.15) });
    const core = new T.Mesh(new T.BoxGeometry(0.85, 0.62, 0.85), mat);
    core.position.y = 0.31;
    const top = new T.Mesh(new T.BoxGeometry(0.6, 0.18, 0.6), mat);
    top.position.y = 0.7;
    const eyeMat = figureMat(0x101418);
    const inner = new T.Group();
    inner.add(core, top);
    for (const ez of [-0.17, 0.17]) { const e = new T.Mesh(new T.BoxGeometry(0.04, 0.14, 0.1), eyeMat); e.position.set(0.43, 0.42, ez); inner.add(e); }
    g.add(inner);
    g.userData.mats = [mat, eyeMat];
    g.userData.parts = { inner, core };
    return g;
  }

  // Soft round shadow under a figure, for the qualities without real shadows (phones): without
  // it characters seem to float.
  let blobMat = null, blobGeo = null;
  function makeBlobShadow() {
    if (!blobMat) {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d");
      const grad = g.createRadialGradient(32, 32, 4, 32, 32, 31);
      grad.addColorStop(0, "rgba(0,0,0,0.62)");
      grad.addColorStop(0.6, "rgba(0,0,0,0.42)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
      const tex = new T.CanvasTexture(c);
      blobMat = new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false });
      blobGeo = new T.PlaneGeometry(1, 1);
      blobGeo.rotateX(-Math.PI / 2);
    }
    const m = new T.Mesh(blobGeo, blobMat);
    m.position.y = 0.03;
    m.scale.set(1.1, 1, 1.1);
    m.renderOrder = 2;
    m.castShadow = false;
    m.userData.blob = true;
    return m;
  }

  function makeFigure(ent) {
    if (ent.kind === "slime") return makeSlime(ent);
    if (ent.kind === "beast") return makeBeast(ent);
    if (ent.kind === "bird") return makeBird(ent);
    return makeHumanoid(ent);
  }

  // Every figure owns its geometries and materials (label textures are cached and shared).
  function disposeFigure(fig) {
    fig.traverse((o) => {
      if (o.userData.blob) return; // shared geometry + material
      if (o.geometry) o.geometry.dispose();
      if (o.material && o.material !== matFigure && o.material !== matGlow) o.material.dispose();
    });
  }

  function labelTexture(text, color) {
    const key = text + "|" + color;
    let tex = labelCache.get(key);
    if (tex) return tex;
    const c = document.createElement("canvas");
    c.width = 256; c.height = 48;
    const g = c.getContext("2d");
    g.font = "bold 26px system-ui, sans-serif";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.lineWidth = 6; g.strokeStyle = "rgba(10,12,18,0.85)";
    g.strokeText(text, 128, 25);
    g.fillStyle = color;
    g.fillText(text, 128, 25);
    tex = new T.CanvasTexture(c);
    if ("colorSpace" in tex) tex.colorSpace = T.SRGBColorSpace;
    if (labelCache.size > 300) { for (const [k, t] of labelCache) { t.dispose(); labelCache.delete(k); break; } }
    labelCache.set(key, tex);
    return tex;
  }

  function syncEntities(ctx, now) {
    const seen = new Set();
    for (const ent of ctx.entities) {
      seen.add(ent.id);
      let fig = entityFigures.get(ent.id);
      if (!fig || fig.userData.kind !== ent.kind || fig.userData.classId !== ent.classId || fig.userData.body !== ent.body || fig.userData.mounted !== Boolean(ent.mounted) || fig.userData.hover !== Boolean(ent.hover)) {
        if (fig) { entityGroup.remove(fig); disposeFigure(fig); }
        fig = makeFigure(ent);
        fig.userData.kind = ent.kind;
        fig.userData.isSelf = Boolean(ent.self);
        fig.userData.entityId = ent.id;
        fig.userData.classId = ent.classId;
        fig.userData.body = ent.body;
        fig.userData.mounted = Boolean(ent.mounted);
        fig.userData.hover = Boolean(ent.hover);
        fig.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
        const blob = makeBlobShadow();
        blob.scale.setScalar(ent.kind === "beast" ? 2.1 : ent.kind === "bird" ? 1.0 : 1.75);
        fig.add(blob);
        fig.userData.blobMesh = blob;
        fig.scale.setScalar(ent.scale || 1);
        if (ent.label) {
          const sp = new T.Sprite(new T.SpriteMaterial({ map: labelTexture(ent.label, ent.labelColor || "#ffffff"), depthWrite: false, transparent: true }));
          sp.scale.set(2.4, 0.45, 1);
          sp.position.y = (ent.kind === "beast" ? 1.5 : ent.kind === "slime" ? 1.25 : ent.kind === "bird" ? 1.05 : ent.classId === "mage" ? 2.55 : 2.1) + (ent.mounted ? (ent.hover ? 0.2 : 0.72) : 0);
          sp.renderOrder = 5;
          fig.add(sp);
          fig.userData.label = sp;
        }
        if (ent.hostile) {
          const bg = new T.Sprite(new T.SpriteMaterial({ color: 0x1a0d0d, depthWrite: false }));
          const fill = new T.Sprite(new T.SpriteMaterial({ color: 0xe0463a, depthWrite: false }));
          bg.scale.set(1.1, 0.1, 1); fill.scale.set(1.06, 0.07, 1);
          // Both bars share one anchor point; the fill grows from the left edge in SCREEN space
          // via its centre (an x offset in the figure's space swung around as it turned).
          bg.center.set(0.5, 0.5); fill.center.set(0.5, 0.5);
          const y = (fig.userData.label ? fig.userData.label.position.y : 1.6) - 0.3;
          bg.position.y = y; fill.position.set(0, y, 0);
          bg.renderOrder = 6; fill.renderOrder = 7;
          fig.add(bg, fill);
          fig.userData.hp = { bg, fill };
        }
        if (ent.self) {
          // Faint silhouette drawn only where the WORLD stands in front of you. The ghosts draw
          // (additively, in the opaque queue) before your own figure, so they only depth-test
          // against the world; your figure then paints over them wherever it is visible. (Drawn
          // after it, your head hiding your own torso tinted you pale blue all the time.)
          const xmat = new T.MeshBasicMaterial({ color: 0x2f6a96, blending: T.AdditiveBlending, transparent: false, depthWrite: false, depthFunc: T.GreaterDepth, toneMapped: false });
          const meshes = [];
          fig.traverse((o) => { if (o.isMesh && !o.userData.blob) meshes.push(o); });
          for (const o of meshes) {
            o.renderOrder = 9;
            const ghost = new T.Mesh(o.geometry, xmat);
            ghost.renderOrder = 8;
            ghost.castShadow = false;
            o.add(ghost);
          }
          fig.userData.xray = { material: xmat };
        }
        entityGroup.add(fig);
        entityFigures.set(ent.id, fig);
      }
      const ground = heightAt(ent.x, ent.y);
      const gy = fig.userData.gy === undefined ? ground : fig.userData.gy + (ground - fig.userData.gy) * ease(0.25);
      fig.userData.gy = gy;
      fig.position.set(ent.x, gy, ent.y);
      // Smoothly turn toward the facing angle (+x is "forward" for the inner group).
      const want = -(ent.facing || 0);
      const cur = fig.userData.yaw ?? want;
      let d = want - cur;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      fig.userData.yaw = cur + d * ease(0.3);
      fig.rotation.y = fig.userData.yaw;
      animateFigure(fig, ent, now);
      maybeKickDust(fig, ent, now);
      // Labels keep a readable size: smaller up close, larger far away (within limits). Far
      // figures drop their name, health bar and shadow (each is a draw call, and a forest can
      // hold a hundred goblins).
      const camD = camera.position.distanceTo(fig.position);
      if (fig.userData.label) {
        const k = Math.max(0.5, Math.min(1.5, camD / 13)) / (ent.scale || 1);
        fig.userData.label.scale.set(2.4 * k, 0.45 * k, 1);
        fig.userData.label.visible = camD < 34 || ent.self;
      }
      if (fig.userData.hp) {
        const hurt = Number.isFinite(ent.hp) && Number.isFinite(ent.maxHp) && ent.hp < ent.maxHp;
        const show = camD < (hurt ? 34 : 20);
        fig.userData.hp.bg.visible = show;
        fig.userData.hp.fill.visible = show;
      }
      if (fig.userData.blobMesh) fig.userData.blobMesh.visible = !sun.castShadow && camD < 40;
      const shadowNow = camD < 32;
      if (fig.userData.castsShadow !== shadowNow) {
        fig.userData.castsShadow = shadowNow;
        fig.traverse((o) => { if (o.isMesh && !o.userData.blob && o.material !== fig.userData.xray?.material) o.castShadow = shadowNow; });
      }
      if (fig.userData.hp && Number.isFinite(ent.hp) && Number.isFinite(ent.maxHp) && ent.maxHp > 0) {
        const pct = Math.max(0.001, Math.min(1, ent.hp / ent.maxHp));
        fig.userData.hp.fill.scale.x = 1.06 * pct;
        fig.userData.hp.fill.center.x = 0.5 / pct; // left edge stays where the full bar starts
      }
    }
    for (const [id, fig] of entityFigures) {
      if (seen.has(id)) continue;
      entityGroup.remove(fig);
      disposeFigure(fig);
      entityFigures.delete(id);
    }
  }

  function animateFigure(fig, ent, now) {
    const p = fig.userData.parts;
    if (!p) return;
    const phase = (ent.bob || 0);
    const moving = Boolean(ent.moving);
    const amt = fig.userData.swing = (fig.userData.swing || 0) + ((moving ? 1 : 0) - (fig.userData.swing || 0)) * ease(0.2);
    const t = now / 1000;
    if (ent.kind === "slime") {
      const s = Math.sin(t * 5 + phase);
      p.inner.scale.set(1 + s * 0.06, 1 - s * 0.08, 1 + s * 0.06);
      p.inner.position.y = Math.max(0, Math.sin(t * 5 + phase)) * 0.14 * (moving ? 1 : 0.4);
      return;
    }
    const stride = t * 9.5 + phase;
    const sw = Math.sin(stride) * amt, cw = Math.cos(stride);
    if (ent.kind === "bird") {
      // Hop along when moving; wings flap fast in the air, twitch at rest.
      const hop = Math.max(0, Math.sin(t * 12 + phase)) * 0.28 * amt;
      p.inner.position.y = hop;
      const flap = amt > 0.1 ? Math.sin(t * 28 + phase) * 0.9 * amt : Math.sin(t * 3 + phase) * 0.08;
      p.wings[0].rotation.x = flap;
      p.wings[1].rotation.x = -flap;
      p.upper.rotation.z = -0.1 * amt + Math.sin(t * 1.7 + phase) * 0.04 * (1 - amt);
      return;
    }
    if (ent.kind === "beast") {
      // Trot: diagonal pairs of floating feet step together.
      p.feet.forEach((f, i) => {
        const ph = i === 0 || i === 3 ? 1 : -1;
        f.position.x = f.userData.homeX + sw * 0.16 * ph;
        f.position.y = 0.08 + Math.max(0, cw * ph) * 0.09 * amt;
      });
      p.upper.position.y = Math.abs(cw) * 0.05 * amt;
      p.upper.rotation.z = Math.sin(t * 2 + phase) * 0.02 - amt * 0.05;
      return;
    }
    if (p.mount) {
      // The mount does the moving: hooves gallop (or the board hovers), the rider rides along.
      const gal = t * 13 + phase;
      if (p.mount.hover) {
        p.mount.group.position.y = Math.sin(t * 3 + phase) * 0.04;
        p.mount.group.rotation.z = -0.06 * amt;
        p.inner.position.y = 0.2 + p.mount.group.position.y;
      } else {
        p.mount.feet.forEach((f, i) => {
          const ph = i === 0 || i === 3 ? 1 : -1;
          f.position.x = f.userData.homeX + Math.sin(gal) * 0.2 * ph * amt;
          f.position.y = 0.2 + Math.max(0, Math.cos(gal) * ph) * 0.12 * amt;
        });
        const bob = Math.abs(Math.cos(gal)) * 0.07 * amt + Math.sin(t * 2 + phase) * 0.01 * (1 - amt);
        p.mount.body.position.y = bob;
        p.mount.body.rotation.z = Math.sin(gal) * 0.04 * amt;
        p.inner.position.y = 0.72 + bob;
      }
      p.handL.position.set(0.18, 0.46, -0.32);
      p.handR.position.set(0.18, 0.46, 0.32);
      p.upper.position.y = 0;
      p.inner.rotation.z = -0.05 * amt;
      return;
    }
    // Floating feet stride and lift; hands swing opposite; the body bobs and leans into the run.
    const [footL, footR] = p.feet;
    footL.position.x = sw * 0.24;
    footR.position.x = -sw * 0.24;
    footL.position.y = 0.075 + Math.max(0, cw) * 0.11 * amt;
    footR.position.y = 0.075 + Math.max(0, -cw) * 0.11 * amt;
    const idle = Math.sin(t * 2.1 + phase) * (1 - amt);
    p.handL.position.x = 0.04 - sw * 0.2;
    p.handR.position.x = 0.04 + sw * 0.2;
    p.handL.position.y = 0.46 + Math.abs(sw) * 0.04 + idle * 0.02;
    p.handR.position.y = 0.46 + Math.abs(sw) * 0.04 + idle * 0.02;
    p.upper.position.y = Math.abs(cw) * 0.06 * amt + idle * 0.012;
    p.inner.rotation.z = -0.13 * amt;
    // Attack: the weapon hand thrusts forward and the weapon swings down through it.
    const atk = fig.userData.atk = (fig.userData.atk || 0) + ((ent.attacking ? 1 : 0) - (fig.userData.atk || 0)) * ease(ent.attacking ? 0.55 : 0.18);
    if (atk > 0.01) {
      p.handR.position.x += atk * 0.42;
      p.handR.position.y += atk * 0.22;
      p.handR.rotation.z = -atk * 1.3;
      p.upper.rotation.y = -atk * 0.25;
    } else {
      p.handR.rotation.z = 0;
      p.upper.rotation.y = 0;
    }
  }

  // ── dust: little voxel puffs kicked up by running feet ─────────────────────────────
  const dustPool = [];
  const dustLive = [];
  let dustMat = null, dustGeo = null;
  function maybeKickDust(fig, ent, now) {
    if (!ent.moving || ent.kind === "slime" || quality < 1) return;
    const theme = themeCfg;
    if (!theme.cubeWorld && currentTheme !== "alien") return;
    const last = fig.userData.dustAt || 0;
    if (now - last < 170) return;
    fig.userData.dustAt = now;
    if (dustLive.length > 80) return;
    if (!dustMat) {
      dustMat = new T.MeshLambertMaterial({ color: 0xe9e2d0, transparent: true, opacity: 0.55, depthWrite: false });
      dustGeo = new T.BoxGeometry(0.16, 0.16, 0.16);
    }
    const m = dustPool.pop() || new T.Mesh(dustGeo, dustMat);
    m.userData.ownMaterial = false;
    m.position.set(fig.position.x + (Math.random() - 0.5) * 0.3, fig.position.y + 0.06, fig.position.z + (Math.random() - 0.5) * 0.3);
    m.userData.born = now;
    m.userData.vx = (Math.random() - 0.5) * 0.6;
    m.userData.vz = (Math.random() - 0.5) * 0.6;
    m.scale.setScalar(1);
    m.castShadow = false;
    fxGroup.add(m);
    dustLive.push(m);
  }
  function updateDust(now) {
    for (let i = dustLive.length - 1; i >= 0; i--) {
      const m = dustLive[i];
      const age = (now - m.userData.born) / 1000;
      if (age > 0.6) {
        fxGroup.remove(m);
        dustLive.splice(i, 1);
        dustPool.push(m);
        continue;
      }
      m.position.x += m.userData.vx * frameDt;
      m.position.z += m.userData.vz * frameDt;
      m.position.y += 0.5 * frameDt;
      m.scale.setScalar(1 + age * 1.6);
      m.rotation.y += frameDt * 2;
    }
  }

  // ── ships ─────────────────────────────────────────────────────────────────────
  function makeShip(s) {
    const b = newBuffers();
    const glow = newBuffers();
    const hull = new T.Color(s.color || (s.nautical ? "#7a5230" : "#9aa6b8"));
    const len = Math.max(4, s.length || (s.nautical ? 9 : 5));
    const wid = Math.max(2, s.width || (s.nautical ? 3.4 : 3));
    if (s.nautical) {
      const deck = new T.Color("#b48a5a");
      pushBox(b, 0, 0.35, 0, len, 0.7, wid, hull.clone().multiplyScalar(0.8), deck);
      pushBox(b, len / 2 + 0.6, 0.45, 0, 1.4, 0.6, wid * 0.6, hull, deck);
      pushBox(b, -len / 2 + 0.6, 1.0, 0, 1.6, 0.7, wid, hull, deck);
      pushBox(b, 0.4, 3.0, 0, 0.22, 5.0, 0.22, _c.set("#5a3a20"), null);
      pushBox(b, 0.4, 3.4, 0, 0.12, 3.2, wid * 1.15, _c.set("#f1ece0"), null, 0.95);
    } else {
      const trim = new T.Color(s.accent || "#5cc8ff");
      pushBox(b, 0, 0.6, 0, len, 0.8, wid * 0.55, hull, hull.clone().offsetHSL(0, 0, 0.08));
      pushBox(b, -0.3, 0.55, 0, len * 0.45, 0.25, wid * 1.5, hull.clone().multiplyScalar(0.85), null);
      pushBox(b, len * 0.25, 1.15, 0, len * 0.3, 0.4, wid * 0.4, _c.set("#2b3b52"), null);
      pushBox(glow, -len / 2 - 0.05, 0.6, 0, 0.12, 0.45, wid * 0.4, trim, null, 1);
    }
    const group = new T.Group();
    const mesh = new T.Mesh(buffersToGeometry(b), matFigure);
    mesh.castShadow = true;
    group.add(mesh);
    const gg = buffersToGeometry(glow);
    if (gg) group.add(new T.Mesh(gg, matGlow));
    return group;
  }

  function syncShips(ctx, now) {
    const seen = new Set();
    for (const s of ctx.ships || []) {
      seen.add(s.id);
      let m = shipModels.get(s.id);
      if (!m || m.userData.sig !== s.hullClass) {
        if (m) { fxGroup.remove(m); m.traverse((o) => o.geometry && o.geometry.dispose()); }
        m = makeShip(s);
        m.userData.sig = s.hullClass;
        fxGroup.add(m);
        shipModels.set(s.id, m);
      }
      const bob = s.nautical ? Math.sin(now / 700 + s.x) * 0.08 : 1.2 + Math.sin(now / 500) * 0.12;
      m.position.set(s.x, (s.nautical ? WATER_SURFACE - 0.3 : heightAt(s.x, s.y)) + bob, s.y);
      m.rotation.y = -(s.facing || 0);
      if (s.nautical) m.rotation.x = Math.sin(now / 900 + s.y) * 0.03;
    }
    for (const [id, m] of shipModels) {
      if (seen.has(id)) continue;
      fxGroup.remove(m);
      m.traverse((o) => o.geometry && o.geometry.dispose());
      shipModels.delete(id);
    }
  }

  // ── chests & ground loot ─────────────────────────────────────────────────────────
  function syncProps(ctx, now) {
    const seen = new Set();
    for (const p of ctx.props || []) {
      seen.add(p.id);
      let m = propMeshes.get(p.id);
      if (!m) {
        const b = newBuffers();
        if (p.kind === "chest") pushChestGeo(b, 0, 0, 0);
        else pushBox(b, 0, 0.15, 0, 0.3, 0.3, 0.3, _c.set(p.color || "#ffd76a"), null, 1);
        m = new T.Mesh(buffersToGeometry(b), p.kind === "chest" ? matFigure : matGlow);
        m.castShadow = true;
        propGroup.add(m);
        propMeshes.set(p.id, m);
      }
      const y = heightAt(p.x, p.y);
      m.position.set(p.x, y + (p.kind === "chest" ? 0 : 0.15 + Math.sin(now / 400 + p.x) * 0.08), p.y);
      if (p.kind !== "chest") m.rotation.y = now / 700;
    }
    for (const [id, m] of propMeshes) {
      if (seen.has(id)) continue;
      propGroup.remove(m);
      m.geometry.dispose();
      propMeshes.delete(id);
    }
  }

  // ── combat effects: arrows, fireballs, missiles as glowing voxels ─────────────────
  function syncFx(ctx, now) {
    for (const m of fxMeshes) { fxGroup.remove(m); }
    fxMeshes.length = 0;
    let i = 0;
    for (const fx of ctx.fx || []) {
      if (i++ > 60) break;
      let m = fxPool[i];
      if (!m) {
        m = new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
        m.userData.ownMaterial = true;
        fxPool[i] = m;
      }
      m.material.color.set(fx.color || "#ffd27a");
      const s = fx.size || 0.18;
      m.scale.set(fx.long ? s * 3 : s, s, s);
      m.position.set(fx.x, heightAt(fx.x, fx.y) + 0.95, fx.y);
      m.rotation.y = -(fx.facing || 0);
      fxGroup.add(m);
      fxMeshes.push(m);
    }
  }
  const fxPool = [];

  // ── camera ───────────────────────────────────────────────────────────────────────
  // Third-person orbit around the player. yaw = 0 looks toward +y (south on the map);
  // main.js starts at yaw = PI so the default view matches the 2D map (north is up).
  const camSmooth = { x: 0, y: 0, z: 0, init: false };
  let frameDt = 1 / 60;
  // Frame-rate independent easing: the fraction to close per frame for a given rate (per 60 fps
  // frame), so a slow GPU doesn't make the camera lag or turns feel sluggish.
  const ease = (perFrame60) => 1 - Math.pow(1 - perFrame60, frameDt * 60);
  function updateCamera(ctx) {
    const tx = ctx.camX, tz = ctx.camY;
    const ground = heightAt(tx, tz);
    // Snap instead of easing after a teleport: easing flew the camera across thousands of tiles
    // of unloaded fog, a white screen for several frames on a slow GPU.
    if (!camSmooth.init || Math.hypot(tx - camSmooth.x, tz - camSmooth.z) > 24) { camSmooth.x = tx; camSmooth.y = ground; camSmooth.z = tz; camSmooth.init = true; }
    camSmooth.x += (tx - camSmooth.x) * ease(0.35);
    camSmooth.z += (tz - camSmooth.z) * ease(0.35);
    camSmooth.y += (ground - camSmooth.y) * ease(0.12);
    const yaw = Number(ctx.yaw) || 0;
    const pitch = Math.max(0.08, Math.min(1.35, Number(ctx.pitch) || 0.42));
    const dist = Math.max(4, Math.min(30, Number(ctx.dist) || 11));
    const horiz = Math.cos(pitch) * dist;
    const lookY = camSmooth.y + 1.3;
    camera.position.set(camSmooth.x - Math.sin(yaw) * horiz, lookY + Math.sin(pitch) * dist, camSmooth.z - Math.cos(yaw) * horiz);
    // Never dip under the terrain behind the player.
    const under = heightAt(camera.position.x, camera.position.z) + 0.6;
    if (camera.position.y < under) camera.position.y = under;
    camera.lookAt(camSmooth.x, lookY, camSmooth.z);
  }

  // ── day/night (open-sky worlds follow the server's world clock) ─────────────────
  const DEFAULT_SUN = sunDir.clone();
  const NIGHT_ZENITH = new THREE.Color(0x0a1532), NIGHT_HORIZON = new THREE.Color(0x253a66);
  const DUSK_HORIZON = new THREE.Color(0xffa86a), DUSK_SUN = new THREE.Color(0xffa258), DAY_SUN = new THREE.Color(0xfff1d6);
  const MOON = new THREE.Color(0xa9c0ff), DAY_RAYS = new THREE.Color(0xffe2a8), DUSK_RAYS = new THREE.Color(0xff9c55);
  const HEMI_DAY = new THREE.Color(0xd4ebff), HEMI_NIGHT = new THREE.Color(0x56679c);
  const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  let skyDay = 1, rayFactor = 1;
  function updateDayCycle(hour) {
    const u = sky.material.uniforms;
    if (!themeCfg.cycle || !Number.isFinite(hour)) {
      sunDir.copy(DEFAULT_SUN);
      skyDay = 1; rayFactor = 1;
      return;
    }
    const t = ((((hour - 6) % 24) + 24) % 24) / 12;   // 0 sunrise, 0.5 noon, 1 sunset, 2 next sunrise
    const e = Math.sin(t * Math.PI);                  // sun elevation: > 0 by day
    skyDay = smooth(-0.28, 0.2, e);
    const golden = smooth(-0.2, 0.08, e) * (1 - smooth(0.08, 0.5, e));
    // The sun arcs east -> west through the northern sky (where the default camera looks, so
    // its god rays are on screen); the moon takes the same arc at night. The light fades to
    // zero at the swap so shadows never jump.
    const arc = t <= 1 ? t : t - 1;
    sunDir.set(Math.cos(arc * Math.PI) * 0.85, 0.08 + Math.abs(e) * 0.6, -0.6).normalize();
    if (e >= 0) {
      sun.intensity = themeCfg.sun * smooth(0, 0.18, e);
      sun.color.copy(DAY_SUN).lerp(DUSK_SUN, golden);
      u.sunColor.value.copy(sun.color);
      u.sunStrength.value = 1;
    } else {
      sun.intensity = 0.75 * smooth(0, 0.18, -e);
      sun.color.copy(MOON);
      u.sunColor.value.copy(MOON).multiplyScalar(0.7);
      u.sunStrength.value = 0.45;
    }
    rayFactor = smooth(0, 0.14, e);
    hemi.intensity = 0.55 + (themeCfg.hemi - 0.55) * skyDay;
    hemi.color.copy(HEMI_NIGHT).lerp(HEMI_DAY, skyDay);
    u.zenith.value.copy(NIGHT_ZENITH).lerp(_c.setHex(themeCfg.zenith), skyDay);
    u.horizon.value.copy(NIGHT_HORIZON).lerp(_c.setHex(themeCfg.horizon), skyDay).lerp(DUSK_HORIZON, golden * 0.7);
    u.stars.value = 1 - skyDay;
    scene.fog.color.copy(u.horizon.value);
    scene.background.copy(u.horizon.value);
    torch.intensity = 7 * (1 - skyDay);
    if (godRaysPass) godRaysPass.material.uniforms.rayColor.value.copy(DAY_RAYS).lerp(DUSK_RAYS, golden);
  }

  function updateSun(ctx) {
    updateDayCycle(Number(ctx.hour));
    const tx = camSmooth.x, tz = camSmooth.z;
    sun.target.position.set(tx, 0, tz);
    sun.position.set(tx + sunDir.x * 160, sunDir.y * 160, tz + sunDir.z * 160);
    sun.target.updateMatrixWorld();
    fill.intensity = sun.intensity * 0.4;
    fill.color.copy(sun.color).lerp(_c.setHex(0xdfe9ff), 0.6);
    fill.target.position.set(tx, 0, tz);
    fill.position.set(tx - sunDir.x * 100, 60, tz - sunDir.z * 100);
    fill.target.updateMatrixWorld();
    sky.position.copy(camera.position);
    sky.material.uniforms.sunDir.value.copy(sunDir);
    // God rays: the sun's position on screen; fades out as it leaves the frame or goes behind.
    if (godRaysPass) {
      const u = godRaysPass.material.uniforms;
      _v.copy(camera.position).addScaledVector(sunDir, 1000).project(camera);
      const behind = _v.z > 1;
      const sx = _v.x * 0.5 + 0.5, sy = _v.y * 0.5 + 0.5;
      const off = Math.max(0, Math.max(-sx, sx - 1, -sy, sy - 1));
      const vis = behind ? 0 : Math.max(0, 1 - off * 1.6);
      u.sunUv.value.set(sx, sy);
      u.strength.value = themeCfg.rays * vis * 1.35 * rayFactor;
      u.aspect.value = camera.aspect;
    }
  }

  // ── picking: screen point -> world tile coordinates on the terrain ───────────────
  const _ray = new THREE.Raycaster();
  const _ndc = new THREE.Vector2();
  function screenToWorld(clientX, clientY) {
    if (!ready || !canvasEl) return null;
    const r = canvasEl.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    _ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    _ray.setFromCamera(_ndc, camera);
    // Characters first: clicking someone's head should mean them, not the ground behind them.
    const hits = _ray.intersectObjects(entityGroup.children, true);
    for (const hit of hits) {
      if (!hit.object.isMesh || hit.object.userData.blob || hit.object.material?.depthFunc === T.GreaterDepth) continue;
      let fig = hit.object;
      while (fig.parent && fig.parent !== entityGroup) fig = fig.parent;
      if (fig.parent === entityGroup && !fig.userData.isSelf) return { x: fig.position.x, y: fig.position.z, entity: fig.userData.entityId || true };
    }
    const o = _ray.ray.origin, d = _ray.ray.direction;
    if (d.y > -1e-4) return null;
    // Intersect the ground plane, then refine twice against the terrain height there.
    let y = camSmooth.y;
    let x = 0, z = 0;
    for (let i = 0; i < 3; i++) {
      const t = (y - o.y) / d.y;
      x = o.x + d.x * t; z = o.z + d.z * t;
      y = heightAt(x, z);
    }
    return { x, y: z };
  }

  function projectToScreen(wx, wy, lift = 1) {
    if (!ready || !canvasEl) return null;
    _v.set(wx, heightAt(wx, wy) + lift, wy).project(camera);
    const r = canvasEl.getBoundingClientRect();
    return { x: r.left + (_v.x * 0.5 + 0.5) * r.width, y: r.top + (-_v.y * 0.5 + 0.5) * r.height, visible: _v.z < 1 };
  }

  // ── public per-frame entry ────────────────────────────────────────────────────────
  let lastFrameStats = { chunks: 0, queued: 0, entities: 0 };
  let lastNow = 0;
  function frame(ctx) {
    if (!ready) return;
    const now = performance.now();
    frameDt = lastNow ? Math.min(0.1, Math.max(0.001, (now - lastNow) / 1000)) : 1 / 60;
    lastNow = now;
    if (ctx.TILE) TILE = ctx.TILE;
    if (ctx.chunkSize) chunkSize = ctx.chunkSize;
    tileColorsFn = ctx.getTileColors || tileColorsFn;
    getTileFn = ctx.getTile || getTileFn;
    if (ctx.theme !== currentTheme) {
      currentTheme = ctx.theme;
      applyTheme(ctx.theme);
      // Palettes differ per theme: rebuild what is loaded.
      for (const key of chunkMeshes.keys()) enqueueChunk(key);
    }
    syncTerrain(ctx, 6);
    syncBuildings(ctx);
    syncEntities(ctx, now);
    syncShips(ctx, now);
    syncProps(ctx, now);
    syncFx(ctx, now);
    updateDust(now);
    updateCamera(ctx);
    cutoutUniforms.uCam.value.copy(camera.position);
    cutoutUniforms.uPlayer.value.set(ctx.camX, heightAt(ctx.camX, ctx.camY) + 1.0, ctx.camY);
    updateSun(ctx);
    if (torch.intensity > 0) {
      // A little toward the camera, so it lights the side of you (and the ground) you can see
      // instead of blowing out the top of your head.
      const dx = camera.position.x - ctx.camX, dz = camera.position.z - ctx.camY;
      const dl = Math.hypot(dx, dz) || 1;
      torch.position.set(ctx.camX + (dx / dl) * 2.2, heightAt(ctx.camX, ctx.camY) + 2.8, ctx.camY + (dz / dl) * 2.2);
    }
    fadeOccluders(ctx.camX, ctx.camY);
    updateClouds(camSmooth.x, camSmooth.z, now / 1000);
    if (waterGroup) waterGroup.position.y = Math.sin(now / 900) * 0.025;
    lastFrameStats = { chunks: [...chunkMeshes.values()].filter(Boolean).length, queued: buildQueue.length, entities: entityFigures.size };
    trackFrameTime(now);
    if (composer && quality >= 1) composer.render();
    else renderer.render(scene, camera);
  }

  // Drop cached world geometry (world/portal change) so stale chunks don't linger.
  function clearWorld() {
    for (const [, entry] of chunkMeshes) removeChunkMeshes(entry);
    chunkMeshes.clear();
    chunkHeights.clear();
    buildQueue.length = 0;
    queued.clear();
    for (const [, entry] of buildingMeshes) { buildingGroup.remove(entry.group); disposeObject(entry.group); }
    buildingMeshes.clear();
    for (const [, fig] of entityFigures) { entityGroup.remove(fig); disposeFigure(fig); }
    entityFigures.clear();
    for (const [, m] of shipModels) { fxGroup.remove(m); m.traverse((o) => o.geometry && o.geometry.dispose()); }
    shipModels.clear();
    for (const [, m] of propMeshes) { propGroup.remove(m); m.geometry.dispose(); }
    propMeshes.clear();
    for (const m of dustLive) { fxGroup.remove(m); dustPool.push(m); }
    dustLive.length = 0;
    camSmooth.init = false;
  }

  window.Render3D = {
    isSupported,
    attach,
    setSize,
    frame,
    clearWorld,
    screenToWorld,
    projectToScreen,
    heightAt,
    stats: () => ({ ...lastFrameStats, quality, frameMs: Math.round(frameEma), postprocessing: Boolean(composer) && quality >= 1, godRays: godRaysPass && godRaysPass.enabled ? godRaysPass.material.uniforms.strength.value : 0 }),
    setQuality,
    _debug: () => ({ renderer, composer, scene, torch, sun, hemi, godRaysPass, bloomPass, camera }),
    isReady: () => ready
  };
})();
