import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { PROFILE } from '../data/profile';

const PARTICLE_COUNT = 16500;

/**
 * Generates procedural 3D sculptural bust point-cloud positions & colors
 * so the Hero looks dramatic even before a custom portrait photo is added.
 */
function buildProceduralPortrait(count) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  let idx = 0;

  const pushPoint = (x, y, z, r, g, b) => {
    if (idx >= count) return;
    positions[idx * 3] = x;
    positions[idx * 3 + 1] = y;
    positions[idx * 3 + 2] = z;
    colors[idx * 3] = r;
    colors[idx * 3 + 1] = g;
    colors[idx * 3 + 2] = b;
    idx++;
  };

  // 1. Head & sculpted facial volume (ellipsoid + jaw + hair crown)
  const headCount = Math.floor(count * 0.34);
  for (let i = 0; i < headCount; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = (u - 0.5) * Math.PI * 1.35; // front-facing bias
    const phi = Math.acos(2 * v - 1);

    let rx = 0.62;
    let ry = 0.82;
    let rz = 0.64;

    const sinPhi = Math.sin(phi);
    const cosPhi = Math.cos(phi);

    // Taper chin slightly for realistic jaw
    if (cosPhi < -0.2) {
      rx *= 0.84 + 0.16 * (1 + cosPhi);
      rz *= 0.88 + 0.12 * (1 + cosPhi);
    }

    let x = rx * sinPhi * Math.sin(theta);
    let y = ry * cosPhi + 1.18;
    let z = rz * sinPhi * Math.cos(theta);

    // Subtle nose ridge & brow contour
    const isFront = z > 0.25;
    if (isFront && Math.abs(x) < 0.12 && y > 0.95 && y < 1.32) {
      z += 0.11 * (1 - Math.abs(x) / 0.12) * Math.sin(((y - 0.95) / 0.37) * Math.PI);
    }
    // Hair volume on top & sides
    const isHair = y > 1.56 || (y > 1.25 && Math.abs(x) > 0.44);
    if (isHair) {
      const wave = 0.06 + Math.random() * 0.09;
      x *= 1 + wave;
      y += Math.random() * 0.11;
      z *= 1 + wave * 0.6;
    }

    // Studio key light from front-left + subtle crimson rim light from right
    const light = Math.max(0.22, Math.min(1, 0.58 + z * 0.55 - x * 0.22));
    let r = light * 0.92;
    let g = light * 0.86;
    let b = light * 0.82;

    if (isHair) {
      r *= 0.52;
      g *= 0.5;
      b *= 0.52;
    }

    // Subtle beard / jaw shadow
    if (isFront && y < 0.9 && y > 0.46 && Math.abs(x) < 0.44) {
      r *= 0.58;
      g *= 0.54;
      b *= 0.54;
    }

    // Subtle eye socket contrast
    if (isFront && y > 1.18 && y < 1.33 && Math.abs(Math.abs(x) - 0.21) < 0.11) {
      r *= 0.42;
      g *= 0.4;
      b *= 0.42;
    }

    // Crimson rim highlight on right edge
    if (x > 0.36 && z > -0.15) {
      r = Math.min(1, r + 0.32);
      g *= 0.62;
      b *= 0.58;
    }

    pushPoint(x, y, z, r, g, b);
  }

  // 2. Neck & collar
  const neckCount = Math.floor(count * 0.09);
  for (let i = 0; i < neckCount; i++) {
    const angle = (Math.random() - 0.5) * Math.PI * 1.4;
    const h = Math.random();
    const radius = 0.27 + h * 0.04;
    const x = Math.sin(angle) * radius;
    const y = 0.14 + h * 0.42;
    const z = Math.cos(angle) * radius * 0.9 - 0.04;
    const shade = 0.48 + z * 0.5;
    pushPoint(x, y, z, shade * 0.9, shade * 0.78, shade * 0.74);
  }

  // 3. Shoulders, chest & hoodie/jacket torso (textured monochrome studio knit like reference)
  const torsoCount = count - idx;
  for (let i = 0; i < torsoCount; i++) {
    const t = Math.random(); // 0 bottom -> 1 top shoulder
    const side = Math.random() * 2 - 1; // -1 left -> 1 right
    const depthNoise = (Math.random() - 0.5) * 0.22;

    const shoulderCurve = Math.sin(Math.pow(t, 0.7) * Math.PI * 0.85);
    const maxWidth = 0.95 + shoulderCurve * 0.62;

    const x = side * maxWidth * (0.45 + 0.55 * Math.sqrt(Math.random()));
    const y = -2.25 + t * 2.55 - Math.abs(x) * 0.18 * (t > 0.7 ? 1.5 : 0.4);
    const z =
      Math.cos((x / (maxWidth + 0.01)) * Math.PI * 0.5) * 0.52 +
      depthNoise -
      (1 - t) * 0.08;

    // Fine speckled studio jacket texture (brighter silver/white highlights + deep charcoal)
    const knit = (Math.sin(x * 28) * Math.cos(y * 28) + 1) * 0.5;
    const base = 0.32 + z * 0.58 + knit * 0.24 + (Math.random() - 0.5) * 0.14;
    const clamped = Math.max(0.18, Math.min(0.96, base));

    // Red collar/rim accent near top-left/neck like the reference video
    let r = clamped;
    let g = clamped * 0.98;
    let b = clamped * 0.99;
    if (y > 0.02 && Math.abs(x) < 0.42 && Math.random() < 0.35) {
      r = 0.95;
      g = 0.22;
      b = 0.18;
    }

    pushPoint(x, y, z, r, g, b);
  }

  return { positions, colors };
}

