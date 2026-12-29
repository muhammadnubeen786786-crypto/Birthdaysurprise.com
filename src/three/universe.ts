import * as THREE from 'three';
import gsap from 'gsap';
import { glowTexture, nebulaTexture, prefersReducedMotion, starField } from './atmosphere';

export interface PortalSpec {
  id: string;
  index: number;
  name: string;
  orbit: string;
  color: string;
}

interface Portal {
  spec: PortalSpec;
  group: THREE.Group;
  ring: THREE.Mesh;
  ringMaterial: THREE.MeshStandardMaterial;
  glow: THREE.Sprite;
  glowMaterial: THREE.SpriteMaterial;
  apertureMaterial: THREE.ShaderMaterial;
  hit: THREE.Mesh;
  baseAngle: number;
  dim: number;
  hover: number;
}

interface Options {
  canvas: HTMLCanvasElement;
  portals: PortalSpec[];
  labels: Record<string, HTMLElement>;
  isUnlocked: (id: string) => boolean;
  onSelect: (id: string) => void;
  onLocked: (id: string) => void;
  onFocusChange: (id: string | null) => void;
}

const APERTURE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const APERTURE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uLocked;
  uniform float uHover;
  uniform float uDim;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 uv = vUv * 2.0 - 1.0;
    float d = length(uv);
    if (d > 1.0) discard;

    float edge = smoothstep(1.0, 0.74, d);
    float rim = smoothstep(0.42, 1.0, d);
    float ang = atan(uv.y, uv.x);
    float swirl = sin(ang * 3.0 + uTime * 0.30 + d * 6.5) * 0.5 + 0.5;
    float swirl2 = sin(ang * 5.0 - uTime * 0.18 + d * 11.0) * 0.5 + 0.5;
    float grain = hash(floor(uv * 180.0) + floor(uTime * 2.0)) * 0.05;

    vec3 col = uColor * (0.06 + rim * 0.62 + swirl * 0.20 + swirl2 * 0.10 + uHover * 0.22);
    float alpha = edge * (0.26 + rim * 0.52 + swirl * 0.10);
    alpha *= mix(0.30, 1.0, 1.0 - uLocked * 0.7);
    alpha *= uDim;
    col = mix(col, vec3(0.32, 0.38, 0.52) * 0.35, uLocked * 0.75);

    gl_FragColor = vec4(col + grain, alpha);
  }
