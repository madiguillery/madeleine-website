import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
{
const $ = id => document.getElementById(id);
// key: [name, kind, description, scene, highlight colour]
const PARTS = {
  Larynx: ["Larynx", "upper", "The voice box, made of cartilage. It holds the vocal cords and guards the entrance to the trachea.", "lungs", "#c9cb4a"],
  Cricoid_Cartilage: ["Cricoid cartilage", "upper", "The only complete ring of cartilage in the airway, just below the larynx and above the trachea.", "lungs", "#6fcf6a"],
  Trachea: ["Trachea", "airway", "The windpipe. C-shaped rings of cartilage hold it open; it divides at the carina into the right and left main bronchi.", "lungs", "#5fb2dc"],
  Right_Bronchial_Tree: ["Right bronchial tree", "airway", "The right main bronchus and its branches. It is wider, shorter and more vertical than the left, so inhaled objects lodge here more often.", "lungs", "#3fc581"],
  Left_Bronchial_Tree: ["Left bronchial tree", "airway", "The left main bronchus and its branches. It is longer and narrower than the right and divides into two lobar bronchi, one for each lobe.", "lungs", "#e2a066"],
  Alveoli: ["Alveoli", "exchange", "Clusters of tiny air sacs at the tips of the smallest airways, where oxygen passes into the blood. Tap them on the model to see them up close.", "lungs", "#ec8fbd"],
  Right_Lung: ["Right lung", "lung", "Three lobes, upper, middle and lower, separated by the horizontal and oblique fissures. It is wider and shorter than the left.", "lungs", "#e57486"],
  Left_Lung: ["Left lung", "lung", "Two lobes, upper and lower. It is smaller than the right to make room for the heart (the cardiac notch). Fade its front away to see inside.", "lungs", "#b977d8"],
  Pulmonary_Arteries: ["Pulmonary arteries", "vessel", "Carry oxygen-poor blood from the right ventricle to the lungs. They branch alongside the bronchi, so they are shown in blue.", "lungs", "#4f9fe6"],
  Pulmonary_Veins: ["Pulmonary veins", "vessel", "Carry oxygen-rich blood from the lungs back to the left atrium of the heart, so they are shown in red.", "lungs", "#f0784f"],
  Bronchiole: ["Bronchiole", "airway", "One of the smallest airways. Bronchioles have no cartilage and lead air into the alveolar ducts and sacs.", "alveoli", "#4fc9c6"],
  Alveolar_Sacs: ["Alveolar sacs", "exchange", "Grape-like clusters of alveoli at the end of each airway, wrapped in capillaries.", "alveoli", "#e06fa8"],
  Alveoli_Cut: ["Alveoli, cut open", "exchange", "A sac cut open to show the alveoli inside. Each alveolus is a thin-walled air pocket where gas exchange happens.", "alveoli", "#d4a640"],
  Capillaries: ["Pulmonary capillaries", "vessel", "A dense mesh around the alveoli. Oxygen and carbon dioxide cross a wall less than a thousandth of a millimetre thick.", "alveoli", "#9a73dc"],
  Arteriole: ["Pulmonary arteriole", "vessel", "A small branch of the pulmonary artery that brings oxygen-poor blood to the capillaries.", "alveoli", "#4a87cf"],
  Venule: ["Pulmonary venule", "vessel", "Collects oxygen-rich blood from the capillaries and drains it towards the pulmonary veins.", "alveoli", "#d8774a"],
};
// key: [tagline, key facts, did you know]
const MORE = {
  all: ["Where air meets blood", [["Lobes", "5: three right, two left"], ["Alveoli", "About 300 to 500 million"], ["Exchange surface", "About 70 m²"], ["Breaths a day", "About 20,000"]], "Each lung sits in its own pleural sac, so one lung can collapse while the other keeps working."],
  Larynx: ["The voice box", [["Location", "Front of the neck, C3 to C6"], ["Made of", "Nine cartilages"], ["Job", "Voice, and guarding the airway"]], "When you swallow, the larynx rises and the epiglottis folds over its opening, steering food into the oesophagus."],
  Cricoid_Cartilage: ["The only full ring", [["Location", "At the level of C6"], ["Shape", "A signet ring, deep at the back"], ["Job", "Holds the airway open below the larynx"]], "It is the landmark for an emergency airway: a cricothyrotomy goes through the membrane just above it."],
  Trachea: ["The windpipe", [["Length", "About 10 to 12 cm"], ["Rings", "16 to 20 C-shaped cartilages"], ["Divides", "At the carina, near T4 to T5"]], "The open back of each ring is closed by the trachealis muscle, so the oesophagus behind it can bulge forward when you swallow."],
  Right_Bronchial_Tree: ["Wider, shorter, steeper", [["Lobar bronchi", "3"], ["Segments", "10"], ["Angle", "About 25° from vertical"]], "Because the right main bronchus is steeper, inhaled objects most often end up on the right."],
  Left_Bronchial_Tree: ["Longer and narrower", [["Lobar bronchi", "2"], ["Segments", "8 to 10"], ["Angle", "About 45° from vertical"]], "The left main bronchus passes under the arch of the aorta on its way to the lung."],
  Alveoli: ["Where gas exchange happens", [["Number", "About 300 to 500 million"], ["Size", "About 0.2 mm across"], ["Total surface", "About 70 m²"]], "A film called surfactant lines each alveolus and stops the tiny sacs from collapsing when you breathe out."],
  Right_Lung: ["Three lobes", [["Lobes", "Upper, middle, lower"], ["Fissures", "Oblique and horizontal"], ["Share of air", "About 55%"]], "The right lung is shorter than the left because the liver sits beneath it and pushes the diaphragm up."],
  Left_Lung: ["Two lobes and a notch", [["Lobes", "Upper, lower"], ["Fissures", "Oblique only"], ["Share of air", "About 45%"]], "The lingula, a tongue of the upper lobe, is the left lung's counterpart to the right middle lobe."],
  Pulmonary_Arteries: ["Oxygen-poor blood in", [["From", "Right ventricle"], ["Carries", "Oxygen-poor blood"], ["Shown in", "Blue"]], "They are the only arteries in the adult body that carry oxygen-poor blood."],
  Pulmonary_Veins: ["Oxygen-rich blood out", [["To", "Left atrium"], ["Usually", "Four, two from each lung"], ["Shown in", "Red"]], "They are the only veins in the adult body that carry oxygen-rich blood."],
  Bronchiole: ["The smallest airways", [["Width", "Under 1 mm"], ["Wall", "Smooth muscle, no cartilage"], ["Leads to", "Alveolar ducts and sacs"]], "In asthma, the smooth muscle in bronchiole walls tightens and narrows the airway."],
  Alveolar_Sacs: ["Bunches of air pockets", [["Made of", "Clusters of alveoli"], ["Wrapped in", "A capillary mesh"], ["Found at", "The end of each alveolar duct"]], "Tiny pores between neighbouring alveoli, the pores of Kohn, let air pass from one to the next."],
  Alveoli_Cut: ["A look inside", [["Wall", "Mostly thin type I cells"], ["Air to blood", "Under 1 µm"], ["Lining", "Surfactant from type II cells"]], "Macrophages patrol the inside of the alveoli and swallow dust and bacteria."],
  Capillaries: ["Where blood picks up oxygen", [["Width", "About 5 to 10 µm"], ["Time per red cell", "About 0.75 s at rest"], ["Runs from", "Arteriole to venule"]], "Red blood cells pass through almost in single file, pressed right up against the air."],
  Arteriole: ["Feeding the mesh", [["Carries", "Oxygen-poor blood"], ["From", "Pulmonary artery branches"], ["Shown in", "Blue"]], "Where part of the lung gets little oxygen, its arterioles narrow and send blood to better-aired areas."],
  Venule: ["Draining the mesh", [["Carries", "Oxygen-rich blood"], ["To", "The pulmonary veins"], ["Shown in", "Red"]], "Blood leaving the alveoli is close to fully loaded with oxygen, about 97 to 100% saturated."],
};
const MESHKEY = { Left_Lung_Front: "Left_Lung" };   // meshes that belong to another part
const LUNGS = ["Right_Lung", "Left_Lung"];
const INNER = ["Right_Bronchial_Tree", "Left_Bronchial_Tree", "Pulmonary_Arteries", "Pulmonary_Veins", "Alveoli"];
const KIND = { upper: "Upper airway", airway: "Airway", lung: "Lung", vessel: "Blood vessel", exchange: "Gas exchange" };
const SETS = [
  { id: "lungs", label: "Lungs and airways", test: k => PARTS[k][3] === "lungs" },
  { id: "alveoli", label: "Alveoli close-up", test: k => PARTS[k][3] === "alveoli" },
  { id: "all", label: "Everything", test: () => true },
];
const GROUPS = [["Lungs and airways", "lungs"], ["Alveoli close-up", "alveoli"]];
const FOCUS = new THREE.Color(0x2f7be0), OK = FOCUS, BAD = new THREE.Color(0xe0453f), BLACK = new THREE.Color(0), WHITE = new THREE.Color(0xffffff), DIM = new THREE.Color(0xb2b5ba);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let mode = "explore", q = null;

// ---- two 3D views: the lungs, and the alveoli close-up that pops up over them
function makeView(canvas, box, homeDir) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // Soft, even studio light so the tissue reads pink rather than deep red with black shadows.
  renderer.toneMapping = THREE.AgXToneMapping ?? THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = THREE.AgXToneMapping ? 1.35 : 1.2;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xfff4ee, 1.4); key.position.set(0.5, 1, 1.4); scene.add(key);
  const fill = new THREE.DirectionalLight(0xe8f0ff, 0.8); fill.position.set(-1, 0.2, 0.8); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xdfe8ff, 0.7); rim.position.set(0, 0.6, -1.2); scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8088a8, 1.0));
  const camera = new THREE.PerspectiveCamera(30, 1, 0.005, 20);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.rotateSpeed = 0.5; controls.zoomSpeed = 0.6;
  controls.enablePan = true; controls.screenSpacePanning = true; controls.panSpeed = 0.8;
  controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.PAN, RIGHT: THREE.MOUSE.PAN };
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  canvas.addEventListener("mousedown", e => { if (e.button === 1) e.preventDefault(); });
  canvas.addEventListener("auxclick", e => { if (e.button === 1) e.preventDefault(); });
  const spin = new THREE.Group(); scene.add(spin);
  const v = { canvas, box, renderer, scene, camera, controls, spin, radius: 0.2, meshes: [], touched: false, homeDir, scale: 0.92 }
  if (canvas.id === "canvas") v.scale = 0.74;;
  controls.addEventListener("start", () => { v.touched = true; });
  const ro = new ResizeObserver(() => resize(v)); ro.observe(box);
  return v;
}
// the panels float over the main view, so centre the model in the open space between them
function freeArea(v) {   // the open space between the header, the tool rail, the toolbar and (in a quiz) the quiz panel
  if (v !== main) return null;
  const s = v.box.getBoundingClientRect(), W = s.width, H = s.height;
  const rr = document.querySelector(".rail").getBoundingClientRect(), hr = document.querySelector("header").getBoundingClientRect();
  const dk = document.querySelector(".dock").getBoundingClientRect(), dr = $("detail").getBoundingClientRect();
  let L = rr.right - s.left + 8, R = W - 12, T = hr.bottom - s.top + 4, B = dk.top - s.top - 8;
  if (mode === "quiz" && dr.width) { if (dr.top - s.top > H * 0.3) B = Math.min(B, dr.top - s.top - 8); else R = dr.left - s.left - 8; }
  if (W > 560) { const m = Math.max(L, W - R); if (mode !== "quiz" || R === W - 12) { L = m; R = W - m; } }   // keep the model centred
  if (R - L < 180 || B - T < 180) return null;
  return { W, H, L, R, T, B };
}
// where the model should sit; the view glides there when a panel opens or closes
function retarget(v, snap) {
  const f = freeArea(v);
  v.tgt = f ? { on: true, W: f.W, H: f.H, cx: (f.L + f.R) / 2, cy: (f.T + f.B) / 2, fw: (f.R - f.L) / f.H, fh: (f.B - f.T) / f.H } : { on: false };
  if (snap || reduce || !v.cur || v.cur.on !== v.tgt.on || v.cur.W !== v.tgt.W || v.cur.H !== v.tgt.H) v.cur = { ...v.tgt };
  applyView(v);
}
function applyView(v) {
  const c = v.cur, st = $("stage");
  if (c.on) {
    v.camera.setViewOffset(c.W, c.H, -(c.cx - c.W / 2), -(c.cy - c.H / 2), c.W, c.H);
    v.fitW = c.fw; v.fitH = c.fh; if (v === main) st.style.setProperty("--cx", c.cx + "px");
  } else {
    v.camera.clearViewOffset(); v.fitW = v.camera.aspect; v.fitH = 1;
    if (v === main) st.style.removeProperty("--cx");
  }
  v.camera.updateProjectionMatrix();
}
function glide(v) {
  const c = v.cur, t = v.tgt; if (!c || !t || !c.on || !t.on) return;
  let moving = false;
  for (const k of ["cx", "cy", "fw", "fh"]) { const d = t[k] - c[k]; if (Math.abs(d) > (k[0] === "c" ? 0.3 : 0.0005)) { c[k] += d * 0.14; moving = true; } else c[k] = t[k]; }
  if (!moving && !v.gliding) return;
  v.gliding = moving; applyView(v);
  if (!v.touched) {   // keep the model filling the open space while it glides
    const d = dist(v), dir = v.camera.position.clone().sub(v.controls.target).normalize();
    v.camera.position.copy(v.controls.target).addScaledVector(dir, d); limits(v, d);
  }
}
function resize(v) {
  const r = v.box.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
  v.renderer.setSize(r.width, r.height, false); v.camera.aspect = r.width / r.height;
  retarget(v, true);
  if (!v.touched) home(v); else fit(v);
}
function dist(v) {
  const t = Math.tan(THREE.MathUtils.degToRad(v.camera.fov / 2));
  const vHalf = Math.atan(t * (v.fitH || 1)), hHalf = Math.atan(t * (v.fitW || v.camera.aspect));
  return v.radius * v.scale / Math.sin(Math.min(vHalf, hHalf));
}
function limits(v, d) { v.controls.minDistance = d * 0.2; v.controls.maxDistance = d * 2.2; v.controls.update(); }
function fit(v) {
  const d = dist(v), dir = v.camera.position.clone().sub(v.controls.target).normalize();
  v.camera.position.copy(v.controls.target).addScaledVector(dir, d); limits(v, d);
}
function home(v) {
  const d = dist(v);
  v.controls.target.set(0, 0, 0);
  v.camera.position.copy(v.homeDir.clone().normalize().multiplyScalar(d)); limits(v, d);
  v.touched = false;
  if (v === main) { v.spin.rotation.y = 0; $("rot").value = 0; paintSlider($("rot"), -180, 360); }
}
function zoom(v, f) {
  const off = v.camera.position.clone().sub(v.controls.target);
  off.setLength(THREE.MathUtils.clamp(off.length() * f, v.controls.minDistance, v.controls.maxDistance));
  v.camera.position.copy(v.controls.target).add(off); v.touched = true; v.controls.update();
}
const main = makeView($("canvas"), $("view"), new THREE.Vector3(0.22, 0.12, 1));
const close = makeView($("cuCanvas"), $("cuView"), new THREE.Vector3(0.1, 0.08, 1));
close.scale = 0.8;

