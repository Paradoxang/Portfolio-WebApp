// DoxDesigns 2.0 · «Atlas del horizonte» · the two WebGL scenes: the armillary sphere of plate I and the orbit of
// plate IV. Carried over from the approved mockup (direcciones/f-atlas/atlas.js); plain JavaScript on purpose, so it
// can still be read side by side with it. Own code: nothing taken from the study clones.
//
// This module is the only one that imports Three.js, and motor.js loads it with import() only when the 3D version
// runs: phones, reduced motion and browsers without WebGL 2 never download it.
//
// What changed for the real page:
//  · Three.js comes from the site's own bundle, not from a CDN.
//  · Nova's seven turns arrive untouched and the ink is drawn in the shader, on screen pixels, with the
//    screen anchored to the figure: the same dots the still picture under the canvas has, so the handover is clean.
//  · the lit pieces use the same 3.5 px screen as his renders (src/atlas/tinta.ts).
//  · everything it creates is released by `soltar()`.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const INK = { lila: 0xB9A2FF, fundido: 0xFF6A1A, hueso: 0xF4EBDD, uv: 0x6A3DF0, vacio: 0x120A1F, hondo: 0x0A0514, ambar: 0xFFC46B };
const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const TRAMA = 'float trama(float celda){ vec2 p = mat2(.7071,.7071,-.7071,.7071) * (gl_FragCoord.xy / celda); return length(fract(p) - .5); }';

/* ---------- the four pieces of the collection, as real geometry ----------
   `tintas()` gives the lit materials. The light is real (a room to reflect, a violet key, an orange kick), but what
   reaches the screen is print: the lit colour is read as a tone and set in the five inks of the page, with a 45 degree
   screen deciding between neighbours, and what the orange light warms goes to the orange plate. Same recipe as
   src/atlas/tinta.ts uses for his renders, and the same step between dots: 3.5 px (uCelda is 6 px, so .5833 of it).
   `gemela()` gives one flat dotted ink: the same piece built with it is its printed twin. */
const CINCO_TINTAS = `
          { const vec3 FRIO[5] = vec3[5](vec3(.071, .039, .122), vec3(.227, .118, .62), vec3(.416, .239, .941), vec3(.725, .635, 1.), vec3(.957, .922, .867));
            const vec3 FUEGO[3] = vec3[3](vec3(.769, .227, .024), vec3(1., .416, .102), vec3(1., .769, .42));
            vec3 c0 = gl_FragColor.rgb;
            float l = dot(c0, vec3(.2126, .7152, .0722));
            vec2 q = mat2(.7071, .7071, -.7071, .7071) * gl_FragCoord.xy * (6.2832 / (uCelda * .5833));
            float th = .5 + .25 * (cos(q.x) + cos(q.y));
            float t = pow(clamp((l - .02) / .8, 0., 1.), .85) * 3.6;
            int i = int(min(floor(t), 3.));
            vec3 frio = mix(FRIO[i], FRIO[i + 1], smoothstep(-.08, .08, t - float(i) - th));
            float u = clamp((l - .3) / .62, 0., 1.) * 2.;
            int j = int(min(floor(u), 1.));
            vec3 fuego = mix(FUEGO[j], FUEGO[j + 1], smoothstep(-.08, .08, u - float(j) - th));
            float calor = smoothstep(.16, .3, c0.r - c0.b) * smoothstep(.5, .66, c0.r);
            gl_FragColor.rgb = mix(frio, fuego, step(.5, calor)); }`;

/* Nova in ink, the same sums as the `nova` recipe of src/atlas/tinta.ts: a cold ramp with a 30 degree screen for the
   suit, a warm one at 75 degrees for the fire, mixed softly by how warm the pixel was. The cold curve is opened up so
   the black suit still shows its folds on the night plate: change it here and there together.
   `p` is in CSS pixels from the top left corner of the figure, the same origin tinta.ts uses for the still picture. */
const TINTA_NOVA = `
  const vec3 N_FRIO[5] = vec3[5](vec3(.043, .02, .078), vec3(.165, .078, .4), vec3(.416, .239, .941), vec3(.725, .635, 1.), vec3(.957, .922, .867));
  const vec3 N_FUEGO[5] = vec3[5](vec3(.239, .055, 0.), vec3(.769, .227, .024), vec3(1., .416, .102), vec3(1., .769, .42), vec3(1., .953, .863));
  float umbral(vec2 p, float grados, float paso){ float a = radians(grados); vec2 q = vec2(p.x * cos(a) + p.y * sin(a), -p.x * sin(a) + p.y * cos(a)) * (6.2832 / paso); return .5 + .25 * (cos(q.x) + cos(q.y)); }
  vec3 rampa5(vec3 cols[5], float l, float th, float filo){ float t = clamp(l, 0., 1.) * 4.; float i = min(floor(t), 3.); int k = int(i); return mix(cols[k], cols[k + 1], smoothstep(-filo, filo, t - i - th)); }
  vec3 imprime(vec3 c, vec2 p, float paso, float filo){
    float l = dot(c, vec3(.2126, .7152, .0722));
    float cal = step(c.b * .9, c.g) * clamp((c.r - c.b - .157) / .275, 0., 1.) * clamp((c.r - .471) / .235, 0., 1.);
    vec3 frio = rampa5(N_FRIO, pow(clamp(l / .85, 0., 1.), .66), umbral(p, 30., paso), filo);
    vec3 fuego = rampa5(N_FUEGO, pow(l, 1.1), umbral(p, 75., paso), filo);
    return mix(frio, fuego, cal); }`;

/* Nova's head, alive. `lee` says where to read a turn so that three things happen at once, with nothing downloaded:
    · the flames run up around the ball (the waves of the kit, _fuente/scripts/anima.py);
    · between two turns the ball and the eyes slide from one to the other, so the head turns instead of dissolving;
    · the eyes give a little towards the cursor (`uMira`).
   Everything is measured from the centre of the ball, in heights of the picture, y down. */