/**
 * Samples a real portrait image into a 3D point cloud if the user placed one in public/images/.
 */
function samplePortraitImage(img, count) {
  const canvas = document.createElement('canvas');
  const size = 220;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;

  const valid = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const r = data[i] / 255;
      const g = data[i + 1] / 255;
      const b = data[i + 2] / 255;
      const a = data[i + 3] / 255;
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      // Ignore transparent or pure black background edges
      if (a > 0.25 && lum > 0.07) {
        valid.push({ x, y, r, g, b, lum });
      }
    }
  }

  if (valid.length < 500) return null;

  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const p = valid[Math.floor(Math.random() * valid.length)];
    const nx = (p.x / size - 0.5) * 3.2 + (Math.random() - 0.5) * 0.02;
    const ny = -(p.y / size - 0.5) * 3.8 - 0.1 + (Math.random() - 0.5) * 0.02;
    const nz = (p.lum - 0.35) * 1.15 + (Math.random() - 0.5) * 0.08;

    positions[i * 3] = nx;
    positions[i * 3 + 1] = ny;
    positions[i * 3 + 2] = nz;

    colors[i * 3] = Math.min(1, p.r * 1.08);
    colors[i * 3 + 1] = Math.min(1, p.g * 1.05);
    colors[i * 3 + 2] = Math.min(1, p.b * 1.05);
  }

  return { positions, colors };
}

/**
 * Generates Target Shape 1: Structured 3D Sphere with crisp equatorial & meridian bands.
 */
function buildSphere(count) {
  const arr = new Float32Array(count * 3);
  const radius = 2.05;
  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const r = radius + (Math.random() - 0.5) * 0.06;

    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = r * Math.cos(phi);
    arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  return arr;
}

/**
 * Generates Target Shape 2: Undulating 3D Wave / Horizon Terrain.
 */
function buildWave(count) {
  const arr = new Float32Array(count * 3);
  const cols = Math.floor(Math.sqrt(count * 1.6));
  const rows = Math.ceil(count / cols);
  let idx = 0;
  for (let r = 0; r < rows && idx < count; r++) {
    for (let c = 0; c < cols && idx < count; c++) {
      const nx = (c / cols - 0.5) * 7.2;
      const nz = (r / rows - 0.5) * 4.8;
      const ny =
        Math.sin(nx * 0.9) * Math.cos(nz * 0.8) * 0.72 +
        Math.sin((nx + nz) * 0.5) * 0.35 -
        0.35;
      arr[idx * 3] = nx;
      arr[idx * 3 + 1] = ny;
      arr[idx * 3 + 2] = nz;
      idx++;
    }
  }
  return arr;
}

/**
 * Generates Target Shape 3: Sculptural 3D Torus Knot / DNA Ribbon.
 */
