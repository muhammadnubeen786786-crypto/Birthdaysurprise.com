import * as THREE from 'three';
import { glowTexture, prefersReducedMotion, starField } from './atmosphere';

export interface EchoSpec {
  id: string;
  color: string;
  x: number;
  y: number;
  z: number;
}

interface Shard {
  spec: EchoSpec;
  group: THREE.Group;
  core: THREE.Mesh;
  material: THREE.MeshStandardMaterial;
  edges: THREE.LineSegments;
  glow: THREE.Sprite;
  glowMaterial: THREE.SpriteMaterial;
  hit: THREE.Mesh;
  base: THREE.Vector3;
  phase: number;
  found: boolean;
  hover: number;
  ring?: THREE.Mesh;
}

interface Options {
  canvas: HTMLCanvasElement;
  echoes: EchoSpec[];
  found: Set<string>;
  onPick: (id: string) => void;
  onHoverChange?: (id: string | null) => void;
}

/**
 * WORLD 03 — the discovery field.
 * Five shards drifting in real 3D; each is pickable by raycast.
 */
export class MatrixField {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private shards: Shard[] = [];
  private stars: THREE.Points;
  private core: THREE.LineSegments;
  private clock = new THREE.Clock();
  private frame = 0;
  private running = true;
  private reduced = prefersReducedMotion();
  private disposed = false;

  private dragging = false;
  private moved = 0;
  private lastX = 0;
  private lastY = 0;
  private yaw = 0;
  private yawTarget = 0;
  private pitch = 0;
  private pitchTarget = 0;
  private pointer = new THREE.Vector2(-2, -2);
  private raycaster = new THREE.Raycaster();
  private hovered: string | null = null;