function b64ToBuffer(t) { const s = atob(t.trim()); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; }
let front = null;
const meshesOf = {};
async function load(name, v, statusEl) {
  const res = await fetch(`/interactive/lung-explorer/models/${name}.glb`);
  if (!res.ok) throw new Error("file returned " + res.status);
  // Show real progress while the model downloads.
  const total = +res.headers.get("Content-Length") || 0, reader = res.body && res.body.getReader();
  let buf;
  if (reader) {
    const parts = []; let got = 0;
    for (;;) {
      const { done, value } = await reader.read(); if (done) break;
      parts.push(value); got += value.length;
      if (statusEl) statusEl.textContent = `Loading the ${name === "lungs" ? "lungs model" : "close-up"}… ${(got / 1048576).toFixed(1)}${total ? " of " + (total / 1048576).toFixed(1) : ""} MB`;
    }
    const all = new Uint8Array(got); let at = 0; for (const p of parts) { all.set(p, at); at += p.length; }
    buf = all.buffer;
  } else buf = await res.arrayBuffer();
  // Decode the textures through <img> rather than createImageBitmap, which this page's frame does not allow.
  const cib = window.createImageBitmap;
  let gltf;
  try { window.createImageBitmap = undefined; gltf = new Promise((ok, no) => new GLTFLoader().parse(buf, "", ok, no)); }
  finally { window.createImageBitmap = cib; }
  gltf = await gltf;
  const root = gltf.scene;
  root.traverse(o => {
    if (!o.isMesh) return;
    const k = MESHKEY[o.name] || o.name; if (!PARTS[k]) return;
    o.material = o.material.clone();
    o.material.side = THREE.DoubleSide;
    o.userData.key = k; o.userData.view = v;
    (meshesOf[k] = meshesOf[k] || []).push(o); v.meshes.push(o);
    if (o.name === "Left_Lung_Front") front = o;
    if (LUNGS.includes(k)) o.renderOrder = 2;
  });
  root.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(root);
  const c = bb.getCenter(new THREE.Vector3()); v.radius = bb.getSize(new THREE.Vector3()).length() / 2;
  root.position.sub(c); v.spin.add(root);
  applyOpacity(); paint();
}

