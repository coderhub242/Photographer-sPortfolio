import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// A rotating 3D film reel for the About section.
export default function FilmReel3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const w = mount.clientWidth, h = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 1, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xf4ecd8, 0.7));
    const dl = new THREE.DirectionalLight(0xffd9a8, 1.2);
    dl.position.set(3, 4, 5);
    scene.add(dl);
    const rim = new THREE.PointLight(0xb8502e, 0.8, 10);
    rim.position.set(-3, -2, -2);
    scene.add(rim);

    const reelGroup = new THREE.Group();

    // Outer rim
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x2b1f15, roughness: 0.6, metalness: 0.5 });
    const outer = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.08, 16, 64), rimMat);
    reelGroup.add(outer);

    // Inner rim
    const inner = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.06, 16, 40), rimMat);
    reelGroup.add(inner);

    // Hub
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.2, 24),
      new THREE.MeshStandardMaterial({ color: 0xc9a961, roughness: 0.3, metalness: 0.9 })
    );
    hub.rotation.x = Math.PI / 2;
    reelGroup.add(hub);

    // Spokes
    for (let i = 0; i < 6; i++) {
      const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 1.15, 0.05),
        rimMat
      );
      spoke.position.y = 0.58;
      const holder = new THREE.Group();
      holder.rotation.z = (i / 6) * Math.PI * 2;
      holder.add(spoke);
      reelGroup.add(holder);
    }

    // Film strip wound around
    const filmMat = new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.9, side: THREE.DoubleSide });
    for (let r = 0; r < 6; r++) {
      const film = new THREE.Mesh(
        new THREE.TorusGeometry(1.3 - r * 0.12, 0.015, 8, 48),
        filmMat
      );
      film.position.z = (r - 3) * 0.02;
      reelGroup.add(film);
    }

    reelGroup.rotation.x = -0.2;
    reelGroup.rotation.y = 0.3;
    scene.add(reelGroup);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { visible = e.isIntersecting; }),
      { threshold: 0, rootMargin: '200px 0px' }
    );
    io.observe(mount);

    let rafId = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();
      reelGroup.rotation.z = t * 0.5;
      reelGroup.rotation.y = 0.3 + Math.sin(t * 0.3) * 0.15;
      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => {
      if (!mount) return;
      const nw = mount.clientWidth, nh = mount.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" />;
}