const CABEZA = `
  uniform sampler2D mapA, mapB; uniform float uMix, uGira, uBola, uBolaD, uT; uniform vec2 uOjoD, uMira;
  const float R_BOLA = .1823, Y_BOLA = .5553, PROP = .7475, TAU = 6.2832;
  vec2 desde(vec2 uv){ return vec2((uv.x - uBola) * PROP, 1. - uv.y - Y_BOLA); }
  vec2 lee(vec2 uv, float k){
    vec2 q = desde(uv); float d = length(q), s = (d - R_BOLA) / R_BOLA, a = atan(q.x, -q.y);
    float w = smoothstep(0., .55, s) * (1. - smoothstep(.42, .86, q.y / R_BOLA)); s = clamp(s, 0., 2.);
    float lat = sin(TAU * (1.15 * s - uT) + a * 3.) * .075 + sin(TAU * (2.1 * s - 1.5 * uT) - a * 5.1 + 1.3) * .034 + sin(TAU * .5 * (s - uT) + a * 5.) * .03;
    float est = ((sin(4.71 * uT + a * 4.) * .6 + sin(7.85 * uT - a * 7. + .8) * .4) * .13) * s;
    float dt = lat * R_BOLA * w, dr = est * R_BOLA * w, sn = sin(a), cs = cos(a);
    float cab = 1. - smoothstep(1.02, 1.55, q.y / R_BOLA);
    q -= vec2(dt * cs + dr * sn, dt * sn - dr * cs) + vec2(uBolaD * k * cab, 0.) + (uOjoD * k + uMira) * max(0., 1. - d * d / (R_BOLA * R_BOLA)) * 1.25;
    return vec2(q.x / PROP + uBola, 1. - q.y - Y_BOLA); }
  // both turns at once: the colour is weighed by what each one covers, and .a is how much of the ink is down (1 where the two agree)
  vec4 nova(vec2 uv){ vec4 a = texture2D(mapA, lee(uv, uGira)), b = texture2D(mapB, lee(uv, uGira - 1.));
    float ca = step(.4, a.a) * (1. - uMix), cb = step(.4, b.a) * uMix; return vec4((a.rgb * ca + b.rgb * cb) / max(ca + cb, .001), ca + cb); }`;

class Circunferencia extends THREE.Curve {
  constructor(R) { super(); this.R = R; }
  getPoint(t, o = new THREE.Vector3()) { const a = t * Math.PI * 2; return o.set(Math.cos(a) * this.R, Math.sin(a) * this.R, 0); }
}

/**
 * Builds the two scenes. `m` is what motor.js lends: its helpers, the measured layout and a way to listen that is
 * undone when the page lets go.
 */