// ---- fading the front of the left lung, and see-through lungs
let fadeT = 0, inside = false, fadeAnim = 0;
function applyOpacity() {
  LUNGS.forEach(k => (meshesOf[k] || []).forEach(m => {
    const o = (inside ? 0.2 : 1) * (m === front ? 1 - fadeT : 1);
    m.visible = o > 0.01; m.material.opacity = o;
    const tr = o < 0.999;
    if (m.material.transparent !== tr) { m.material.transparent = tr; m.material.needsUpdate = true; }
    m.material.depthWrite = !tr;
  }));
}
function setFade(t) {
  fadeT = t; $("fade").value = Math.round(t * 100); paintSlider($("fade"), 0, 100); applyOpacity();
}
function animateFade(to) {
  cancelAnimationFrame(fadeAnim);
  if (reduce) { setFade(to); return; }
  const from = fadeT, t0 = performance.now();
  const step = now => { const p = Math.min(1, (now - t0) / 700), e = p * p * (3 - 2 * p); setFade(from + (to - from) * e); if (p < 1) fadeAnim = requestAnimationFrame(step); };
  fadeAnim = requestAnimationFrame(step);
}
function setInside(on) { inside = on; $("inside").setAttribute("aria-pressed", String(on)); applyOpacity(); }

// ---- colours: textures as they are; the part in focus glows blue and the rest dim
let hover = null, picked = null, marks = {};
function paint() {
  const focus = Object.keys(marks).length ? null : (hover || picked);
  const anyLit = focus || Object.keys(marks).length;
  for (const [k, list] of Object.entries(meshesOf)) for (const m of list) {
    const mat = m.material;
    if (marks[k] === "ok" || marks[k] === "bad") { const c = marks[k] === "ok" ? OK : BAD; mat.color.copy(WHITE).lerp(c, 0.6); mat.emissive.copy(c).multiplyScalar(0.45); }
    else if (marks[k] === "lit" || k === focus) { mat.color.copy(WHITE).lerp(FOCUS, 0.35); mat.emissive.copy(FOCUS).multiplyScalar(0.45); }
    else { mat.color.copy(anyLit ? DIM : WHITE); mat.emissive.copy(BLACK); }
  }
  document.querySelectorAll("#libList button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.k === picked)));
}

// ---- pop-up panels
function placePop(pop, box, x, y) {
  pop.hidden = false;
  const r = box.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
  let left = x - r.left + 18, top = y - r.top - h / 2;
  if (left + w > r.width - 12) left = x - r.left - w - 18;
  left = Math.max(12, Math.min(left, r.width - w - 12)); top = Math.max(12, Math.min(top, r.height - h - 70));
  pop.style.left = left + "px"; pop.style.top = top + "px";
}
function screenOf(k, v) {   // the middle of a part on screen, for panels opened from the list
  const bb = new THREE.Box3(); (meshesOf[k] || []).forEach(m => bb.expandByObject(m));
  const p = bb.getCenter(new THREE.Vector3()).project(v.camera), r = v.canvas.getBoundingClientRect();
  return [r.left + (p.x + 1) / 2 * r.width, r.top + (1 - p.y) / 2 * r.height];
}
function fillChip(id, k) {
  const el = $(id); el.className = "chip k-" + (k ? PARTS[k][1] : "all");
  el.querySelector("span").textContent = k ? KIND[PARTS[k][1]] : "Respiratory system";
}
function openPop(k, x, y) {
  const inClose = PARTS[k][3] === "alveoli", id = inClose ? "pop2" : "pop";
  fillChip(id + "Kind", k);
  $(id + "Name").textContent = PARTS[k][0]; $(id + "Tag").textContent = MORE[k][0];
  if (x == null) [x, y] = screenOf(k, inClose ? close : main);
  placePop($(id), inClose ? $("cuView") : $("view"), x, y);
}
function closePops() { $("pop").hidden = true; $("pop2").hidden = true; }
document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => { b.closest(".pop").hidden = true; picked = null; show(null); paint(); });