function buildTorusKnot(count) {
  const arr = new Float32Array(count * 3);
  const p = 2;
  const q = 3;
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2 * 6 + Math.random() * 0.05;
    const cosQ = Math.cos(q * t);
    const sinQ = Math.sin(q * t);
    const cosP = Math.cos(p * t);
    const sinP = Math.sin(p * t);

    const r = 1.45 + 0.58 * cosQ;
    const cx = r * cosP;
    const cy = r * sinP;
    const cz = 0.68 * sinQ;

    const tubeAngle = Math.random() * Math.PI * 2;
    const tubeR = 0.24 + Math.random() * 0.2;

    arr[i * 3] = cx + Math.cos(tubeAngle) * tubeR;
    arr[i * 3 + 1] = cy + Math.sin(tubeAngle) * tubeR;
    arr[i * 3 + 2] = cz + (Math.random() - 0.5) * 0.35;
  }
  return arr;
}

/**
 * Generates outward random explosion vectors for "Press and hold to break portrait apart".
 */
function buildExplosionOffsets(count) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const speed = 1.8 + Math.random() * 3.8;
    arr[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
    arr[i * 3 + 1] = Math.cos(phi) * speed;
    arr[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * speed;
  }
  return arr;
}

export function ParticleStage({ scatterActive }) {
  const mountRef = useRef(null);
  const scatterRef = useRef(false);

  useEffect(() => {
    scatterRef.current = scatterActive;
  }, [scatterActive]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.1, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Build all morph target buffers
    const procedural = buildProceduralPortrait(PARTICLE_COUNT);
    const spherePos = buildSphere(PARTICLE_COUNT);
    const wavePos = buildWave(PARTICLE_COUNT);
    const knotPos = buildTorusKnot(PARTICLE_COUNT);
    const explodePos = buildExplosionOffsets(PARTICLE_COUNT);

    const geometry = new THREE.BufferGeometry();
    const portraitAttr = new THREE.BufferAttribute(procedural.positions, 3);
    const colorAttr = new THREE.BufferAttribute(procedural.colors, 3);
    const randomSeed = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) randomSeed[i] = Math.random();

    geometry.setAttribute('position', portraitAttr);
    geometry.setAttribute('aColor', colorAttr);
    geometry.setAttribute('aSphere', new THREE.BufferAttribute(spherePos, 3));
    geometry.setAttribute('aWave', new THREE.BufferAttribute(wavePos, 3));
    geometry.setAttribute('aKnot', new THREE.BufferAttribute(knotPos, 3));
    geometry.setAttribute('aExplode', new THREE.BufferAttribute(explodePos, 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(randomSeed, 1));

    const uniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 }, // 0=portrait, 1=sphere, 2=wave, 3=knot, 4=sphere, 5=portrait
      uExplode: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec3 aColor;
        attribute vec3 aSphere;
        attribute vec3 aWave;
        attribute vec3 aKnot;
        attribute vec3 aExplode;
        attribute float aSeed;

        uniform float uTime;
        uniform float uMorph;
        uniform float uExplode;
        uniform float uPixelRatio;

        varying vec3 vColor;
        varying float vAlpha;

        vec3 morphPosition(float m) {
          if (m < 1.0) {
            return mix(position, aSphere, smoothstep(0.0, 1.0, m));
          } else if (m < 2.0) {
            return mix(aSphere, aWave, smoothstep(0.0, 1.0, m - 1.0));
          } else if (m < 3.0) {
            return mix(aWave, aKnot, smoothstep(0.0, 1.0, m - 2.0));
          } else if (m < 4.0) {
            return mix(aKnot, aSphere, smoothstep(0.0, 1.0, m - 3.0));
          } else {
            return mix(aSphere, position, smoothstep(0.0, 1.0, m - 4.0));
          }
        }

        void main() {
          vec3 pos = morphPosition(uMorph);

          // Gentle organic breathing
          float breath = sin(uTime * 1.15 + aSeed * 6.2831) * 0.025;
          pos.y += breath;
          pos.x += cos(uTime * 0.8 + aSeed * 6.2831) * 0.015;

          // Interactive scatter on hold (Hero portrait break-apart)
          if (uExplode > 0.001) {
            float swirl = uExplode * (1.2 + aSeed * 0.9);
            vec3 offset = aExplode * swirl;
            float angle = uExplode * (aSeed - 0.5) * 3.14;
            float s = sin(angle);
            float c = cos(angle);
            offset.xz = mat2(c, -s, s, c) * offset.xz;
            pos += offset;
          }

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          // Blend portrait color -> silver/monochrome on abstract shapes
          float shapeFactor = smoothstep(0.0, 0.7, uMorph) * (1.0 - smoothstep(4.2, 5.0, uMorph));
          vec3 abstractColor = mix(vec3(0.58, 0.58, 0.62), vec3(0.95, 0.95, 0.97), aSeed);
          vec3 finalColor = mix(aColor, abstractColor, shapeFactor * 0.82);

          // Occasional crimson sparkle during explosion
          if (uExplode > 0.1 && aSeed > 0.82) {
            finalColor = mix(finalColor, vec3(1.0, 0.22, 0.16), uExplode);
          }

          vColor = finalColor;
          vAlpha = mix(0.86, 0.58, shapeFactor) * (1.0 - uExplode * 0.22);

          float baseSize = mix(11.5, 8.5, shapeFactor) + aSeed * 5.0;
          gl_PointSize = baseSize * uPixelRatio * (1.0 / max(1.2, -mvPosition.z));
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vec2 cxy = 2.0 * gl_PointCoord - 1.0;
          float r = dot(cxy, cxy);
          if (r > 1.0) discard;
          float soft = pow(1.0 - r, 1.6);
          gl_FragColor = vec4(vColor, soft * vAlpha);
        }
      `,
    });

    const particleGroup = new THREE.Group();
    const points = new THREE.Points(geometry, material);
    particleGroup.add(points);
    scene.add(particleGroup);

    // Glowing Red Orbital Ellipse Ring + Orbiting Dot (signature visual from video)
    const orbitGroup = new THREE.Group();
    const ellipseCurve = new THREE.EllipseCurve(0, 0, 2.35, 0.72, 0, Math.PI * 2, false, 0);
    const ellipsePts = ellipseCurve.getPoints(160).map((p) => new THREE.Vector3(p.x, p.y, 0));
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(ellipsePts);
    const orbitMat = new THREE.LineBasicMaterial({
      color: 0xff2e22,
      transparent: true,
      opacity: 0.72,
    });
    const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
    orbitGroup.add(orbitLine);

    const orbDotGeo = new THREE.SphereGeometry(0.045, 16, 16);
    const orbDotMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const orbDot = new THREE.Mesh(orbDotGeo, orbDotMat);
    orbitGroup.add(orbDot);

    orbitGroup.rotation.x = 0.25;
    orbitGroup.rotation.z = -0.1;
    orbitGroup.position.y = -0.12;
    scene.add(orbitGroup);

    // Floating Wireframe Polyhedra (upper-left icosahedron + right red octahedron)
    const icoGeo = new THREE.IcosahedronGeometry(0.75, 1);
    const icoWire = new THREE.WireframeGeometry(icoGeo);
    const icoMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.16,
    });
    const icoMesh = new THREE.LineSegments(icoWire, icoMat);
    icoMesh.position.set(-3.1, 1.45, -1.2);
    scene.add(icoMesh);

    const octGeo = new THREE.OctahedronGeometry(0.45, 0);
    const octWire = new THREE.WireframeGeometry(octGeo);
    const octMat = new THREE.LineBasicMaterial({
      color: 0xff2e22,
      transparent: true,
      opacity: 0.34,
    });
    const octMesh = new THREE.LineSegments(octWire, octMat);
    octMesh.position.set(3.25, -0.45, -0.8);
    scene.add(octMesh);

    // Auto-try loading real portrait from public/images/portrait.*
    let cancelled = false;
    const tryLoadPortrait = (candidateIdx = 0) => {
      if (cancelled || candidateIdx >= PROFILE.portraitCandidates.length) return;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (cancelled) return;
        const sampled = samplePortraitImage(img, PARTICLE_COUNT);
        if (sampled) {
          portraitAttr.array.set(sampled.positions);
          portraitAttr.needsUpdate = true;
          colorAttr.array.set(sampled.colors);
          colorAttr.needsUpdate = true;
        }
      };
      img.onerror = () => tryLoadPortrait(candidateIdx + 1);
      img.src = PROFILE.portraitCandidates[candidateIdx];
    };
    tryLoadPortrait(0);

    // Scroll & pointer tracking
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const scrollState = { progress: 0, smooth: 0 };

    const onPointerMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollState.progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      uniforms.uTime.value = elapsed;

      // Smooth pointer & scroll interpolation
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      scrollState.smooth += (scrollState.progress - scrollState.smooth) * 0.065;

      // Map scroll progress (0..1) -> morph stage (0..5)
      // 0.00-0.08: Portrait (0)
      // 0.08-0.25: Morph -> Sphere (1)
      // 0.25-0.42: Morph -> Wave (2)
      // 0.42-0.68: Morph -> Torus Knot (3)
      // 0.68-0.84: Morph -> Sphere (4)
      // 0.84-1.00: Morph -> Portrait (5)
      const p = scrollState.smooth;
      let targetMorph = 0;
      if (p < 0.07) {
        targetMorph = 0;
      } else if (p < 0.22) {
        targetMorph = (p - 0.07) / 0.15; // 0 -> 1
      } else if (p < 0.37) {
        targetMorph = 1 + (p - 0.22) / 0.15; // 1 -> 2
      } else if (p < 0.66) {
        targetMorph = 2 + Math.min(1, (p - 0.37) / 0.16); // 2 -> 3
      } else if (p < 0.83) {
        targetMorph = 3 + Math.min(1, (p - 0.66) / 0.14); // 3 -> 4
      } else {
        targetMorph = 4 + Math.min(1, (p - 0.83) / 0.13); // 4 -> 5
      }
      uniforms.uMorph.value = targetMorph;

      // Interactive portrait scatter on press-and-hold
      const targetExplode = scatterRef.current ? 1.0 : 0.0;
      uniforms.uExplode.value += (targetExplode - uniforms.uExplode.value) * (scatterRef.current ? 0.08 : 0.11);

      // Gentle 3D rotation for non-portrait formations, restrained tilt for portrait
      const isPortraitZone = targetMorph < 0.35 || targetMorph > 4.65;
      if (!prefersReduced) {
        if (isPortraitZone) {
          particleGroup.rotation.y += (mouse.x * 0.22 - particleGroup.rotation.y) * 0.05;
          particleGroup.rotation.x += (-mouse.y * 0.1 - particleGroup.rotation.x) * 0.05;
        } else {
          particleGroup.rotation.y += 0.0028;
          particleGroup.rotation.x += (mouse.y * 0.18 - particleGroup.rotation.x) * 0.04;
        }

        // Orbiting white dot on red ring
        const orbAngle = elapsed * 0.85;
        orbDot.position.set(Math.cos(orbAngle) * 2.35, Math.sin(orbAngle) * 0.72, 0);
        orbitGroup.rotation.y = mouse.x * 0.16;
        orbitMat.opacity = isPortraitZone || (targetMorph > 0.7 && targetMorph < 1.4) ? 0.68 : 0.22;

        // Wireframes float & spin
        icoMesh.rotation.x = elapsed * 0.12;
        icoMesh.rotation.y = elapsed * 0.18;
        icoMesh.position.y = 1.45 + Math.sin(elapsed * 0.55) * 0.18 - p * 0.6;

        octMesh.rotation.x = -elapsed * 0.2;
        octMesh.rotation.y = elapsed * 0.25;
        octMesh.position.y = -0.45 + Math.cos(elapsed * 0.65) * 0.18 + p * 0.4;
      }

      camera.position.x += (mouse.x * 0.35 - camera.position.x) * 0.04;
      camera.position.y += (0.1 + mouse.y * 0.22 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelled = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      orbitGeo.dispose();
      orbitMat.dispose();
      orbDotGeo.dispose();
      orbDotMat.dispose();
      icoGeo.dispose();
      icoWire.dispose();
      icoMat.dispose();
      octGeo.dispose();
      octWire.dispose();
      octMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-subtle-vignette"
    />
  );
}
