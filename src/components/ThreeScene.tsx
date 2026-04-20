import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Builds a highly detailed retro 35mm rangefinder camera using only Three.js
// primitives — rounded body via extrude geometry, proper chrome finishing,
// knurled dials, multi-element lens, accessory shoe, engraved brand plate,
// and a leather grain bump-like roughness pattern.
function buildVintageCamera() {
  const group = new THREE.Group();

  // Materials -------------------------------------------------------------
  const leather = new THREE.MeshPhysicalMaterial({
    color: 0x15100c,
    roughness: 0.92,
    metalness: 0.05,
    clearcoat: 0.1,
    clearcoatRoughness: 0.8,
    sheen: 0.3,
    sheenColor: 0x3a2a1c,
  });

  const chrome = new THREE.MeshPhysicalMaterial({
    color: 0xe8e0d0,
    roughness: 0.18,
    metalness: 1.0,
    clearcoat: 0.7,
    clearcoatRoughness: 0.15,
    envMapIntensity: 1.2,
  });

  const darkMetal = new THREE.MeshPhysicalMaterial({
    color: 0x1a1512,
    roughness: 0.35,
    metalness: 0.9,
    clearcoat: 0.4,
  });

  const brass = new THREE.MeshPhysicalMaterial({
    color: 0xc9a961,
    roughness: 0.28,
    metalness: 1.0,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x0a1820,
    roughness: 0.02,
    metalness: 0.1,
    transmission: 0.4,
    thickness: 0.5,
    ior: 1.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.0,
    emissive: 0x102838,
    emissiveIntensity: 0.25,
  });

  const redAccent = new THREE.MeshPhysicalMaterial({
    color: 0xb8502e,
    roughness: 0.4,
    metalness: 0.55,
    clearcoat: 0.8,
  });

  // ---- Body (rounded rectangle extruded) --------------------------------
  const bodyShape = new THREE.Shape();
  const bw = 2.8, bh = 1.55, br = 0.12;
  bodyShape.moveTo(-bw / 2 + br, -bh / 2);
  bodyShape.lineTo(bw / 2 - br, -bh / 2);
  bodyShape.quadraticCurveTo(bw / 2, -bh / 2, bw / 2, -bh / 2 + br);
  bodyShape.lineTo(bw / 2, bh / 2 - br);
  bodyShape.quadraticCurveTo(bw / 2, bh / 2, bw / 2 - br, bh / 2);
  bodyShape.lineTo(-bw / 2 + br, bh / 2);
  bodyShape.quadraticCurveTo(-bw / 2, bh / 2, -bw / 2, bh / 2 - br);
  bodyShape.lineTo(-bw / 2, -bh / 2 + br);
  bodyShape.quadraticCurveTo(-bw / 2, -bh / 2, -bw / 2 + br, -bh / 2);

  const bodyGeom = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 1.0,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 8,
    curveSegments: 24,
  });
  bodyGeom.center();
  const body = new THREE.Mesh(bodyGeom, leather);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Chrome top plate (extruded rounded bar)
  const topShape = new THREE.Shape();
  const tw = 2.85, th = 0.35, tr = 0.08;
  topShape.moveTo(-tw / 2 + tr, -th / 2);
  topShape.lineTo(tw / 2 - tr, -th / 2);
  topShape.quadraticCurveTo(tw / 2, -th / 2, tw / 2, -th / 2 + tr);
  topShape.lineTo(tw / 2, th / 2 - tr);
  topShape.quadraticCurveTo(tw / 2, th / 2, tw / 2 - tr, th / 2);
  topShape.lineTo(-tw / 2 + tr, th / 2);
  topShape.quadraticCurveTo(-tw / 2, th / 2, -tw / 2, th / 2 - tr);
  topShape.lineTo(-tw / 2, -th / 2 + tr);
  topShape.quadraticCurveTo(-tw / 2, -th / 2, -tw / 2 + tr, -th / 2);
  const topGeom = new THREE.ExtrudeGeometry(topShape, {
    depth: 1.02, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 6, curveSegments: 24,
  });
  topGeom.center();
  const top = new THREE.Mesh(topGeom, chrome);
  top.position.y = 0.95;
  top.castShadow = true;
  group.add(top);

  // Bottom plate
  const bottom = new THREE.Mesh(topGeom.clone(), chrome);
  bottom.position.y = -0.95;
  bottom.castShadow = true;
  group.add(bottom);

  // ---- Knurled shutter-speed dial ---------------------------------------
  const makeKnurledDial = (radius: number, height: number, teeth: number) => {
    const g = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, height, 48),
      chrome
    );
    g.add(core);
    // Knurl teeth around edge (shared geometry for perf)
    const toothGeom = new THREE.BoxGeometry(0.015, height * 0.9, 0.04);
    for (let i = 0; i < teeth; i++) {
      const angle = (i / teeth) * Math.PI * 2;
      const tooth = new THREE.Mesh(toothGeom, chrome);
      tooth.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
      tooth.rotation.y = -angle;
      g.add(tooth);
    }
    // Dark top engraving
    const engrave = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.75, radius * 0.75, height * 0.15, 32),
      darkMetal
    );
    engrave.position.y = height / 2 + 0.001;
    g.add(engrave);
    return g;
  };

  // Shutter-speed dial (right)
  const speedDial = makeKnurledDial(0.24, 0.18, 24);
  speedDial.position.set(0.95, 1.18, 0);
  group.add(speedDial);

  // Rewind knob (left)
  const rewindDial = makeKnurledDial(0.22, 0.22, 24);
  rewindDial.position.set(-1.1, 1.2, 0);
  group.add(rewindDial);
  // Rewind crank on top
  const crankArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 0.03, 0.06),
    chrome
  );
  crankArm.position.set(-1.02, 1.33, 0);
  group.add(crankArm);
  const crankKnob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.08, 16),
    chrome
  );
  crankKnob.position.set(-0.92, 1.38, 0);
  group.add(crankKnob);

  // Film counter window
  const counterWin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.04, 32),
    new THREE.MeshPhysicalMaterial({
      color: 0xf4ecd8, roughness: 0.1, metalness: 0.0, transmission: 0.6, ior: 1.4,
    })
  );
  counterWin.position.set(0.55, 1.12, 0);
  group.add(counterWin);

  // Shutter release button (red accent ring)
  const shutterRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.05, 32),
    chrome
  );
  shutterRing.position.set(1.35, 1.12, 0);
  group.add(shutterRing);
  const shutterBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.07, 24),
    redAccent
  );
  shutterBtn.position.set(1.35, 1.16, 0);
  group.add(shutterBtn);

  // Accessory hot-shoe
  const shoe = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.06, 0.3),
    chrome
  );
  shoe.position.set(0, 1.18, 0);
  group.add(shoe);
  const shoeInner = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.04, 0.2),
    darkMetal
  );
  shoeInner.position.set(0, 1.21, 0);
  group.add(shoeInner);

  // Viewfinder window (front) + rear eyepiece
  const vfFront = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.18, 0.05),
    glass
  );
  vfFront.position.set(-0.7, 1.0, 0.52);
  group.add(vfFront);
  const vfBezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.44, 0.24, 0.02),
    chrome
  );
  vfBezel.position.set(-0.7, 1.0, 0.535);
  group.add(vfBezel);

  // Rangefinder window
  const rfWin = new THREE.Mesh(
    new THREE.CircleGeometry(0.09, 32),
    glass
  );
  rfWin.position.set(0.25, 1.02, 0.541);
  group.add(rfWin);
  const rfBezel = new THREE.Mesh(
    new THREE.RingGeometry(0.09, 0.115, 32),
    chrome
  );
  rfBezel.position.set(0.25, 1.02, 0.54);
  group.add(rfBezel);

  // Rear eyepiece
  const eye = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.14, 0.04),
    darkMetal
  );
  eye.position.set(-0.7, 1.0, -0.52);
  group.add(eye);

  // ---- Lens (multi-element) ---------------------------------------------
  const lensGroup = new THREE.Group();
  // Mount flange
  const flange = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.62, 0.08, 48),
    chrome
  );
  flange.rotation.x = Math.PI / 2;
  flange.position.z = 0.54;
  lensGroup.add(flange);

  // Aperture ring (knurled)
  const apRingCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.58, 0.18, 48),
    darkMetal
  );
  apRingCore.rotation.x = Math.PI / 2;
  apRingCore.position.z = 0.68;
  lensGroup.add(apRingCore);
  // Aperture ring teeth (shared geometry + shared material for instancing perf)
  const apToothGeom = new THREE.BoxGeometry(0.015, 0.17, 0.01);
  const APERTURE_TEETH = 32;
  for (let i = 0; i < APERTURE_TEETH; i++) {
    const a = (i / APERTURE_TEETH) * Math.PI * 2;
    const t = new THREE.Mesh(apToothGeom, chrome);
    t.position.set(Math.cos(a) * 0.58, Math.sin(a) * 0.58, 0.68);
    t.rotation.z = a;
    lensGroup.add(t);
  }

  // Focus ring (wider, knurled)
  const focusCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 0.28, 48),
    new THREE.MeshPhysicalMaterial({ color: 0x0e0a07, roughness: 0.8, metalness: 0.2 })
  );
  focusCore.rotation.x = Math.PI / 2;
  focusCore.position.z = 0.9;
  lensGroup.add(focusCore);
  const focusToothGeom = new THREE.BoxGeometry(0.012, 0.26, 0.008);
  const focusToothMat = new THREE.MeshStandardMaterial({ color: 0x2a2018, roughness: 0.6 });
  const FOCUS_TEETH = 36;
  for (let i = 0; i < FOCUS_TEETH; i++) {
    const a = (i / FOCUS_TEETH) * Math.PI * 2;
    const t = new THREE.Mesh(focusToothGeom, focusToothMat);
    t.position.set(Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.9);
    t.rotation.z = a;
    lensGroup.add(t);
  }

  // Front barrel
  const frontBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.52, 0.18, 48),
    chrome
  );
  frontBarrel.rotation.x = Math.PI / 2;
  frontBarrel.position.z = 1.12;
  lensGroup.add(frontBarrel);

  // Brand engraving on front barrel
  const engGeom = new THREE.RingGeometry(0.42, 0.48, 48);
  const eng = new THREE.Mesh(engGeom, brass);
  eng.position.z = 1.22;
  lensGroup.add(eng);

  // Glass element (front)
  const frontGlass = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 48, 48, 0, Math.PI * 2, 0, Math.PI / 2.6),
    glass
  );
  frontGlass.rotation.x = -Math.PI / 2;
  frontGlass.position.z = 1.14;
  lensGroup.add(frontGlass);

  // Reflection highlight (small bright disc)
  const highlight = new THREE.Mesh(
    new THREE.CircleGeometry(0.08, 24),
    new THREE.MeshBasicMaterial({ color: 0xfff4dd, transparent: true, opacity: 0.55 })
  );
  highlight.position.set(0.12, 0.08, 1.26);
  lensGroup.add(highlight);

  group.add(lensGroup);

  // ---- Leather grain patches with subtle diamond tread -----------------
  const treadGeom = new THREE.PlaneGeometry(0.55, 1.0, 8, 16);
  const positions = (treadGeom.attributes.position as THREE.BufferAttribute);
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const z = Math.sin(x * 18) * Math.sin(y * 18) * 0.012;
    positions.setZ(i, z);
  }
  treadGeom.computeVertexNormals();
  const leftTread = new THREE.Mesh(treadGeom, leather);
  leftTread.position.set(-1.05, 0, 0.52);
  group.add(leftTread);
  const rightTread = new THREE.Mesh(treadGeom.clone(), leather);
  rightTread.position.set(1.05, 0, 0.52);
  group.add(rightTread);

  // Brand plate (engraved brass)
  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.16, 0.02),
    brass
  );
  plate.position.set(0, 0.45, 0.53);
  group.add(plate);

  // Strap lugs (both sides)
  const lugGeom = new THREE.TorusGeometry(0.06, 0.018, 8, 20);
  const lugL = new THREE.Mesh(lugGeom, chrome);
  lugL.position.set(-1.4, 0.7, 0);
  lugL.rotation.y = Math.PI / 2;
  group.add(lugL);
  const lugR = new THREE.Mesh(lugGeom, chrome);
  lugR.position.set(1.4, 0.7, 0);
  lugR.rotation.y = Math.PI / 2;
  group.add(lugR);

  // Self-timer lever (small)
  const timer = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.02, 0.05),
    chrome
  );
  timer.position.set(-0.3, 0.15, 0.54);
  timer.rotation.z = -0.4;
  group.add(timer);

  return group;
}