// ---- the alveoli close-up
let closeLoaded = false;
function openCloseup() {
  $("closeup").hidden = false; closePops();
  requestAnimationFrame(() => { resize(close); home(close); });
  $("cuStatus").hidden = closeLoaded;
  if (factsOpen && mode === "explore") requestAnimationFrame(placeCard);
  updateMain();
}
function hideCloseup() {
  $("closeup").hidden = true; $("pop2").hidden = true;
  if (picked && PARTS[picked][3] === "alveoli") { picked = null; show(null); paint(); }
  updateMain();
}
$("cuClose").onclick = () => { if (mode === "quiz") return; hideCloseup(); };

// ---- picking: a short tap picks, a drag turns the model
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
function hit(e, v) {
  const r = v.canvas.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, v.camera);
  const hits = ray.intersectObjects(v.meshes.filter(m => m.visible && !(m === front && fadeT > 0.5)), false);
  if (!hits.length) return null;
  if (inside) { const deep = hits.find(h => !LUNGS.includes(h.object.userData.key)); if (deep) return deep.object.userData.key; }
  return hits[0].object.userData.key;
}
let spinning = !reduce;
function setSpin(on) { spinning = on; $("spinBtn").setAttribute("aria-pressed", String(on)); }
function wire(v) {
  let down = null;
  v.canvas.addEventListener("pointerdown", e => { down = (e.pointerType === "mouse" && e.button !== 0) ? null : { x: e.clientX, y: e.clientY }; if (spinning) setSpin(false); });
  v.canvas.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || down) return;
    const k = hit(e, v); v.canvas.classList.toggle("hot", !!k);
    if (mode === "explore" && k !== hover) { if (k) window.Sound && window.Sound.fx.partHover(); hover = k; paint(); }
  });
  v.canvas.addEventListener("pointerleave", () => { if (mode === "explore" && hover) { hover = null; paint(); } });
  v.canvas.addEventListener("pointerup", e => {
    if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6; down = null;
    if (moved) return;
    const k = hit(e, v);
    if (mode === "explore") {
      if (k) window.Sound && window.Sound.fx.pick(Object.keys(PARTS).indexOf(k));
      picked = k; hover = null; show(k); paint();
      if (k) setFacts(true, [e.clientX, e.clientY]);   // a click pops up the part's info card
      if (!k) { if (v === main) $("pop").hidden = true; else $("pop2").hidden = true; return; }
      if (k === "Alveoli") { openCloseup(); return; }   // the clusters open the close-up straight away
    }
    else if (mode === "quiz" && q && q.how === "find" && k) answer(k);
  });
}
wire(main); wire(close);