export function crearEscenas(m) {
  const { $, $$, clamp, lerp, suave, prog, aLaVista, irA, est, html, oir } = m;
  const renderers = [], texturas = [], escenarios = [];
  const nuevaEscena = () => { const s = new THREE.Scene(); escenarios.push(s); return s; };
  const cargador = new THREE.TextureLoader();
  const plana = (c, extra = {}) => { const mat = new THREE.MeshBasicMaterial({ color: c, ...extra }); mat.toneMapped = false; return mat; };
  function circulo(R, c, op = 1) {
    const pts = [];
    for (let i = 0; i <= 220; i++) { const a = (i / 220) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R, 0)); }
    return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: c, transparent: op < 1, opacity: op }));
  }
  function lienzo(canvas) {
    const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setPixelRatio(clamp(devicePixelRatio || 1, 1, 1.75));
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;   // only the lit pieces use it; the flat inks opt out
    renderers.push(r);
    return r;
  }
  // studio light for the metal: a neutral room to reflect, a violet key and an orange kick, like his renders
  function iluminar(renderer, scene) {
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
    texturas.push(scene.environment);
    const clave = new THREE.DirectionalLight(0xCDBBFF, 2.2); clave.position.set(-3, 5, 6);
    const brasa = new THREE.DirectionalLight(0xFF7A2A, 2.6); brasa.position.set(4, -3, 2);
    scene.add(clave, brasa);
  }
  function arrastre(canvas, alMover, dentro = () => true, alSoltar = () => {}) {
    let puesto = false, px = 0, py = 0, recorrido = 0;
    oir(canvas, 'pointerdown', (e) => { if (!dentro(e)) return; puesto = true; recorrido = 0; px = e.clientX; py = e.clientY; canvas.setPointerCapture(e.pointerId); canvas.classList.add('agarra'); });
    oir(canvas, 'pointermove', (e) => { if (!puesto) return; const dx = e.clientX - px, dy = e.clientY - py; recorrido += Math.abs(dx) + Math.abs(dy); alMover(dx, dy); px = e.clientX; py = e.clientY; });
    const soltar = (e) => { if (!puesto) return; puesto = false; canvas.classList.remove('agarra'); alSoltar(e, recorrido); };
    oir(canvas, 'pointerup', soltar); oir(canvas, 'pointercancel', soltar);
    return () => puesto;
  }

  function tintas(uCelda) {
    const tramar = (mat) => {
      mat.onBeforeCompile = (sh) => {
        sh.uniforms.uCelda = uCelda;
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCelda;')
          .replace('#include <dithering_fragment>', `#include <dithering_fragment>${CINCO_TINTAS}`);
      };
      return mat;
    };
    return {
      metal: tramar(new THREE.MeshStandardMaterial({ color: 0x9A86F2, metalness: 0.9, roughness: 0.24 })),
      oscuro: tramar(new THREE.MeshStandardMaterial({ color: 0x4B36B8, metalness: 0.85, roughness: 0.34 })),
      brasa: tramar(new THREE.MeshStandardMaterial({ color: 0xFF8A2A, emissive: 0xFF5A0A, emissiveIntensity: 1.5, roughness: 0.3, metalness: 0.1 })),
      vidrio: tramar(new THREE.MeshStandardMaterial({ color: 0x3A2596, metalness: 0.75, roughness: 0.12, transparent: true, opacity: 0.86 })),
      linea: new THREE.LineBasicMaterial({ color: INK.lila }),
    };
  }
  function gemela(uCelda, color) {
    const mat = new THREE.ShaderMaterial({
      uniforms: { uCelda, uColor: { value: color } }, vertexShader: 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform vec3 uColor; uniform float uCelda; ${TRAMA} void main(){ if (trama(uCelda) > .37) discard; gl_FragColor = vec4(uColor, 1.); }`,
    });
    return { metal: mat, oscuro: mat, brasa: mat, vidrio: mat, linea: null };
  }
  const GEO = {};   // geometry is shared between a piece and its twin, and between the two scenes
  function geo(k, f) { return GEO[k] || (GEO[k] = f()); }
  const malla = (g, mat, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, mat); o.position.set(x, y, z); return o; };
  const FABRICA = {
    // Coordenada: the capsule, with its lit porthole
    modulo(mt) {
      const g = new THREE.Group();
      const cuerpo = malla(geo('cap', () => new THREE.CapsuleGeometry(0.5, 0.95, 12, 40)), mt.metal); cuerpo.rotation.z = Math.PI / 2; g.add(cuerpo);
      for (const x of [-0.44, 0, 0.44]) { const b = malla(geo('banda', () => new THREE.TorusGeometry(0.506, 0.03, 8, 56)), mt.oscuro, x); b.rotation.y = Math.PI / 2; g.add(b); }
      g.add(malla(geo('marco', () => new THREE.TorusGeometry(0.21, 0.05, 10, 36)), mt.oscuro, 0.14, 0.04, 0.47), malla(geo('ojo', () => new THREE.SphereGeometry(0.18, 28, 18)), mt.brasa, 0.14, 0.04, 0.4));
      const tapa = malla(geo('tapa', () => new THREE.CylinderGeometry(0.28, 0.36, 0.1, 36)), mt.oscuro, -0.97); tapa.rotation.z = Math.PI / 2; g.add(tapa);
      for (const y of [0.17, -0.17]) { const a = malla(geo('antena', () => new THREE.CylinderGeometry(0.013, 0.013, 0.5, 6)), mt.oscuro, 1.13, y); a.rotation.z = Math.PI / 2; g.add(a); }
      g.rotation.set(0.3, -0.5, 0.32);
      return { g, anima() {} };
    },
    // Lectura: the armillary, three rings turning inside each other around an ember
    astrolabio(mt) {
      const g = new THREE.Group();
      const a1 = malla(geo('aro1', () => new THREE.TorusGeometry(0.95, 0.07, 14, 110)), mt.metal);
      const a2 = malla(geo('aro2', () => new THREE.TorusGeometry(0.78, 0.06, 14, 100)), mt.metal);
      const a3 = malla(geo('aro3', () => new THREE.TorusGeometry(0.61, 0.055, 14, 90)), mt.oscuro);
      const eje = malla(geo('eje', () => new THREE.CylinderGeometry(0.014, 0.014, 1.9, 6)), mt.oscuro);
      g.add(a1, a2, a3, eje, malla(geo('nucleo', () => new THREE.SphereGeometry(0.2, 32, 20)), mt.brasa));
      return { g, anima(t) { a2.rotation.set(1.1 + t * 0.5, 0.3, 0); a3.rotation.set(0.4, 1.2 - t * 0.7, 0.5); } };
    },
    // Recado: five glass plates, one of them lit
    cristal(mt) {
      const g = new THREE.Group(), placas = [];
      const placa = geo('placa', () => {
        const s = new THREE.Shape(), a = 0.66, r = 0.2;
        s.moveTo(-a + r, -a); s.lineTo(a - r, -a); s.quadraticCurveTo(a, -a, a, -a + r); s.lineTo(a, a - r); s.quadraticCurveTo(a, a, a - r, a);
        s.lineTo(-a + r, a); s.quadraticCurveTo(-a, a, -a, a - r); s.lineTo(-a, -a + r); s.quadraticCurveTo(-a, -a, -a + r, -a);
        const e = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.022, bevelThickness: 0.022, bevelSegments: 2, curveSegments: 10 });
        e.center(); e.rotateX(Math.PI / 2); return e;
      });
      for (let k = 0; k < 5; k++) {
        const p = malla(placa, k === 1 ? mt.brasa : mt.vidrio);
        if (mt.linea) p.add(new THREE.LineSegments(geo('placa-filo', () => new THREE.EdgesGeometry(placa, 35)), mt.linea));
        placas.push(p); g.add(p);
      }
      g.rotation.set(0.42, Math.PI / 4, 0);
      return { g, anima(t) { placas.forEach((p, k) => { p.position.y = (2 - k) * (0.29 + 0.035 * Math.sin(t * 1.1)); }); } };
    },
    // Bóveda: the vault door, with its toothed rim and a wheel that turns
    boveda(mt) {
      const g = new THREE.Group(), rueda = new THREE.Group();
      const disco = malla(geo('disco', () => new THREE.CylinderGeometry(1, 1, 0.24, 80)), mt.metal); disco.rotation.x = Math.PI / 2; g.add(disco);
      const diente = geo('diente', () => new THREE.BoxGeometry(0.075, 0.11, 0.24));
      const dientes = new THREE.InstancedMesh(diente, mt.oscuro, 46), M = new THREE.Matrix4();
      for (let i = 0; i < 46; i++) { const a = (i / 46) * Math.PI * 2; M.makeRotationZ(a - Math.PI / 2).setPosition(Math.cos(a) * 1.03, Math.sin(a) * 1.03, 0); dientes.setMatrixAt(i, M); }
      g.add(dientes);
      const cara = malla(geo('cara', () => new THREE.CylinderGeometry(0.84, 0.84, 0.05, 72)), mt.oscuro, 0, 0, 0.125); cara.rotation.x = Math.PI / 2; g.add(cara);
      g.add(malla(geo('cerco1', () => new THREE.TorusGeometry(0.84, 0.045, 10, 90)), mt.metal, 0, 0, 0.14), malla(geo('cerco2', () => new THREE.TorusGeometry(0.52, 0.05, 10, 72)), mt.metal, 0, 0, 0.17));
      const radio = geo('radio', () => new THREE.BoxGeometry(0.04, 0.3, 0.05));
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r = malla(radio, mt.metal, Math.cos(a) * 0.68, Math.sin(a) * 0.68, 0.16); r.rotation.z = a - Math.PI / 2; rueda.add(r); }
      const cubo = malla(geo('cubo', () => new THREE.CylinderGeometry(0.3, 0.33, 0.12, 40)), mt.metal, 0, 0, 0.2); cubo.rotation.x = Math.PI / 2;
      g.add(rueda, cubo, malla(geo('ojo', () => new THREE.SphereGeometry(0.18, 28, 18)), mt.brasa, 0, 0, 0.22));
      g.rotation.set(-0.12, -0.45, 0);
      return { g, anima(t) { rueda.rotation.z = t * 0.35; } };
    },
  };
  // a piece and its base pose live in two nested groups: the outer one is turned by time and by the visitor
  function pieza(nombre, mt) { const p = FABRICA[nombre](mt), eje = new THREE.Group(); eje.add(p.g); return { eje, anima: p.anima }; }

  /* ---------- I · the armillary sphere: Nova turns to follow you inside it ---------- */
  function crearEsfera() {
    const escena = $('#l1 .escena'), canvas = $('#c-esfera'), pista = $('#l1 .pista-3d'), cartel = $('#l1 .cartel');
    const renderer = lienzo(canvas), scene = nuevaEscena(), cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    cam.position.set(0, 0, 10);
    iluminar(renderer, scene);
    const raiz = new THREE.Group(); scene.add(raiz);
    const pr = renderer.getPixelRatio();
    const uCelda = { value: 6 * pr };

    // everything that is ruled draws itself in during the first second
    const trazos = [];
    const trazo = (o, n, grano = 1) => { trazos.push({ g: o.geometry, n, grano }); o.geometry.setDrawRange(0, 0); return o; };
    // the plate: two fine circles and a ring of ticks, flat, turning like a dial
    const lamina = new THREE.Group(); lamina.position.z = -0.7;
    const v = [];
    for (let i = 0; i < 180; i++) { const a = (i / 180) * Math.PI * 2, r0 = i % 5 ? 3.27 : 3.23; v.push(Math.cos(a) * r0, Math.sin(a) * r0, 0, Math.cos(a) * 3.34, Math.sin(a) * 3.34, 0); }
    const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    lamina.add(trazo(circulo(3.38, INK.lila), 221), trazo(circulo(3.2, INK.lila), 221), trazo(new THREE.LineSegments(tg, new THREE.LineBasicMaterial({ color: INK.lila })), 360, 2));
    raiz.add(lamina);

    // the rings: the two orbits of the logo, in molten orange, and two hairlines
    const aros = new THREE.Group(); raiz.add(aros);
    const aro = (R, tubo, c, rz, rx, ry = 0) => {
      const fuera = new THREE.Group(); fuera.rotation.z = rz;
      const dentro = new THREE.Group(); dentro.rotation.set(rx, ry, 0);
      // a tube along a circle, not a torus: its faces run in order round the ring, so it can be drawn from one end to the other
      const tubular = trazo(new THREE.Mesh(new THREE.TubeGeometry(new Circunferencia(R), 200, tubo, 8, true), plana(c)), 200 * 8 * 6, 8 * 6);
      tubular.renderOrder = 2; dentro.add(tubular);
      fuera.add(dentro); aros.add(fuera); return dentro;
    };
    const aroA = aro(3.02, 0.017, INK.fundido, 0.61, 1.2), aroB = aro(3.02, 0.017, INK.fundido, -0.61, 1.2);
    aro(2.84, 0.008, INK.lila, 0, Math.PI / 2); aro(2.84, 0.008, INK.lila, 0, 0, Math.PI / 2);

    // two of the pieces ride the orange rings, small, each turning on itself: real geometry, not pictures
    const mat = tintas(uCelda);
    const pasajeros = [
      { aro: aroA, n: 'modulo', k: 0.4, fase: 0.4, vel: 0.22, R: 3.02 },
      { aro: aroB, n: 'cristal', k: 0.38, fase: 2.6, vel: -0.18, R: 3.02 },
    ].map((p) => { Object.assign(p, pieza(p.n, mat)); p.eje.scale.setScalar(0.001); p.eje.traverse((o) => { o.renderOrder = 2; }); p.aro.add(p.eje); return p; });

    // Nova, seven turns of the head; two neighbours are joined into one while it goes from one to the other (see CABEZA), and the result is printed
    const ANG = ['l90', 'l60', 'l30', '00', 'r30', 'r60', 'r90'];
    const BOLA = [0.4415, 0.4715, 0.5, 0.5, 0.5065, 0.5285, 0.5537];   // centre of the ball in each turn, across the picture (its height is the same in all)
    const OJO = [[0.293, 0.561], [0.404, 0.562], [0.467, 0.573], [0.618, 0.553], [0.697, 0.56], [0.745, 0.566], [0.745, 0.559]];   // the eye the camera goes for
    // how far the eyes travel from each turn to the next: both eyes, or the one the two turns share at the ends
    const PASO_OJO = [[0.111, 0.001], [0.055, 0.0055], [0.1165, -0.012], [0.1055, -0.005], [0.0715, 0.0075], [0.14, -0.009]];
    // the front view comes first (the still picture under the canvas already shows it); the other six turns are fetched once Nova is on screen
    const cargar = (a, hecho) => { const t = cargador.load(`/atlas/nova-giro-${a}.webp`, (x) => { if (!m.vivo()) return; renderer.initTexture(x); hecho(t); }); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; texturas.push(t); return t; };
    // where the eyes are along the seven turns, measured from the ball: with it they can go on looking between two turns
    const MIRADA = PASO_OJO.reduce((v, [x, y], i) => [...v, [v[i][0] + x - BOLA[i + 1] + BOLA[i], v[i][1] + y]], [[0, 0]]);
    const mirada = (f, e) => { const i = clamp(Math.floor(f), 0, 5); return lerp(MIRADA[i][e], MIRADA[i + 1][e], f - i); };
    let frente = false, vivo = false;
    const t00 = cargar('00', () => { frente = true; }), giros = ANG.map(() => t00);
    // AH, the centre (0.42 of the half width), the height of the ball and BAJA are mirrored by .cartel in atlas.css: change them together
    const AH = 8.9, AW = (AH * 820) / 1097, PROP = 0.7475, Y_BOLA = 0.5553, BAJA = 0.35;   // BAJA: the ball sits a little under the centre, so ball and flames are centred
    const novaMat = new THREE.ShaderMaterial({
      uniforms: { mapA: { value: t00 }, mapB: { value: t00 }, uMix: { value: 0 }, uGira: { value: 0 }, uBola: { value: 0.5 }, uBolaD: { value: 0 }, uOjoD: { value: new THREE.Vector2() },
        uMira: { value: new THREE.Vector2() }, uT: { value: 0 }, uCelda, uOrigen: { value: new THREE.Vector2() }, uPr: { value: pr }, uPaso: { value: 5 } }, vertexShader: VERT,
      // the bust dissolves into dots at the bottom instead of ending in a cut
      fragmentShader: `uniform float uCelda, uPr, uPaso; uniform vec2 uOrigen; varying vec2 vUv; ${TRAMA} ${TINTA_NOVA} ${CABEZA}
        void main(){ vec4 c = nova(vUv); if (c.a < .02) discard;
          vec2 p = vec2(gl_FragCoord.x - uOrigen.x, uOrigen.y - gl_FragCoord.y) / uPr;
          if (c.a < .98 && umbral(p, 45., uPaso) > c.a) discard;   // what only one of the two turns has comes and goes as dots
          float f = smoothstep(0., .1, vUv.y); if (trama(uCelda) > f * .76) discard;
          gl_FragColor = vec4(imprime(c.rgb, p, uPaso, 1.1 / (uPaso * uPr)), 1.0); }`,
    });
    const nova = new THREE.Mesh(new THREE.PlaneGeometry(AW, AH), novaMat);
    nova.position.y = (Y_BOLA - 0.5) * AH - BAJA; nova.visible = false;
    raiz.add(nova);
    // the rings never cross the head: a copy of the ball and its flames, drawn only into the depth buffer and nearer than
    // any ring, hides whatever passes in front of them. The rings still pass in front of the suit, so Nova stays inside the sphere.
    const casco = new THREE.Mesh(nova.geometry, new THREE.ShaderMaterial({
      uniforms: novaMat.uniforms, vertexShader: VERT, colorWrite: false,
      fragmentShader: `varying vec2 vUv; ${CABEZA}
        void main(){ vec2 q = desde(vUv); if ((length(q) > .192 && q.y > .1) || nova(vUv).a < .5) discard; gl_FragColor = vec4(0.); }`,
    }));
    casco.matrixAutoUpdate = false; casco.renderOrder = 1; casco.visible = false; scene.add(casco);
    const mEsc = new THREE.Matrix4(), mTras = new THREE.Matrix4(), CERCA = 0.62;

    let escala = 1, cxPx = 0, cyPx = 0, rPx = 0, wPx = 1, hPx = 1, ballPx = 0;
    function ajustar() {
      const r = escena.getBoundingClientRect(); if (!r.width) return;
      renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix();
      const mAlto = Math.tan(THREE.MathUtils.degToRad(16)) * 10, mAncho = mAlto * cam.aspect;
      escala = Math.min((0.7 * mAlto) / 3.38, (0.43 * mAncho) / 3.38);   // the ring stays clear of the headline at every size
      raiz.scale.setScalar(escala); raiz.position.set(mAncho * 0.42, -0.1, 0);
      cxPx = r.width * (0.5 + 0.21); cyPx = r.height * (0.5 + 0.1 / (2 * mAlto)); rPx = (3.38 * escala * r.height) / (2 * mAlto);
      wPx = r.width * pr; hPx = r.height * pr;
      // the same step between dots the still picture got from tinta.ts: 5 px, or 3.5 when the figure is small
      const alto = cartel ? cartel.clientHeight : 0;
      novaMat.uniforms.uPaso.value = alto && alto < 600 ? 3.5 : 5;
      ballPx = (BAJA * escala * r.height) / (2 * mAlto);
    }
    const enEsfera = (e) => Math.hypot(e.clientX - cxPx, e.clientY - cyPx) < rPx * 1.04;

    let objetivo = 0, giro = 0, vuelta = 3, meta = 3, alza = 0, altura = 0, ultimoPuntero = -1e9, yaw = 0, pitch = 0, vyaw = 0, vpitch = 0;
    let avisada = false;
    oir(escena, 'pointermove', (e) => {
      objetivo = clamp((e.clientX - cxPx) / (innerWidth * 0.42), -1, 1); alza = clamp((e.clientY - cyPx - ballPx) / (innerHeight * 0.5), -1, 1); ultimoPuntero = performance.now();
      canvas.style.cursor = enEsfera(e) ? '' : 'default';
      if (!avisada) { avisada = true; m.luego(() => pista.classList.add('usada'), 7000); }   // the hint has been read: it leaves the plate
    });
    const agarrado = arrastre(canvas, (dx, dy) => { vyaw = dx * 0.006; vpitch = dy * 0.004; pista.classList.add('usada'); }, enEsfera);
    const p3 = new THREE.Vector3(), s3 = new THREE.Vector3(), esq = new THREE.Vector3();

    let nace = 0, t0 = -1;
    function paso(dt, forzar) {
      if (!aLaVista('l1') && !forzar) { m.iris(false); return; }
      const p = prog('l1'), t = est.t;
      // the first second: the rings are ruled from one end to the other and the two pieces arrive last
      if (nace < 1) {
        if (t0 < 0) t0 = t;
        nace = p > 0.02 ? 1 : clamp((t - t0 - 0.25) / 1.15);
        const e = 1 - Math.pow(1 - nace, 3);
        trazos.forEach((d) => d.g.setDrawRange(0, nace >= 1 ? Infinity : Math.floor((e * d.n) / d.grano) * d.grano));
        pasajeros.forEach((q) => q.eje.scale.setScalar(Math.max(0.001, q.k * suave(0.55, 1, nace))));
      }
      // the still picture hands over to the WebGL figure once the front view is in and the entrance is done
      if (frente && !casco.visible) casco.visible = true;   // on from the first stroke: the poster under the canvas has the same outline
      if (!vivo && frente && (t - t0 > 1.3 || p > 0.02)) {
        vivo = nova.visible = true; html.classList.add('viva');
        ANG.forEach((a, i) => { if (i !== 3) cargar(a, (tx) => { giros[i] = tx; }); });
      }
      // look at the cursor; with no cursor, Nova looks around. As the dive begins the face comes to the front, to be entered by the eye
      if (performance.now() - ultimoPuntero > 3500) { objetivo = Math.sin(t * 0.45) * 0.55; alza = Math.sin(t * 0.31 + 1) * 0.5; }
      const defrente = 1 - suave(0.05, 0.26, p), sigue = 1 - Math.pow(0.004, dt), u = novaMat.uniforms;
      giro = vivo ? lerp(giro, objetivo * defrente, sigue) : 0; altura = vivo ? lerp(altura, alza * defrente, sigue) : 0;
      // the head is always one of the seven turns, clean; it changes to the next in a blink and stops short of the profile, so both eyes are always in sight; and in between the eyes do the looking
      const f = clamp((giro * 0.5 + 0.5) * 6, 1.25, 4.75); if (Math.abs(f - meta) > 0.58) meta = Math.round(f);
      vuelta += clamp(meta - vuelta, -dt / 0.16, dt / 0.16);
      const i0 = clamp(Math.floor(vuelta), 0, 5), mz = clamp(vuelta - i0), my = mirada(f, 1) - mirada(vuelta, 1) + altura * 0.034;
      // in a fast sweep the eyes wait for the head: any further and they would fold the ball over itself
      const tope = 0.085 - (MIRADA[i0 + 1][0] - MIRADA[i0][0]) * Math.min(mz, 1 - mz), mx = clamp(mirada(f, 0) - mirada(vuelta, 0), -tope, tope);
      u.mapA.value = giros[i0]; u.mapB.value = giros[i0 + 1]; u.uMix.value = suave(0.05, 0.95, mz); u.uGira.value = mz;
      u.uBola.value = lerp(BOLA[i0], BOLA[i0 + 1], mz); u.uBolaD.value = (BOLA[i0 + 1] - BOLA[i0]) * PROP;
      u.uOjoD.value.set((MIRADA[i0 + 1][0] - MIRADA[i0][0]) * PROP, MIRADA[i0 + 1][1] - MIRADA[i0][1]);
      u.uMira.value.set(mx * PROP, my);
      u.uT.value = t;   // the fire of the head
      // rings: time, drag with inertia, and the scroll
      yaw += vyaw; pitch = clamp(pitch + vpitch, -0.9, 0.9);
      const roce = agarrado() ? 0.7 : 0.955; vyaw *= roce; vpitch *= roce;
      aros.rotation.y = t * 0.11 + yaw + p * 2.2;
      aros.rotation.x = pitch + Math.sin(t * 0.21) * 0.07 + p * 0.5;
      lamina.rotation.z = -t * 0.02 - p * 0.9;
      raiz.rotation.y = giro * 0.05;
      pasajeros.forEach((q, i) => {
        const a = q.fase + t * q.vel + p * 3; q.eje.position.set(Math.cos(a) * q.R, Math.sin(a) * q.R, 0);
        q.eje.rotation.set(t * 0.31 + i, t * 0.47 + i * 2, 0); q.anima(t);
      });
      // the dive: the camera goes for one of Nova's eyes, and the eye opens onto the next plate
      nova.updateWorldMatrix(true, false);
      p3.set((lerp(OJO[i0][0], OJO[i0 + 1][0], mz) + mx - 0.5) * AW, (0.5 - lerp(OJO[i0][1], OJO[i0 + 1][1], mz) - my) * AH, 0.02); nova.localToWorld(p3);
      const ez = suave(0.3, 1, p);
      cam.position.set(p3.x * ez * 0.85, p3.y * ez * 0.85, 10 - ez * 3.4);
      cam.updateMatrixWorld();
      // the screen of the ink hangs from the top left corner of the figure, as it does on the still picture
      esq.set(-AW / 2, AH / 2, 0); nova.localToWorld(esq); esq.project(cam);
      novaMat.uniforms.uOrigen.value.set((esq.x * 0.5 + 0.5) * wPx, (esq.y * 0.5 + 0.5) * hPx);
      // the mask of the head is the figure shrunk toward the camera: same outline on screen, nearer than the rings
      casco.matrix.copy(nova.matrixWorld).premultiply(mEsc.makeScale(CERCA, CERCA, CERCA))
        .premultiply(mTras.makeTranslation(cam.position.x * (1 - CERCA), cam.position.y * (1 - CERCA), cam.position.z * (1 - CERCA)));
      casco.matrixWorldNeedsUpdate = true;
      s3.copy(p3).project(cam);
      const w = escena.clientWidth, h = escena.clientHeight;
      const ei = suave(0.5, 0.985, p), ix = (s3.x * 0.5 + 0.5) * w, iy = (-s3.y * 0.5 + 0.5) * h, ir = ei * ei * Math.hypot(w, h) * 1.06;
      // a real hole, cut with clip-path: plate II shows through it and takes the clicks that land inside it
      escena.style.clipPath = ir > 0.5 ? `path(evenodd, "M0 0H${w}V${h}H0Z M${(ix - ir).toFixed(1)} ${iy.toFixed(1)}a${ir.toFixed(1)} ${ir.toFixed(1)} 0 1 0 ${(2 * ir).toFixed(1)} 0a${ir.toFixed(1)} ${ir.toFixed(1)} 0 1 0 ${(-2 * ir).toFixed(1)} 0Z")` : 'none';
      escena.style.setProperty('--ix', ix.toFixed(1) + 'px'); escena.style.setProperty('--iy', iy.toFixed(1) + 'px'); escena.style.setProperty('--ir', ir.toFixed(1) + 'px');
      const abierta = p >= 0.985;
      escena.classList.toggle('abierta', abierta);
      m.iris(ir > 0.5 && iy - ir < 36);
      if (!abierta || forzar) renderer.render(scene, cam);
    }
    renderer.compile(scene, cam);
    return { ajustar, paso, escena };
  }

  /* ---------- IV · the orbit: the four pieces turn around the black hole. Drag the one in front to turn it; click another to bring it. ---------- */
  function crearOrbita() {
    const sec = $('#l4'), escena = $('.escena', sec), canvas = $('#c-orbita'), numero = $('.numero', sec), cartelas = $$('.cartela', sec), pista = $('.pista-3d', sec);
    const renderer = lienzo(canvas), scene = nuevaEscena(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    cam.position.set(0, 1.7, 11.5); cam.lookAt(0, 0, 0);
    iluminar(renderer, scene);
    const raiz = new THREE.Group(); raiz.rotation.z = 0.1; scene.add(raiz);
    const pr = renderer.getPixelRatio();

    const negra = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), plana(INK.hondo)); raiz.add(negra);
    const anillo = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.045, 8, 140), plana(INK.ambar)); scene.add(anillo);
    const plano = new THREE.Group(); plano.rotation.x = -Math.PI / 2 + 0.24; raiz.add(plano);
    // accretion disc: flat inks from cream to ember, with ink dots that grow toward the rim and inside each streak
    const disco = new THREE.Mesh(new THREE.RingGeometry(1.3, 2.75, 200, 1), new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uCelda: { value: 7 * pr } }, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uT, uCelda; varying vec2 vP; ${TRAMA}
        void main(){
          float r = length(vP), a = atan(vP.y, vP.x), k = clamp((r - 1.3) / 1.45, 0., 1.);
          vec3 claro = vec3(1., .953, .863), ambar = vec3(1., .769, .42), fund = vec3(1., .416, .102), brasa = vec3(.769, .227, .024);
          vec3 col = k < .16 ? mix(claro, ambar, k / .16) : k < .48 ? mix(ambar, fund, (k - .16) / .32) : mix(fund, brasa, (k - .48) / .52);
          float s = .5 + .5 * sin(a * 3. + r * 4.6 - uT * 1.1);
          float tono = clamp(k * 1.05 + (1. - s) * .4 - .28, 0., 1.);
          if (tono > .03 && trama(uCelda) < .66 * sqrt(tono)) discard;
          gl_FragColor = vec4(col, 1.);
        }`,
    }));
    disco.scale.setScalar(0.9);
    plano.add(disco);
    const R = 2.6;
    plano.add(circulo(R, INK.lila, 0.6));
    const guion = circulo(R + 0.5, INK.lila, 0.5); guion.computeLineDistances();
    guion.material = new THREE.LineDashedMaterial({ color: INK.lila, dashSize: 0.06, gapSize: 0.2, transparent: true, opacity: 0.55 }); plano.add(guion);

    const uCelda = { value: 6 * pr };
    const mat = tintas(uCelda), gFund = gemela(uCelda, new THREE.Vector3(1, 0.416, 0.102)), gUv = gemela(uCelda, new THREE.Vector3(0.416, 0.239, 0.941));
    const piezas = [['modulo', 0.86, 0], ['astrolabio', 0.84, 1], ['cristal', 0.72, 1], ['boveda', 0.8, 0]].map(([n, k, vueltaEntera], i) => {
      const p = pieza(n, mat), g = pieza(n, i % 2 ? gUv : gFund);   // the printed twin: the same piece in dots of one ink, a step out of register
      p.eje.traverse((o) => { o.userData.pieza = i; });
      scene.add(g.eje, p.eje);
      return { ...p, gem: g, k, vueltaEntera, ry: 0, rx: 0 };
    });

    // the leader: a hairline from the name on the card to the piece it describes, as on an engraved plate
    const guia = $('.guia', sec), gTrazo = $('path', guia), gNodo = $('circle', guia), rango = document.createRange();
    let ancho = 1, alto = 1, anclas = [], gPuesta = '';
    function ajustar() {
      const r = escena.getBoundingClientRect(); if (!r.width) return;
      renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix();
      const mAncho = Math.tan(THREE.MathUtils.degToRad(15)) * 11.6 * cam.aspect;
      raiz.position.set(mAncho * 0.36, 0.55, 0);
      raiz.scale.setScalar(clamp(cam.aspect / 1.6, 0.72, 1));
      ancho = r.width; alto = r.height; guia.setAttribute('viewBox', `0 0 ${ancho} ${alto}`);
      // where each name ends, without the slide of the cards that are not on show
      const caja = cartelas[0].parentElement;
      anclas = cartelas.map((c) => { const h = $('h3', c); rango.selectNodeContents(h); return { x: caja.offsetLeft + c.offsetLeft + h.offsetLeft + rango.getBoundingClientRect().width + 18, y: caja.offsetTop + c.offsetTop + h.offsetTop + h.offsetHeight * 0.56 }; });
      gPuesta = '';
    }

    // pointer: dragging turns the piece on show and it stays as you leave it; a click on another piece brings it to the front
    const rayo = new THREE.Raycaster(), ndc = new THREE.Vector2();
    const bajo = (e) => {
      const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      rayo.setFromCamera(ndc, cam);
      const h = rayo.intersectObjects(piezas.map((p) => p.eje), true)[0];
      return h ? h.object.userData.pieza : -1;
    };
    let activa = -1, vry = 0, vrx = 0, px = 0;
    const agarrado = arrastre(canvas, (dx, dy) => { vry = dx * 0.009; vrx = dy * 0.007; pista.classList.add('usada'); }, () => true,
      (e, recorrido) => { if (recorrido > 7) return; const i = bajo(e); if (i >= 0 && i !== activa) irA('l4', (i / 3 + 0.05) / 1.1); });
    oir(escena, 'pointermove', (e) => { px = (e.clientX / innerWidth) * 2 - 1; if (!agarrado()) { const i = bajo(e); canvas.style.cursor = i < 0 ? 'default' : i === activa ? '' : 'pointer'; } });
    const FRENTE = -Math.PI / 2 - 0.7;
    const v = new THREE.Vector3(), der = new THREE.Vector3(), arr = new THREE.Vector3(), fwd = new THREE.Vector3(), c2 = new THREE.Vector3(), b2 = new THREE.Vector3();

    function paso(dt, forzar) {
      if (!aLaVista('l4') && !forzar) return;
      const t = est.t, x = clamp(prog('l4') * 1.1 - 0.05) * 3, k = Math.min(Math.floor(x), 2), a = k + suave(0.24, 0.76, x - k);
      const idx = Math.round(a);
      if (idx !== activa) { activa = idx; cartelas.forEach((c, i) => c.classList.toggle('activa', i === idx)); numero.textContent = '0' + (idx + 1); }
      const pa = piezas[activa];
      pa.ry += vry; pa.rx = clamp(pa.rx + vrx, -1.2, 1.2);
      const roce = agarrado() ? 0.6 : 0.93; vry *= roce; vrx *= roce;
      disco.material.uniforms.uT.value = t; disco.rotation.z = -t * 0.12;
      raiz.rotation.y = px * 0.05;
      scene.updateMatrixWorld();
      anillo.position.setFromMatrixPosition(negra.matrixWorld); anillo.scale.copy(raiz.scale); anillo.quaternion.copy(cam.quaternion);
      der.set(1, 0, 0).applyQuaternion(cam.quaternion); arr.set(0, 1, 0).applyQuaternion(cam.quaternion); cam.getWorldDirection(fwd);
      const desv = 0.085 + Math.min(0.2, Math.abs(est.vel) * 0.00009) + Math.abs(vry) * 1.2;
      piezas.forEach((p, i) => {
        const ang = FRENTE + (i - a) * (Math.PI / 2);
        v.set(Math.cos(ang) * R, Math.sin(ang) * R, 0); plano.localToWorld(v);
        const foco = 1 - clamp(Math.abs(i - a));
        v.y += Math.sin(t * 1.05 + i * 1.7) * 0.07 - foco * 0.3;
        const s = p.k * lerp(0.44, 1, foco) * raiz.scale.x;
        // the rings and the glass turn all the way round; the capsule and the vault only sway, so the porthole and the door stay in view
        const propio = p.vueltaEntera ? t * 0.28 + i * 1.3 : Math.sin(t * 0.5 + i) * 0.5;
        p.eje.position.copy(v); p.eje.scale.setScalar(s); p.eje.rotation.set(p.rx, propio + p.ry, 0); p.anima(t);
        p.gem.eje.position.copy(v).addScaledVector(der, desv).addScaledVector(arr, -desv * 0.85).addScaledVector(fwd, 0.6);
        p.gem.eje.scale.setScalar(s); p.gem.eje.rotation.copy(p.eje.rotation); p.gem.anima(t);
      });
      // the leader follows the piece on show and fades while the pieces change places
      const an = anclas[activa];
      if (an) {
        c2.copy(pa.eje.position); b2.copy(c2).addScaledVector(der, pa.eje.scale.x * 1.12);
        c2.project(cam); b2.project(cam);
        const cx = (c2.x * 0.5 + 0.5) * ancho, cy = (-c2.y * 0.5 + 0.5) * alto, rad = Math.abs(b2.x - c2.x) * 0.5 * ancho;
        const x1 = an.x + Math.max(26, (cx - rad - an.x) * 0.42), dx = x1 - cx, dy = an.y - cy, d = Math.hypot(dx, dy) || 1;
        const ex = cx + (dx / d) * rad, ey = cy + (dy / d) * rad;
        const trazado = `M${an.x.toFixed(1)} ${an.y.toFixed(1)}H${x1.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`;
        if (trazado !== gPuesta) { gPuesta = trazado; gTrazo.setAttribute('d', trazado); gNodo.setAttribute('cx', ex.toFixed(1)); gNodo.setAttribute('cy', ey.toFixed(1)); }
        guia.style.opacity = suave(0.8, 0.98, 1 - Math.abs(activa - a)).toFixed(2);
      }
      renderer.render(scene, cam);
    }
    renderer.compile(scene, cam);
    return { ajustar, paso, cartelas, numero, guia };
  }

  let esfera, orbita;
  try {
    esfera = crearEsfera(); orbita = crearOrbita();
  } catch (e) {
    soltar();
    throw e;
  }

  /** Gives back the two WebGL contexts and puts the plates as the server sent them. */
  function soltar() {
    // the context is not thrown away: if the page starts again on the same canvases (a hot reload), it is still good
    renderers.forEach((r) => { r.resetState(); r.dispose(); r.domElement.style.cursor = ''; r.domElement.classList.remove('agarra'); });
    texturas.forEach((t) => t.dispose());
    Object.values(GEO).forEach((g) => g.dispose());
    // what each scene made for itself: its own geometry and every material
    const sueltos = new Set(Object.values(GEO));
    const suelta = (x) => { if (x && !sueltos.has(x)) { sueltos.add(x); x.dispose(); } };
    escenarios.forEach((e) => e.traverse((o) => { suelta(o.geometry); (Array.isArray(o.material) ? o.material : [o.material]).forEach(suelta); }));
    m.$$('.pista-3d').forEach((p) => p.classList.remove('usada'));
    if (esfera) {
      const s = esfera.escena.style;
      s.clipPath = ''; s.removeProperty('--ix'); s.removeProperty('--iy'); s.removeProperty('--ir');
      esfera.escena.classList.remove('abierta');
    }
    if (orbita) {
      orbita.cartelas.forEach((c, i) => c.classList.toggle('activa', i === 0));
      orbita.numero.textContent = '01'; orbita.guia.style.opacity = '';
    }
    html.classList.remove('viva');
  }

  return { esfera, orbita, soltar };
}