  constructor(private canvas: HTMLCanvasElement, private opts: Options) {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    const portrait = w / h < 0.9;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, portrait ? 1.75 : 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;

    this.camera = new THREE.PerspectiveCamera(52, w / h, 0.1, 200);
    this.camera.position.set(0, 0, portrait ? 13.5 : 11.5);

    this.scene.add(new THREE.AmbientLight(0x3a4a78, 2.2));
    const p1 = new THREE.PointLight(0x8067e8, 80, 30, 2);
    p1.position.set(4, 5, 6);
    const p2 = new THREE.PointLight(0x40d9d0, 60, 30, 2);
    p2.position.set(-5, -3, 4);
    this.scene.add(p1, p2);

    this.stars = starField(portrait ? 420 : 800, 22, 40);
    (this.stars.material as THREE.PointsMaterial).size = 0.34;
    this.scene.add(this.stars);

    this.core = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(3.4, 1)),
      new THREE.LineBasicMaterial({
        color: 0x3a4a7a,
        transparent: true,
        opacity: 0.22,
      }),
    );
    this.scene.add(this.core);

    this.buildShards(portrait);
    this.bind();
    this.resize();

    this.loop();
  }

  private buildShards(portrait: boolean) {
    const spread = portrait ? 3.3 : 4.1;
    const glow = glowTexture();

    for (const spec of this.opts.echoes) {
      const group = new THREE.Group();
      const color = new THREE.Color(spec.color);
      const found = this.opts.found.has(spec.id);

      const material = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: found ? 1.4 : 0.55,
        metalness: 0.7,
        roughness: 0.28,
        flatShading: true,
      });
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), material);
      group.add(core);

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.36, 0)),
        new THREE.LineBasicMaterial({
          color: found ? 0xffe3a8 : color,
          transparent: true,
          opacity: 0.55,
        }),
      );
      group.add(edges);

      const glowMaterial = new THREE.SpriteMaterial({
        map: glow,
        color: found ? 0xffe3a8 : color,
        transparent: true,
        opacity: found ? 0.55 : 0.32,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(glowMaterial);
      sprite.scale.setScalar(1.9);
      group.add(sprite);

      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 12, 12),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
      );
      hit.userData.echoId = spec.id;
      group.add(hit);

      let ring: THREE.Mesh | undefined;
      if (found) {
        ring = new THREE.Mesh(
          new THREE.RingGeometry(0.52, 0.55, 48),
          new THREE.MeshBasicMaterial({
            color: 0xffe3a8,
            transparent: true,
            opacity: 0.5,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        );
        group.add(ring);
      }

      const base = new THREE.Vector3(spec.x * spread, spec.y * spread, spec.z * spread);
      group.position.copy(base);
      this.scene.add(group);

      this.shards.push({
        spec,
        group,
        core,
        material,
        edges,
        glow: sprite,
        glowMaterial,
        hit,
        base,
        phase: Math.random() * Math.PI * 2,
        found,
        hover: 0,
        ring,
      });
    }
  }

  private bind() {
    this.canvas.addEventListener('pointerdown', this.onDown);
    this.canvas.addEventListener('pointermove', this.onMove);
    this.canvas.addEventListener('pointerup', this.onUp);
    this.canvas.addEventListener('pointercancel', this.onUp);
    this.canvas.addEventListener('pointerleave', this.onLeave);
    window.addEventListener('resize', this.onResize);
    document.addEventListener('visibilitychange', this.onVisibility);
  }

  private onVisibility = () => {
    this.running = !document.hidden;
    if (this.running && !this.reduced) {
      this.clock.start();
      this.loop();
    }
  };

  private readPointer(e: PointerEvent) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private onDown = (e: PointerEvent) => {
    this.dragging = true;
    this.moved = 0;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.readPointer(e);
    try {
      this.canvas.setPointerCapture?.(e.pointerId);
    } catch {
      /* capture is optional */
    }
  };

  private onMove = (e: PointerEvent) => {
    this.readPointer(e);

    if (this.dragging) {
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.moved += Math.abs(dx) + Math.abs(dy);
      if (this.moved > 6) {
        this.yawTarget += dx * 0.006;
        this.pitchTarget = THREE.MathUtils.clamp(this.pitchTarget + dy * 0.004, -0.4, 0.4);
      }
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      return;
    }
    if (e.pointerType === 'mouse') this.updateHover();
  };

  private onUp = (e: PointerEvent) => {
    this.dragging = false;
    this.readPointer(e);
    try {
      this.canvas.releasePointerCapture?.(e.pointerId);
    } catch {
      /* nothing was captured */
    }
    if (this.moved > 6) return;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.shards.map((s) => s.hit), false);
    const id = hits[0]?.object.userData.echoId as string | undefined;
    if (id) this.opts.onPick(id);
  };

  private onLeave = () => {
    this.dragging = false;
    this.hovered = null;
    this.canvas.style.cursor = '';
  };

  private updateHover() {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.shards.map((s) => s.hit), false);
    const id = (hits[0]?.object.userData.echoId as string | undefined) ?? null;
    if (id !== this.hovered) {
      this.hovered = id;
      this.canvas.style.cursor = id ? 'pointer' : '';
      this.opts.onHoverChange?.(id);
    }
  }

  markFound(id: string) {
    const shard = this.shards.find((s) => s.spec.id === id);
    if (!shard || shard.found) return;
    shard.found = true;
    shard.material.emissiveIntensity = 1.5;
    shard.glowMaterial.color.set(0xffe3a8);
    shard.glowMaterial.opacity = 0.6;
    (shard.edges.material as THREE.LineBasicMaterial).color.set(0xffe3a8);
    if (!shard.ring) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.52, 0.55, 48),
        new THREE.MeshBasicMaterial({
          color: 0xffe3a8,
          transparent: true,
          opacity: 0.6,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      shard.group.add(ring);
      shard.ring = ring;
    }
  }

  private onResize = () => this.resize();

  private resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.reduced) this.renderer.render(this.scene, this.camera);
  }

  private loop = () => {
    if (this.disposed || !this.running) return;
    cancelAnimationFrame(this.frame);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;

    this.yaw += (this.yawTarget - this.yaw) * 0.06;
    this.pitch += (this.pitchTarget - this.pitch) * 0.06;
    if (!this.dragging && !this.reduced) this.yawTarget += dt * 0.035;

    this.stars.rotation.y = this.yaw * 0.25 + t * 0.01;
    this.core.rotation.y = t * 0.06;
    this.core.rotation.x = Math.sin(t * 0.1) * 0.2;

    for (const s of this.shards) {
      const hover = this.hovered === s.spec.id ? 1 : 0;
      s.hover += (hover - s.hover) * 0.12;
      const drift = s.found ? 0.4 : 1;
      s.group.position.set(
        s.base.x + Math.sin(t * 0.32 + s.phase) * 0.22 * drift,
        s.base.y + Math.cos(t * 0.27 + s.phase) * 0.26 * drift,
        s.base.z + Math.sin(t * 0.21 + s.phase * 2) * 0.18 * drift,
      );
      s.group.rotation.y += dt * (s.found ? 0.12 : 0.35);
      s.group.rotation.x += dt * 0.08;
      const scale = 1 + s.hover * 0.18 + (s.found ? 0.12 : 0);
      s.group.scale.setScalar(scale);
      s.material.emissiveIntensity =
        (s.found ? 1.25 : 0.5) + s.hover * 0.9 + Math.sin(t * 1.6 + s.phase) * 0.08;
      s.glowMaterial.opacity = (s.found ? 0.5 : 0.26) + s.hover * 0.3;
      if (s.ring) s.ring.rotation.z = t * 0.3;
    }

    // orbit camera around the field
    const radius = this.camera.position.z;
    this.camera.position.x = Math.sin(this.yaw) * 1.4;
    this.camera.position.y = Math.sin(this.pitch) * 2.2;
    this.camera.position.z = radius;
    this.camera.lookAt(0, 0, 0);

    this.renderer.render(this.scene, this.camera);
    this.frame = requestAnimationFrame(this.loop);
  };

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.canvas.removeEventListener('pointerdown', this.onDown);
    this.canvas.removeEventListener('pointermove', this.onMove);
    this.canvas.removeEventListener('pointerup', this.onUp);
    this.canvas.removeEventListener('pointercancel', this.onUp);
    this.canvas.removeEventListener('pointerleave', this.onLeave);
    window.removeEventListener('resize', this.onResize);
    document.removeEventListener('visibilitychange', this.onVisibility);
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
