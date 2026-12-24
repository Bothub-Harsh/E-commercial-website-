import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Sculpture3DCanvasProps {
  className?: string;
  interactive?: boolean;
  variant?: 'hero' | 'studio';
}

export const Sculpture3DCanvas: React.FC<Sculpture3DCanvasProps> = ({
  className = '',
  interactive = true,
  variant = 'hero',
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      const t = window.setTimeout(() => setFallback(true), 0);
      return () => window.clearTimeout(t);
    }

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, variant === 'hero' ? 6.4 : 5.8);

    // Vibrant studio lighting rig matching palette
    const ambient = new THREE.AmbientLight('#E9E2FF', 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#4263FF', 2.6);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    const pinkLight = new THREE.PointLight('#FF4FA3', 3.4, 20);
    pinkLight.position.set(-4.2, -1.6, 3.2);
    scene.add(pinkLight);

    const limeLight = new THREE.PointLight('#C5F85C', 2.2, 18);
    limeLight.position.set(3.2, -3.2, 3.0);
    scene.add(limeLight);

    const purpleRim = new THREE.PointLight('#8B5CF6', 2.8, 20);
    purpleRim.position.set(-1.5, 4.2, -2.5);
    scene.add(purpleRim);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Core sculptural iridescent torus knot
    const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.34, 140, 28, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: '#6A5CFF',
      emissive: '#1F1B4A',
      emissiveIntensity: 0.25,
      metalness: 0.55,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.95,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rootGroup.add(knotMesh);

    // Orbiting Neon Lime wireframe ring
    const ringGeo = new THREE.TorusGeometry(2.15, 0.025, 16, 90);
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#C5F85C',
      emissive: '#C5F85C',
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.6,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI * 0.34;
    ring1.rotation.y = Math.PI * 0.16;
    rootGroup.add(ring1);

    // Second tilted Hot Pink ring
    const ring2Geo = new THREE.TorusGeometry(2.48, 0.016, 12, 90);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: '#FF4FA3',
      emissive: '#FF4FA3',
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.4,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    rootGroup.add(ring2);

    // Satellite floating geometric spheres & icosahedrons
    const orbLime = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 32, 32),
      new THREE.MeshStandardMaterial({
        color: '#C5F85C',
        emissive: '#8DB836',
        emissiveIntensity: 0.35,
        metalness: 0.25,
        roughness: 0.2,
      }),
    );
    orbLime.position.set(2.05, 1.05, 0.8);
    rootGroup.add(orbLime);

    const icoPink = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.32, 0),
      new THREE.MeshPhysicalMaterial({
        color: '#FF4FA3',
        metalness: 0.65,
        roughness: 0.18,
        clearcoat: 1,
      }),
    );
    icoPink.position.set(-2.15, -0.85, 0.7);
    rootGroup.add(icoPink);

    const octBlue = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.26, 0),
      new THREE.MeshPhysicalMaterial({
        color: '#4263FF',
        metalness: 0.7,
        roughness: 0.15,
        clearcoat: 1,
      }),
    );
    octBlue.position.set(-1.35, 1.65, -0.4);
    rootGroup.add(octBlue);

    // Pointer + Drag interaction
    let targetRotX = 0.2;
    let targetRotY = -0.3;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      if (isDragging) {
        dragOffsetY += (e.clientX - lastX) * 0.008;
        dragOffsetX += (e.clientY - lastY) * 0.008;
        lastX = e.clientX;
        lastY = e.clientY;
      } else if (e.pointerType === 'mouse') {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotY = nx * 0.85;
        targetRotX = ny * 0.55;
        pinkLight.position.set(-nx * 6, -ny * 4, 3.5);
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    if (interactive) {
      container.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReduced) {
        knotMesh.rotation.x = elapsed * 0.16;
        knotMesh.rotation.y = elapsed * 0.24;
        ring1.rotation.z = elapsed * 0.28;
        ring2.rotation.y = -elapsed * 0.22;

        orbLime.position.y = 1.05 + Math.sin(elapsed * 1.4) * 0.25;
        icoPink.position.y = -0.85 + Math.cos(elapsed * 1.1) * 0.28;
        icoPink.rotation.x = elapsed * 0.5;
        icoPink.rotation.y = elapsed * 0.35;
        octBlue.position.y = 1.65 + Math.sin(elapsed * 0.9 + 1.4) * 0.22;
        octBlue.rotation.y = -elapsed * 0.6;
      }

      rootGroup.rotation.x += (targetRotX + dragOffsetX - rootGroup.rotation.x) * 0.08;
      rootGroup.rotation.y += (targetRotY + dragOffsetY - rootGroup.rotation.y) * 0.08;

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      if (interactive) {
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
      }
      knotGeo.dispose();
      knotMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      orbLime.geometry.dispose();
      (orbLime.material as THREE.Material).dispose();
      icoPink.geometry.dispose();
      (icoPink.material as THREE.Material).dispose();
      octBlue.geometry.dispose();
      (octBlue.material as THREE.Material).dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactive, variant]);

  if (fallback) {
    return (
      <div className={`flex items-center justify-center ${className}`} aria-hidden="true">
        <div className="w-64 h-64 rounded-full bg-electric-gradient opacity-80 blur-[1px] animate-blob" />
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      data-cursor="rotate"
      aria-label="Interactive 3D geometric sculpture — drag to rotate"
      className={`w-full h-full cursor-grab active:cursor-grabbing touch-none ${className}`}
    />
  );
};