export default function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xf4ecd8, 9, 24);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 6.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    mount.appendChild(renderer.domElement);

    // Environment — simple procedural gradient via CubeRenderTarget-free
    // fake env: use a PMREM from a plane won't be available; instead add
    // multiple point lights around to simulate reflections on chrome.

    // Lighting — warm key + cool fill + rim + under-fill -------------------
    const key = new THREE.DirectionalLight(0xffd9a8, 1.5);
    key.position.set(4, 6, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 20;
    key.shadow.bias = -0.0005;
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xa8c8ff, 0.45);
    fill.position.set(-4, 2, 3);
    scene.add(fill);

    const rim = new THREE.PointLight(0xffb36b, 1.6, 14);
    rim.position.set(-3, -1, -3);
    scene.add(rim);

    const chromeSparkle1 = new THREE.PointLight(0xffffff, 0.7, 8);
    chromeSparkle1.position.set(2, 3, 3);
    scene.add(chromeSparkle1);
    const chromeSparkle2 = new THREE.PointLight(0xfff0d0, 0.5, 8);
    chromeSparkle2.position.set(-2, 3, 3);
    scene.add(chromeSparkle2);

    scene.add(new THREE.AmbientLight(0xf4ecd8, 0.35));

    // Build camera model
    const camGroup = buildVintageCamera();
    camGroup.rotation.set(-0.12, -0.38, 0);
    scene.add(camGroup);

    // ---------- Floating Polaroid Frames with images ----------------------
    const frames: THREE.Group[] = [];
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    // Remote photo URLs (small thumb size — we downsample for perf anyway)
    const photoUrls = [
      'https://images.unsplash.com/photo-1502786129293-79981df4e689?w=400&q=70&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=70&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=70&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?w=400&q=70&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=70&auto=format&fit=crop',
    ];

    photoUrls.forEach((url, i) => {
      const f = new THREE.Group();
      const fw = 1.1, fh = 1.35;
      // Paper frame with slight thickness
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(fw, fh, 0.05),
        new THREE.MeshStandardMaterial({ color: 0xf4ecd8, roughness: 0.95 })
      );
      frame.castShadow = true;
      frame.receiveShadow = true;
      f.add(frame);

      // Photo with texture
      const photoMat = new THREE.MeshStandardMaterial({
        color: 0x8b6f47,
        roughness: 0.7,
      });
      loader.load(url, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        photoMat.map = tex;
        photoMat.color.set(0xffffff);
        photoMat.needsUpdate = true;
      });
      const photo = new THREE.Mesh(
        new THREE.PlaneGeometry(0.9, 0.9),
        photoMat
      );
      photo.position.set(0, 0.12, 0.027);
      f.add(photo);

      // Tape strip on top corner
      const tape = new THREE.Mesh(
        new THREE.PlaneGeometry(0.25, 0.1),
        new THREE.MeshStandardMaterial({ color: 0xd4c097, roughness: 0.8, transparent: true, opacity: 0.8 })
      );
      tape.position.set(-0.35, 0.6, 0.03);
      tape.rotation.z = 0.3;
      f.add(tape);

      const angle = (i / photoUrls.length) * Math.PI * 2;
      const radius = 3.8;
      f.position.set(Math.cos(angle) * radius, Math.sin(angle * 0.8) * 1.2, Math.sin(angle) * radius - 1.5);
      f.rotation.set((Math.random() - 0.5) * 0.3, -angle + Math.PI, (Math.random() - 0.5) * 0.3);
      scene.add(f);
      frames.push(f);
    });

    // ---------- Subtle ground shadow plane --------------------------------
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.ShadowMaterial({ opacity: 0.25 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.2;
    floor.receiveShadow = true;
    scene.add(floor);

    // ---------- Floating dust particles -----------------------------------
    const particleCount = 120;
    const pGeom = new THREE.BufferGeometry();
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    pGeom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const particles = new THREE.Points(
      pGeom,
      new THREE.PointsMaterial({
        color: 0xc9a961,
        size: 0.05,
        transparent: true,
        opacity: 0.65,
        sizeAttenuation: true,
      })
    );
    scene.add(particles);

    // ---------- Mouse parallax -------------------------------------------
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove);

    // Only render when on-screen
    let visible = true;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { visible = e.isIntersecting; }),
      { threshold: 0, rootMargin: '100px 0px' }
    );
    io.observe(mount);

    // ---------- Animation loop -------------------------------------------
    const clock = new THREE.Clock();
    let rafId = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      camGroup.position.y = Math.sin(t * 0.8) * 0.14;
      camGroup.rotation.y = -0.38 + mouse.x * 0.35 + Math.sin(t * 0.3) * 0.06;
      camGroup.rotation.x = -0.12 + mouse.y * 0.18;

      frames.forEach((f, i) => {
        const angle = (i / frames.length) * Math.PI * 2 + t * 0.12;
        const radius = 3.9;
        f.position.x = Math.cos(angle) * radius;
        f.position.z = Math.sin(angle) * radius - 1.5;
        f.position.y = Math.sin(t * 0.6 + i) * 0.4 + 0.2;
        f.rotation.y = -angle + Math.PI;
        f.rotation.z = Math.sin(t * 0.4 + i) * 0.1;
      });

      particles.rotation.y = t * 0.02;
      const pp = particles.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const y = (pp.array[i * 3 + 1] as number) + 0.004;
        pp.array[i * 3 + 1] = y > 4 ? -4 : y;
      }
      pp.needsUpdate = true;

      camera.position.x = mouse.x * 0.5;
      camera.position.y = 0.6 - mouse.y * 0.3;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth, h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('mousemove', onMove);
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

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />;
}
