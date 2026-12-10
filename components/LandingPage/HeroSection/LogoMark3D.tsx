"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * The Innovare mark as a solid: the logo's stacked zig-zag bands read as one
 * ribbon that twists down a vertical axis and pinches at the waist, which is
 * what the flat hourglass is a projection of.
 *
 * The geometry is generated here rather than loaded — a few hundred triangles
 * described by two functions (a width profile and a twist), so there is no
 * model file to ship, and the silhouette can be tuned by changing a number.
 *
 * Decorative. The canvas is aria-hidden and carries no information that isn't
 * in the hero copy; if WebGL is unavailable the component renders nothing and
 * the static fallback behind it shows through.
 */

/** Ribbon half-width down the mark: wide at both ends, pinched at the waist. */
const profile = (t: number) => {
  const waist = Math.abs(Math.cos(Math.PI * t));
  return 0.38 + 2.05 * Math.pow(waist, 1.45);
};

/**
 * Lateral sweep. The mark is not a straight column — it leans out of the waist
 * in both directions, which is what gives the silhouette its S.
 */
const sway = (t: number) => Math.sin(Math.PI * t * 1.15) * 0.62 - 0.2;

/** Total twist from top to bottom, in radians. */
const TWIST = Math.PI * 1.05;
/**
 * Bands along the ribbon. Few and large on purpose: the logo is built from a
 * handful of broad slabs, so a high count would smooth away its character.
 */
const SEGMENTS = 9;
const HEIGHT = 5;

const COLOR_LIGHT = new THREE.Color("#f6faff");
const COLOR_MID = new THREE.Color("#7db2ec");
const COLOR_DEEP = new THREE.Color("#1c5fbe");

/**
 * Non-indexed geometry, so every triangle keeps its own normal and the surface
 * facets instead of smoothing — the faceting is the logo's whole character.
 * Vertex colours run light at the ends to deep brand blue through the waist.
 */
const buildRibbon = () => {
  const positions: number[] = [];
  const colors: number[] = [];

  const point = (t: number, side: number) => {
    const angle = t * TWIST;
    const radius = profile(t) * side;
    return new THREE.Vector3(
      Math.cos(angle) * radius + sway(t),
      HEIGHT * (0.5 - t),
      Math.sin(angle) * radius * 0.72
    );
  };

  const tint = (t: number) => {
    // Deepest at the waist, lightest at the flared ends.
    const waist = 1 - Math.abs(t - 0.5) * 2;
    const color = COLOR_LIGHT.clone().lerp(COLOR_MID, Math.pow(waist, 0.8));
    return color.lerp(COLOR_DEEP, Math.pow(waist, 2.6) * 0.85);
  };

  const push = (v: THREE.Vector3, c: THREE.Color) => {
    positions.push(v.x, v.y, v.z);
    colors.push(c.r, c.g, c.b);
  };

  for (let i = 0; i < SEGMENTS; i++) {
    const t0 = i / SEGMENTS;
    const t1 = (i + 1) / SEGMENTS;

    const a = point(t0, -1);
    const b = point(t0, 1);
    const c = point(t1, 1);
    const d = point(t1, -1);

    const c0 = tint(t0);
    const c1 = tint(t1);

    // Two triangles per band, wound so the ribbon reads from the front.
    push(a, c0);
    push(b, c0);
    push(c, c1);

    push(a, c0);
    push(c, c1);
    push(d, c1);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
};

const LogoMark3D = () => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      // No WebGL: leave the static fallback in place.
      return;
    }

    renderer.setClearAlpha(0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

    const geometry = buildRibbon();
    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      flatShading: true,
      metalness: 0.15,
      roughness: 0.55,
      side: THREE.DoubleSide,
    });

    const mark = new THREE.Mesh(geometry, material);
    mark.rotation.set(0.08, -0.42, 0.05);
    scene.add(mark);

    // Key light from the upper left, a cool rim from behind right, and enough
    // ambient that the facets in shadow still separate from the background.
    scene.add(new THREE.AmbientLight("#cfe1ff", 1.35));

    const key = new THREE.DirectionalLight("#ffffff", 2.1);
    key.position.set(-3.4, 4.2, 4.6);
    scene.add(key);

    const rim = new THREE.DirectionalLight("#2f7fd0", 2.4);
    rim.position.set(4.2, -1.6, -3.2);
    scene.add(rim);

    const fill = new THREE.PointLight("#0a5cc0", 12, 18);
    fill.position.set(2.2, 0.4, 3.4);
    scene.add(fill);

    // Frame the mark from its own bounds rather than a hand-picked camera
    // distance: the hero box is tall and narrow on a laptop and short and wide
    // on a phone, and the model has to fill both without cropping at the edges.
    // Measuring the box (not a sphere) keeps the fit tight — a sphere around a
    // tall shape wastes most of the frame.
    geometry.center();
    geometry.computeBoundingBox();
    const bounds = geometry.boundingBox;
    const modelWidth = bounds ? bounds.max.x - bounds.min.x : HEIGHT;
    const modelHeight = bounds ? bounds.max.y - bounds.min.y : HEIGHT;
    /** Share of the frame the mark occupies once fitted. */
    const FILL = 0.94;

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;

      const vFov = (camera.fov * Math.PI) / 180;
      const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
      camera.position.z =
        Math.max(
          modelHeight / 2 / Math.tan(vFov / 2),
          modelWidth / 2 / Math.tan(hFov / 2)
        ) / FILL;
      camera.updateProjectionMatrix();
    };
    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(host);

    // Pointer parallax: the mark leans a little toward the cursor and drifts
    // back when it leaves. Targets are eased every frame, never set directly,
    // so a fast mouse never snaps the model around.
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const onPointerMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      target.x =
        ((event.clientX - (box.left + box.width / 2)) / box.width) * 0.6;
      target.y =
        ((event.clientY - (box.top + box.height / 2)) / box.height) * 0.4;
    };
    const onPointerLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave);
    }

    // Only draw while the mark is actually on screen and the tab is visible.
    let onScreen = true;
    const visibility = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    visibility.observe(host);

    let frame = 0;
    const clock = new THREE.Clock();

    const render = () => {
      current.x += (target.x - current.x) * 0.05;
      current.y += (target.y - current.y) * 0.05;
      mark.rotation.y = -0.35 + current.x;
      mark.rotation.x = 0.1 + current.y;
      renderer.render(scene, camera);
    };

    const loop = () => {
      frame = requestAnimationFrame(loop);
      if (!onScreen || document.hidden) return;

      const t = clock.getElapsedTime();
      // A slow turn plus a shallow bob, so the mark is alive without ever
      // demanding attention away from the headline.
      target.x += 0.0016;
      mark.position.y = Math.sin(t * 0.6) * 0.12;
      render();
    };

    // Draw once straight away rather than waiting on the first frame callback:
    // a tab that loads in the background has rAF paused, and this way the mark
    // is already there when it comes forward. It is also the whole render when
    // motion is reduced.
    render();
    if (!reduced.matches) {
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} aria-hidden className="absolute inset-0" />;
};

export default LogoMark3D;
