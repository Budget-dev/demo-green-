import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SparkleCanvas3DProps {
  accentHex?: string;
  density?: number;
  className?: string;
}

/**
 * Interactive Three.js 3D sparkle & clean water-droplet particle field.
 * Reacts smoothly to pointer movement and shifts accent tint per service banner.
 */
export function SparkleCanvas3D({
  accentHex = '#4A7031',
  density = 32,
  className = '',
}: SparkleCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const accentColorRef = useRef<THREE.Color>(new THREE.Color(accentHex));

  useEffect(() => {
    accentColorRef.current.set(accentHex);
  }, [accentHex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 480;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 11;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 8, 10);
    scene.add(dirLight);

    const group = new THREE.Group();
    scene.add(group);

    const crystalGeo = new THREE.OctahedronGeometry(0.24, 0);
    const bubbleGeo = new THREE.SphereGeometry(0.14, 16, 16);
    const ringGeo = new THREE.TorusGeometry(0.32, 0.035, 10, 28);

    const dynamicMaterials: THREE.MeshPhysicalMaterial[] = [];

    interface ParticleMeta {
      mesh: THREE.Mesh;
      baseX: number;
      baseY: number;
      baseZ: number;
      speed: number;
      phase: number;
      rotSpeed: number;
      isAccent: boolean;
    }

    const particles: ParticleMeta[] = [];

    for (let i = 0; i < density; i++) {
      const isAccent = i % 3 !== 0;
      const mat = new THREE.MeshPhysicalMaterial({
        color: isAccent ? accentColorRef.current.clone() : new THREE.Color('#ffffff'),
        transparent: true,
        opacity: isAccent ? 0.55 : 0.72,
        roughness: 0.12,
        metalness: 0.1,
        transmission: 0.35,
      });
      dynamicMaterials.push(mat);

      const mod = i % 5;
      const geo = mod === 0 ? ringGeo : mod % 2 === 0 ? crystalGeo : bubbleGeo;
      const mesh = new THREE.Mesh(geo, mat);

      const spreadX = (Math.random() - 0.5) * 16;
      const spreadY = (Math.random() - 0.5) * 8;
      const spreadZ = (Math.random() - 0.5) * 4;
      const scale = 0.55 + Math.random() * 0.9;

      mesh.position.set(spreadX, spreadY, spreadZ);
      mesh.scale.setScalar(scale);
      group.add(mesh);

      particles.push({
        mesh,
        baseX: spreadX,
        baseY: spreadY,
        baseZ: spreadZ,
        speed: 0.4 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        isAccent,
      });
    }

    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer?.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.y += (pointerX * 0.16 - group.rotation.y) * 0.04;
      group.rotation.x += (-pointerY * 0.12 - group.rotation.x) * 0.04;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.mesh.position.y = p.baseY + Math.sin(t * p.speed + p.phase) * 0.42;
        p.mesh.position.x = p.baseX + Math.cos(t * p.speed * 0.7 + p.phase) * 0.22;
        p.mesh.rotation.x += p.rotSpeed;
        p.mesh.rotation.y += p.rotSpeed * 1.2;

        if (p.isAccent) {
          const mat = p.mesh.material as THREE.MeshPhysicalMaterial;
          mat.color.lerp(accentColorRef.current, 0.05);
        }
      }

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      crystalGeo.dispose();
      bubbleGeo.dispose();
      ringGeo.dispose();
      dynamicMaterials.forEach((m) => m.dispose());
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [density]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}
