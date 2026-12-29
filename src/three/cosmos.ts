import * as THREE from 'three';
import { glowTexture, nebulaTexture, prefersReducedMotion, starField } from './atmosphere';

/**
 * The ambient cosmos behind the opening screen and every world.
 * One lightweight scene: drifting stars, two nebula planes, slow parallax.
 */
export class Cosmos {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private starsFar: THREE.Points;
  private starsNear: THREE.Points;
  private nebulae: THREE.Mesh[] = [];
  private frame = 0;
  private running = true;
  private reduced = prefersReducedMotion();
  private clock = new THREE.Clock();
  private pointer = { x: 0, y: 0 };
  private target = { x: 0, y: 0 };
  private onResize = () => this.resize();
  private onVisibility = () => {
    this.running = !document.hidden;
    if (this.running) {
      this.clock.start();
      this.loop();
    }
  };
  private onPointer = (e: PointerEvent) => {
    this.target.x = (e.clientX / window.innerWidth - 0.5) * 2;
    this.target.y = (e.clientY / window.innerHeight - 0.5) * 2;
  };

  constructor(private canvas: HTMLCanvasElement, private intensity = 1) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.setClearColor(0x000000, 0);

    this.camera = new THREE.PerspectiveCamera(62, 1, 0.1, 400);
    this.camera.position.set(0, 0, 26);

    const small = window.innerWidth < 700;
    this.starsFar = starField(small ? 900 : 2000, 60, 90);
    this.starsNear = starField(small ? 130 : 280, 12, 20);
    this.starsNear.scale.setScalar(0.8);
    this.scene.add(this.starsFar, this.starsNear);

    const texA = nebulaTexture('#8067E8', '#2457A7');
    const texB = nebulaTexture('#40D9D0', '#101B35');
    const glow = glowTexture();

    const makePlane = (tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: number) => {
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: o * this.intensity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      mesh.position.set(x, y, z);
      this.scene.add(mesh);
      this.nebulae.push(mesh);
      return mesh;
    };

    makePlane(texA, 90, 60, -8, 4, -40, 0.55);
    makePlane(texB, 70, 50, 14, -10, -55, 0.4);
    makePlane(glow, 40, 40, 0, 0, -30, 0.16);

    this.resize();
    window.addEventListener('resize', this.onResize);
    document.addEventListener('visibilitychange', this.onVisibility);
    if (!this.reduced) window.addEventListener('pointermove', this.onPointer, { passive: true });

    if (this.reduced) {
      this.renderer.render(this.scene, this.camera);
    } else {
      this.loop();
    }
  }

  private resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.reduced) this.renderer.render(this.scene, this.camera);
  }

  private loop = () => {
    if (!this.running) return;
    cancelAnimationFrame(this.frame);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;

    this.starsFar.rotation.y += dt * 0.008;
    this.starsFar.rotation.x = Math.sin(t * 0.04) * 0.05;
    this.starsNear.rotation.y -= dt * 0.018;

    this.pointer.x += (this.target.x - this.pointer.x) * 0.03;
    this.pointer.y += (this.target.y - this.pointer.y) * 0.03;
    this.camera.position.x = this.pointer.x * 1.6;
    this.camera.position.y = -this.pointer.y * 1.1;
    this.camera.lookAt(0, 0, 0);

    this.nebulae.forEach((mesh, i) => {
      mesh.position.x += Math.sin(t * 0.05 + i) * 0.0015;
      mesh.position.y += Math.cos(t * 0.04 + i) * 0.0012;
      mesh.rotation.z = Math.sin(t * 0.02 + i) * 0.04;
    });

    this.renderer.render(this.scene, this.camera);
    this.frame = requestAnimationFrame(this.loop);
  };

  setIntensity(value: number) {
    this.intensity = value;
    this.nebulae.forEach((mesh, i) => {
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (i === 2 ? 0.16 : i === 0 ? 0.55 : 0.4) * value;
    });
  }

  dispose() {
    cancelAnimationFrame(this.frame);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('pointermove', this.onPointer);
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
