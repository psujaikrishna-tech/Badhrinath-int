import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  createFloorplanGridTexture,
  createMarbleTexture,
  createSoftGlowTexture,
  createWalnutTexture,
} from '../three/proceduralTextures';

export type SceneMood = 'dusk' | 'gallery' | 'blueprint';

interface HeroScene3DProps {
  mood: SceneMood;
  explode: number; // 0 to 1
  sectionRef: React.RefObject<HTMLElement | null>;
}

// Pre-allocated math helpers outside animation loop (zero per-frame GC)
const _targetCam = new THREE.Vector3();
const _targetLook = new THREE.Vector3(0, 0.35, 0);

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function checkWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    if (!gl) return false;
    (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export default function HeroScene3D({ mood, explode, sectionRef }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglDisabled, setWebglDisabled] = useState(false);

  // Store reactive props in refs so React updates never tear down WebGL
  const moodRef = useRef<SceneMood>(mood);
  const explodeRef = useRef<number>(explode);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    explodeRef.current = explode;
  }, [explode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!checkWebGLAvailable()) {
      setWebglDisabled(true);
      return;
    }

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglDisabled(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    // Strict prompt cap: pixel ratio capped at 2 (1 on software GL)
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    // Strict prompt rule: no real-time shadow maps
    renderer.shadowMap.enabled = false;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglDisabled(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);

    // Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0e0d0c, 0.042);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    const isDesktop = width >= 1024;
    camera.position.set(isDesktop ? 5.6 : 6.4, 3.6, isDesktop ? 7.6 : 9.4);

    // Procedural studio environment map for crisp brushed-brass & glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Strict prompt lighting budget: EXACTLY 1 AmbientLight + 1 DirectionalLight
    const ambientLight = new THREE.AmbientLight(0xd9d2c8, 0.65);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffdfb0, 2.2);
    keyLight.position.set(6, 9, 7);
    scene.add(keyLight);

    // Procedural textures (zero external 404s)
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const marbleTex = createMarbleTexture(maxAniso);
    const walnutTex = createWalnutTexture(maxAniso);
    const floorplanTex = createFloorplanGridTexture(maxAniso);
    const glowTex = createSoftGlowTexture();

    // Disposables registry
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const registerGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const registerMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // PBR Materials inspired directly by reference photos (travertine, walnut, brushed brass, teal glass)
    const travertineMat = registerMat(
      new THREE.MeshStandardMaterial({
        map: marbleTex,
        color: 0xf4eee4,
        roughness: 0.42,
        metalness: 0.04,
      })
    );

    const obsidianBaseMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0x171513,
        roughness: 0.58,
        metalness: 0.18,
      })
    );

    const walnutMat = registerMat(
      new THREE.MeshStandardMaterial({
        map: walnutTex,
        color: 0x8a6147,
        roughness: 0.68,
        metalness: 0.06,
      })
    );

    const brassMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xd4b277,
        roughness: 0.24,
        metalness: 0.92,
      })
    );

    const coveEmissiveMat = registerMat(
      new THREE.MeshBasicMaterial({
        color: 0xf4d7a0,
      })
    );

    const smokedGlassMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x2f6d72,
        roughness: 0.14,
        metalness: 0.08,
        transparent: true,
        opacity: 0.34,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        depthWrite: false,
      })
    );

    const blushGlassMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc99c92,
        roughness: 0.18,
        metalness: 0.05,
        transparent: true,
        opacity: 0.24,
        clearcoat: 0.85,
        depthWrite: false,
      })
    );

    const frostedGlassMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xe6dfd3,
        roughness: 0.3,
        metalness: 0.02,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      })
    );

    const wireframeLineMat = registerMat(
      new THREE.LineBasicMaterial({
        color: 0xc8a977,
        transparent: true,
        opacity: 0.36,
      })
    );

    const blueprintEdgeMat = registerMat(
      new THREE.LineBasicMaterial({
        color: 0x4ba3a8,
        transparent: true,
        opacity: 0.28,
      })
    );

    // Master architectural group (positioned slightly right on desktop for clean editorial framing)
    const rootGroup = new THREE.Group();
    rootGroup.position.set(isDesktop ? 1.55 : 0, -0.35, 0);
    scene.add(rootGroup);

    // Layer groups for smooth exploded-view animation
    const baseGroup = new THREE.Group();
    const featureWallGroup = new THREE.Group();
    const glassPlanesGroup = new THREE.Group();
    const canopyGroup = new THREE.Group();
    const envelopeGroup = new THREE.Group();
    rootGroup.add(baseGroup, featureWallGroup, glassPlanesGroup, canopyGroup, envelopeGroup);

    // Volumetric-style soft glow backdrop behind centerpiece (zero post-processing)
    const glowPlaneMat = registerMat(
      new THREE.MeshBasicMaterial({
        map: glowTex,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const glowPlane = new THREE.Mesh(registerGeo(new THREE.PlaneGeometry(9.5, 6.8)), glowPlaneMat);
    glowPlane.position.set(0, 1.0, -2.5);
    rootGroup.add(glowPlane);

    // 1. Stepped Architectural Base Plinth (bottom-center grounded)
    const plinthLower = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(5.6, 0.16, 4.2)),
      obsidianBaseMat
    );
    plinthLower.position.set(0, -0.26, 0);
    baseGroup.add(plinthLower);

    const plinthBrassTrim = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(5.66, 0.03, 4.26)),
      brassMat
    );
    plinthBrassTrim.position.set(0, -0.17, 0);
    baseGroup.add(plinthBrassTrim);

    const plinthMarble = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(5.2, 0.14, 3.8)),
      travertineMat
    );
    plinthMarble.position.set(0, -0.07, 0);
    baseGroup.add(plinthMarble);

    // Glowing CAD floorplan grid hovering on top of marble plinth
    const floorplanMat = registerMat(
      new THREE.MeshBasicMaterial({
        map: floorplanTex,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    const floorplanMesh = new THREE.Mesh(
      registerGeo(new THREE.PlaneGeometry(5.1, 3.7)),
      floorplanMat
    );
    floorplanMesh.rotation.x = -Math.PI / 2;
    floorplanMesh.position.set(0, 0.025, 0);
    baseGroup.add(floorplanMesh);

    // Extended subtle wireframe floor horizon grid
    const horizonGrid = new THREE.GridHelper(22, 22, 0x705c3d, 0x2a241d);
    horizonGrid.position.y = -0.36;
    const hMats = Array.isArray(horizonGrid.material)
      ? horizonGrid.material
      : [horizonGrid.material];
    hMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.28;
      registerMat(m);
    });
    registerGeo(horizonGrid.geometry);
    rootGroup.add(horizonGrid);

    // 2. Hero Marble Feature Wall + Diagonal Brass Inlays + Instanced Fluted Walnut Slats
    const wallSlabGeo = registerGeo(new THREE.BoxGeometry(2.55, 2.75, 0.18));
    const wallSlab = new THREE.Mesh(wallSlabGeo, travertineMat);
    wallSlab.position.set(0, 1.38, -1.05);
    featureWallGroup.add(wallSlab);

    // Back dark frame behind feature wall for silhouette depth
    const wallBacking = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(4.25, 2.8, 0.08)),
      obsidianBaseMat
    );
    wallBacking.position.set(0, 1.4, -1.18);
    featureWallGroup.add(wallBacking);

    // Diagonal brushed-brass inlay strips (inspired by reference living room TV wall)
    const inlayDefs = [
      { x: -0.78, y: 2.15, len: 1.05, rot: 0.72 },
      { x: 0.74, y: 2.22, len: 0.95, rot: -0.72 },
      { x: -0.68, y: 1.35, len: 1.15, rot: -0.72 },
      { x: 0.62, y: 1.18, len: 1.3, rot: 0.72 },
      { x: -0.2, y: 0.75, len: 0.88, rot: 0.72 },
      { x: 0.15, y: 1.98, len: 0.78, rot: -0.72 },
    ];
    const inlayGeo = registerGeo(new THREE.BoxGeometry(1, 0.075, 0.03));
    inlayDefs.forEach((d) => {
      const strip = new THREE.Mesh(inlayGeo, brassMat);
      strip.scale.x = d.len;
      strip.position.set(d.x, d.y, -0.945);
      strip.rotation.z = d.rot;
      featureWallGroup.add(strip);
    });

    // Fluted dark walnut slat arrays using InstancedMesh (2 sides x 10 slats = 20 instances)
    const slatGeo = registerGeo(new THREE.BoxGeometry(0.045, 2.75, 0.12));
    const slatCount = 20;
    const slats = new THREE.InstancedMesh(slatGeo, walnutMat, slatCount);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 10; i++) {
        const xPos = side * (1.36 + i * 0.078);
        dummy.position.set(xPos, 1.38, -1.07);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        slats.setMatrixAt(idx++, dummy.matrix);
      }
    }
    slats.instanceMatrix.needsUpdate = true;
    slats.computeBoundingSphere();
    featureWallGroup.add(slats);

    // Floating Media Console grounded right in front of the feature wall
    const consoleBody = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(2.75, 0.34, 0.48)),
      travertineMat
    );
    consoleBody.position.set(0, 0.36, -0.72);
    featureWallGroup.add(consoleBody);

    const consoleCenter = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(0.95, 0.3, 0.5)),
      obsidianBaseMat
    );
    consoleCenter.position.set(0, 0.36, -0.71);
    featureWallGroup.add(consoleCenter);

    const consoleBrassLine = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(2.78, 0.025, 0.5)),
      brassMat
    );
    consoleBrassLine.position.set(0, 0.54, -0.72);
    featureWallGroup.add(consoleBrassLine);

    // 3. Floating Architectural Glass Partitions (inspired by wardrobe & teal kitchen glass panels)
    const createFramedGlass = (
      w: number,
      h: number,
      mat: THREE.Material,
      pos: [number, number, number],
      renderOrder: number
    ) => {
      const g = new THREE.Group();
      const pane = new THREE.Mesh(registerGeo(new THREE.BoxGeometry(w, h, 0.025)), mat);
      pane.renderOrder = renderOrder;
      g.add(pane);

      // Thin champagne-bronze aluminum perimeter frame
      const frameThickness = 0.035;
      const top = new THREE.Mesh(
        registerGeo(new THREE.BoxGeometry(w + frameThickness, frameThickness, 0.05)),
        brassMat
      );
      top.position.y = h / 2;
      const bot = top.clone();
      bot.position.y = -h / 2;
      const left = new THREE.Mesh(
        registerGeo(new THREE.BoxGeometry(frameThickness, h, 0.05)),
        brassMat
      );
      left.position.x = -w / 2;
      const right = left.clone();
      right.position.x = w / 2;
      g.add(top, bot, left, right);

      g.position.set(pos[0], pos[1], pos[2]);
      return g;
    };

    // Teal architectural glass sliding panel (right foreground, echoes kitchen cabinetry tone)
    const tealPartition = createFramedGlass(1.35, 2.15, smokedGlassMat, [1.55, 1.12, 0.48], 2);
    glassPlanesGroup.add(tealPartition);

    // Frosted travertine glass screen (left midground)
    const frostedPartition = createFramedGlass(1.15, 1.85, frostedGlassMat, [-1.52, 0.96, 0.12], 1);
    glassPlanesGroup.add(frostedPartition);

    // Soft blush/warm sand architectural glass accent (wardrobe color-block homage)
    const blushAccent = createFramedGlass(0.85, 1.35, blushGlassMat, [-1.05, 1.65, 0.72], 3);
    glassPlanesGroup.add(blushAccent);

    // Floating travertine kitchen-island / cantilevered counter block on right front
    const islandBase = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(1.45, 0.78, 0.72)),
      registerMat(
        new THREE.MeshStandardMaterial({
          color: 0x205d61,
          roughness: 0.25,
          metalness: 0.18,
        })
      )
    );
    islandBase.position.set(1.22, 0.39, 1.05);
    glassPlanesGroup.add(islandBase);

    const islandTop = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(1.56, 0.08, 0.84)),
      travertineMat
    );
    islandTop.position.set(1.22, 0.82, 1.05);
    glassPlanesGroup.add(islandTop);

    const islandBrassEdge = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(1.52, 0.025, 0.76)),
      brassMat
    );
    islandBrassEdge.position.set(1.22, 0.75, 1.05);
    glassPlanesGroup.add(islandBrassEdge);

    // 4. Cantilevered Coffered Ceiling Canopy with Warm Cove Light Lines
    const canopyOuter = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(4.85, 0.16, 3.25)),
      obsidianBaseMat
    );
    canopyOuter.position.set(0, 2.95, -0.05);
    canopyGroup.add(canopyOuter);

    // Coffered ceiling ribs (4 x 3 crisp architectural grid on underside)
    const ribXGeo = registerGeo(new THREE.BoxGeometry(4.45, 0.09, 0.06));
    for (let z = -1.2; z <= 1.2; z += 0.8) {
      const rib = new THREE.Mesh(ribXGeo, travertineMat);
      rib.position.set(0, 2.83, z - 0.05);
      canopyGroup.add(rib);
    }
    const ribZGeo = registerGeo(new THREE.BoxGeometry(0.06, 0.09, 2.85));
    for (let x = -1.8; x <= 1.8; x += 0.9) {
      const rib = new THREE.Mesh(ribZGeo, travertineMat);
      rib.position.set(x, 2.83, -0.05);
      canopyGroup.add(rib);
    }

    // Recessed warm LED cove strips lining the inner canopy perimeter
    const coveFront = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(4.55, 0.03, 0.04)),
      coveEmissiveMat
    );
    coveFront.position.set(0, 2.86, 1.38);
    const coveBack = coveFront.clone();
    coveBack.position.z = -1.48;
    const coveLeft = new THREE.Mesh(
      registerGeo(new THREE.BoxGeometry(0.04, 0.03, 2.86)),
      coveEmissiveMat
    );
    coveLeft.position.set(-2.26, 2.86, -0.05);
    const coveRight = coveLeft.clone();
    coveRight.position.x = 2.26;
    canopyGroup.add(coveFront, coveBack, coveLeft, coveRight);

    // Architectural Structural Columns supporting canopy visually (slender brushed brass)
    const colGeo = registerGeo(new THREE.CylinderGeometry(0.038, 0.038, 2.88, 12));
    const colPositions: [number, number][] = [
      [-2.18, 1.26],
      [2.18, 1.26],
      [-2.18, -1.26],
      [2.18, -1.26],
    ];
    colPositions.forEach(([cx, cz]) => {
      const col = new THREE.Mesh(colGeo, brassMat);
      col.position.set(cx, 1.44, cz);
      envelopeGroup.add(col);
    });

    // 5. Outer Wireframe Spatial Envelope + Ambient CAD Guides
    const envGeo = registerGeo(new THREE.EdgesGeometry(new THREE.BoxGeometry(5.5, 3.38, 4.1)));
    const envLines = new THREE.LineSegments(envGeo, wireframeLineMat);
    envLines.position.set(0, 1.48, 0);
    envelopeGroup.add(envLines);

    const innerGuideGeo = registerGeo(new THREE.EdgesGeometry(new THREE.BoxGeometry(4.6, 2.75, 2.9)));
    const innerGuide = new THREE.LineSegments(innerGuideGeo, blueprintEdgeMat);
    innerGuide.position.set(0, 1.42, -0.1);
    envelopeGroup.add(innerGuide);

    // Subtle floating architectural dust / light motes (lightweight Points)
    const moteCount = 48;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 9.5;
      motePositions[i * 3 + 1] = Math.random() * 4.5 - 0.2;
      motePositions[i * 3 + 2] = (Math.random() - 0.5) * 7.5;
    }
    const moteGeo = registerGeo(new THREE.BufferGeometry());
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = registerMat(
      new THREE.PointsMaterial({
        color: 0xe6cb99,
        size: 0.045,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      })
    );
    const motes = new THREE.Points(moteGeo, moteMat);
    rootGroup.add(motes);

    // Pre-warm shaders once on real GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Input & state tracking
    const pointer = { x: 0, y: 0 };
    const gyro = { x: 0, y: 0 };
    let scrollProgress = 0;
    let currentExplode = 0;
    let isVisible = true;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Event listeners
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const onDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      gyro.x = THREE.MathUtils.clamp(e.gamma / 30, -1, 1);
      gyro.y = THREE.MathUtils.clamp((e.beta - 45) / 30, -1, 1);
    };

    const onScroll = () => {
      const heroEl = sectionRef.current;
      const h = heroEl ? heroEl.offsetHeight : window.innerHeight;
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / Math.max(h, 1), 0, 1);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const desktopNow = w >= 1024;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      rootGroup.position.x = desktopNow ? 1.55 : 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('deviceorientation', onDeviceOrientation, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    onScroll();

    // Pause rAF loop automatically when hero scrolls out of view
    const observerTarget = sectionRef.current || container;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = entry.isIntersecting;
        if (nextVisible && !isVisible) {
          isVisible = true;
          lastTime = performance.now();
          scheduleNext();
        } else if (!nextVisible && isVisible) {
          isVisible = false;
          cancelAnimationFrame(frameId);
          window.clearTimeout(frameId);
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(observerTarget);

    // Apply mood colors smoothly
    const applyMood = (m: SceneMood, dt: number) => {
      const k = 1 - Math.exp(-5 * dt);
      if (m === 'dusk') {
        ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, 0.65, k);
        keyLight.intensity = THREE.MathUtils.lerp(keyLight.intensity, 2.2, k);
        keyLight.color.lerp(new THREE.Color(0xffdfb0), k);
        glowPlaneMat.opacity = THREE.MathUtils.lerp(glowPlaneMat.opacity, 0.72, k);
        wireframeLineMat.opacity = THREE.MathUtils.lerp(wireframeLineMat.opacity, 0.36, k);
        blueprintEdgeMat.opacity = THREE.MathUtils.lerp(blueprintEdgeMat.opacity, 0.25, k);
        travertineMat.wireframe = false;
        walnutMat.wireframe = false;
        obsidianBaseMat.wireframe = false;
      } else if (m === 'gallery') {
        ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, 1.35, k);
        keyLight.intensity = THREE.MathUtils.lerp(keyLight.intensity, 2.6, k);
        keyLight.color.lerp(new THREE.Color(0xfff8ec), k);
        glowPlaneMat.opacity = THREE.MathUtils.lerp(glowPlaneMat.opacity, 0.42, k);
        wireframeLineMat.opacity = THREE.MathUtils.lerp(wireframeLineMat.opacity, 0.22, k);
        blueprintEdgeMat.opacity = THREE.MathUtils.lerp(blueprintEdgeMat.opacity, 0.16, k);
        travertineMat.wireframe = false;
        walnutMat.wireframe = false;
        obsidianBaseMat.wireframe = false;
      } else {
        ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, 0.45, k);
        keyLight.intensity = THREE.MathUtils.lerp(keyLight.intensity, 1.15, k);
        keyLight.color.lerp(new THREE.Color(0x9bd6da), k);
        glowPlaneMat.opacity = THREE.MathUtils.lerp(glowPlaneMat.opacity, 0.28, k);
        wireframeLineMat.opacity = THREE.MathUtils.lerp(wireframeLineMat.opacity, 0.85, k);
        blueprintEdgeMat.opacity = THREE.MathUtils.lerp(blueprintEdgeMat.opacity, 0.9, k);
        travertineMat.wireframe = true;
        walnutMat.wireframe = true;
        obsidianBaseMat.wireframe = true;
      }
    };

    // Software WebGL GPU fence pacing
    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (!isVisible) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function scheduleNext() {
      if (!isVisible) return;
      if (isSoftwareGl) {
        afterDraw(renderFrame);
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    }

    function renderFrame() {
      if (!isVisible) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      applyMood(moodRef.current, dt);

      // Smoothly interpolate exploded architectural layers
      currentExplode = THREE.MathUtils.damp(currentExplode, explodeRef.current, 6, dt);
      baseGroup.position.y = -currentExplode * 0.65;
      featureWallGroup.position.z = -currentExplode * 0.85;
      glassPlanesGroup.position.z = currentExplode * 0.78;
      glassPlanesGroup.position.x = currentExplode * 0.25;
      canopyGroup.position.y = currentExplode * 0.92;
      envelopeGroup.scale.setScalar(1 + currentExplode * 0.14);

      // Subtle living motion + desktop mouse / mobile gyro / scroll-linked rotation
      const inputX = pointer.x + gyro.x * 0.65;
      const inputY = pointer.y + gyro.y * 0.5;
      const idleRot = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.28) * 0.1;
      const targetRotY = -0.32 + idleRot + inputX * 0.22 + scrollProgress * 0.65;
      const targetRotX = inputY * 0.06 + scrollProgress * 0.1;
      rootGroup.rotation.y = THREE.MathUtils.damp(rootGroup.rotation.y, targetRotY, 3.8, dt);
      rootGroup.rotation.x = THREE.MathUtils.damp(rootGroup.rotation.x, targetRotX, 3.8, dt);

      // Subtle floating hover of dust motes
      motes.rotation.y = elapsed * 0.03;

      // Gentle camera parallax
      const desktopNow = (container?.clientWidth || window.innerWidth) >= 1024;
      _targetCam.set(
        (desktopNow ? 5.6 : 6.4) + inputX * 0.85,
        3.6 - inputY * 0.55 + scrollProgress * 0.8,
        (desktopNow ? 7.6 : 9.4) + scrollProgress * 0.6
      );
      camera.position.lerp(_targetCam, 1 - Math.exp(-3.5 * dt));
      _targetLook.set(desktopNow ? 0.55 : 0, 1.05, 0);
      camera.lookAt(_targetLook);

      renderer.render(scene, camera);
      scheduleNext();
    }

    // First frame
    renderFrame();

    return () => {
      isVisible = false;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('deviceorientation', onDeviceOrientation);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      marbleTex.dispose();
      walnutTex.dispose();
      floorplanTex.dispose();
      glowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [sectionRef]);

  if (webglDisabled) {
    return (
      <div
        className="absolute inset-0 overflow-hidden bg-[#0e0d0c]"
        aria-hidden="true"
      >
        <div className="architectural-grid absolute inset-0 opacity-70" />
        <div className="absolute right-[8%] top-[18%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(200,169,119,0.22),rgba(46,125,130,0.08)_50%,transparent_75%)]" />
        <div className="absolute right-[10%] top-[24%] hidden h-64 w-80 border border-[#c8a977]/25 bg-[#171513]/70 p-6 lg:block">
          <div className="h-full w-full border border-[#c8a977]/15 bg-gradient-to-br from-[#ede6da]/10 via-transparent to-[#2e7d82]/15" />
          <div className="absolute -bottom-6 -left-6 h-28 w-44 border border-[#c8a977]/30 bg-[#1c1916]/85" />
          <div className="absolute -right-5 -top-5 h-20 w-20 border border-[#2e7d82]/40 bg-[#2e7d82]/10" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 h-full w-full"
      aria-label="Interactive 3D architectural model inspired by Badrinath realtors and interior"
    />
  );
}
