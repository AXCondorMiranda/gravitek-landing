// Escena 3D interactiva: plataforma tijera y manlift modelados con primitivas de Three.js.
// Se carga bajo demanda (import dinámico) cuando la sección entra en pantalla.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export type Modelo = "tijera" | "manlift";

export interface Lift3D {
  setModelo(m: Modelo): void;
  setElevacion(t: number): void;
  setAuto(on: boolean): void;
  onChange(cb: (t: number) => void): void;
}

const COLORES = {
  rojo: 0xb1211f,
  rojoVivo: 0xe2382f,
  grafito: 0x2a2d32,
  acero: 0x6b676d,
  amarillo: 0xf2b705,
  llanta: 0x101010,
  suelo: 0x131417,
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const suave = (t: number) => t * t * (3 - 2 * t);

export function iniciar(contenedor: HTMLElement): Lift3D | null {
  // ---------- Renderizador ----------
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  contenedor.appendChild(renderer.domElement);

  const escena = new THREE.Scene();
  escena.fog = new THREE.Fog(0x0c0d0f, 18, 42);

  const camara = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camara.position.set(10, 6.5, 12);

  const controles = new OrbitControls(camara, renderer.domElement);
  controles.enableDamping = true;
  controles.dampingFactor = 0.06;
  controles.enablePan = false;
  controles.enableZoom = false;
  controles.minPolarAngle = 0.35;
  controles.maxPolarAngle = 1.45;
  controles.autoRotate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  controles.autoRotateSpeed = 0.7;
  controles.target.set(0, 2.6, 0);

  // ---------- Luces ----------
  escena.add(new THREE.HemisphereLight(0xffffff, 0x1a1a1a, 1.1));
  const sol = new THREE.DirectionalLight(0xffffff, 2.4);
  sol.position.set(7, 14, 9);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 12, bottom: -6, near: 1, far: 40 });
  sol.shadow.bias = -0.0005;
  escena.add(sol);
  const contraluz = new THREE.PointLight(COLORES.rojoVivo, 60, 26, 1.6);
  contraluz.position.set(-7, 5, -6);
  escena.add(contraluz);

  // ---------- Suelo ----------
  const suelo = new THREE.Mesh(
    new THREE.CircleGeometry(16, 72),
    new THREE.MeshStandardMaterial({ color: COLORES.suelo, roughness: 0.95 }),
  );
  suelo.rotation.x = -Math.PI / 2;
  suelo.receiveShadow = true;
  escena.add(suelo);
  const grilla = new THREE.GridHelper(32, 32, 0x3a3d43, 0x202227);
  (grilla.material as THREE.Material).transparent = true;
  (grilla.material as THREE.Material).opacity = 0.55;
  grilla.position.y = 0.005;
  escena.add(grilla);
  // anillo de seguridad amarillo
  const anillo = new THREE.Mesh(
    new THREE.RingGeometry(3.6, 3.75, 96),
    new THREE.MeshBasicMaterial({ color: COLORES.amarillo, transparent: true, opacity: 0.5 }),
  );
  anillo.rotation.x = -Math.PI / 2;
  anillo.position.y = 0.01;
  escena.add(anillo);

  // ---------- Materiales y ayudantes ----------
  const mat = (color: number, roughness = 0.5, metalness = 0.25) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const M = {
    rojo: mat(COLORES.rojo, 0.42, 0.3),
    rojoVivo: mat(COLORES.rojoVivo, 0.4, 0.3),
    grafito: mat(COLORES.grafito, 0.55, 0.5),
    acero: mat(COLORES.acero, 0.35, 0.75),
    amarillo: mat(COLORES.amarillo, 0.38, 0.2),
    llanta: mat(COLORES.llanta, 0.92, 0),
    blanco: mat(0xeeeeee, 0.4, 0.1),
  };
  const caja = (w: number, h: number, d: number, m: THREE.Material, r = 0.04) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2)), m);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };
  const cilindro = (r: number, h: number, m: THREE.Material, seg = 24) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m);
    mesh.castShadow = true;
    return mesh;
  };
  const rueda = (r: number, ancho: number) => {
    const g = new THREE.Group();
    const llanta = cilindro(r, ancho, M.llanta, 32);
    llanta.rotation.x = Math.PI / 2;
    const aro = cilindro(r * 0.55, ancho + 0.02, M.acero, 20);
    aro.rotation.x = Math.PI / 2;
    g.add(llanta, aro);
    return g;
  };
  const operario = () => {
    const g = new THREE.Group();
    const cuerpo = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.62, 6, 12), M.amarillo);
    cuerpo.position.y = 0.55;
    cuerpo.castShadow = true;
    const casco = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.blanco);
    casco.position.y = 1.08;
    const cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), mat(0x8a6a52, 0.7, 0));
    cabeza.position.y = 1.02;
    g.add(cuerpo, cabeza, casco);
    return g;
  };
  const baranda = (largo: number, ancho: number, alto: number, m: THREE.Material) => {
    const g = new THREE.Group();
    const postes: [number, number][] = [];
    for (const sx of [-1, 0, 1]) for (const sz of [-1, 1]) postes.push([(sx * largo) / 2, (sz * ancho) / 2]);
    postes.forEach(([x, z]) => {
      const p = cilindro(0.03, alto, m, 8);
      p.position.set(x, alto / 2, z);
      g.add(p);
    });
    for (const y of [alto, alto * 0.5]) {
      for (const sz of [-1, 1]) {
        const r = caja(largo, 0.05, 0.05, m, 0.02);
        r.position.set(0, y, (sz * ancho) / 2);
        g.add(r);
      }
      for (const sx of [-1, 1]) {
        const r = caja(0.05, 0.05, ancho, m, 0.02);
        r.position.set((sx * largo) / 2, y, 0);
        g.add(r);
      }
    }
    return g;
  };
  const rotulo = (texto: string, w: number, h: number) => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 96;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 64px 'Barlow Condensed', 'Arial Narrow', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.letterSpacing = "8px";
    ctx.fillText(texto, 256, 52);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  };

  // ---------- PLATAFORMA TIJERA ----------
  const tijera = new THREE.Group();
  const T = { etapas: 4, L: 2.5, base: 0.74, minA: 0.075, maxA: 0.6 };
  {
    const chasis = caja(3.0, 0.44, 1.3, M.rojo, 0.08);
    chasis.position.y = 0.48;
    tijera.add(chasis);
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) {
        const r = rueda(0.29, 0.24);
        r.position.set(sx * 1.08, 0.29, sz * 0.62);
        tijera.add(r);
      }
    for (const sz of [-1, 1]) {
      const t = rotulo("GRAVITEK", 1.6, 0.3);
      t.position.set(0.2, 0.5, sz * 0.652);
      if (sz < 0) t.rotation.y = Math.PI;
      tijera.add(t);
      // franjas reflectivas
      const f = caja(0.5, 0.06, 0.02, M.amarillo, 0.01);
      f.position.set(-1.1, 0.5, sz * 0.655);
      tijera.add(f);
    }
    const caja1 = caja(0.6, 0.3, 1.0, M.grafito, 0.05);
    caja1.position.set(-1.05, 0.85, 0);
    tijera.add(caja1);
  }
  // brazos de tijera: por etapa, dos barras cruzadas a cada lado
  const barras: { mesh: THREE.Mesh; etapa: number; signo: number }[] = [];
  const pernos: { mesh: THREE.Mesh; etapa: number }[] = [];
  for (let i = 0; i < T.etapas; i++) {
    for (const z of [-0.5, 0.5]) {
      for (const signo of [1, -1]) {
        const b = caja(T.L, 0.12, 0.07, i % 2 ? M.grafito : M.acero, 0.03);
        b.position.z = z + (signo > 0 ? 0 : z > 0 ? -0.08 : 0.08);
        tijera.add(b);
        barras.push({ mesh: b, etapa: i, signo });
      }
    }
    const perno = cilindro(0.06, 1.2, M.rojoVivo, 12);
    perno.rotation.x = Math.PI / 2;
    tijera.add(perno);
    pernos.push({ mesh: perno, etapa: i });
  }
  const plataforma = new THREE.Group();
  {
    const piso = caja(3.2, 0.14, 1.4, M.rojo, 0.04);
    piso.position.y = 0.07;
    const zocalo = caja(3.2, 0.12, 1.42, M.rojoVivo, 0.02);
    zocalo.position.y = 0.2;
    const b = baranda(3.1, 1.3, 1.0, M.rojoVivo);
    b.position.y = 0.14;
    const op = operario();
    op.position.set(0.5, 0.14, 0);
    plataforma.add(piso, zocalo, b, op);
  }
  tijera.add(plataforma);

  const actualizarTijera = (t: number) => {
    const a = lerp(T.minA, T.maxA, t);
    const h = T.L * Math.sin(a);
    barras.forEach(({ mesh, etapa, signo }) => {
      mesh.position.x = 0;
      mesh.position.y = T.base + h * (etapa + 0.5);
      mesh.rotation.z = signo * a;
    });
    pernos.forEach(({ mesh, etapa }) => (mesh.position.y = T.base + h * (etapa + 0.5)));
    plataforma.position.y = T.base + h * T.etapas;
    return plataforma.position.y;
  };

  // ---------- MANLIFT ----------
  const manlift = new THREE.Group();
  const torreta = new THREE.Group();
  const brazo1 = new THREE.Group();
  const brazo2 = new THREE.Group();
  const telescopio = new THREE.Group();
  const canastilla = new THREE.Group();
  {
    const chasis = caja(2.7, 0.5, 1.7, M.grafito, 0.08);
    chasis.position.y = 0.62;
    manlift.add(chasis);
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) {
        const r = rueda(0.43, 0.36);
        r.position.set(sx * 0.98, 0.43, sz * 0.9);
        manlift.add(r);
      }
    torreta.position.y = 0.88;
    manlift.add(torreta);
    const anilloGiro = cilindro(0.62, 0.12, M.acero, 32);
    anilloGiro.position.y = 0.04;
    const cuerpo = caja(1.7, 0.75, 1.35, M.amarillo, 0.1);
    cuerpo.position.set(-0.2, 0.48, 0);
    const contrapeso = caja(0.55, 0.85, 1.4, M.grafito, 0.08);
    contrapeso.position.set(-1.15, 0.5, 0);
    for (const sz of [-1, 1]) {
      const t = rotulo("GRAVITEK", 1.2, 0.24);
      t.position.set(-0.25, 0.55, sz * 0.677);
      if (sz < 0) t.rotation.y = Math.PI;
      (t.material as THREE.MeshBasicMaterial).color.set(0x1a1a1a);
      torreta.add(t);
    }
    torreta.add(anilloGiro, cuerpo, contrapeso);

    brazo1.position.set(0.45, 0.85, 0);
    torreta.add(brazo1);
    const b1 = caja(2.6, 0.34, 0.34, M.amarillo, 0.06);
    b1.position.x = 1.3;
    const piston = cilindro(0.07, 1.3, M.acero, 12);
    piston.rotation.z = Math.PI / 2;
    piston.position.set(0.8, -0.28, 0);
    const pivote = cilindro(0.16, 0.5, M.rojoVivo, 16);
    pivote.rotation.x = Math.PI / 2;
    brazo1.add(b1, piston, pivote);

    brazo2.position.x = 2.6;
    brazo1.add(brazo2);
    const pivote2 = pivote.clone();
    const b2 = caja(3.2, 0.3, 0.3, M.amarillo, 0.05);
    b2.position.x = 1.6;
    brazo2.add(b2, pivote2);

    brazo2.add(telescopio);
    const t1 = caja(2.2, 0.21, 0.21, M.acero, 0.04);
    t1.position.x = -1.1;
    telescopio.add(t1);

    telescopio.add(canastilla);
    const piso = caja(0.95, 0.12, 1.6, M.rojo, 0.03);
    piso.position.set(0.55, -0.55, 0);
    const b = baranda(0.85, 1.5, 1.0, M.rojoVivo);
    b.position.set(0.55, -0.49, 0);
    const soporte = caja(0.12, 0.62, 0.12, M.acero, 0.03);
    soporte.position.set(0.08, -0.25, 0);
    const op = operario();
    op.position.set(0.55, -0.49, 0.2);
    canastilla.add(piso, b, soporte, op);
  }

  const actualizarManlift = (t: number, tiempo: number, auto: boolean) => {
    // Plegado: el brazo superior descansa hacia atrás sobre el inferior; al subir se despliega.
    const A1_MIN = 0.1;
    const a1 = lerp(A1_MIN, 1.02, suave(t));
    const plegado = Math.PI - 0.08 - A1_MIN;
    const a2 = lerp(plegado, -0.32, suave(Math.min(1, t / 0.75)));
    const ext = suave(Math.max(0, (t - 0.45) / 0.55));
    brazo1.rotation.z = a1;
    brazo2.rotation.z = a2;
    telescopio.position.x = 3.2 + ext * 2.0;
    canastilla.rotation.z = -(a1 + a2); // canastilla siempre nivelada
    torreta.rotation.y = auto ? Math.sin(tiempo * 0.35) * 0.45 * t : torreta.rotation.y * 0.95;
    canastilla.updateWorldMatrix(true, false);
    const p = new THREE.Vector3(0.55, -0.49, 0).applyMatrix4(canastilla.matrixWorld);
    return p.y;
  };

  escena.add(tijera, manlift);

  // ---------- Regla de altura ----------
  const regla = new THREE.Group();
  const linea = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1, 0.035), new THREE.MeshBasicMaterial({ color: COLORES.amarillo }));
  const marca = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 32), new THREE.MeshBasicMaterial({ color: COLORES.amarillo }));
  marca.rotation.x = Math.PI / 2;
  regla.add(linea, marca);
  escena.add(regla);

  // ---------- Estado ----------
  let modelo: Modelo = "tijera";
  let objetivo = 0.6; // elevación pedida (0..1)
  let actual = 0; // elevación mostrada, se acerca suavemente
  let auto = true;
  let mezcla = 0; // 0 = tijera, 1 = manlift (transición)
  let callback: ((t: number) => void) | null = null;
  const reloj = new THREE.Clock();

  controles.addEventListener("start", () => (controles.autoRotate = false));

  const ajustar = () => {
    const w = contenedor.clientWidth;
    const h = contenedor.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    // en pantallas angostas alejamos la cámara para que entre el equipo extendido
    camara.fov = w / h < 0.9 ? 42 : 35;
    camara.updateProjectionMatrix();
  };
  new ResizeObserver(ajustar).observe(contenedor);
  ajustar();

  let visible = false;
  let raf = 0;
  const cuadro = () => {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(reloj.getDelta(), 0.05);
    const tiempo = reloj.elapsedTime;

    if (auto) objetivo = suave((1 - Math.cos(tiempo * 0.5)) / 2);
    actual += (objetivo - actual) * Math.min(1, dt * 4);

    // transición entre modelos: escala y desplazamiento vertical
    mezcla += ((modelo === "manlift" ? 1 : 0) - mezcla) * Math.min(1, dt * 5);
    const sT = suave(1 - mezcla);
    const sM = suave(mezcla);
    tijera.visible = sT > 0.01;
    manlift.visible = sM > 0.01;
    tijera.scale.setScalar(0.6 + 0.4 * sT);
    manlift.scale.setScalar(0.6 + 0.4 * sM);
    tijera.position.y = (1 - sT) * -1.5;
    manlift.position.y = (1 - sM) * -1.5;

    const altoT = actualizarTijera(actual);
    const altoM = actualizarManlift(actual, tiempo, auto);
    const alto = modelo === "tijera" ? altoT : altoM;

    regla.position.set(modelo === "tijera" ? -2.3 : -2.6, 0, 1.2);
    linea.scale.y = Math.max(alto, 0.01);
    linea.position.y = alto / 2;
    marca.position.y = alto;
    anillo.material.opacity = 0.35 + Math.sin(tiempo * 2) * 0.15;

    const objetivoCam = modelo === "tijera" ? 1.4 + alto * 0.45 : 1.5 + alto * 0.55;
    controles.target.y += (objetivoCam - controles.target.y) * Math.min(1, dt * 3);
    controles.update();
    renderer.render(escena, camara);
    callback?.(actual);
    raf = requestAnimationFrame(cuadro);
  };
  const arrancar = () => {
    if (!raf && visible && !document.hidden) {
      reloj.getDelta();
      raf = requestAnimationFrame(cuadro);
    }
  };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    arrancar();
  }).observe(contenedor);
  document.addEventListener("visibilitychange", arrancar);

  return {
    setModelo(m) {
      modelo = m;
    },
    setElevacion(t) {
      auto = false;
      objetivo = Math.min(1, Math.max(0, t));
    },
    setAuto(on) {
      auto = on;
      if (on) controles.autoRotate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    },
    onChange(cb) {
      callback = cb;
    },
  };
}
