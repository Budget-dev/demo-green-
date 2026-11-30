import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface CleaningOrb3DProps {
  accentHex?: string;
  size?: number;
  className?: string;
}

/**
 * Compact 3D Three.js rotating cleanliness crystal & orbiting droplet rings.
 * Used as an interactive 3D emblem inside both Desktop hero and Mobile banner cards.
 */
export function CleaningOrb3D({
  accentHex = '#4A7031',
  size = 112,
  className = '',
}: CleaningOrb3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const targetColorRef = useRef<THREE.Color>(new THREE.Color(accentHex));

  useEffect(() => {
    targetColorRef.current.set(accentHex);
  }, [accentHex]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
    camera.position.z = 4.6;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(3, 5, 5);
    scene.add(keyLight);

    const cluster = new THREE.Group();
    scene.add(cluster);

    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: targetColorRef.current.clone(),
      roughness: 0.15,
      metalness: 0.15,
      transparent: true,
      opacity: 0.88,
      clearcoat: 1,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cluster.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    cluster.add(wireMesh);

    const ringGeo = new THREE.TorusGeometry(1.52, 0.04, 12, 48);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.4,
      transparent: true,
      opacity: 0.78,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    cluster.add(ringMesh);

    const dropletGeo = new THREE.SphereGeometry(0.16, 16, 16);
    const dropletMat = new THREE.MeshStandardMaterial({
      color: 0x84a955,
      emissive: 0x3a5a32,
      emissiveIntensity: 0.35,
    });
    const droplet = new THREE.Mesh(dropletGeo, dropletMat);
    cluster.add(droplet);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      coreMat.color.lerp(targetColorRef.current, 0.06);
      coreMesh.rotation.y = t * 0.65;
      coreMesh.rotation.x = Math.sin(t * 0.5) * 0.25;

      wireMesh.rotation.y = -t * 0.45;
      wireMesh.rotation.z = t * 0.25;

      ringMesh.rotation.z = t * 0.5;
      ringMesh.rotation.y = Math.cos(t * 0.6) * 0.35;

      droplet.position.set(Math.cos(t * 1.8) * 1.52, Math.sin(t * 1.8) * 0.55, Math.sin(t * 1.8) * 1.35);

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      dropletGeo.dispose();
      dropletMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [size]);

  return (
    <div
      ref={mountRef}
      style={{ width: size, height: size }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