// ---- facts card
// illustrations: add a file to the illustrations folder and list it here, e.g. Trachea: ["illustrations/trachea.png", "Caption"]
const ILLUS = {};
function showIllus(k) {
  const it = ILLUS[k || "all"], img = $("dImg");
  $("dPh").hidden = !!it; img.hidden = !it; $("dCap").textContent = it ? (it[1] || "") : "";
  if (it) { img.src = it[0]; img.alt = "Illustration of " + (k ? PARTS[k][0] : "the lungs").toLowerCase(); }
  else { img.removeAttribute("src"); $("dPhText").textContent = "Illustration of " + (k ? PARTS[k][0] : "the lungs").toLowerCase() + " coming soon"; }
}
let shown = null, factsOpen = false;
// the info card pops up beside the lungs, or over them when there is no room
let cardAt = null;
function modelRect() {   // the lungs (or the close-up) on screen, relative to the app
  const a = $("app").getBoundingClientRect();
  if (!$("closeup").hidden) { const r = $("closeup").getBoundingClientRect(); return { l: r.left - a.left, r: r.right - a.left }; }
  const bb = new THREE.Box3().setFromObject(main.spin); if (bb.isEmpty()) return null;
  let l = Infinity, r = -Infinity; const p = new THREE.Vector3(), c = main.canvas.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    p.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).project(main.camera);
    const x = c.left - a.left + (p.x + 1) / 2 * c.width; l = Math.min(l, x); r = Math.max(r, x);
  }
  return { l, r };
}
function placeCard() {
  const d = $("detail"), a = $("app").getBoundingClientRect(), W = a.width, H = a.height;
  d.style.maxHeight = ""; d.classList.toggle("docked", W < 620);
  if (W < 620 || !cardAt) return;
  const rail = document.querySelector(".rail").getBoundingClientRect(), dock = document.querySelector(".dock").getBoundingClientRect();
  const minX = rail.right - a.left + 10, maxX = W - 12, top = 52, bottom = dock.top - a.top - 10;
  const cw = d.offsetWidth, px = cardAt[0] - a.left, py = cardAt[1] - a.top, m = modelRect();
  let x;
  if (m && maxX - m.r >= cw + 16) x = m.r + 16;                       // room to the right of the lungs
  else if (m && m.l - minX >= cw + 16) x = m.l - 16 - cw;              // room to the left
  else x = (m && px > (m.l + m.r) / 2) ? px - 28 - cw : px + 28;        // over the lungs, beside the part
  x = Math.max(minX, Math.min(x, maxX - cw));
  d.style.maxHeight = (bottom - top) + "px";
  const ch = Math.min(d.offsetHeight, bottom - top);
  const y = Math.max(top, Math.min(py - ch * 0.35, bottom - ch));
  d.style.left = x + "px"; d.style.top = y + "px";
}
function setFacts(open, at) {
  factsOpen = open; if (at) cardAt = at;
  const app = $("app");
  app.classList.toggle("factsaway", mode === "explore" && !open);
  if (open && mode === "explore") { placeCard(); $("detail").scrollTop = 0; }
}
addEventListener("resize", () => { if (factsOpen && mode === "explore") placeCard(); });
function show(k) {
  shown = k; if (!k) setFacts(false);
  const m = MORE[k || "all"];
  fillChip("dKind", k);
  $("dName").textContent = k ? PARTS[k][0] : "The lungs";
  $("dTag").textContent = m[0];
  $("dFact").textContent = k ? PARTS[k][2] : "The lungs, airways and pulmonary vessels in one model. Tap any part, or pick one from the library, to read about it.";
  $("dFacts").replaceChildren(...m[1].flatMap(([a, b]) => [Object.assign(document.createElement("dt"), { textContent: a }), Object.assign(document.createElement("dd"), { textContent: b })]));
  $("dDyk").textContent = m[2];
  showIllus(k);
  updateMain();
}
function updateMain() {
  const b = $("dMain"), inClose = !$("closeup").hidden;
  b.hidden = mode !== "explore";
  b.textContent = inClose ? "Back to the lungs" : "See the alveoli up close";
}
$("dClose").onclick = () => { picked = null; show(null); paint(); closePops(); };

