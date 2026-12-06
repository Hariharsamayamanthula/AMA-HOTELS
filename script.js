/* ==========================================================================
   AMA HOTELS — Interactive 3D Stage, Menu Engine & Reservation System
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATA CATALOGUES (3D Signature Plates & Seasonal Menu)
     ------------------------------------------------------------------------ */
  const SIGNATURE_3D_DISHES = [
    {
      id: 0,
      badge: 'Special 01 · Tandoori Veg',
      title: 'Paneer Angara Tikka',
      shortName: 'Paneer Angara Tikka',
      diet: 'veg',
      dietLabel: 'Tandoori · Veg',
      price: '₹310',
      image: 'assets/real-tikka.jpg',
      accentHex: 0xd4a853,
      desc: 'Cubes of soft paneer marinated in smoky red chili, roasted cumin, and hung curd, charred in the tandoor and garnished with fresh herbs and crisp salad.',
      warmth: 76,
      aroma: 92,
      richness: 85,
      pairing: 'Butter Naan (₹55), Mint Chutney & Virgin Mojito (₹149)'
    },
    {
      id: 1,
      badge: 'Special 02 · Seafood Biryani',
      title: 'Apollo Fish Biryani',
      shortName: 'Apollo Fish Biryani',
      diet: 'non-veg',
      dietLabel: 'Seafood Biryani · Non-Veg',
      price: '₹399',
      image: 'assets/dish-feast.jpg',
      accentHex: 0xb85335,
      desc: 'Fragrant long-grain basmati rice layered with crispy spiced Apollo fish bites, caramelized onions, curry leaves, and coastal Andhra masala.',
      warmth: 84,
      aroma: 95,
      richness: 90,
      pairing: 'Raita, Salan & Fresh Lime Soda (₹119)'
    },
    {
      id: 2,
      badge: 'Special 03 · North Indian Curry',
      title: 'Kadai Mutton',
      shortName: 'Kadai Mutton',
      diet: 'non-veg',
      dietLabel: 'Mutton Curry · Non-Veg',
      price: '₹489',
      image: 'assets/dish-roast.jpg',
      accentHex: 0xc86442,
      desc: 'Succulent bone-in mutton simmered in a traditional iron kadai with crushed coriander seeds, bell peppers, ginger juliennes, and rich tomato gravy.',
      warmth: 88,
      aroma: 93,
      richness: 94,
      pairing: 'Garlic Naan (₹65), Laccha Paratha (₹60) & Jeera Rice'
    },
    {
      id: 3,
      badge: 'Special 04 · Mocktails & Coolers',
      title: 'Signature House Mocktails',
      shortName: 'House Mocktails',
      diet: 'veg',
      dietLabel: 'Mocktails · Veg',
      price: '₹149 – ₹249',
      image: 'assets/real-mocktail.jpg',
      accentHex: 0xe6c27a,
      desc: 'Chilled mocktails including Virgin Mojitos (₹149), Blue Lagoon (₹179), Pineapple Punch (₹199), Virgin Pina Colada (₹229), and Fruit Punch (₹219).',
      warmth: 18,
      aroma: 86,
      richness: 64,
      pairing: 'Pairs seamlessly with Tandoori Starters & Spicy Biryanis'
    }
  ];

  const GALLERY_DATA = [
    {
      image: 'assets/real-hall-jali.jpg',
      title: 'Illuminated Jali & Main Dining Hall',
      desc: 'Modern dining hall in Srinivas Nagar Colony, Machilipatnam with teal banquettes and warm pendant lighting.'
    },
    {
      image: 'assets/real-lounge.jpg',
      title: 'The Gold Floral Family Lounge',
      desc: 'Spacious armchairs, gold floral textured accent walls, and comfortable seating for group dinners.'
    },
    {
      image: 'assets/real-tikka.jpg',
      title: 'Freshly Charred Angara Tikka',
      desc: 'Signature tandoori platter served hot on ĀMA Hotels signature tableware.'
    },
    {
      image: 'assets/real-mocktail.jpg',
      title: 'House Citrus Mint Cooler',
      desc: 'Refreshing chilled mocktails prepared fresh to pair with biryanis and starters.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. HERO WEBGL ATMOSPHERE (Floating Embers + Rotating Brass Halo)
     ------------------------------------------------------------------------ */
  function initHeroWebGL() {
    const canvas = document.getElementById('hero-webgl');
    if (!canvas || typeof THREE === 'undefined') return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    // Subtle Rotating Brass Geometric Halo
    const haloGroup = new THREE.Group();
    haloGroup.position.set(3.2, 0.2, -2);
    scene.add(haloGroup);

    const ringGeo = new THREE.TorusGeometry(3.4, 0.018, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd4a853,
      transparent: true,
      opacity: 0.28
    });
    const outerRing = new THREE.Mesh(ringGeo, ringMat);
    haloGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(2.55, 0.014, 16, 96);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xc86442,
      transparent: true,
      opacity: 0.22
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = Math.PI / 4;
    haloGroup.add(innerRing);

    // Floating Warm Spice / Ember Particles
    const count = 160;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      speeds[i] = 0.004 + Math.random() * 0.01;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xecc77a,
      size: 0.075,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });
    const embers = new THREE.Points(particleGeo, particleMat);
    scene.add(embers);

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener('pointermove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    let time = 0;
    function animate() {
      requestAnimationFrame(animate);
      time += 0.01;

      // Drift embers gently upward
      const posAttr = particleGeo.getAttribute('position');
      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i) + speeds[i];
        let x = posAttr.getX(i) + Math.sin(time + i) * 0.0025;
        if (y > 7) y = -7;
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;

      outerRing.rotation.z += 0.0018;
      outerRing.rotation.y = Math.sin(time * 0.4) * 0.25;
      innerRing.rotation.z -= 0.0024;
      innerRing.rotation.x += 0.0012;

      camera.position.x += (mouseX * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.35 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }
    animate();
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE 3D SIGNATURE DISH PEDESTAL (Three.js)
     ------------------------------------------------------------------------ */
  function initDish3DStage() {
    const canvas = document.getElementById('dish-3d-canvas');
    const box = document.getElementById('stage-canvas-box');
    if (!canvas || !box || typeof THREE === 'undefined') return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, box.clientWidth / box.clientHeight, 0.1, 100);
    camera.position.set(0, 3.6, 7.6);
    camera.lookAt(0, 0.65, 0);

    // Warm Heritage Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffe7c8, 0.72);
    scene.add(ambientLight);

    const keyLight = new THREE.SpotLight(0xffcf87, 2.2, 24, Math.PI / 4, 0.45);
    keyLight.position.set(4.5, 7, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xd9603b, 1.5, 16);
    rimLight.position.set(-4.5, 3, -3.5);
    scene.add(rimLight);

    const underGlow = new THREE.PointLight(0xd4a853, 0.85, 8);
    underGlow.position.set(0, -1.2, 1.5);
    scene.add(underGlow);

    // Master Turntable Group (dragged/orbited by user)
    const turntable = new THREE.Group();
    scene.add(turntable);

    // 1. Carved Dark Teak Lazy-Susan Pedestal Base
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x26160e,
      roughness: 0.65,
      metalness: 0.12
    });
    const pedestalBase = new THREE.Mesh(
      new THREE.CylinderGeometry(2.15, 2.35, 0.28, 64),
      baseMat
    );
    pedestalBase.position.y = -0.35;
    turntable.add(pedestalBase);

    // 2. Hand-Hammered Brass Rim Ring
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd9ad57,
      roughness: 0.24,
      metalness: 0.88
    });
    const chargerRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.96, 0.065, 24, 96),
      brassMat
    );
    chargerRim.rotation.x = Math.PI / 2;
    chargerRim.position.y = -0.11;
    turntable.add(chargerRim);

    // 3. Matte Charcoal Stoneware Plate
    const stonewareMat = new THREE.MeshStandardMaterial({
      color: 0x1b1715,
      roughness: 0.72,
      metalness: 0.08
    });
    const plateBody = new THREE.Mesh(
      new THREE.CylinderGeometry(1.92, 1.48, 0.18, 64),
      stonewareMat
    );
    plateBody.position.y = -0.14;
    turntable.add(plateBody);

    // 4. Culinary Dish Surface (Mapped with bespoke high-res dish photography)
    const textureLoader = new THREE.TextureLoader();
    const dishTextures = {};
    SIGNATURE_3D_DISHES.forEach((d) => {
      textureLoader.load(
        d.image,
        (tex) => {
          tex.encoding = THREE.sRGBEncoding;
          dishTextures[d.id] = tex;
          if (d.id === currentDishIndex) {
            dishTopMat.map = tex;
            dishTopMat.needsUpdate = true;
          }
        },
        undefined,
        () => {
          // Graceful fallback if image fails under restricted local context
        }
      );
    });

    const dishTopMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.06
    });
    const dishSurface = new THREE.Mesh(
      new THREE.CylinderGeometry(1.66, 1.66, 0.04, 64),
      dishTopMat
    );
    dishSurface.position.y = -0.025;
    turntable.add(dishSurface);

    // Subtle 3D Elevated Saffron / Spice Garnish Ring floating slightly above plate
    const spiceHaloGroup = new THREE.Group();
    turntable.add(spiceHaloGroup);

    const accentRingMat = new THREE.MeshStandardMaterial({
      color: 0xd4a853,
      roughness: 0.25,
      metalness: 0.85,
      transparent: true,
      opacity: 0.55
    });
    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.012, 12, 96),
      accentRingMat
    );
    orbitRing.rotation.x = Math.PI / 2;
    orbitRing.position.y = 0.1;
    spiceHaloGroup.add(orbitRing);

    // Small golden spice spheres orbiting
    const spiceMotes = [];
    const moteGeo = new THREE.SphereGeometry(0.045, 16, 16);
    for (let i = 0; i < 6; i++) {
      const mote = new THREE.Mesh(moteGeo, brassMat);
      const angle = (i / 6) * Math.PI * 2;
      mote.position.set(Math.cos(angle) * 2.38, 0.14 + (i % 2) * 0.12, Math.sin(angle) * 2.38);
      spiceHaloGroup.add(mote);
      spiceMotes.push(mote);
    }

    // 5. Interactive Hammered Brass Cloche (Dome Cover + Finial Knob)
    const clocheGroup = new THREE.Group();
    const clocheDomeMat = new THREE.MeshStandardMaterial({
      color: 0xd9ac54,
      roughness: 0.22,
      metalness: 0.9,
      side: THREE.DoubleSide
    });
    const domeGeo = new THREE.SphereGeometry(1.78, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.48);
    const domeMesh = new THREE.Mesh(domeGeo, clocheDomeMat);
    domeMesh.scale.y = 0.72;
    clocheGroup.add(domeMesh);

    const clocheLip = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.045, 16, 64),
      brassMat
    );
    clocheLip.rotation.x = Math.PI / 2;
    clocheLip.position.y = 0.06;
    clocheGroup.add(clocheLip);

    const finialNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.18, 0.16, 24),
      brassMat
    );
    finialNeck.position.y = 1.32;
    clocheGroup.add(finialNeck);

    const finialKnob = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 24, 24),
      brassMat
    );
    finialKnob.position.y = 1.46;
    clocheGroup.add(finialKnob);

    // Start lifted so the user immediately sees the dish, with ability to lower/lift
    let clocheOpen = true;
    let clocheCurrentY = 1.48;
    clocheGroup.position.y = clocheCurrentY;
    turntable.add(clocheGroup);

    // State & Interaction Controls
    let currentDishIndex = 0;
    let autoRotate = true;
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    let targetRotY = 0.35;
    let targetRotX = 0.1;
    let currentRotY = 0.35;
    let currentRotX = 0.1;
    let targetZoom = 7.6;
    let currentZoom = 7.6;
    let switchSpinBoost = 0;

    box.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.stage-controls-bar')) return;
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };
      box.setPointerCapture(e.pointerId);
    });

    box.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevPointer.x;
      const dy = e.clientY - prevPointer.y;
      targetRotY += dx * 0.0085;
      targetRotX = Math.max(-0.35, Math.min(0.68, targetRotX + dy * 0.006));
      prevPointer = { x: e.clientX, y: e.clientY };
    });

    const stopDrag = () => { isDragging = false; };
    box.addEventListener('pointerup', stopDrag);
    box.addEventListener('pointercancel', stopDrag);

    box.addEventListener('wheel', (e) => {
      e.preventDefault();
      targetZoom = Math.max(5.0, Math.min(10.0, targetZoom + e.deltaY * 0.004));
    }, { passive: false });

    // Cloche Toggle Button
    const btnCloche = document.getElementById('btn-toggle-cloche');
    const clocheLabel = document.getElementById('cloche-btn-label');
    function updateClocheUI() {
      if (!clocheLabel || !btnCloche) return;
      clocheLabel.textContent = clocheOpen ? 'Lower Brass Cloche' : 'Reveal Dish (Lift Cloche)';
      btnCloche.classList.toggle('active', clocheOpen);
    }
    updateClocheUI();

    btnCloche?.addEventListener('click', () => {
      clocheOpen = !clocheOpen;
      updateClocheUI();
    });

    // Auto-Orbit Toggle Button
    const btnAutoRotate = document.getElementById('btn-auto-rotate');
    btnAutoRotate?.addEventListener('click', () => {
      autoRotate = !autoRotate;
      btnAutoRotate.textContent = `Auto-Orbit: ${autoRotate ? 'On' : 'Off'}`;
      btnAutoRotate.setAttribute('aria-pressed', String(autoRotate));
    });

    // Reset Camera View Button
    document.getElementById('btn-reset-view')?.addEventListener('click', () => {
      targetRotY = 0.35;
      targetRotX = 0.1;
      targetZoom = 7.6;
      clocheOpen = true;
      updateClocheUI();
    });

    // Dish Switching Logic
    const tabs = document.querySelectorAll('.dish-tab');
    const hudBadge = document.getElementById('hud-course-badge');
    const spotDiet = document.getElementById('spotlight-diet');
    const spotPrice = document.getElementById('spotlight-price');
    const spotTitle = document.getElementById('spotlight-title');
    const spotDesc = document.getElementById('spotlight-desc');
    const spotPairing = document.getElementById('spotlight-pairing');
    const barWarmth = document.getElementById('bar-warmth');
    const barAroma = document.getElementById('bar-aroma');
    const barRichness = document.getElementById('bar-richness');
    const valWarmth = document.getElementById('val-warmth');
    const valAroma = document.getElementById('val-aroma');
    const valRichness = document.getElementById('val-richness');

    function selectDish(index) {
      const dish = SIGNATURE_3D_DISHES[index];
      if (!dish) return;
      currentDishIndex = index;

      tabs.forEach((tab, idx) => {
        const active = idx === index;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      // Update 3D texture & light tint
      if (dishTextures[dish.id]) {
        dishTopMat.map = dishTextures[dish.id];
        dishTopMat.needsUpdate = true;
      }
      rimLight.color.setHex(dish.accentHex);
      switchSpinBoost = 0.18;
      clocheOpen = true;
      updateClocheUI();

      // Update Telemetry Panel
      if (hudBadge) hudBadge.textContent = dish.badge;
      if (spotDiet) {
        spotDiet.textContent = dish.dietLabel;
        spotDiet.className = `diet-pill ${dish.diet === 'veg' ? 'veg-tag' : 'non-veg-tag'}`;
      }
      if (spotPrice) spotPrice.textContent = dish.price;
      if (spotTitle) spotTitle.textContent = dish.title;
      if (spotDesc) spotDesc.textContent = dish.desc;
      if (spotPairing) spotPairing.textContent = dish.pairing;

      if (barWarmth) barWarmth.style.width = `${dish.warmth}%`;
      if (barAroma) barAroma.style.width = `${dish.aroma}%`;
      if (barRichness) barRichness.style.width = `${dish.richness}%`;
      if (valWarmth) valWarmth.textContent = `${dish.warmth}%`;
      if (valAroma) valAroma.textContent = `${dish.aroma}%`;
      if (valRichness) valRichness.textContent = `${dish.richness}%`;
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.dataset.dish);
        selectDish(idx);
      });
    });

    document.getElementById('reserve-with-dish')?.addEventListener('click', () => {
      const dish = SIGNATURE_3D_DISHES[currentDishIndex];
      openReserveModal(`Tasting Request: ${dish.title}`);
    });

    function resizeStage() {
      const w = box.clientWidth;
      const h = box.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resizeStage();
    window.addEventListener('resize', resizeStage);

    // Animation Loop
    let clock = 0;
    function renderLoop() {
      requestAnimationFrame(renderLoop);
      clock += 0.016;

      if (autoRotate && !isDragging) {
        targetRotY += 0.0042;
      }
      if (switchSpinBoost > 0.001) {
        targetRotY += switchSpinBoost;
        switchSpinBoost *= 0.9;
      }

      currentRotY += (targetRotY - currentRotY) * 0.08;
      currentRotX += (targetRotX - currentRotX) * 0.08;
      currentZoom += (targetZoom - currentZoom) * 0.08;

      turntable.rotation.y = currentRotY;
      turntable.rotation.x = currentRotX;

      // Smoothly animate cloche dome lift/drop
      const clocheTargetY = clocheOpen ? 1.48 + Math.sin(clock * 1.4) * 0.05 : -0.1;
      clocheCurrentY += (clocheTargetY - clocheCurrentY) * 0.09;
      clocheGroup.position.y = clocheCurrentY;
      clocheGroup.scale.setScalar(clocheOpen ? 0.9 : 1.0);

      // Gentle orbit of spice ring & motes
      spiceHaloGroup.rotation.y = -clock * 0.35;
      spiceMotes.forEach((m, i) => {
        m.position.y = 0.14 + Math.sin(clock * 2 + i) * 0.09;
      });

      camera.position.z = currentZoom;
      camera.position.y = 3.6 * (currentZoom / 7.6);
      camera.lookAt(0, 0.65, 0);

      renderer.render(scene, camera);
    }
    renderLoop();
  }

  /* ------------------------------------------------------------------------
     4. CSS 3D PERSPECTIVE TILT ENGINE (Cards, Frames & Pass)
     ------------------------------------------------------------------------ */
  function attachTilt(el) {
    if (!el || el.dataset.tiltBound) return;
    el.dataset.tiltBound = '1';
    const maxTilt = Number(el.dataset.tiltMax || 8);
    const glare = el.querySelector('.tilt-glare');

    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * maxTilt * 2;
      const rotX = (0.5 - py) * maxTilt * 2;
      el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255, 224, 165, 0.24), transparent 60%)`;
      }
    });

    el.addEventListener('pointerleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  }

  function initTiltCards() {
    document.querySelectorAll('[data-tilt]').forEach(attachTilt);
  }

  /* ------------------------------------------------------------------------
     5. SEPARATE INTERACTIVE 3D MENU BOOK (21-Page Flipbook Engine)
     ------------------------------------------------------------------------ */
  const menuBookOverlay = document.getElementById('menu-book-overlay');
  let openMenuBookGlobal = () => {};
  let closeMenuBookGlobal = () => {};
  let turnBookPageGlobal = () => {};

  function initMenuBook() {
    const sections = Array.isArray(window.AMA_MENU_SECTIONS) ? window.AMA_MENU_SECTIONS : [];
    const volume = document.getElementById('book-volume');
    const chaptersBar = document.getElementById('book-chapters-bar');
    const spreadLabel = document.getElementById('book-spread-label');
    const sectionLabel = document.getElementById('book-section-label');
    const prevBtn = document.getElementById('book-prev-btn');
    const nextBtn = document.getElementById('book-next-btn');
    const searchInput = document.getElementById('book-search-input');
    const searchResults = document.getElementById('book-search-results');
    const dietBtns = document.querySelectorAll('.book-diet-btn');

    if (!volume || !menuBookOverlay) return;

    const CHAPTERS = [
      { id: 'cover', label: 'Cover' },
      { id: 'beverages', label: 'Beverages & Mocktails' },
      { id: 'soups-salads', label: 'Soups & Salads' },
      { id: 'starters', label: 'Starters & Tandoori' },
      { id: 'continental', label: 'Pizzas & Pasta' },
      { id: 'curries', label: 'Curries & Rotis' },
      { id: 'biryanis-rice', label: 'Biryanis & Wok' },
      { id: 'desserts', label: 'Desserts & Ice Creams' }
    ];

    const MAX_ITEMS_PER_PAGE = 14;
    const pages = [];
    const chapterFirstPage = { cover: 0 };
    const searchableItems = [];

    // Page 0: Front Cover
    pages.push({
      type: 'cover',
      group: 'cover',
      title: 'ĀMA Hotels Official Menu Book',
      subtitle: 'VFPPL · Machilipatnam'
    });

    // Paginate all 24 menu sections cleanly into balanced book pages
    sections.forEach((sec, secIdx) => {
      if (chapterFirstPage[sec.group] === undefined) {
        chapterFirstPage[sec.group] = pages.length;
      }

      const chunks = [];
      for (let i = 0; i < sec.items.length; i += MAX_ITEMS_PER_PAGE) {
        chunks.push(sec.items.slice(i, i + MAX_ITEMS_PER_PAGE));
      }

      chunks.forEach((chunk, chunkIdx) => {
        const pageIdx = pages.length;
        const partTag = chunks.length > 1 ? ` (Part ${chunkIdx + 1}/${chunks.length})` : '';
        const indexedChunk = chunk.map((item, idx) => {
          const itemId = `dish-${secIdx}-${chunkIdx * MAX_ITEMS_PER_PAGE + idx}`;
          searchableItems.push({
            itemId,
            pageIdx,
            name: item.name,
            price: item.price,
            diet: item.diet,
            sectionTitle: sec.title,
            sectionSubtitle: sec.subtitle,
            image: sec.image
          });
          return { ...item, itemId };
        });

        const hasNonVeg = indexedChunk.some((it) => it.diet === 'non-veg');
        const hasVeg = indexedChunk.some((it) => it.diet === 'veg');

        pages.push({
          type: 'menu',
          group: sec.group,
          title: `${sec.title}${partTag}`,
          subtitle: sec.subtitle,
          image: sec.image,
          isNonVegHead: hasNonVeg && !hasVeg,
          items: indexedChunk
        });
      });
    });

    // Ensure an even number of pages so every double-sided sheet is complete
    if (pages.length % 2 === 0) {
      pages.push({
        type: 'heritage',
        group: 'desserts',
        title: 'Vani Caterers & VFPPL Standards',
        subtitle: 'Crafted Fresh Daily in Machilipatnam'
      });
    }

    // Final Page: Back Cover
    pages.push({
      type: 'back-cover',
      group: 'desserts',
      title: 'Visit ĀMA Hotels',
      subtitle: 'Open Everyday · 11:45 AM – 11:00 PM'
    });

    const totalSheets = pages.length / 2;
    let flippedSheets = 0;
    let mobilePageIdx = 0;
    let activeBookDiet = 'all';
    let highlightedItemId = null;
    let suppressRowClick = false;

    function isMobileView() {
      return window.innerWidth < 900;
    }

    function createPageElement(page, pageNum) {
      const el = document.createElement('div');
      el.className = 'page-wrapper';
      el.style.display = 'flex';
      el.style.flexDirection = 'column';
      el.style.height = '100%';

      if (page.type === 'cover') {
        el.innerHTML = `
          <div class="page-cover-content">
            <span class="cover-top-tag">A Unit of VFPPL · Vani Caterers</span>
            <img src="assets/ama-logo.jpg" alt="ĀMA Hotels Official Logo" />
            <h2>ĀMA Hotels</h2>
            <p>Multi-Cuisine Official Menu Book · 24 Sections · ${searchableItems.length} Dishes &amp; Beverages</p>
            <span class="cover-cta-pill">Click Right Page or Next →</span>
          </div>
        `;
        return el;
      }

      if (page.type === 'back-cover') {
        el.innerHTML = `
          <div class="page-cover-content">
            <span class="cover-top-tag">Thank You for Dining With Us</span>
            <img src="assets/ama-logo.jpg" alt="ĀMA Hotels Official Logo" />
            <h2>Visit ĀMA Hotels</h2>
            <p>54VM+JCW, Edepalli, Srinivas Nagar Colony, Machilipatnam, AP 521001<br />Open Daily: 11:45 AM – 11:00 PM<br />+91 91215 92121 · +91 81149 60405</p>
            <a href="https://amahotels.in" target="_blank" rel="noopener" class="cover-cta-pill">Order at amahotels.in ↗</a>
          </div>
        `;
        return el;
      }

      if (page.type === 'heritage') {
        el.innerHTML = `
          <div class="page-gold-band">
            <span>ĀMA HOTELS</span>
            <span>PAGE ${pageNum}</span>
          </div>
          <div class="page-inner" style="display:flex;flex-direction:column;justify-content:center;gap:0.9rem;">
            <h3 class="page-section-title">${page.title}</h3>
            <p class="page-section-sub">${page.subtitle}</p>
            <p style="font-size:0.86rem;line-height:1.65;color:#3d2c1e;">
              Every dish at ĀMA Hotels—from South Indian coastal curries and clay-oven tandoori kebabs to authentic biryanis and sizzling Chinese starters—is prepared fresh under the disciplined hygiene standards of Vani Foods Professionals Private Limited (VFPPL).
            </p>
            <p style="font-size:0.84rem;line-height:1.6;color:#5a4432;">
              ★ Indicates House Favorites &amp; AMA Specials.<br />
              Click any dish row on any page to inspect details or request it for your table reservation.
            </p>
          </div>
          <div class="page-gold-band bottom">
            <span>A Unit of VFPPL</span>
            <span>amahotels.in</span>
          </div>
        `;
        return el;
      }

      // Standard Menu Page
      const listHtml = page.items
        .map((item) => {
          const dimmed =
            activeBookDiet !== 'all' && item.diet !== 'mixed' && item.diet !== activeBookDiet;
          const highlighted = highlightedItemId === item.itemId;
          const markClass = item.diet === 'non-veg' ? 'non-veg' : item.diet === 'mixed' ? 'mixed' : '';
          return `
            <button type="button" class="book-item-row ${dimmed ? 'dimmed' : ''} ${highlighted ? 'highlighted' : ''}" data-item-id="${item.itemId}">
              <span class="book-item-left">
                <span class="veg-mark ${markClass}"></span>
                <span class="book-item-name">${item.name}${item.special ? '<span class="book-item-star">★</span>' : ''}</span>
              </span>
              <span class="book-item-price">${item.price}</span>
            </button>
          `;
        })
        .join('');

      el.innerHTML = `
        <div class="page-gold-band">
          <span>ĀMA HOTELS</span>
          <span>PAGE ${pageNum}</span>
        </div>
        <div class="page-inner">
          <h3 class="page-section-title ${page.isNonVegHead ? 'non-veg-head' : ''}">${page.title}</h3>
          <p class="page-section-sub">${page.subtitle}</p>
          <div class="page-items-list">${listHtml}</div>
        </div>
        <div class="page-gold-band bottom">
          <span>Vani Foods Professionals Pvt. Ltd. (VFPPL)</span>
          <span>Open 11:45 AM – 11:00 PM</span>
        </div>
      `;

      // Bind item click -> open Dish Detail Modal (skip if user just dragged to flip)
      el.querySelectorAll('.book-item-row').forEach((rowBtn) => {
        rowBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (suppressRowClick) return;
          const id = rowBtn.dataset.itemId;
          const found = searchableItems.find((x) => x.itemId === id);
          if (found) {
            openDishModal({
              name: found.name,
              diet: found.diet,
              price: found.price,
              image: found.image,
              desc: `Prepared fresh in our ${found.sectionTitle} kitchen at ĀMA Hotels (Machilipatnam).`,
              spices: `${found.sectionTitle} · ${found.sectionSubtitle}`
            });
          }
        });
      });

      return el;
    }

    // Build 3D Double-Sided Sheets
    const sheetElements = [];

    function renderAllSheets() {
      volume.innerHTML = '<div class="book-spine" aria-hidden="true"></div>';
      sheetElements.length = 0;

      if (isMobileView()) {
        volume.classList.add('mobile-mode');
        renderMobilePage();
        return;
      }

      volume.classList.remove('mobile-mode');
      for (let s = 0; s < totalSheets; s++) {
        const sheet = document.createElement('div');
        sheet.className = 'book-sheet';
        if (s < flippedSheets) sheet.classList.add('flipped');

        const frontPage = pages[s * 2];
        const backPage = pages[s * 2 + 1];

        const frontFace = document.createElement('div');
        frontFace.className = `sheet-face sheet-front ${frontPage.type === 'cover' || frontPage.type === 'back-cover' ? 'page-is-cover' : ''}`;
        frontFace.appendChild(createPageElement(frontPage, s * 2));

        const backFace = document.createElement('div');
        backFace.className = `sheet-face sheet-back ${backPage.type === 'cover' || backPage.type === 'back-cover' ? 'page-is-cover' : ''}`;
        backFace.appendChild(createPageElement(backPage, s * 2 + 1));

        sheet.appendChild(frontFace);
        sheet.appendChild(backFace);
        volume.appendChild(sheet);
        sheetElements.push(sheet);
      }

      updateSheetZIndices();
      updateBookHUD();
    }

    function renderMobilePage() {
      volume.querySelectorAll('.mobile-page-card').forEach((n) => n.remove());
      const page = pages[mobilePageIdx];
      const card = document.createElement('div');
      card.className = `mobile-page-card sheet-face ${page.type === 'cover' || page.type === 'back-cover' ? 'page-is-cover' : ''}`;
      card.appendChild(createPageElement(page, mobilePageIdx));
      volume.appendChild(card);
      updateBookHUD();
    }

    function updateSheetZIndices(movingSheetIdx = -1) {
      sheetElements.forEach((sheet, idx) => {
        if (idx === movingSheetIdx) {
          sheet.style.zIndex = String(totalSheets + 20);
        } else if (idx < flippedSheets) {
          sheet.style.zIndex = String(idx + 1);
        } else {
          sheet.style.zIndex = String(totalSheets - idx);
        }
      });
    }

    function goToSheet(target) {
      const clamped = Math.max(0, Math.min(totalSheets, target));
      if (clamped === flippedSheets) return;

      const movingIdx = clamped > flippedSheets ? flippedSheets : flippedSheets - 1;
      flippedSheets = clamped;

      updateSheetZIndices(movingIdx);
      sheetElements.forEach((sheet, idx) => {
        sheet.classList.toggle('flipped', idx < flippedSheets);
      });

      setTimeout(() => updateSheetZIndices(), 460);
      updateBookHUD();
    }

    function goToPage(pageIdx) {
      const clampedPage = Math.max(0, Math.min(pages.length - 1, pageIdx));
      if (isMobileView()) {
        mobilePageIdx = clampedPage;
        renderMobilePage();
        return;
      }

      const targetSheets = clampedPage === 0 ? 0 : Math.floor((clampedPage + 1) / 2);
      if (targetSheets === flippedSheets) {
        updateBookHUD();
        return;
      }

      // Cascading multi-sheet flip for realistic page turning
      const step = targetSheets > flippedSheets ? 1 : -1;
      function stepNext() {
        if (flippedSheets === targetSheets) return;
        goToSheet(flippedSheets + step);
        if (flippedSheets !== targetSheets) {
          setTimeout(stepNext, 75);
        }
      }
      stepNext();
    }

    function updateBookHUD() {
      let currentPageObj;
      if (isMobileView()) {
        currentPageObj = pages[mobilePageIdx];
        if (spreadLabel) {
          spreadLabel.textContent = mobilePageIdx === 0 ? 'Front Cover' : `Page ${mobilePageIdx} of ${pages.length - 1}`;
        }
        if (prevBtn) prevBtn.disabled = mobilePageIdx === 0;
        if (nextBtn) nextBtn.disabled = mobilePageIdx >= pages.length - 1;
      } else {
        if (flippedSheets === 0) {
          currentPageObj = pages[0];
          if (spreadLabel) spreadLabel.textContent = 'Front Cover';
        } else if (flippedSheets === totalSheets) {
          currentPageObj = pages[pages.length - 1];
          if (spreadLabel) spreadLabel.textContent = 'Back Cover';
        } else {
          const leftIdx = flippedSheets * 2 - 1;
          const rightIdx = flippedSheets * 2;
          currentPageObj = pages[leftIdx];
          if (spreadLabel) spreadLabel.textContent = `Pages ${leftIdx}–${rightIdx} of ${pages.length - 1}`;
        }
        if (prevBtn) prevBtn.disabled = flippedSheets === 0;
        if (nextBtn) nextBtn.disabled = flippedSheets >= totalSheets;
      }

      if (sectionLabel && currentPageObj) {
        sectionLabel.textContent = currentPageObj.title;
      }

      // Highlight active chapter tab
      const activeGroup = currentPageObj?.group || 'cover';
      chaptersBar?.querySelectorAll('.book-chapter-tab').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.chapter === activeGroup);
      });
    }

    // Build Chapter Bar
    if (chaptersBar) {
      chaptersBar.innerHTML = CHAPTERS.map(
        (ch) => `<button type="button" class="book-chapter-tab" data-chapter="${ch.id}">${ch.label}</button>`
      ).join('');

      chaptersBar.querySelectorAll('.book-chapter-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetPage = chapterFirstPage[btn.dataset.chapter] ?? 0;
          goToPage(targetPage);
        });
      });
    }

    function turnPage(delta) {
      if (isMobileView()) {
        goToPage(mobilePageIdx + delta);
      } else {
        goToSheet(flippedSheets + delta);
      }
    }

    prevBtn?.addEventListener('click', () => turnPage(-1));
    nextBtn?.addEventListener('click', () => turnPage(1));

    // Real-time Hand / Cursor Page-Dragging Physics (Left <-> Right)
    let isPointerDown = false;
    let isDraggingPage = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartTime = 0;
    let dragSheetIdx = -1;
    let dragDirection = 0; // +1 = turning forward (right -> left), -1 = turning backward (left -> right)
    let dragProgress = 0;
    let volumeRect = null;

    volume.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target.closest('a')) return;

      volumeRect = volume.getBoundingClientRect();
      isPointerDown = true;
      isDraggingPage = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragStartTime = performance.now();
      dragProgress = 0;

      if (isMobileView()) {
        dragSheetIdx = -99; // mobile mode
        dragDirection = 0;
        return;
      }

      const spineX = volumeRect.left + volumeRect.width / 2;
      if (e.clientX >= spineX && flippedSheets < totalSheets) {
        dragSheetIdx = flippedSheets;
        dragDirection = 1;
      } else if (e.clientX < spineX && flippedSheets > 0) {
        dragSheetIdx = flippedSheets - 1;
        dragDirection = -1;
      } else {
        dragSheetIdx = -1;
        dragDirection = 0;
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!isPointerDown || !volumeRect) return;

      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;

      if (!isDraggingPage) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * 0.9) return;
        isDraggingPage = true;
        volume.classList.add('dragging');

        // If on desktop and user grabbed slightly across center or wants directional drag
        if (!isMobileView() && dragSheetIdx >= 0) {
          const sheet = sheetElements[dragSheetIdx];
          if (sheet) {
            sheet.classList.add('dragging');
            updateSheetZIndices(dragSheetIdx);
          }
        }
      }

      if (isMobileView()) {
        const card = volume.querySelector('.mobile-page-card');
        if (card) {
          const ratio = Math.max(-1, Math.min(1, dx / (volumeRect.width * 0.75)));
          card.style.transition = 'none';
          card.style.transform = `perspective(1200px) rotateY(${ratio * 28}deg)`;
        }
        return;
      }

      if (dragSheetIdx < 0) return;
      const sheet = sheetElements[dragSheetIdx];
      if (!sheet) return;

      const pageW = volumeRect.width / 2;
      if (dragDirection === 1) {
        dragProgress = Math.max(0, Math.min(1, -dx / (pageW * 0.8)));
        const angle = -180 * dragProgress;
        sheet.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
      } else {
        dragProgress = Math.max(0, Math.min(1, dx / (pageW * 0.8)));
        const angle = -180 + 180 * dragProgress;
        sheet.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
      }
    });

    function finishPageDrag(e) {
      if (!isPointerDown) return;
      isPointerDown = false;

      if (isDraggingPage) {
        suppressRowClick = true;
        setTimeout(() => {
          suppressRowClick = false;
        }, 110);
      }

      volume.classList.remove('dragging');
      const dx = e ? e.clientX - dragStartX : 0;
      const elapsed = performance.now() - dragStartTime;

      if (isMobileView()) {
        const card = volume.querySelector('.mobile-page-card');
        if (card) {
          card.style.transition = '';
          card.style.transform = '';
        }
        if (isDraggingPage && Math.abs(dx) > 45) {
          turnPage(dx < 0 ? 1 : -1);
        }
        isDraggingPage = false;
        return;
      }

      if (isDraggingPage && dragSheetIdx >= 0) {
        const sheet = sheetElements[dragSheetIdx];
        if (sheet) {
          sheet.classList.remove('dragging');
          sheet.style.transform = '';
        }
        const fastFlick = elapsed < 260 && dragProgress > 0.08;
        if (dragProgress > 0.25 || fastFlick) {
          goToSheet(flippedSheets + dragDirection);
        } else {
          // Snap back cleanly
          updateSheetZIndices(dragSheetIdx);
          setTimeout(() => updateSheetZIndices(), 420);
        }
      } else if (!isDraggingPage && e && !e.target.closest('.book-item-row') && !e.target.closest('a')) {
        // Quick tap on left/right page also flips
        if (dragDirection !== 0) {
          goToSheet(flippedSheets + dragDirection);
        }
      }

      isDraggingPage = false;
      dragSheetIdx = -1;
    }

    window.addEventListener('pointerup', finishPageDrag);
    window.addEventListener('pointercancel', finishPageDrag);

    // Dietary Filter inside Book
    dietBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        dietBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeBookDiet = btn.dataset.bookDiet;
        highlightedItemId = null;
        renderAllSheets();
      });
    });

    // Live Search & Jump-to-Page inside Book
    searchInput?.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!searchResults) return;
      if (!q) {
        searchResults.hidden = true;
        searchResults.innerHTML = '';
        return;
      }

      const matches = searchableItems
        .filter((it) => it.name.toLowerCase().includes(q) || it.sectionTitle.toLowerCase().includes(q))
        .slice(0, 12);

      if (matches.length === 0) {
        searchResults.innerHTML = '<div class="book-search-item"><span>No matching dish found.</span></div>';
        searchResults.hidden = false;
        return;
      }

      searchResults.innerHTML = matches
        .map(
          (m) => `
            <button type="button" class="book-search-item" data-jump-page="${m.pageIdx}" data-item-id="${m.itemId}">
              <span>${m.name}<small>${m.sectionTitle} · Page ${m.pageIdx}</small></span>
              <strong>${m.price}</strong>
            </button>
          `
        )
        .join('');
      searchResults.hidden = false;

      searchResults.querySelectorAll('.book-search-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pg = Number(btn.dataset.jumpPage);
          highlightedItemId = btn.dataset.itemId;
          searchResults.hidden = true;
          renderAllSheets();
          goToPage(pg);
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (searchResults && !e.target.closest('.book-search-box')) {
        searchResults.hidden = true;
      }
    });

    // Open & Close Book Overlay
    function openBook(chapterGroup = null) {
      closeMobileDrawer();
      menuBookOverlay.classList.add('open');
      menuBookOverlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('book-open');

      if (chapterGroup && chapterFirstPage[chapterGroup] !== undefined) {
        setTimeout(() => goToPage(chapterFirstPage[chapterGroup]), 180);
      } else if (flippedSheets === 0 && !isMobileView()) {
        // Auto-open cover slightly after entrance for immediate wow factor
        setTimeout(() => {
          if (menuBookOverlay.classList.contains('open') && flippedSheets === 0) {
            goToSheet(1);
          }
        }, 420);
      }
    }

    function closeBook() {
      menuBookOverlay.classList.remove('open');
      menuBookOverlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('book-open');
    }

    openMenuBookGlobal = openBook;
    closeMenuBookGlobal = closeBook;
    turnBookPageGlobal = turnPage;

    document.querySelectorAll('[data-open-menu-book]').forEach((btn) => {
      btn.addEventListener('click', () => openBook());
    });

    document.querySelectorAll('[data-open-menu-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => openBook(btn.dataset.openMenuChapter));
    });

    document.getElementById('close-menu-book')?.addEventListener('click', closeBook);

    document.getElementById('book-reserve-btn')?.addEventListener('click', () => {
      closeBook();
      openReserveModal();
    });

    let lastMobileState = isMobileView();
    window.addEventListener('resize', () => {
      const nowMobile = isMobileView();
      if (nowMobile !== lastMobileState) {
        lastMobileState = nowMobile;
        renderAllSheets();
      }
    });

    renderAllSheets();
  }

  /* ------------------------------------------------------------------------
     6. DISH DETAIL MODAL & GALLERY LIGHTBOX
     ------------------------------------------------------------------------ */
  const dishModal = document.getElementById('dish-modal');
  let activeModalDish = null;

  function openDishModal(item) {
    if (!dishModal) return;
    activeModalDish = item;
    document.getElementById('modal-dish-img').src = item.image;
    document.getElementById('modal-dish-img').alt = item.name;
    const dietBadge = document.getElementById('modal-dish-diet');
    if (item.diet === 'veg') {
      dietBadge.textContent = 'Vegetarian';
      dietBadge.className = 'diet-pill veg-tag';
    } else if (item.diet === 'mixed') {
      dietBadge.textContent = 'Veg & Non-Veg Options';
      dietBadge.className = 'diet-pill';
    } else {
      dietBadge.textContent = 'Non-Vegetarian';
      dietBadge.className = 'diet-pill non-veg-tag';
    }
    document.getElementById('modal-dish-title').textContent = item.name;
    document.getElementById('modal-dish-price').textContent = item.price;
    document.getElementById('modal-dish-desc').textContent = item.desc;
    document.getElementById('modal-dish-spices').textContent = item.spices;
    dishModal.classList.add('open');
    dishModal.setAttribute('aria-hidden', 'false');
  }

  function closeDishModal() {
    if (!dishModal) return;
    dishModal.classList.remove('open');
    dishModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('close-dish-modal')?.addEventListener('click', closeDishModal);
  dishModal?.addEventListener('click', (e) => {
    if (e.target === dishModal) closeDishModal();
  });

  document.getElementById('modal-reserve-btn')?.addEventListener('click', () => {
    const dishName = activeModalDish ? activeModalDish.name : '';
    closeDishModal();
    openReserveModal(dishName ? `Course Request: ${dishName}` : '');
  });

  // Gallery Lightbox
  const lightboxModal = document.getElementById('lightbox-modal');
  let currentGalleryIdx = 0;

  function renderLightbox(idx) {
    currentGalleryIdx = (idx + GALLERY_DATA.length) % GALLERY_DATA.length;
    const item = GALLERY_DATA[currentGalleryIdx];
    document.getElementById('lightbox-img').src = item.image;
    document.getElementById('lightbox-img').alt = item.title;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-desc').textContent = item.desc;
  }

  function openLightbox(idx) {
    if (!lightboxModal) return;
    renderLightbox(idx);
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.gallery-card').forEach((card) => {
    const idx = Number(card.dataset.galleryIndex || 0);
    card.addEventListener('click', () => openLightbox(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  document.getElementById('close-lightbox')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => renderLightbox(currentGalleryIdx - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => renderLightbox(currentGalleryIdx + 1));
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  /* ------------------------------------------------------------------------
     7. TABLE RESERVATION SYSTEM (Inline + Quick Modal + 3D Confirmation Pass)
     ------------------------------------------------------------------------ */
  const reserveModal = document.getElementById('reserve-modal');

  function setDefaultDates() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const iso = `${yyyy}-${mm}-${dd}`;
    ['book-date', 'm-date'].forEach((id) => {
      const input = document.getElementById(id);
      if (input) {
        input.min = iso;
        if (!input.value) input.value = iso;
      }
    });
  }

  function openReserveModal(prefillNote = '') {
    if (!reserveModal) return;
    const notesField = document.getElementById('m-notes');
    if (notesField && prefillNote) notesField.value = prefillNote;
    reserveModal.classList.add('open');
    reserveModal.setAttribute('aria-hidden', 'false');
  }

  function closeReserveModal() {
    if (!reserveModal) return;
    reserveModal.classList.remove('open');
    reserveModal.setAttribute('aria-hidden', 'true');
  }

  ['open-reserve-header', 'open-reserve-hero', 'open-reserve-mobile'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => {
      closeMobileDrawer();
      openReserveModal();
    });
  });

  document.getElementById('close-reserve-modal')?.addEventListener('click', closeReserveModal);
  reserveModal?.addEventListener('click', (e) => {
    if (e.target === reserveModal) closeReserveModal();
  });

  function showConfirmedPass({ name, phone, date, time, guests, seating, notes }) {
    const form = document.getElementById('inline-booking-form');
    const pass = document.getElementById('reservation-pass');
    if (!form || !pass) return;

    const code = `AMA-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('pass-code').textContent = code;
    document.getElementById('pass-guest-name').textContent = `Reserved for ${name}`;
    document.getElementById('pass-summary').textContent =
      `We await your arrival at ${seating}. A concierge confirmation has been prepared for ${phone}.`;

    document.getElementById('pass-details').innerHTML = `
      <div class="pass-detail-item"><span>Date</span><strong>${date}</strong></div>
      <div class="pass-detail-item"><span>Time</span><strong>${time}</strong></div>
      <div class="pass-detail-item"><span>Party Size</span><strong>${guests} Guests</strong></div>
      <div class="pass-detail-item"><span>Space</span><strong>${seating}</strong></div>
      ${notes ? `<div class="pass-detail-item" style="grid-column: span 2;"><span>Notes</span><strong>${notes}</strong></div>` : ''}
    `;

    form.hidden = true;
    pass.hidden = false;
    attachTilt(pass);
    document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function initBookingControls() {
    setDefaultDates();

    // Guest stepper
    const guestInput = document.getElementById('book-guests');
    document.querySelectorAll('.step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!guestInput) return;
        const delta = Number(btn.dataset.step);
        const nextVal = Math.max(1, Math.min(20, Number(guestInput.value) + delta));
        guestInput.value = String(nextVal);
      });
    });

    // Time chips
    let selectedTime = '7:00 PM';
    const chips = document.querySelectorAll('#inline-time-slots .time-chip');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        selectedTime = chip.dataset.time;
      });
    });

    // Inline Form Submit
    const inlineForm = document.getElementById('inline-booking-form');
    inlineForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      showConfirmedPass({
        name: document.getElementById('book-name').value.trim(),
        phone: document.getElementById('book-phone').value.trim(),
        date: document.getElementById('book-date').value,
        time: selectedTime,
        guests: document.getElementById('book-guests').value,
        seating: document.getElementById('book-seating').value,
        notes: document.getElementById('book-notes').value.trim()
      });
    });

    // Modify Booking
    document.getElementById('modify-booking-btn')?.addEventListener('click', () => {
      const form = document.getElementById('inline-booking-form');
      const pass = document.getElementById('reservation-pass');
      if (form && pass) {
        pass.hidden = true;
        form.hidden = false;
      }
    });

    // Modal Form Submit
    const modalForm = document.getElementById('modal-booking-form');
    modalForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById('m-name').value.trim(),
        phone: document.getElementById('m-phone').value.trim(),
        date: document.getElementById('m-date').value,
        time: document.getElementById('m-time').value,
        guests: document.getElementById('m-guests').value,
        seating: document.getElementById('m-seating').value,
        notes: document.getElementById('m-notes').value.trim()
      };
      closeReserveModal();
      showConfirmedPass(payload);
    });
  }

  /* ------------------------------------------------------------------------
     8. HEADER SCROLL, MOBILE DRAWER, KEYBOARD ESC & REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileToggle = document.getElementById('mobile-menu-toggle');

  function closeMobileDrawer() {
    mobileDrawer?.classList.remove('open');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
    mobileToggle?.setAttribute('aria-expanded', 'false');
  }

  function initNavigationAndReveals() {
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
      header?.classList.toggle('scrolled', window.scrollY > 36);
    }, { passive: true });

    mobileToggle?.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      mobileToggle.setAttribute('aria-expanded', String(open));
    });

    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    // Global Escape & Book Arrow Navigation Handler
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (dishModal?.classList.contains('open')) {
          closeDishModal();
        } else if (lightboxModal?.classList.contains('open')) {
          closeLightbox();
        } else if (reserveModal?.classList.contains('open')) {
          closeReserveModal();
        } else if (menuBookOverlay?.classList.contains('open')) {
          closeMenuBookGlobal();
        } else {
          closeMobileDrawer();
        }
      } else if (lightboxModal?.classList.contains('open')) {
        if (e.key === 'ArrowLeft') renderLightbox(currentGalleryIdx - 1);
        if (e.key === 'ArrowRight') renderLightbox(currentGalleryIdx + 1);
      } else if (menuBookOverlay?.classList.contains('open') && document.activeElement?.tagName !== 'INPUT') {
        if (e.key === 'ArrowLeft') turnBookPageGlobal(-1);
        if (e.key === 'ArrowRight') turnBookPageGlobal(1);
      }
    });

    // Intersection Observer for Reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal, .reveal-delay').forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     9. BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initHeroWebGL();
    initDish3DStage();
    initTiltCards();
    initMenuBook();
    initBookingControls();
    initNavigationAndReveals();
  });
})();
