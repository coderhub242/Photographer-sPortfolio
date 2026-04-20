import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Scroll-pinned 3D section: a detailed darkroom scene (enlarger + developing
// trays + vintage tripod + SLR body on a bench). As the user scrolls through
// this section, the camera orbits around the scene in four distinct chapters,
// and the left-side copy cross-fades to match each chapter.

type Chapter = {
  title: string;
  eyebrow: string;
  body: string;
  meta: string;
  focus: 'enlarger' | 'trays' | 'tripod' | 'slr';
};

const chapters: Chapter[] = [
  {
    eyebrow: 'Chapter I · The Enlarger',
    title: 'Light, made patient.',
    body: 'Every print in the archive begins here — a Durst 138S built in Trieste in 1961, rebuilt by Eleanor with a fresh condenser head in 2004. A single exposure can take four minutes; a good one, fourteen.',
    meta: 'Durst 138S · Condenser head · Schneider 150mm',
    focus: 'enlarger',
  },
  {
    eyebrow: 'Chapter II · The Trays',
    title: 'Developer, stop, fix.',
    body: 'Three trays of chemistry at twenty degrees exactly. The image arrives slowly, like a memory being coaxed from a forgotten drawer. This is the minute in which a photograph becomes a photograph.',
    meta: 'Ilford ID-11 · Indicator stop · Ilford Rapid fixer',
    focus: 'trays',
  },
  {
    eyebrow: 'Chapter III · The Tripod',
    title: 'Stillness, for hire.',
    body: 'A Gitzo wooden tripod from 1978, inherited from a portrait photographer in Naples. It has been on every assignment since 2006, and it has never once let the picture down.',
    meta: 'Gitzo · Teak & brass · 4kg · steadfast',
    focus: 'tripod',
  },
  {
    eyebrow: 'Chapter IV · The Companion',
    title: 'An old friend.',
    body: 'The camera that began it all — a 1984 Leica M6, gifted by Eleanor\'s grandfather on her eighteenth birthday. It has exposed more than fourteen hundred rolls of film, and its meter still reads within a third of a stop.',
    meta: 'Leica M6 · Summicron 50mm f/2 · 1984',
    focus: 'slr',
  },
];

export default function DarkroomScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0); // 0 → 1 across the whole section

  // --- Three.js setup ----------------------------------------------------
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth, h = mount.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x15100c, 0.05);

    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x120c08, 1);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mount.appendChild(renderer.domElement);

    // Lighting — moody safelight (red) + warm tungsten accent --------------
    const safelight = new THREE.PointLight(0xd14a2a, 2.5, 12, 1.4);
    safelight.position.set(0, 3.5, 0);
    scene.add(safelight);

    const tungsten = new THREE.SpotLight(0xffb76b, 2.8, 14, Math.PI / 4, 0.55, 1.2);
    tungsten.position.set(3, 5, 4);
    tungsten.target.position.set(0, 0, 0);
    tungsten.castShadow = true;
    tungsten.shadow.mapSize.set(1024, 1024);
    scene.add(tungsten);
    scene.add(tungsten.target);

    const rim = new THREE.PointLight(0x6688aa, 0.6, 10);
    rim.position.set(-4, 2, -3);
    scene.add(rim);

    scene.add(new THREE.AmbientLight(0x3a2418, 0.3));

    // Shared materials
    const wood = new THREE.MeshPhysicalMaterial({ color: 0x4a2e18, roughness: 0.7, metalness: 0.1, clearcoat: 0.2 });
    const darkWood = new THREE.MeshPhysicalMaterial({ color: 0x2a180c, roughness: 0.85, metalness: 0.05 });
    const chrome = new THREE.MeshPhysicalMaterial({ color: 0xe6dfd0, roughness: 0.22, metalness: 1.0, clearcoat: 0.7 });
    const darkMetal = new THREE.MeshPhysicalMaterial({ color: 0x1a1410, roughness: 0.4, metalness: 0.85 });
    const brass = new THREE.MeshPhysicalMaterial({ color: 0xc9a961, roughness: 0.3, metalness: 1.0, clearcoat: 0.6 });
    const paper = new THREE.MeshStandardMaterial({ color: 0xf4ecd8, roughness: 0.95 });

    // ---- Bench (floor) ---------------------------------------------------
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(14, 0.25, 7),
      wood
    );
    bench.position.y = -1.5;
    bench.receiveShadow = true;
    scene.add(bench);

    // Back wall (suggested)
    const wall = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 10),
      new THREE.MeshStandardMaterial({ color: 0x1a0f08, roughness: 1 })
    );
    wall.position.set(0, 1.5, -3.5);
    wall.receiveShadow = true;
    scene.add(wall);

    // ---- Object 1: Enlarger (at x = -4) ---------------------------------
    const enlarger = new THREE.Group();
    enlarger.position.set(-4, -1.38, -0.5);

    // Base plate
    const baseplate = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.08, 1.2),
      darkMetal
    );
    baseplate.position.y = 0.04;
    baseplate.castShadow = true;
    enlarger.add(baseplate);

    // Vertical column
    const column = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 3.2, 0.12),
      chrome
    );
    column.position.set(-0.55, 1.7, -0.4);
    column.castShadow = true;
    enlarger.add(column);

    // Column backing
    const colBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 3.2, 0.05),
      darkMetal
    );
    colBack.position.set(-0.55, 1.7, -0.5);
    enlarger.add(colBack);

    // Head housing (rectangular)
    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.7, 0.8),
      darkMetal
    );
    head.position.set(0, 2.6, -0.3);
    head.castShadow = true;
    enlarger.add(head);

    // Lamp housing (cylinder on top)
    const lamp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.35, 0.4, 24),
      chrome
    );
    lamp.position.set(0, 3.1, -0.3);
    lamp.castShadow = true;
    enlarger.add(lamp);

    // Bellows (taper)
    const bellowGeom = new THREE.CylinderGeometry(0.28, 0.22, 0.5, 16, 8, true);
    const bellows = new THREE.Mesh(
      bellowGeom,
      new THREE.MeshStandardMaterial({ color: 0x0a0604, roughness: 0.95 })
    );
    // Add ridges to bellows via scaled ring torus
    bellows.position.set(0, 2.15, -0.3);
    enlarger.add(bellows);
    for (let i = 0; i < 5; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.26 - i * 0.012, 0.02, 8, 24),
        darkMetal
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, 2.35 - i * 0.1, -0.3);
      enlarger.add(ring);
    }

    // Lens at bottom
    const enlargerLens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.2, 24),
      chrome
    );
    enlargerLens.position.set(0, 1.85, -0.3);
    enlarger.add(enlargerLens);

    // Glowing lamp beam (cone, translucent)
    const beam = new THREE.Mesh(
      new THREE.ConeGeometry(0.6, 1.7, 24, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffd9a0,
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    beam.position.set(0, 1.0, -0.3);
    enlarger.add(beam);

    // Print paper on baseplate
    const printPaper = new THREE.Mesh(
      new THREE.PlaneGeometry(0.7, 0.9),
      paper
    );
    printPaper.rotation.x = -Math.PI / 2;
    printPaper.position.set(0, 0.085, -0.3);
    enlarger.add(printPaper);

    // Knobs on head
    for (let i = 0; i < 2; i++) {
      const knob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 0.1, 20),
        brass
      );
      knob.rotation.z = Math.PI / 2;
      knob.position.set(-0.48, 2.6 + i * 0.2 - 0.1, -0.3);
      enlarger.add(knob);
    }

    scene.add(enlarger);

    // ---- Object 2: Developing Trays (at x = -0.5) -----------------------
    const traysGroup = new THREE.Group();
    traysGroup.position.set(-0.5, -1.38, 0);

    const trayColors = [0x2a1f15, 0x2a1f15, 0x2a1f15];
    const liquidColors = [0x3a2818, 0xe0c890, 0x1a2838];
    for (let i = 0; i < 3; i++) {
      const tray = new THREE.Mesh(
        new THREE.BoxGeometry(1.0, 0.15, 0.7),
        new THREE.MeshPhysicalMaterial({ color: trayColors[i], roughness: 0.7, metalness: 0.1 })
      );
      tray.position.set(i * 1.1 - 1.1, 0.08, 0);
      tray.castShadow = true;
      tray.receiveShadow = true;
      traysGroup.add(tray);

      // Liquid inside (slightly inset, lower, glossy)
      const liquid = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.1, 0.6),
        new THREE.MeshPhysicalMaterial({
          color: liquidColors[i],
          roughness: 0.05,
          metalness: 0.0,
          transmission: 0.3,
          clearcoat: 1.0,
          clearcoatRoughness: 0.02,
          ior: 1.33,
        })
      );
      liquid.position.set(i * 1.1 - 1.1, 0.13, 0);
      traysGroup.add(liquid);

      // Small label
      const label = new THREE.Mesh(
        new THREE.PlaneGeometry(0.3, 0.08),
        new THREE.MeshBasicMaterial({ color: 0xf4ecd8 })
      );
      label.rotation.x = -Math.PI / 2;
      label.position.set(i * 1.1 - 1.1, 0.16, 0.33);
      traysGroup.add(label);
    }

    // Floating print emerging from first tray
    const floatingPrint = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.65),
      new THREE.MeshStandardMaterial({ color: 0xd8caa8, roughness: 0.8 })
    );
    floatingPrint.rotation.x = -Math.PI / 2;
    floatingPrint.position.set(-1.1, 0.18, 0);
    traysGroup.add(floatingPrint);

    // Tongs
    const tongs = new THREE.Group();
    const tongArm1 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.5), darkMetal);
    tongArm1.position.z = -0.15;
    const tongArm2 = tongArm1.clone();
    tongArm2.position.set(0.04, 0, -0.15);
    tongs.add(tongArm1, tongArm2);
    tongs.position.set(0.7, 0.25, 0);
    tongs.rotation.z = -0.3;
    traysGroup.add(tongs);

    scene.add(traysGroup);

    // ---- Object 3: Tripod (at x = 3) ------------------------------------
    const tripod = new THREE.Group();
    tripod.position.set(3, -1.4, -0.5);

    // Three legs
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      const legGroup = new THREE.Group();
      // Upper leg segment
      const leg1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 1.2, 0.06),
        wood
      );
      leg1.position.y = 0.6;
      legGroup.add(leg1);
      // Lower leg segment (thinner)
      const leg2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 1.2, 0.05),
        wood
      );
      leg2.position.y = 1.7;
      legGroup.add(leg2);
      // Brass joint
      const joint = new THREE.Mesh(
        new THREE.CylinderGeometry(0.07, 0.07, 0.1, 20),
        brass
      );
      joint.position.y = 1.15;
      legGroup.add(joint);
      // Foot
      const foot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.07, 0.08, 16),
        brass
      );
      foot.position.y = 0;
      legGroup.add(foot);

      // Angle legs outward
      legGroup.position.set(Math.cos(angle) * 0.4, 0, Math.sin(angle) * 0.4);
      legGroup.rotation.z = Math.cos(angle) * 0.18;
      legGroup.rotation.x = -Math.sin(angle) * 0.18;
      legGroup.castShadow = true;
      tripod.add(legGroup);
    }

    // Head platform
    const tripHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.18, 0.15, 20),
      brass
    );
    tripHead.position.y = 2.3;
    tripod.add(tripHead);

    // Ball joint
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 24), chrome);
    ball.position.y = 2.45;
    tripod.add(ball);

    // Quick-release plate
    const qr = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.06, 0.25), darkMetal);
    qr.position.y = 2.58;
    tripod.add(qr);

    // Pan handle
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 16), darkMetal);
    handle.position.set(0.2, 2.42, 0.2);
    handle.rotation.z = -0.5;
    tripod.add(handle);

    scene.add(tripod);

    // ---- Object 4: SLR on bench (at x = 5.5) -----------------------------
    const slr = new THREE.Group();
    slr.position.set(5.2, -1.25, 0);
    slr.rotation.y = -0.4;

    const slrBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.75, 0.5),
      new THREE.MeshPhysicalMaterial({ color: 0x0e0a07, roughness: 0.9, metalness: 0.1 })
    );
    slrBody.castShadow = true;
    slr.add(slrBody);

    const slrTop = new THREE.Mesh(
      new THREE.BoxGeometry(1.32, 0.15, 0.52),
      chrome
    );
    slrTop.position.y = 0.45;
    slr.add(slrTop);

    // Prism hump
    const prism = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.28, 4),
      chrome
    );
    prism.rotation.y = Math.PI / 4;
    prism.position.set(0, 0.65, 0);
    slrBody.add(prism);

    // Lens
    const slrLens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.25, 0.4, 32),
      darkMetal
    );
    slrLens.rotation.x = Math.PI / 2;
    slrLens.position.z = 0.45;
    slr.add(slrLens);

    const slrFrontRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.08, 32),
      chrome
    );
    slrFrontRing.rotation.x = Math.PI / 2;
    slrFrontRing.position.z = 0.68;
    slr.add(slrFrontRing);

    const slrGlass = new THREE.Mesh(
      new THREE.CircleGeometry(0.18, 32),
      new THREE.MeshPhysicalMaterial({
        color: 0x0a1820,
        roughness: 0.02,
        metalness: 0.1,
        transmission: 0.4,
        clearcoat: 1.0,
        emissive: 0x102838,
        emissiveIntensity: 0.3,
      })
    );
    slrGlass.position.z = 0.725;
    slr.add(slrGlass);

    // Dials
    const d1 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 32), chrome);
    d1.position.set(0.45, 0.55, 0);
    slr.add(d1);
    const d2 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 32), chrome);
    d2.position.set(-0.45, 0.55, 0);
    slr.add(d2);

    scene.add(slr);

    // ---- Safelight bulb fixture above scene ------------------------------
    const fixture = new THREE.Mesh(
      new THREE.ConeGeometry(0.4, 0.4, 16, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.8, side: THREE.DoubleSide })
    );
    fixture.position.set(0, 3.8, 0);
    fixture.rotation.x = Math.PI;
    scene.add(fixture);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xff6030 })
    );
    bulb.position.set(0, 3.55, 0);
    scene.add(bulb);

    // ---- Camera target definitions --------------------------------------
    const targets = {
      enlarger: { pos: new THREE.Vector3(-5.5, 1.2, 3.2), look: new THREE.Vector3(-4, 0.6, -0.3) },
      trays:    { pos: new THREE.Vector3(-0.5, 1.5, 3.2), look: new THREE.Vector3(-0.5, -0.8, 0) },
      tripod:   { pos: new THREE.Vector3(1.2, 1.0, 3.5),  look: new THREE.Vector3(3, 0.4, -0.3) },
      slr:      { pos: new THREE.Vector3(6.5, 0.6, 2.8),  look: new THREE.Vector3(5.2, -0.9, 0) },
    };
    // Initial
    camera.position.copy(targets.enlarger.pos);
    camera.lookAt(targets.enlarger.look);

    // Smoothed camera state
    const camState = {
      pos: camera.position.clone(),
      look: targets.enlarger.look.clone(),
      target: { pos: targets.enlarger.pos.clone(), look: targets.enlarger.look.clone() },
    };
    // Expose setter via custom event (so React → Three can push targets)
    (mount as any).__setTarget = (key: Chapter['focus']) => {
      camState.target.pos = targets[key].pos.clone();
      camState.target.look = targets[key].look.clone();
    };
    (mount as any).__setProgress = (_p: number) => {
      // Add a slow orbit offset based on section progress for parallax flavour.
      (mount as any).__progress = _p;
    };

    // Dust particles
    const pCount = 180;
    const pGeom = new THREE.BufferGeometry();
    const pArr = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pArr[i * 3] = (Math.random() - 0.5) * 14;
      pArr[i * 3 + 1] = Math.random() * 5 - 1;
      pArr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    pGeom.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
    const dust = new THREE.Points(
      pGeom,
      new THREE.PointsMaterial({ color: 0xd14a2a, size: 0.04, transparent: true, opacity: 0.5, sizeAttenuation: true })
    );
    scene.add(dust);

    // Only render when the section is on-screen (IntersectionObserver).
    // Start true so the first frame always renders even before IO fires.
    let visible = true;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { visible = e.isIntersecting; }),
      { threshold: 0, rootMargin: '200px 0px' }
    );
    io.observe(mount);

    const clock = new THREE.Clock();
    let rafId = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible) return; // skip render when off-screen
      const t = clock.getElapsedTime();

      // Smoothly interpolate camera
      camState.pos.lerp(camState.target.pos, 0.045);
      camState.look.lerp(camState.target.look, 0.045);
      const p = (mount as any).__progress ?? 0;
      const orbit = p * Math.PI * 0.12;
      camera.position.set(
        camState.pos.x + Math.sin(t * 0.2) * 0.15 + Math.sin(orbit) * 0.4,
        camState.pos.y + Math.sin(t * 0.3) * 0.05,
        camState.pos.z + Math.cos(orbit) * 0.2
      );
      camera.lookAt(camState.look);

      // Animate little details
      beam.material.opacity = 0.1 + Math.sin(t * 2) * 0.03;
      bulb.scale.setScalar(1 + Math.sin(t * 3) * 0.04);
      safelight.intensity = 2.5 + Math.sin(t * 2) * 0.2;

      floatingPrint.position.y = 0.18 + Math.sin(t * 1.2) * 0.015;

      // Dust
      const arr = dust.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pCount; i++) {
        arr.array[i * 3 + 1] = (arr.array[i * 3 + 1] as number) + 0.003;
        if ((arr.array[i * 3 + 1] as number) > 4) arr.array[i * 3 + 1] = -1;
      }
      arr.needsUpdate = true;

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
      scene.traverse((o: any) => {
        if (o.geometry) o.geometry.dispose?.();
        if (o.material) {
          if (Array.isArray(o.material)) o.material.forEach((m: any) => m.dispose?.());
          else o.material.dispose?.();
        }
      });
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  // --- Scroll handler (rAF-throttled, only setState when value changes) ---
  useEffect(() => {
    const section = sectionRef.current;
    const mount = mountRef.current;
    if (!section || !mount) return;

    let ticking = false;
    let lastIdx = -1;
    let lastP = -1;

    const update = () => {
      ticking = false;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;

      // Only rerender when progress changes meaningfully (~1%)
      if (Math.abs(p - lastP) > 0.01) {
        setProgress(p);
        lastP = p;
      }
      const idx = Math.min(chapters.length - 1, Math.floor(p * chapters.length));
      if (idx !== lastIdx) {
        setActive(idx);
        lastIdx = idx;
        (mount as any).__setTarget?.(chapters[idx].focus);
      }
      (mount as any).__setProgress?.(p);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="studio"
      className="relative bg-ink text-cream"
      style={{ height: '400vh' }} // tall scrollable container; sticky inside
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* 3D canvas fills entire section */}
        <div ref={mountRef} className="absolute inset-0" />

        {/* Dark red safelight vignette overlay */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 10%, rgba(209,74,42,0.18) 0%, transparent 55%), radial-gradient(ellipse at center, transparent 40%, rgba(10,6,4,0.55) 100%)',
          }}
        />

        {/* Film grain layer */}
        <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='250' height='250' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Left side: animated copy that swaps per chapter */}
        <div className="relative z-10 h-full grid grid-cols-1 lg:grid-cols-2 items-center max-w-7xl mx-auto px-6 md:px-12">
          <div className="relative">
            {chapters.map((c, i) => (
              <article
                key={i}
                className="absolute inset-0 flex flex-col justify-center transition-all duration-700 ease-out"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform: `translateY(${i === active ? '0px' : i < active ? '-40px' : '40px'})`,
                  pointerEvents: i === active ? 'auto' : 'none',
                }}
              >
                <div className="font-mono text-[10px] tracking-[0.5em] uppercase text-rust">{c.eyebrow}</div>
                <h2 className="font-display italic text-5xl md:text-7xl mt-4 leading-[0.95] text-cream">
                  {c.title}
                </h2>
                <div className="mt-6 w-20 h-px bg-gold" />
                <p className="font-serif text-lg md:text-xl text-cream/80 mt-6 leading-relaxed max-w-lg">
                  {c.body}
                </p>
                <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold mt-8">
                  {c.meta}
                </div>
              </article>
            ))}
            {/* Spacer for layout */}
            <div className="opacity-0 pointer-events-none">
              <h2 className="font-display italic text-5xl md:text-7xl">Placeholder</h2>
              <p className="font-serif text-lg md:text-xl mt-6 leading-relaxed max-w-lg">
                Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>

          {/* Right side: chapter navigator + scroll progress */}
          <div className="hidden lg:flex flex-col items-end gap-8">
            <div className="flex flex-col gap-5 w-full max-w-[260px]">
              {chapters.map((c, i) => (
                <div
                  key={i}
                  className={`transition-all duration-500 ${i === active ? 'opacity-100' : 'opacity-40'}`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-px transition-all duration-500 ${i === active ? 'w-16 bg-gold' : 'w-6 bg-cream/40'}`}
                    />
                    <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-cream/80">
                      {String(i + 1).padStart(2, '0')} · {c.focus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="w-full max-w-[260px]">
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold mb-2">Progress</div>
              <div className="w-full h-[2px] bg-cream/20 relative overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-full bg-gold transition-all"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
              <div className="mt-2 font-mono text-[10px] tracking-[0.3em] text-cream/50">
                {Math.round(progress * 100)}% · The Darkroom
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 font-mono text-[10px] tracking-[0.4em] uppercase text-cream/60">
          {active < chapters.length - 1 ? '↓ Keep scrolling · Develop the story' : '↓ End of darkroom'}
        </div>

        {/* Chapter counter top-left */}
        <div className="absolute top-6 left-6 z-10 font-mono text-[10px] tracking-[0.4em] uppercase text-cream/70">
          Interlude · {String(active + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}
        </div>
      </div>
    </section>
  );
}