// the parts list stays folded into a small button until it is wanted
let libOpen = false;
function setLib(open) {
  libOpen = open; $("app").classList.toggle("libopen", open);
  $("libBtn").setAttribute("aria-expanded", String(open));
}
$("libBtn").onclick = () => setLib(!libOpen);
$("dMain").onclick = () => { if (!$("closeup").hidden) hideCloseup(); else openCloseup(); };

// ---- parts library
$("libList").innerHTML = GROUPS.map(([label, g]) => `<h3>${label}</h3>` + Object.keys(PARTS).filter(k => PARTS[k][3] === g).map(k =>
  `<button type="button" data-k="${k}" aria-pressed="false"><b>${PARTS[k][0]}</b><small>${KIND[PARTS[k][1]]}</small></button>`).join("")).join("");
$("libList").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || mode !== "explore") return; const k = b.dataset.k;
  window.Sound && window.Sound.fx.pick(Object.keys(PARTS).indexOf(k));
  picked = picked === k ? null : k; show(picked); paint(); closePops();
  if (!picked) return;
  if (innerWidth < 760) setLib(false);
  if (PARTS[k][3] === "alveoli") { openCloseup(); requestAnimationFrame(() => setFacts(true, screenOf(k, close))); return; }
  if (!$("closeup").hidden) hideCloseup();
  if (INNER.includes(k) && !inside && fadeT < 0.5) setInside(true);
  setFacts(true, screenOf(k, main));
});

