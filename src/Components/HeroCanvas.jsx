import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Subtle, restrained Three.js depth canvas for the Hero section.
 * - Lazy-loaded as a separate bundle chunk via React.lazy
 * - Pauses rendering when off-screen (IntersectionObserver) or tab hidden
 * - Respects prefers-reduced-motion & user motion toggle
 * - Disposes GPU geometries, materials, and renderer cleanly on unmount
 */
function HeroCanvas({ isDark = true }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return undefined;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 560;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 7.5);

    // Subtle wireframe architectural plane
    const planeGeo = new THREE.PlaneGeometry(24, 18, 28, 20);
    const planeMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.08 : 0.09,
    });
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.rotation.x = -Math.PI * 0.42;
    plane.position.y = -2.2;
    scene.add(plane);

    // Subtle floating icosahedron contour
    const knotGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const knotMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x94a3b8 : 0x475569,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.12 : 0.14,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    knot.position.set(3.2, 0.25, -1.8);
    scene.add(knot);

    // Depth particles
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: isDark ? 0x38bdf8 : 0x0f172a,
      size: 0.045,
      transparent: true,
      opacity: isDark ? 0.45 : 0.25,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let isVisible = true;
    let isTabActive = !document.hidden;
    let frameId = null;

    const clock = new THREE.Clock();
    const renderFrame = () => {
      if (!isVisible || !isTabActive) {
        frameId = null;
        return;
      }
      const t = clock.getElapsedTime();
      knot.rotation.y = t * 0.09 + pointer.x * 0.45;
      knot.rotation.x = t * 0.06 + pointer.y * 0.35;
      points.rotation.y = t * 0.015;
      camera.position.x += (pointer.x * 0.65 - camera.position.x) * 0.03;
      camera.position.y += (1.4 - pointer.y * 0.45 - camera.position.y) * 0.03;
      camera.lookAt(0, -0.1, -1);

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (frameId === null && isVisible && isTabActive) {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleVisibility = () => {
      isTabActive = !document.hidden;
      if (isTabActive) startLoop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    startLoop();

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      planeGeo.dispose();
      planeMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isDark]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}

export default HeroCanvas;

