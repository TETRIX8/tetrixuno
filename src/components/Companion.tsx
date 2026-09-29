import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ACID, AMBER, buildHumanoid } from "../three/humanoid";
import { compState } from "../companion/bus";
import { usePrefersReducedMotion } from "../hooks/useFx";

/* where the companion walks to per scroll position (fraction of viewport width) */
const SLOTS = [0.74, 0.17, 0.85, 0.2, 0.8, 0.5];

export default function Companion() {
  const mountRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04070a, 0.013);

    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      200
    );
    camera.position.set(0, 2.0, 16.5);
    camera.lookAt(0, 1.7, 0);

    /* lights */
    scene.add(new THREE.AmbientLight(0x28413a, 1.7));
    const key = new THREE.PointLight(ACID, 320, 80);
    key.position.set(7, 9, 12);
    scene.add(key);
    const rim = new THREE.PointLight(AMBER, 160, 60);
    rim.position.set(-9, 6, 7);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0x8fe8c0, 0.75);
    fill.position.set(0, 7, 9);
    scene.add(fill);

    const H = buildHumanoid();
    scene.add(H.group);

    /* landing pad that follows the figure */
    const pad = new THREE.Group();
    const ringG = new THREE.Mesh(
      new THREE.RingGeometry(0.98, 1.03, 64),
      new THREE.MeshBasicMaterial({ color: ACID, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    ringG.rotation.x = -Math.PI / 2;
    const pgrid = new THREE.PolarGridHelper(0.98, 8, 3, 48, 0x1f3a2f, 0x12231c);
    (pgrid.material as THREE.Material).transparent = true;
    (pgrid.material as THREE.Material).opacity = 0.55;
    pad.add(ringG, pgrid);
    scene.add(pad);

    /* scan beam hand -> element */
    const beamGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    const beam = new THREE.Line(
      beamGeo,
      new THREE.LineBasicMaterial({ color: AMBER, transparent: true, opacity: 0.85 })
    );
    beam.visible = false;
    scene.add(beam);
    const tip = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 12, 12),
      new THREE.MeshBasicMaterial({ color: AMBER })
    );
    tip.visible = false;
    scene.add(tip);

    const visibleWidth = () =>
      2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(19)) * camera.aspect;

    const scrollProgress = () => {
      const d = document.documentElement;
      const max = Math.max(1, d.scrollHeight - window.innerHeight);
      return Math.min(1, Math.max(0, window.scrollY / max));
    };

    const targetXNorm = () => {
      const t = scrollProgress() * (SLOTS.length - 1);
      const i = Math.min(SLOTS.length - 2, Math.floor(t));
      const f = t - i;
      const s = f * f * (3 - 2 * f);
      return THREE.MathUtils.lerp(SLOTS[i], SLOTS[i + 1], s);
    };

    const dp = (a: number, b: number, k: number, dt: number) =>
      a + (b - a) * Math.min(1, k * dt);

    let x = (SLOTS[0] - 0.5) * visibleWidth();
    let facing = 0;
    let phase = 0;

    const clock = new THREE.Clock();
    let raf = 0;
    let disposed = false;

    const handV = new THREE.Vector3();
    const ndc = new THREE.Vector3();
    const endV = new THREE.Vector3();
    const proj = new THREE.Vector3();

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.elapsedTime;
      const S = compState;
      const IW = window.innerWidth;
      const IH = window.innerHeight;

      /* ---- walking ---- */
      const tx = (targetXNorm() - 0.5) * visibleWidth();
      const dx = tx - x;
      let step = 0;
      if (reduced) {
        x = tx;
      } else {
        step = THREE.MathUtils.clamp(dx, -7.5 * dt, 7.5 * dt);
        x += step;
      }
      const moving = Math.abs(dx) > 0.08 && !reduced;
      if (moving) phase += Math.abs(step) * 4.6;

      /* ---- click reaction: salto + hop ---- */
      const sinceClick = t - S.spinAt;
      let spinOff = 0;
      let hopY = 0;
      if (sinceClick < 0.7 && !reduced) {
        const p = sinceClick / 0.7;
        spinOff = p * Math.PI * 2;
        hopY = Math.sin(p * Math.PI) * 0.55;
      }

      /* ---- facing ---- */
      const figXNorm = x / visibleWidth() + 0.5;
      let facingTarget = 0;
      if (S.hover) {
        facingTarget = THREE.MathUtils.clamp(
          ((S.hover.x / IW) - figXNorm) * 3.2,
          -1,
          1
        );
      } else if (step > 0.015) facingTarget = Math.PI / 2;
      else if (step < -0.015) facingTarget = -Math.PI / 2;
      facing = dp(facing, facingTarget, 7, dt);

      /* ---- body ---- */
      const bob = reduced ? 0 : moving ? Math.abs(Math.sin(phase)) * 0.1 : Math.sin(t * 1.4) * 0.05;
      H.group.position.set(x, bob + hopY, 0);
      H.group.rotation.y = facing + spinOff;
      H.group.rotation.z = moving ? -Math.sin(phase) * 0.035 : 0;

      /* ---- legs ---- */
      const swing = moving ? 0.55 : 0;
      H.legL.rotation.x = dp(H.legL.rotation.x, Math.sin(phase) * swing, 30, dt);
      H.legR.rotation.x = dp(H.legR.rotation.x, -Math.sin(phase) * swing, 30, dt);

      /* ---- arms: point / swing / idle ---- */
      const pointing = !!S.hover && !reduced;
      if (pointing) {
        H.armR.rotation.x = dp(H.armR.rotation.x, -1.38, 9, dt);
        H.armR.rotation.z = dp(H.armR.rotation.z, -0.3, 9, dt);
        H.foreR.rotation.x = dp(H.foreR.rotation.x, -0.12, 9, dt);
        H.armL.rotation.x = dp(H.armL.rotation.x, 0.1 + Math.sin(t * 1.4) * 0.05, 6, dt);
        H.armL.rotation.z = dp(H.armL.rotation.z, 0.18, 6, dt);
      } else if (moving) {
        H.armL.rotation.x = -Math.sin(phase) * 0.5;
        H.armR.rotation.x = Math.sin(phase) * 0.5;
        H.armL.rotation.z = dp(H.armL.rotation.z, 0.18, 10, dt);
        H.armR.rotation.z = dp(H.armR.rotation.z, -0.18, 10, dt);
        H.foreR.rotation.x = dp(H.foreR.rotation.x, -0.25, 10, dt);
        H.foreL.rotation.x = dp(H.foreL.rotation.x, -0.25, 10, dt);
      } else {
        H.armL.rotation.x = dp(H.armL.rotation.x, Math.sin(t * 1.4) * 0.06, 5, dt);
        H.armR.rotation.x = dp(H.armR.rotation.x, -Math.sin(t * 1.4) * 0.06, 5, dt);
        H.armL.rotation.z = dp(H.armL.rotation.z, 0.18, 5, dt);
        H.armR.rotation.z = dp(H.armR.rotation.z, -0.18, 5, dt);
        H.foreL.rotation.x = dp(H.foreL.rotation.x, -0.25 + Math.sin(t * 1.4) * 0.04, 5, dt);
        H.foreR.rotation.x = dp(H.foreR.rotation.x, -0.25 - Math.sin(t * 1.4) * 0.04, 5, dt);
      }

      /* ---- head tracks cursor / hover target ---- */
      const hx = S.hover ? S.hover.x : S.cursor.x * IW;
      const hy = S.hover ? S.hover.y : S.cursor.y * IH;
      H.head.rotation.y = dp(
        H.head.rotation.y,
        THREE.MathUtils.clamp((hx / IW - figXNorm) * 2.6, -0.6, 0.6),
        8,
        dt
      );
      H.head.rotation.x = dp(
        H.head.rotation.x,
        THREE.MathUtils.clamp((IH * 0.5 - hy) / IH * 1.1, -0.4, 0.4),
        8,
        dt
      );

      /* ---- core / visor ---- */
      const coreM = H.core.material as THREE.MeshBasicMaterial;
      coreM.color.set(pointing ? AMBER : ACID);
      coreM.opacity = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * (pointing ? 7 : 3)));
      H.core.scale.setScalar(1 + 0.08 * Math.sin(t * 3));
      (H.visor.material as THREE.MeshBasicMaterial).opacity =
        0.65 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2.2 + 1));

      /* ---- pad follows ---- */
      pad.position.x = x;
      const ps = 1 + 0.04 * Math.sin(t * 2.4);
      pad.scale.set(ps, 1, ps);

      /* ---- scan beam hand -> element ---- */
      if (S.hover) {
        H.handR.getWorldPosition(handV);
        ndc.set((S.hover.x / IW) * 2 - 1, -(S.hover.y / IH) * 2 + 1, 0.5).unproject(camera);
        const dir = ndc.sub(camera.position).normalize();
        const tt = (0.4 - camera.position.z) / dir.z;
        endV.copy(camera.position).add(dir.multiplyScalar(tt));
        const attr = beamGeo.getAttribute("position") as THREE.BufferAttribute;
        attr.setXYZ(0, handV.x, handV.y, handV.z);
        attr.setXYZ(1, endV.x, endV.y, endV.z);
        attr.needsUpdate = true;
        beam.visible = true;
        tip.position.copy(endV);
        tip.scale.setScalar(1 + 0.4 * Math.sin(t * 9));
        tip.visible = true;
      } else {
        beam.visible = false;
        tip.visible = false;
      }

      /* ---- HUD bubble position ---- */
      if (bubbleRef.current) {
        proj.set(x, 3.5, 0.5).project(camera);
        const bx = ((proj.x + 1) / 2) * IW;
        const by = ((1 - proj.y) / 2) * IH;
        bubbleRef.current.style.transform = `translate(${bx + 26}px, ${by - 10}px)`;
      }

      /* ---- subtle camera parallax ---- */
      camera.position.x = dp(camera.position.x, (S.cursor.x - 0.5) * 1.7, 3, dt);
      camera.lookAt(camera.position.x * 0.35, 1.7, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    /* ---------- DOM interaction ---------- */
    let hoverEl: Element | null = null;
    let hoverLabel = "";

    const refreshHover = () => {
      if (!hoverEl) {
        compState.hover = null;
        return;
      }
      const r = hoverEl.getBoundingClientRect();
      compState.hover = {
        x: r.left + r.width / 2,
        y: r.top + Math.min(r.height / 2, 46),
        label: hoverLabel,
      };
    };

    const onMove = (e: PointerEvent) => {
      compState.cursor.x = e.clientX / window.innerWidth;
      compState.cursor.y = e.clientY / window.innerHeight;
      if (hoverEl) refreshHover();
    };
    const onOver = (e: MouseEvent) => {
      const el =
        (e.target as Element | null)?.closest?.(
          "a, button, input, [data-comp]"
        ) ?? null;
      if (el === hoverEl) return;
      hoverEl = el;
      if (el) {
        hoverLabel =
          el.getAttribute("data-comp") ||
          el.getAttribute("title") ||
          (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 32) ||
          "цель";
        refreshHover();
        setLabel(hoverLabel);
      } else {
        compState.hover = null;
        setLabel(null);
      }
    };
    const onDown = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.("a, button, input, [data-comp]")) {
        compState.spinAt = clock.elapsedTime;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mousedown", onDown);

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = (m as unknown as { material?: THREE.Material | THREE.Material[] }).material;
        if (Array.isArray(mat)) mat.forEach((v) => v.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === mount)
        mount.removeChild(renderer.domElement);
    };
  }, [reduced]);

  return (
    <>
      <div ref={mountRef} className="fixed inset-0 z-[45] pointer-events-none" aria-hidden="true" />
      <div
        ref={bubbleRef}
        className={`fixed left-0 top-0 z-[46] pointer-events-none font-mono text-[11px] whitespace-nowrap border border-amber/70 bg-void/90 px-3 py-1.5 text-amber shadow-[0_0_18px_rgba(255,180,84,0.25)] transition-opacity duration-200 ${
          label ? "opacity-100" : "opacity-0"
        }`}
        style={{ transform: "translate(-200px, -200px)" }}
        aria-hidden="true"
      >
        <span className="text-acid">▸ scan:</span> {label}
      </div>
    </>
  );
}