// ---- quiz
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
$("sets").innerHTML = SETS.map((s, i) => `<label class="set"><input type="radio" name="set" value="${s.id}"${i === 0 ? " checked" : ""}>${s.label}<small>${Object.keys(PARTS).filter(s.test).length} parts</small></label>`).join("");
const bestKey = (setId, how) => "lex-best-" + setId + "-" + how;
function readBest(setId, how) { try { return +localStorage.getItem(bestKey(setId, how)) || 0; } catch (e) { return 0; } }
function startQuiz(list, how, setId) {
  q = { list: shuffle(list), how, setId, i: 0, score: 0, miss: [], tries: 0, done: false, best: readBest(setId, how) };
  setMode("quiz"); ask();
}
function stats() {
  $("sQ").textContent = `${Math.min(q.i + 1, q.list.length)}/${q.list.length}`;
  $("sOk").textContent = q.score;
  $("sBest").textContent = q.best ? q.best : "–";
  const s = SETS.find(x => x.id === q.setId);
  $("sMode").textContent = `${s ? s.label : "Practice"}, ${q.how === "find" ? "find it" : "name it"}.`;
}
function ask() {
  marks = {}; picked = null; hover = null; closePops();
  const k = q.list[q.i]; q.tries = 0; q.done = false;
  if (PARTS[k][3] === "alveoli") { if ($("closeup").hidden) openCloseup(); }
  else { $("closeup").hidden = true; setInside(true); }   // so the airways and vessels inside the lungs can be tapped
  $("qCount").textContent = `Question ${q.i + 1} of ${q.list.length}`;
  $("qScore").textContent = `${q.score} correct`;
  $("qBar").style.width = (q.i / q.list.length * 100) + "%";
  $("qFeedback").textContent = ""; $("qFeedback").className = "feedback"; $("qNext").hidden = true;
  stats();
  const P = $("qPrompt"), C = $("qChoices");
  if (q.how === "find") {
    P.replaceChildren("Tap the ", Object.assign(document.createElement("b"), { textContent: PARTS[k][0].toLowerCase() }));
    C.replaceChildren();
  } else {
    P.textContent = "Which part is lit up?"; marks[k] = "lit";
    const pool = Object.keys(PARTS).filter(x => x !== k && PARTS[x][3] === PARTS[k][3]);
    const opts = shuffle([k, ...shuffle(pool).slice(0, 3)]);
    C.replaceChildren(...opts.map(o => { const b = document.createElement("button"); b.type = "button"; b.className = "choice"; b.textContent = PARTS[o][0]; b.dataset.k = o; b.onclick = () => answer(o, b); return b; }));
  }
  paint();
}
function answer(k, btn) {
  if (q.done) return;
  const want = q.list[q.i], fb = $("qFeedback");
  if (k === want) {
    if (q.tries === 0) q.score++;
    window.Sound && window.Sound.fx.right();
    q.done = true; marks = { [want]: "ok" };
    if (btn) btn.classList.add("right");
    fb.textContent = q.tries === 0 ? "Correct" : "That's it"; fb.className = "feedback ok";
    $("qScore").textContent = `${q.score} correct`; $("qNext").hidden = false; $("qNext").focus();
  } else {
    q.tries++; if (q.tries === 1) q.miss.push(want);
    window.Sound && window.Sound.fx.wrong();
    if (q.how === "find") { marks = { [k]: "bad" }; fb.textContent = `That's the ${PARTS[k][0].toLowerCase()}.` + (q.tries >= 2 ? " The right one is now lit in blue." : " Try again."); }
    else { btn.classList.add("wrong"); fb.textContent = q.tries >= 2 ? "Here's the answer." : "Not quite. Try again."; }
    fb.className = "feedback no";
    if (q.tries >= 2) {
      q.done = true; marks = { ...marks, [want]: "ok" };
      document.querySelectorAll(".choice").forEach(b => { if (b.dataset.k === want) b.classList.add("right"); });
      $("qNext").hidden = false;
    }
  }
  stats(); paint();
}
$("qNext").onclick = () => { q.i++; if (q.i < q.list.length) ask(); else finish(); };
function finish() {
  marks = {}; paint(); $("closeup").hidden = true;
  const n = q.list.length, set = SETS.find(s => s.id === q.setId);
  $("rScore").textContent = `${q.score} / ${n}`;
  const best = q.best;
  try { if (q.score > best) localStorage.setItem(bestKey(q.setId, q.how), q.score); } catch (e) {}
  $("rNote").textContent = `${set ? set.label : "Practice"}, ${q.how === "find" ? "find it" : "name it"}.` + (best && q.score > best ? " A new best." : best ? ` Your best is ${best}.` : "");
  $("rMiss").textContent = q.miss.length ? "To practise: " + q.miss.map(k => PARTS[k][0]).join(", ") : "";
  $("rMissBtn").hidden = !q.miss.length;
  window.Sound && window.Sound.fx.done(); $("results").hidden = false; $("rAgain").focus();
}
$("rAgain").onclick = () => {
  $("results").hidden = true;
  const s = SETS.find(x => x.id === q.setId);
  startQuiz(s ? Object.keys(PARTS).filter(s.test) : q.list, q.how, q.setId);
};
$("rMissBtn").onclick = () => { $("results").hidden = true; startQuiz(q.miss, q.how, "miss"); };
$("rExplore").onclick = () => { $("results").hidden = true; setMode("explore"); };
$("qQuit").onclick = () => setMode("explore");
$("setupForm").addEventListener("submit", e => {
  e.preventDefault(); const f = new FormData(e.target);
  const s = SETS.find(x => x.id === f.get("set"));
  $("quizSetup").hidden = true; startQuiz(Object.keys(PARTS).filter(s.test), f.get("how"), s.id);
});
$("setupCancel").onclick = () => { $("quizSetup").hidden = true; };

