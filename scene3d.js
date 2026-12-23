// ============================================================================
// نظام حمورابي | مشهد ثلاثي الأبعاد تفاعلي (Three.js WebGL)
// Sculpted 3D Scales of Justice + Babylonian Halo Rings + Atmospheric Motes
// ============================================================================

const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export async function initHero3D() {
  const canvas = document.getElementById('hero3dCanvas');
  const toggleBtn = document.getElementById('motionToggleBtn');
  if (!canvas) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isPaused = prefersReduced;

  const syncToggleUI = () => {
    if (!toggleBtn) return;
    const labelEl = toggleBtn.querySelector('[data-motion-label]');
    const iconPause = toggleBtn.querySelector('[data-icon-pause]');
    const iconPlay = toggleBtn.querySelector('[data-icon-play]');
    // Do not set aria-pressed when label switches between Pause and Play (WCAG guidance)
    if (labelEl) labelEl.textContent = isPaused ? 'تشغيل الحركة' : 'إيقاف الحركة';
    if (iconPause) iconPause.toggleAttribute('hidden', isPaused);
    if (iconPlay) iconPlay.toggleAttribute('hidden', !isPaused);
  };
  syncToggleUI();

  let THREE;
  try {
    THREE = await import(THREE_URL);
  } catch {
    if (toggleBtn) toggleBtn.hidden = true;
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    if (toggleBtn) toggleBtn.hidden = true;
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.4, 8.2);

  // Sculptural lighting matching deep oxblood burgundy + warm ivory rim light
  const ambientLight = new THREE.AmbientLight(0x521c29, 1.35);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xf8ecef, 2.35);
  keyLight.position.set(5, 6, 6);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xd99aa8, 12, 22);
  rimLight.position.set(-4.5, 2.5, 3.2);
  scene.add(rimLight);

  const bottomGlow = new THREE.PointLight(0x7c293d, 9, 18);
  bottomGlow.position.set(0, -3.5, 2.2);
  scene.add(bottomGlow);

  // Materials: brushed rose-ivory metal & carved obsidian basalt stone
  const ivoryMetal = new THREE.MeshStandardMaterial({
    color: 0xf1dfe3,
    metalness: 0.72,
    roughness: 0.24,
  });

  const roseBronze = new THREE.MeshStandardMaterial({
    color: 0xc28794,
    metalness: 0.68,
    roughness: 0.34,
  });

  const obsidianStone = new THREE.MeshStandardMaterial({
    color: 0x2b1016,
    metalness: 0.18,
    roughness: 0.72,
  });

  // Root sculptural group positioned gently behind center-left on desktop
  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  // Babylonian concentric orbital rings (etched celestial justice geometry)
  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.15, 0.018, 18, 128),
    roseBronze
  );
  outerRing.rotation.x = Math.PI * 0.44;
  outerRing.rotation.y = Math.PI * 0.08;
  rootGroup.add(outerRing);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.5, 0.014, 16, 108),
    ivoryMetal
  );
  innerRing.rotation.x = Math.PI * 0.56;
  innerRing.rotation.y = -Math.PI * 0.14;
  rootGroup.add(innerRing);

  // Subtle carved basalt monolith ring pedestal
  const baseDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.38, 0.14, 48),
    obsidianStone
  );
  baseDisc.position.y = -2.05;
  rootGroup.add(baseDisc);

  const baseTrim = new THREE.Mesh(
    new THREE.TorusGeometry(1.22, 0.022, 16, 72),
    roseBronze
  );
  baseTrim.rotation.x = Math.PI / 2;
  baseTrim.position.y = -1.98;
  rootGroup.add(baseTrim);

  // Sculpted 3D Scales of Justice
  const scalesGroup = new THREE.Group();
  scalesGroup.position.y = 0.08;
  rootGroup.add(scalesGroup);

  // Central tapered column
  const pillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.14, 3.65, 24),
    ivoryMetal
  );
  pillar.position.y = -0.2;
  scalesGroup.add(pillar);

  // Decorative collar rings on column
  [-1.2, 0.25, 1.25].forEach((y, idx) => {
    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(idx === 0 ? 0.18 : 0.12, 0.028, 14, 36),
      roseBronze
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.y = y;
    scalesGroup.add(collar);
  });

  // Top finial diamond
  const finial = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.18, 0),
    ivoryMetal
  );
  finial.position.y = 1.72;
  scalesGroup.add(finial);

  // Swinging crossbeam group
  const beamGroup = new THREE.Group();
  beamGroup.position.y = 1.28;
  scalesGroup.add(beamGroup);

  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 3.25, 20),
    ivoryMetal
  );
  beam.rotation.z = Math.PI / 2;
  beamGroup.add(beam);

  // Decorative beam caps
  [-1.62, 1.62].forEach((x) => {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.095, 18, 18), roseBronze);
    cap.position.x = x;
    beamGroup.add(cap);
  });

  // Helper to construct suspended pan assemblies
  const createPan = (offsetX) => {
    const holder = new THREE.Group();
    holder.position.x = offsetX;

    // Three delicate suspension chains (rods)
    const chainAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
    const chainRadius = 0.56;
    const chainHeight = 1.48;
    chainAngles.forEach((angle) => {
      const top = new THREE.Vector3(0, 0, 0);
      const bottom = new THREE.Vector3(
        Math.cos(angle) * chainRadius,
        -chainHeight,
        Math.sin(angle) * chainRadius
      );
      const dir = new THREE.Vector3().subVectors(bottom, top);
      const len = dir.length();
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.011, 0.011, len, 8),
        roseBronze
      );
      rod.position.copy(top).addScaledVector(dir, 0.5);
      rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      holder.add(rod);
    });

    // Dish (bowl shape via LatheGeometry)
    const points = [
      new THREE.Vector2(0.0, -0.14),
      new THREE.Vector2(0.24, -0.12),
      new THREE.Vector2(0.46, -0.05),
      new THREE.Vector2(0.58, 0.03),
      new THREE.Vector2(0.56, 0.05),
    ];
    const bowl = new THREE.Mesh(
      new THREE.LatheGeometry(points, 36),
      ivoryMetal
    );
    bowl.position.y = -chainHeight;
    holder.add(bowl);

    // Subtle glowing stone tablet emblem resting on the pan rim
    const panRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.57, 0.016, 12, 48),
      roseBronze
    );
    panRim.rotation.x = Math.PI / 2;
    panRim.position.y = -chainHeight + 0.03;
    holder.add(panRim);

    return holder;
  };

  const leftPan = createPan(-1.55);
  const rightPan = createPan(1.55);
  beamGroup.add(leftPan, rightPan);

  // Floating cuneiform-inspired ivory stone motes
  const moteCount = 140;
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i += 1) {
    motePositions[i * 3] = (Math.random() - 0.5) * 14;
    motePositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    motePositions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1.5;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0xf4e4e7,
    size: 0.048,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  // Floating carved shard fragments (subtle Babylonian depth accents)
  const shards = [];
  const shardGeo = new THREE.OctahedronGeometry(0.11, 0);
  const shardMat = new THREE.MeshStandardMaterial({
    color: 0xc28794,
    metalness: 0.65,
    roughness: 0.35,
    transparent: true,
    opacity: 0.42,
  });
  for (let i = 0; i < 6; i += 1) {
    const shard = new THREE.Mesh(shardGeo, shardMat);
    const angle = (i / 6) * Math.PI * 2;
    const radius = 3.6 + (i % 2) * 0.55;
    shard.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle * 1.4) * 1.65,
      -2.4 + Math.sin(angle) * 0.8
    );
    shard.scale.set(0.6, 1.3, 0.4);
    shards.push({ mesh: shard, baseY: shard.position.y, phase: i * 1.1 });
    rootGroup.add(shard);
  }

  // Responsive sizing
  const resize = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth || window.innerWidth;
    const h = parent.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    // Subtle positioning shift for wide screens so 3D scales frame the depth behind the hero cleanly
    if (w >= 980) {
      rootGroup.position.set(-0.65, 0.15, -1.8);
      rootGroup.scale.setScalar(0.92);
    } else {
      rootGroup.position.set(0, 0.85, -2.6);
      rootGroup.scale.setScalar(0.68);
    }
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Pointer & scroll reactive targets
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointerMove = (e) => {
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  let scrollYRatio = 0;
  const onScroll = () => {
    const heroH = Math.max(canvas.parentElement?.clientHeight || 800, 1);
    scrollYRatio = Math.min(Math.max(window.scrollY / heroH, 0), 1.4);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Animation loop with clean pause support
  let rafId = null;
  let elapsed = 0;
  let lastTime = performance.now();

  const renderFrame = (time) => {
    const dt = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;

    if (!isPaused) {
      elapsed += dt;
    }

    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;

    // Gentle sway of the balanced beam
    const balanceAngle = Math.sin(elapsed * 0.75) * 0.075 + pointer.x * 0.04;
    beamGroup.rotation.z = balanceAngle;
    // Keep suspended pans vertical under gravity
    leftPan.rotation.z = -balanceAngle;
    rightPan.rotation.z = -balanceAngle;

    // Subtle rotation of sculptural group & celestial rings
    rootGroup.rotation.y = elapsed * 0.14 + pointer.x * 0.24;
    rootGroup.rotation.x = pointer.y * 0.08 - scrollYRatio * 0.18;
    outerRing.rotation.z = elapsed * 0.18;
    innerRing.rotation.z = -elapsed * 0.24;

    // Floating shards
    shards.forEach((s) => {
      s.mesh.position.y = s.baseY + Math.sin(elapsed * 0.9 + s.phase) * 0.22;
      s.mesh.rotation.y = elapsed * 0.45 + s.phase;
    });

    // Subtle drift on dust motes
    motes.rotation.y = elapsed * 0.025;
    camera.position.y = 0.4 - scrollYRatio * 0.85;
    camera.lookAt(0, -scrollYRatio * 0.25, 0);

    renderer.render(scene, camera);

    if (!isPaused) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      rafId = null;
    }
  };

  // Always render at least one crisp frame
  renderer.render(scene, camera);
  if (!isPaused) {
    rafId = requestAnimationFrame(renderFrame);
  }

  // Wire visible pause/play button
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      syncToggleUI();
      if (!isPaused && rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    });
  }

  // Pause rendering when hero scrolls far out of view (battery/GPU friendly)
  const heroSection = document.getElementById('home');
  if (heroSection && 'IntersectionObserver' in window) {
    const visObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
          } else if (entry.isIntersecting && !isPaused && rafId === null) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(renderFrame);
          }
        });
      },
      { threshold: 0.02 }
    );
    visObserver.observe(heroSection);
  }
}
