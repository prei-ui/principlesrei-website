"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// Brand steel blue palette — no whites, no cyan, no glow
const BLUE      = 0x5B99B4;  // brand primary — main structure
const BLUE_MID  = 0x4a86a0;  // details: windows, columns
const BLUE_DIM  = 0x2e6070;  // soft secondary structure
const BLUE_FAINT= 0x1a3d50;  // construction guide lines

export default function HouseScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const W = mount.clientWidth, H = mount.clientHeight;

    // ── Scene ─────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    // No background — alpha transparent so it blends with hero

    // ── Camera ────────────────────────────────────────────────────
    const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 300);
    camera.position.set(10, 6.5, 10);
    camera.lookAt(0, 2.5, 0);

    // ── Renderer (alpha transparent — no solid bg box) ────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Line materials — all steel blue, varying opacity ──────────
    const mPrimary  = new THREE.LineBasicMaterial({ color: BLUE,       transparent: true, opacity: 1.0  });
    const mDetail   = new THREE.LineBasicMaterial({ color: BLUE_MID,   transparent: true, opacity: 0.85 });
    const mSoft     = new THREE.LineBasicMaterial({ color: BLUE_DIM,   transparent: true, opacity: 0.55 });
    const mConstruct= new THREE.LineBasicMaterial({ color: BLUE_FAINT, transparent: true, opacity: 0.4  });
    const mAnnot    = new THREE.LineBasicMaterial({ color: BLUE_FAINT, transparent: true, opacity: 0.5  });

    // ── Groups ────────────────────────────────────────────────────
    const house  = new THREE.Group();
    const guides = new THREE.Group();
    scene.add(house, guides);

    // ── Helpers ───────────────────────────────────────────────────
    function lseg(group: THREE.Object3D, mat: THREE.LineBasicMaterial, ...pts: [number,number,number][]) {
      const buf: number[] = [];
      for (const [x,y,z] of pts) buf.push(x,y,z);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(buf, 3));
      group.add(pts.length === 2 ? new THREE.LineSegments(geo, mat) : new THREE.Line(geo, mat));
    }

    function boxWire(
      group: THREE.Object3D, mat: THREE.LineBasicMaterial,
      w: number, h: number, d: number,
      cx: number, cy: number, cz: number
    ) {
      const [x1,x2] = [cx-w/2, cx+w/2];
      const [y1,y2] = [cy-h/2, cy+h/2];
      const [z1,z2] = [cz-d/2, cz+d/2];
      const edges: [number,number,number][][] = [
        [[x1,y1,z1],[x2,y1,z1]], [[x2,y1,z1],[x2,y1,z2]],
        [[x2,y1,z2],[x1,y1,z2]], [[x1,y1,z2],[x1,y1,z1]],
        [[x1,y2,z1],[x2,y2,z1]], [[x2,y2,z1],[x2,y2,z2]],
        [[x2,y2,z2],[x1,y2,z2]], [[x1,y2,z2],[x1,y2,z1]],
        [[x1,y1,z1],[x1,y2,z1]], [[x2,y1,z1],[x2,y2,z1]],
        [[x2,y1,z2],[x2,y2,z2]], [[x1,y1,z2],[x1,y2,z2]],
      ];
      const buf: number[] = [];
      for (const [[ax,ay,az],[bx,by,bz]] of edges) buf.push(ax,ay,az,bx,by,bz);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(buf, 3));
      group.add(new THREE.LineSegments(geo, mat));
      return { x1,x2,y1,y2,z1,z2 };
    }

    // ──────────────────────────────────────────────────────────────
    // HOUSE — Prairie / Craftsman wireframe
    // ──────────────────────────────────────────────────────────────

    // First floor body
    const fb = boxWire(house, mPrimary, 5.8, 2.2, 4.0, 0, 1.1, 0);

    // First floor wide eave slab
    boxWire(house, mPrimary, 7.4, 0.14, 5.6, 0, 2.27, 0);
    // Eave underside detail lines
    for (let z = -2.6; z <= 2.6; z += 0.65)
      lseg(house, mSoft, [-3.7, 2.2, z], [3.7, 2.2, z]);

    // Second floor body
    boxWire(house, mPrimary, 4.2, 1.8, 3.0, 0, 3.3, 0);

    // Second floor eave slab
    boxWire(house, mPrimary, 5.6, 0.12, 4.2, 0, 4.26, 0);
    for (let z = -2.0; z <= 2.0; z += 0.6)
      lseg(house, mSoft, [-2.8, 4.2, z], [2.8, 4.2, z]);

    // Low-pitch roof ridge
    const rY = 4.32;
    lseg(house, mPrimary, [-2.8,rY,-2.1], [0,rY+0.75,-2.1], [2.8,rY,-2.1]);
    lseg(house, mPrimary, [-2.8,rY, 2.1], [0,rY+0.75, 2.1], [2.8,rY, 2.1]);
    lseg(house, mDetail,  [0,rY+0.75,-2.1], [0,rY+0.75,2.1]);
    lseg(house, mDetail,  [-2.8,rY,-2.1],   [-2.8,rY,2.1]);
    lseg(house, mDetail,  [2.8,rY,-2.1],    [2.8,rY,2.1]);
    // Roof panel lines
    for (let i = 1; i < 4; i++) {
      const t = i / 4;
      const rx = THREE.MathUtils.lerp(2.8, 0, t);
      const ry = THREE.MathUtils.lerp(rY, rY+0.75, t);
      lseg(house, mSoft, [-rx,ry,-2.1], [-rx,ry,2.1]);
      lseg(house, mSoft, [ rx,ry,-2.1], [ rx,ry,2.1]);
    }

    // Chimney
    boxWire(house, mDetail, 0.48, 1.8, 0.48, -1.6, 4.6, 0.4);

    // Foundation
    boxWire(house, mSoft, 6.0, 0.22, 4.2, 0, 0.11, 0);

    // ── FRONT PORCH ───────────────────────────────────────────────
    boxWire(house, mSoft, 4.2, 0.1, 1.9, 0, 0.15, 3.2);
    for (const x of [-1.5, -0.5, 0.5, 1.5])
      boxWire(house, mDetail, 0.18, 2.1, 0.18, x, 1.22, 3.3);
    boxWire(house, mDetail, 3.7, 0.16, 0.18, 0, 2.38, 3.3);
    boxWire(house, mSoft, 4.4, 0.1, 0.3, 0, 2.2, 3.45);

    // ── WINDOWS — First floor front ───────────────────────────────
    for (const x of [-1.9, 0, 1.9]) {
      boxWire(house, mDetail, 1.0, 0.85, 0.04, x, 1.25, 2.01);
      for (let i = -2; i <= 2; i++)
        lseg(house, mDetail, [x+i*0.2, 0.83, 2.03], [x+i*0.2, 1.67, 2.03]);
      lseg(house, mDetail, [x-0.5, 1.35, 2.03], [x+0.5, 1.35, 2.03]);
    }

    // ── WINDOWS — Second floor front ──────────────────────────────
    for (const x of [-1.4, 0, 1.4]) {
      boxWire(house, mDetail, 0.85, 0.7, 0.04, x, 3.35, 1.51);
      for (let i = -1; i <= 1; i++)
        lseg(house, mDetail, [x+i*0.21, 3.0, 1.53], [x+i*0.21, 3.7, 1.53]);
      lseg(house, mDetail, [x-0.42, 3.35, 1.53], [x+0.42, 3.35, 1.53]);
    }

    // ── WINDOW — side ─────────────────────────────────────────────
    boxWire(house, mSoft, 0.04, 0.82, 1.1, 2.9, 1.2, 0.3);
    lseg(house, mSoft, [2.92, 0.8, 0.3], [2.92, 1.62, 0.3]);
    lseg(house, mSoft, [2.92, 1.2, -0.25], [2.92, 1.2, 0.85]);

    // ── FRONT DOOR ────────────────────────────────────────────────
    boxWire(house, mPrimary, 0.78, 1.95, 0.04, 0, 0.98, 2.01);
    lseg(house, mDetail, [0, 0.05, 2.03], [0, 1.95, 2.03]);
    lseg(house, mDetail, [-0.39, 1.38, 2.03], [0.39, 1.38, 2.03]);
    // Fanlight
    const fanPts: [number,number,number][] = [];
    for (let i = 0; i <= 12; i++) {
      const a = Math.PI * i / 12;
      fanPts.push([0.39*Math.cos(a), 0.39*Math.sin(a)+1.97, 2.03]);
    }
    lseg(house, mDetail, ...fanPts);
    for (let i = 1; i < 4; i++) {
      const a = Math.PI * i / 4;
      lseg(house, mDetail, [0,1.97,2.03], [0.39*Math.cos(a), 0.39*Math.sin(a)+1.97, 2.03]);
    }

    // ── INTERIOR X-RAY (floor deck lines visible through walls) ───
    for (let x = fb.x1; x <= fb.x2; x += 0.75)
      lseg(house, mSoft, [x, 2.27, fb.z1], [x, 2.27, fb.z2]);
    for (let z = fb.z1; z <= fb.z2; z += 0.75)
      lseg(house, mSoft, [fb.x1, 2.27, z], [fb.x2, 2.27, z]);

    // ──────────────────────────────────────────────────────────────
    // CONSTRUCTION / PERSPECTIVE GUIDE LINES
    // Architectural drawing lines extending to vanishing points
    // ──────────────────────────────────────────────────────────────
    const vp1 = new THREE.Vector3(-1, 0, -0.3).normalize();
    const vp2 = new THREE.Vector3( 1, 0, -0.3).normalize();

    const keyCornersXZ: [number,number,number][] = [
      [fb.x1, 0, fb.z1], [fb.x2, 0, fb.z1],
      [fb.x1, 2.2, fb.z1], [fb.x2, 2.2, fb.z1],
      [fb.x1, 4.26, fb.z1], [fb.x2, 4.26, fb.z1],
    ];
    keyCornersXZ.forEach(([x,y,z]) => {
      lseg(guides, mConstruct, [x,y,z], [x + vp1.x*14, y, z + vp1.z*14]);
      lseg(guides, mConstruct, [x,y,z], [x + vp2.x*14, y, z + vp2.z*14]);
    });

    // Vertical plumb lines from eave corners into space
    for (const [x,z] of [[-3.7,-2.8],[3.7,-2.8],[-3.7,2.8],[3.7,2.8]])
      lseg(guides, mConstruct, [x, 0, z], [x, 5.5, z]);

    // Horizontal level lines extending outward
    for (const y of [0, 2.2, 4.26, rY+0.75]) {
      lseg(guides, mConstruct, [fb.x1, y, fb.z1], [fb.x1-9, y, fb.z1-4]);
      lseg(guides, mConstruct, [fb.x2, y, fb.z1], [fb.x2+9, y, fb.z1-4]);
    }

    // ── DIMENSION ANNOTATIONS ─────────────────────────────────────
    // Height (left side)
    lseg(scene, mAnnot, [-5.0,0,0],[-5.0,2.2,0]);
    lseg(scene, mAnnot, [-5.0,0,0],[-4.6,0,0]);
    lseg(scene, mAnnot, [-5.0,2.2,0],[-4.6,2.2,0]);
    lseg(scene, mAnnot, [-5.5,0,0],[-5.5,4.26,0]);
    lseg(scene, mAnnot, [-5.5,0,0],[-5.1,0,0]);
    lseg(scene, mAnnot, [-5.5,4.26,0],[-5.1,4.26,0]);
    // Tick marks
    for (let y = 0; y <= 4.2; y += 0.5)
      lseg(scene, mAnnot, [-5.5,y,0],[-5.35,y,0]);
    // Width (bottom front)
    lseg(scene, mAnnot, [-2.9,0,3.2],[2.9,0,3.2]);
    lseg(scene, mAnnot, [-2.9,0,3.2],[-2.9,0,2.8]);
    lseg(scene, mAnnot, [2.9,0,3.2],[2.9,0,2.8]);

    // ── ORBIT CONTROLS ────────────────────────────────────────────
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.04;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.45;
    controls.minPolarAngle = Math.PI / 6;
    controls.maxPolarAngle = Math.PI / 2.3;
    controls.target.set(0, 2.5, 0);
    controls.update();

    // ── ANIMATE ───────────────────────────────────────────────────
    let raf: number;
    function animate() {
      raf = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    // ── RESIZE ────────────────────────────────────────────────────
    const ro = new ResizeObserver(() => {
      if (!mount) return;
      const nw = mount.clientWidth, nh = mount.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      controls.dispose();
      renderer.dispose();
      ro.disconnect();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100%", cursor: "grab" }} />;
}