`;

/**
 * The universe: six portals on a tilted ring in real 3D space.
 * The ring turns around its own axis, the camera dollies to a portal on focus,
 * and every portal is billboarded so its aperture reads as a circle.
 */
export class Universe {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private ringGroup = new THREE.Group();
  private portals: Portal[] = [];
  private labels: Record<string, HTMLElement>;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2(-2, -2);
  private clock = new THREE.Clock();
  private frame = 0;
  private running = true;
  private reduced = prefersReducedMotion();

  private dragging = false;
  private moved = 0;
  private lastX = 0;
  private lastY = 0;
  private focusedId: string | null = null;
  private hoveredId: string | null = null;
  private unlocked: (id: string) => boolean;
  private disposed = false;

  private ringRx: number;
  private ringRy: number;
  private ringDepth: number;
  private portalRadius: number;
  private camZ: number;
  private camY: number;
  private camYOffset = 0;
  private camYTarget = 0;
  private focusDist: number;
  private labelScale = 1;
  private portrait = false;

  private phase = 0;
  private look = new THREE.Vector3(0, 0, 0);
  private lookTarget = new THREE.Vector3(0, 0, 0);
  private restLookY = -0.4;
  private nudgeId: string | null = null;
  private nudgeStart = 0;

  private onResizeBound = () => this.resize();
  private observer?: ResizeObserver;

  constructor(private canvas: HTMLCanvasElement, private opts: Options) {
    this.labels = opts.labels;
    this.unlocked = opts.isUnlocked;

    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    const portrait = w / h < 0.85;
    this.portrait = portrait;

    if (portrait) {
      this.ringRx = 2.65;
      this.ringRy = 4.9;
      this.ringDepth = 1.1;
      this.portalRadius = 0.95;
      this.camZ = 18;
      this.camY = 0.2;
      this.focusDist = 7.6;
      this.labelScale = 0.94;
      this.restLookY = -0.85;
    } else {
      this.ringRx = 7.6;
      this.ringRy = 4.3;
      this.ringDepth = 1.5;
      this.portalRadius = 1.42;
      this.camZ = 19.5;
      this.camY = 0.6;
      this.focusDist = 6.4;
      this.labelScale = 1;
      this.restLookY = -0.4;
    }

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, portrait ? 1.75 : 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 400);
    this.camera.position.set(0, this.camY, this.camZ);
    this.look.set(0, this.restLookY, 0);
    this.lookTarget.copy(this.look);
    this.camera.lookAt(this.look);

    this.scene.fog = new THREE.FogExp2(0x070b16, 0.008);

    this.buildEnvironment(portrait);
    this.buildPortals();
    this.scene.add(this.ringGroup);
    this.layoutPortals();

    this.bindEvents();
    this.resize();
    this.refreshStates();
    this.loop();
  }

  private buildEnvironment(portrait: boolean) {
    this.scene.add(new THREE.AmbientLight(0x30436e, 1.7));

    const cyan = new THREE.PointLight(0x40d9d0, 110, 60, 2);
    cyan.position.set(9, 7, 12);
    const violet = new THREE.PointLight(0x8067e8, 95, 60, 2);
    violet.position.set(-10, -5, 10);
    const gold = new THREE.PointLight(0xf0c978, 60, 50, 2);
    gold.position.set(0, 9, 4);
    this.scene.add(cyan, violet, gold);

    const stars = starField(portrait ? 800 : 1800, 40, 90);
    (stars.material as THREE.PointsMaterial).size = 0.6;
    this.scene.add(stars);

    const dust = starField(portrait ? 150 : 320, 8, 20);
    const dustMaterial = dust.material as THREE.PointsMaterial;
    dustMaterial.size = 0.12;
    dustMaterial.opacity = 0.6;
    this.scene.add(dust);

    const nebulaA = new THREE.Mesh(
      new THREE.PlaneGeometry(90, 60),
      new THREE.MeshBasicMaterial({
        map: nebulaTexture('#8067E8', '#2457A7'),
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    nebulaA.position.set(-8, 5, -50);
    const nebulaB = new THREE.Mesh(
      new THREE.PlaneGeometry(70, 48),
      new THREE.MeshBasicMaterial({
        map: nebulaTexture('#40D9D0', '#101B35'),
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    nebulaB.position.set(14, -8, -60);
    this.scene.add(nebulaA, nebulaB);

    // faint orbital architecture behind the portals
    for (let i = 0; i < 3; i++) {
      const rx = this.ringRx * (1.18 + i * 0.16);
      const ry = this.ringRy * (1.18 + i * 0.16);
      const points: THREE.Vector3[] = [];
      for (let a = 0; a <= Math.PI * 2 + 0.01; a += Math.PI / 90) {
        points.push(new THREE.Vector3(Math.cos(a) * rx, Math.sin(a) * ry, Math.sin(a) * this.ringDepth));
      }
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(
        geometry,
        new THREE.LineBasicMaterial({
          color: i === 0 ? 0x6f86b8 : 0x445a8c,
          transparent: true,
          opacity: 0.22 - i * 0.05,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      this.scene.add(line);
    }
  }

  private buildPortals() {
    const glow = glowTexture();
    const count = this.opts.portals.length;

    this.opts.portals.forEach((spec, i) => {
      const group = new THREE.Group();
      const color = new THREE.Color(spec.color);

      const ringMaterial = new THREE.MeshStandardMaterial({
        color,
        metalness: 0.9,
        roughness: 0.3,
        emissive: color,
        emissiveIntensity: 0.35,
      });
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(this.portalRadius, this.portalRadius * 0.018, 8, 128),
        ringMaterial,
      );
      group.add(ring);

      const outer = new THREE.Mesh(
        new THREE.TorusGeometry(this.portalRadius * 1.1, this.portalRadius * 0.0035, 6, 128),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.45,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      group.add(outer);

      const apertureMaterial = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: Math.random() * 10 },
          uColor: { value: color.clone() },
          uLocked: { value: 0 },
          uHover: { value: 0 },
          uDim: { value: 1 },
        },
        vertexShader: APERTURE_VERT,
        fragmentShader: APERTURE_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
      const aperture = new THREE.Mesh(
        new THREE.CircleGeometry(this.portalRadius * 0.985, 72),
        apertureMaterial,
      );
      group.add(aperture);

      const glowMaterial = new THREE.SpriteMaterial({
        map: glow,
        color,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(glowMaterial);
      sprite.scale.setScalar(this.portalRadius * 4.6);
      group.add(sprite);

      const hit = new THREE.Mesh(
        new THREE.CircleGeometry(this.portalRadius * 1.24, 24),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
      );
      hit.userData.portalId = spec.id;
      group.add(hit);

      this.ringGroup.add(group);

      this.portals.push({
        spec,
        group,
        ring,
        ringMaterial,
        glow: sprite,
        glowMaterial,
        apertureMaterial,
        hit,
        baseAngle: (i / count) * Math.PI * 2,
        dim: 1,
        hover: 0,
      });
    });
  }

  /** Places every portal on the tilted ring for the current phase. */
  private layoutPortals() {
    for (const p of this.portals) {
      const a = p.baseAngle + this.phase;
      p.group.position.set(
        Math.cos(a) * this.ringRx,
        Math.sin(a) * this.ringRy,
        Math.sin(a) * this.ringDepth,
      );
      p.group.lookAt(this.camera.position);
    }
  }

  private bindEvents() {
    const el = this.canvas;
    el.addEventListener('pointerdown', this.onPointerDown);
    el.addEventListener('pointermove', this.onPointerMove);
    el.addEventListener('pointerup', this.onPointerUp);
    el.addEventListener('pointercancel', this.onPointerUp);
    el.addEventListener('pointerleave', this.onPointerLeave);
    el.addEventListener('wheel', this.onWheel, { passive: true });
    document.addEventListener('visibilitychange', this.onVisibility);
    window.addEventListener('resize', this.onResizeBound);

    if ('ResizeObserver' in window) {
      this.observer = new ResizeObserver(() => this.resize());
      this.observer.observe(el);
    }
  }

  private onVisibility = () => {
    this.running = !document.hidden;
    if (this.running) {
      this.clock.start();
      this.loop();
    }
  };

  /** A tap can arrive without any pointermove, so the position is read from the event. */
  private readPointer(e: PointerEvent) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private onPointerDown = (e: PointerEvent) => {
    this.dragging = true;
    this.moved = 0;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.readPointer(e);
    try {
      this.canvas.setPointerCapture?.(e.pointerId);
    } catch {
      /* capture is a nicety; the drag still works without it */
    }
  };

  private onPointerMove = (e: PointerEvent) => {
    this.readPointer(e);

    if (this.dragging) {
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.moved += Math.abs(dx) + Math.abs(dy);
      if (this.moved > 6) {
        if (this.focusedId) this.clearFocus();
        this.phase -= dx * 0.0055;
        this.camYTarget = THREE.MathUtils.clamp(this.camYTarget + dy * 0.012, -2.2, 3.4);
      }
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      return;
    }

    if (e.pointerType === 'mouse') this.updateHover();
  };

  private onPointerUp = (e: PointerEvent) => {
    const wasDragging = this.dragging;
    this.dragging = false;
    this.readPointer(e);
    try {
      this.canvas.releasePointerCapture?.(e.pointerId);
    } catch {
      /* nothing was captured */
    }
    if (!wasDragging || this.moved > 6) return;
    this.pick();
  };

  private onPointerLeave = () => {
    this.dragging = false;
    this.hoveredId = null;
    this.canvas.style.cursor = '';
  };

  private onWheel = (e: WheelEvent) => {
    if (this.focusedId) return;
    this.phase += e.deltaY * 0.0006;
  };

  private updateHover() {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.portals.map((p) => p.hit), false);
    const id = (hits[0]?.object.userData.portalId as string | undefined) ?? null;
    if (id !== this.hoveredId) {
      this.hoveredId = id;
      this.canvas.style.cursor = id ? 'pointer' : '';
    }
  }

  private pick() {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.portals.map((p) => p.hit), false);
    const id = hits[0]?.object.userData.portalId as string | undefined;
    if (!id) {
      if (this.focusedId) this.clearFocus();
      return;
    }
    if (!this.unlocked(id)) {
      this.opts.onLocked(id);
      this.nudge(id);
      return;
    }
    this.focus(id);
    this.opts.onSelect(id);
  }

  /** A short refusal wobble for a locked portal. */
  private nudge(id: string) {
    this.nudgeId = id;
    this.nudgeStart = performance.now();
  }

  focus(id: string) {
    const portal = this.portals.find((p) => p.spec.id === id);
    if (!portal) return;
    this.focusedId = id;

    const pos = new THREE.Vector3();
    portal.group.getWorldPosition(pos);

    gsap.to(this.camera.position, {
      x: pos.x,
      y: pos.y + (this.portrait ? 0.2 : 0.4),
      z: pos.z + this.focusDist,
      duration: 1.4,
      ease: 'power3.inOut',
    });
    this.lookTarget.set(pos.x, pos.y - (this.portrait ? 0.7 : 0.15), pos.z);
    this.camYTarget = 0;
    this.opts.onFocusChange(id);
    this.refreshStates();
  }

  clearFocus() {
    if (!this.focusedId) return;
    this.focusedId = null;
    gsap.to(this.camera.position, {
      x: 0,
      y: this.camY,
      z: this.camZ,
      duration: 1.4,
      ease: 'power3.inOut',
    });
    this.lookTarget.set(0, this.restLookY, 0);
    this.camYTarget = 0;
    this.opts.onFocusChange(null);
    this.refreshStates();
  }

  rotateStep(direction: 1 | -1) {
    if (this.focusedId) this.clearFocus();
    gsap.to(this, {
      phase: this.phase + direction * (Math.PI / 3),
      duration: 0.9,
      ease: 'power2.inOut',
    });
  }

  /** The portal currently nearest the camera, used for keyboard entry. */
  frontPortalId(): string {
    let best = this.portals[0];
    let bestZ = -Infinity;
    const v = new THREE.Vector3();
    for (const p of this.portals) {
      p.group.getWorldPosition(v);
      if (v.z > bestZ) {
        bestZ = v.z;
        best = p;
      }
    }
    return best.spec.id;
  }

  refreshStates() {
    for (const p of this.portals) {
      const locked = !this.unlocked(p.spec.id);
      const focused = this.focusedId === p.spec.id;
      p.apertureMaterial.uniforms.uLocked.value = locked ? 1 : 0;
      p.ringMaterial.emissiveIntensity = locked ? 0.04 : focused ? 0.95 : 0.32;
      p.ringMaterial.color.set(locked ? '#3d4a63' : p.spec.color);
      p.ringMaterial.metalness = locked ? 0.35 : 0.9;
      p.glowMaterial.opacity = locked ? 0.06 : focused ? 0.8 : 0.34;
      p.glowMaterial.color.set(locked ? '#55617a' : p.spec.color);
      const label = this.labels[p.spec.id];
      if (label) {
        label.classList.toggle('is-locked', locked);
        label.classList.toggle('is-focused', focused);
      }
    }
  }

  setUnlocked(fn: (id: string) => boolean) {
    this.unlocked = fn;
    this.refreshStates();
  }

  private resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.updateLabels();
  }

  private updateLabels() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    const v = new THREE.Vector3();

    for (const p of this.portals) {
      const label = this.labels[p.spec.id];
      if (!label) continue;
      p.group.getWorldPosition(v);
      const dist = v.distanceTo(this.camera.position);
      v.y -= this.portalRadius * 1.36;
      v.project(this.camera);

      const visible = v.z < 1;
      const x = (v.x * 0.5 + 0.5) * w;
      const y = (-v.y * 0.5 + 0.5) * h;
      const scale =
        THREE.MathUtils.clamp((this.portrait ? 8 : 15) / Math.max(dist, 1), 0.55, 1.2) *
        this.labelScale;
      const opacity = THREE.MathUtils.clamp(1.35 - dist / 30, 0.28, 1);

      label.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, 0) scale(${scale.toFixed(3)})`;
      label.style.opacity = visible ? String(opacity) : '0';
      label.style.visibility = visible ? 'visible' : 'hidden';
      label.style.zIndex = String(Math.round(1000 - dist * 10));
    }
  }

  private loop = () => {
    if (this.disposed || !this.running) return;
    cancelAnimationFrame(this.frame);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;

    if (!this.focusedId && !this.dragging && !this.reduced) {
      this.phase += dt * 0.06;
    }
    this.layoutPortals();

    this.camYOffset += (this.camYTarget - this.camYOffset) * 0.06;
    if (!this.focusedId) {
      this.camera.position.y = this.camY + this.camYOffset;
    }

    const nudgeElapsed = this.nudgeId ? performance.now() - this.nudgeStart : 0;
    if (this.nudgeId && nudgeElapsed > 800) this.nudgeId = null;

    for (const p of this.portals) {
      const isHover = this.hoveredId === p.spec.id;
      const targetDim = this.focusedId && this.focusedId !== p.spec.id ? 0.22 : 1;
      p.dim += (targetDim - p.dim) * 0.08;
      p.hover += ((isHover ? 1 : 0) - p.hover) * 0.12;

      p.apertureMaterial.uniforms.uTime.value = t + p.spec.index;
      p.apertureMaterial.uniforms.uDim.value = p.dim;
      p.apertureMaterial.uniforms.uHover.value = p.hover;

      const bob = Math.sin(t * 0.6 + p.spec.index) * this.portalRadius * 0.03;
      p.group.position.y += bob;
      const shake =
        this.nudgeId === p.spec.id
          ? Math.sin(nudgeElapsed * 0.03) * (1 - nudgeElapsed / 800) * 0.2
          : 0;
      p.group.position.x += shake;
      p.group.lookAt(this.camera.position);

      const scale = 1 + p.hover * 0.05 + (p.dim < 0.5 ? -0.08 : 0);
      p.group.scale.setScalar(scale);
      p.glow.scale.setScalar(
        this.portalRadius * (4.6 + Math.sin(t * 0.8 + p.spec.index) * 0.2 + p.hover * 0.6),
      );
    }

    this.look.lerp(this.lookTarget, 0.06);
    this.camera.lookAt(this.look);
    this.renderer.render(this.scene, this.camera);
    this.updateLabels();
    this.frame = requestAnimationFrame(this.loop);
  };

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    gsap.killTweensOf(this.camera.position);
    gsap.killTweensOf(this);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerup', this.onPointerUp);
    this.canvas.removeEventListener('pointercancel', this.onPointerUp);
    this.canvas.removeEventListener('pointerleave', this.onPointerLeave);
    this.canvas.removeEventListener('wheel', this.onWheel);
    document.removeEventListener('visibilitychange', this.onVisibility);
    window.removeEventListener('resize', this.onResizeBound);
    this.observer?.disconnect();

    this.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else if (mat) mat.dispose();
    });
    this.renderer.dispose();
  }
}