// ---- modes and chrome
function setMode(m) {
  mode = m; marks = {}; picked = null; hover = null; paint(); closePops();
  if (m !== "quiz") $("closeup").hidden = true;
  $("cuClose").hidden = m === "quiz";
  $("tabExplore").setAttribute("aria-selected", String(m !== "quiz"));
  $("tabQuiz").setAttribute("aria-selected", String(m === "quiz"));
  $("explore").hidden = m !== "explore"; $("quiz").hidden = m !== "quiz";
  $("libList").hidden = m === "quiz"; $("qStats").hidden = m !== "quiz";
  $("libTitle").textContent = m === "quiz" ? "Your quiz" : "Parts";
  $("app").classList.toggle("explore", m === "explore"); $("app").classList.toggle("quiz", m === "quiz");
  $("detail").classList.remove("docked"); $("detail").style.left = $("detail").style.top = $("detail").style.maxHeight = "";
  show(null); setFacts(false);
  requestAnimationFrame(() => retarget(main));
}
const openSetup = () => { $("results").hidden = true; $("quizSetup").hidden = false; $("quizSetup").querySelector("input").focus(); };
$("tabExplore").onclick = () => { $("quizSetup").hidden = true; if (mode !== "explore") setMode("explore"); };
$("tabQuiz").onclick = openSetup; $("tQuiz").onclick = openSetup; $("dQuiz").onclick = openSetup;
$("tUp").onclick = () => { if (mode === "quiz") return; picked = "Alveoli"; show("Alveoli"); paint(); openCloseup(); };
$("inside").onclick = () => setInside(!inside);
$("infoBtn").onclick = () => { $("info").hidden = false; $("infoClose").focus(); };
$("infoClose").onclick = () => { $("info").hidden = true; };
$("spinBtn").onclick = () => setSpin(!spinning);
$("zoomIn").onclick = () => zoom(main, 0.8);
$("zoomOut").onclick = () => zoom(main, 1.25);
$("reset").onclick = () => home(main);
try { if (localStorage.getItem("lex-tip") === "off") $("tip").hidden = true; } catch (e) {}
$("tipX").onclick = () => { $("tip").hidden = true; try { localStorage.setItem("lex-tip", "off"); } catch (e) {} };
addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  for (const id of ["info", "quizSetup"]) if (!$(id).hidden) { $(id).hidden = true; return; }
  if (factsOpen && mode === "explore") { picked = null; show(null); paint(); return; }
  if (!$("pop2").hidden || !$("pop").hidden) { closePops(); return; }
  if (!$("closeup").hidden && mode !== "quiz") hideCloseup();
});
function paintSlider(r, min, span) { r.style.setProperty("--p", ((+r.value - min) / span * 100) + "%"); }
$("rot").addEventListener("input", e => { setSpin(false); main.spin.rotation.y = THREE.MathUtils.degToRad(+e.target.value); paintSlider(e.target, -180, 360); });
$("fade").addEventListener("input", e => { cancelAnimationFrame(fadeAnim); setFade(+e.target.value / 100); });
$("libCount").textContent = Object.keys(PARTS).length;
setLib(false);
setFade(0); setSpin(spinning); setMode("explore");

const statusEl = $("status");
resize(main);
load("lungs", main, statusEl).then(() => {
  statusEl.hidden = true; home(main);
  return load("alveoli", close, $("cuStatus")).then(() => {
    closeLoaded = true; $("cuStatus").hidden = true; if (!$("closeup").hidden) home(close);
  });
}).catch(e => { console.error(e); statusEl.hidden = false; statusEl.textContent = "The model could not load (" + (e && e.message || e) + "). Reload the page to try again."; });
main.renderer.setAnimationLoop(() => {
  if (spinning) main.spin.rotation.y += 0.004;
  glide(main); main.controls.update(); main.renderer.render(main.scene, main.camera);
  if (!$("closeup").hidden) { close.controls.update(); close.renderer.render(close.scene, close.camera); }
});
}
