/**
 * Interactive 3D Particle Yin-Yang Scrollytelling Experience (Vanilla JS + Three.js r128)
 */
(function () {
  const TOTAL_PARTICLES = 34000;
  const STAR_COUNT = 2200;
  const DISC_RADIUS = 3.85;
  const SPHERE_RADIUS = 2.45;

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
  }

  function classifyTaijitu(nx, ny) {
    const r = Math.hypot(nx, ny);
    if (r > 0.965) return "ring";

    const dTopEye = Math.hypot(nx, ny - 0.5);
    const dBotEye = Math.hypot(nx, ny + 0.5);
    if (dTopEye < 0.145) return "yinEye";
    if (dBotEye < 0.145) return "yangEye";

    const ay = Math.abs(ny);
    const sCurveX =
      Math.sqrt(Math.max(0, 0.25 - Math.pow(ay - 0.5, 2))) *
      (ny >= 0 ? 1 : -1);
    const distToSeam = Math.abs(nx - sCurveX);
    if (distToSeam < 0.034) return "seam";

    return nx < sCurveX ? "yang" : "yin";
  }

  window.mountYinYangHero = function mountYinYangHero(onEnterPortfolio) {
    if (typeof THREE === "undefined") {
      onEnterPortfolio && onEnterPortfolio();
      return function () {};
    }

    window.scrollTo({ top: 0, behavior: "instant" });

    const container = document.getElementById("webgl-container");
    const scrollTrack = document.getElementById("scroll-track");
    const headline1 = document.getElementById("headline-stage-1");
    const scrollCue = document.getElementById("scroll-cue");
    const stageLabel = document.getElementById("stage-label");
    const stageDot = document.getElementById("stage-dot");
    const heroOverlay = document.getElementById("hero-overlay");
    const controlsDrawer = document.getElementById("controls-drawer");
    const toggleDrawerBtn = document.getElementById("toggle-drawer-btn");
    const drawerChevron = document.getElementById("drawer-chevron");
    const autoScrollBtn = document.getElementById("auto-scroll-btn");
    const autoScrollIcon = document.getElementById("auto-scroll-icon");
    const autoScrollText = document.getElementById("auto-scroll-text");
    const ctrlSpeed = document.getElementById("ctrl-speed");
    const ctrlTilt = document.getElementById("ctrl-tilt");
    const ctrlGlow = document.getElementById("ctrl-glow");
    const valSpeed = document.getElementById("val-speed");
    const valTilt = document.getElementById("val-tilt");
    const valGlow = document.getElementById("val-glow");
    const rippleBtn = document.getElementById("ripple-btn");
    const toggleUiBtn = document.getElementById("toggle-ui-btn");
    const resetOrbitBtn = document.getElementById("reset-orbit-btn");

    if (!container || !scrollTrack) return function () {};

    const colYangWhite = new THREE.Color("#FFF9EB");
    const colYangCream = new THREE.Color("#F5DFB0");
    const colYangGold = new THREE.Color("#E8C48E");
    const colSeamGlow = new THREE.Color("#FFCE8A");
    const colYinEmber = new THREE.Color("#B85A32");
    const colYinCrimson = new THREE.Color("#8C3822");
    const colYinAmberDark = new THREE.Color("#5E2419");
    const colYinObsidian = new THREE.Color("#2A1412");
    const colYinEyeCore = new THREE.Color("#FFF9EB");

    function assignParticleAppearance(region, c) {
      let size = 1.0;
      const pick = Math.random();
      if (region === "yang" || region === "yangEye") {
        if (pick < 0.45) {
          c.copy(colYangWhite).lerp(colYangCream, Math.random() * 0.4);
        } else if (pick < 0.85) {
          c.copy(colYangCream).lerp(colYangGold, Math.random() * 0.6);
        } else {
          c.copy(colYangGold).lerp(colSeamGlow, Math.random() * 0.5);
        }
        size =
          region === "yangEye"
            ? 1.15 + Math.random() * 1.15
            : 0.85 + Math.random() * 1.35;
      } else if (region === "seam" || region === "ring") {
        c.copy(colSeamGlow).lerp(colYangWhite, Math.random() * 0.55);
        size = 0.72 + Math.random() * 1.1;
      } else if (region === "yinEye") {
        c.copy(colYinObsidian).lerp(colYinEyeCore, Math.random() * 0.28);
        size = 1.05 + Math.random() * 1.1;
      } else {
        if (pick < 0.38) {
          c.copy(colYinEmber).lerp(colYangGold, Math.random() * 0.25);
        } else if (pick < 0.74) {
          c.copy(colYinCrimson).lerp(colYinAmberDark, Math.random() * 0.65);
        } else {
          c.copy(colYinObsidian).lerp(colYinAmberDark, Math.random() * 0.75);
        }
        size = 0.78 + Math.random() * 1.3;
      }
      return size;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050507, 0.022);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0, window.innerWidth < 768 ? 15.0 : 11.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const assemblyGroup = new THREE.Group();
    const spinGroup = new THREE.Group();
    assemblyGroup.add(spinGroup);
    scene.add(assemblyGroup);

    const discPositions = new Float32Array(TOTAL_PARTICLES * 3);
    const spherePositions = new Float32Array(TOTAL_PARTICLES * 3);
    const explodeOffsets = new Float32Array(TOTAL_PARTICLES * 3);
    const colors = new Float32Array(TOTAL_PARTICLES * 3);
    const sizes = new Float32Array(TOTAL_PARTICLES);
    const phases = new Float32Array(TOTAL_PARTICLES);
    const radialNorm = new Float32Array(TOTAL_PARTICLES);

    const tempColor = new THREE.Color();

    for (let i = 0; i < TOTAL_PARTICLES; i++) {
      const i3 = i * 3;
      let rNorm = Math.pow(Math.random(), 0.54);
      let theta = Math.random() * Math.PI * 2;

      if (i % 9 === 0) {
        rNorm = 0.97 + Math.random() * 0.03;
      } else if (i % 7 === 0) {
        const sy = (Math.random() * 2 - 1) * 0.98;
        const sx =
          Math.sqrt(Math.max(0, 0.25 - Math.pow(Math.abs(sy) - 0.5, 2))) *
          (sy >= 0 ? 1 : -1);
        const jitterX = (Math.random() - 0.5) * 0.045;
        const jitterY = (Math.random() - 0.5) * 0.045;
        rNorm = Math.min(0.99, Math.hypot(sx + jitterX, sy + jitterY));
        theta = Math.atan2(sy + jitterY, sx + jitterX);
      }

      const swirlAngle = theta + Math.pow(rNorm, 1.6) * 0.22;
      const discX = Math.cos(swirlAngle) * rNorm * DISC_RADIUS;
      const discZ = Math.sin(swirlAngle) * rNorm * DISC_RADIUS;
      const discThickness = (1.0 - rNorm * 0.65) * 0.16;
      const discY = (Math.random() - 0.5) * discThickness;

      discPositions[i3] = discX;
      discPositions[i3 + 1] = discY;
      discPositions[i3 + 2] = discZ;

      const nx = Math.cos(theta) * rNorm;
      const ny = Math.sin(theta) * rNorm;
      const zMax = Math.sqrt(Math.max(0, 1.0 - rNorm * rNorm));
      const zSign = i % 2 === 0 ? 1 : -1;
      const shellDepth = 0.78 + 0.22 * Math.pow(Math.random(), 0.35);

      spherePositions[i3] = nx * SPHERE_RADIUS * shellDepth;
      spherePositions[i3 + 1] = ny * SPHERE_RADIUS * shellDepth;
      spherePositions[i3 + 2] = zSign * zMax * SPHERE_RADIUS * shellDepth;

      const region = classifyTaijitu(nx, ny);
      const pSize = assignParticleAppearance(region, tempColor);
      colors[i3] = tempColor.r;
      colors[i3 + 1] = tempColor.g;
      colors[i3 + 2] = tempColor.b;
      sizes[i] = pSize;

      const exAngle = Math.random() * Math.PI * 2;
      const exElev = (Math.random() - 0.5) * Math.PI;
      const exSpeed = 3.2 + Math.random() * 8.5;
      explodeOffsets[i3] = Math.cos(exAngle) * Math.cos(exElev) * exSpeed;
      explodeOffsets[i3 + 1] = Math.sin(exElev) * exSpeed * 0.75;
      explodeOffsets[i3 + 2] = (Math.random() - 0.32) * 14.0;

      phases[i] = Math.random() * Math.PI * 2;
      radialNorm[i] = rNorm;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(discPositions, 3)
    );
    particleGeometry.setAttribute(
      "aSpherePos",
      new THREE.BufferAttribute(spherePositions, 3)
    );
    particleGeometry.setAttribute(
      "aExplodeDir",
      new THREE.BufferAttribute(explodeOffsets, 3)
    );
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    particleGeometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    particleGeometry.setAttribute(
      "aRadial",
      new THREE.BufferAttribute(radialNorm, 1)
    );

    const sim = {
      rawScroll: 0,
      smoothScroll: 0,
      mouseX: 0,
      mouseY: 0,
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0,
      orbitYaw: 0,
      orbitPitch: 0,
      rotationMultiplier: parseFloat(ctrlSpeed ? ctrlSpeed.value : "1.0"),
      discTiltDeg: parseFloat(ctrlTilt ? ctrlTilt.value : "68"),
      glowDensity: parseFloat(ctrlGlow ? ctrlGlow.value : "1.0"),
      autoScrolling: false,
      autoDirection: 1,
      drawerOpen: false,
      uiHidden: false,
    };

    const particleMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
        uExplodeFactor: { value: 0.0 },
        uSphereFactor: { value: 1.0 },
        uGlowDensity: { value: sim.glowDensity },
        uRippleTime: { value: -10.0 },
        uHoverPoint: { value: new THREE.Vector3(999, 999, 999) },
      },
      vertexShader: `
        attribute vec3 aSpherePos;
        attribute vec3 aExplodeDir;
        attribute float aSize;
        attribute float aPhase;
        attribute float aRadial;

        varying vec3 vColor;
        varying float vAlpha;
        varying float vShimmer;

        uniform float uTime;
        uniform float uPixelRatio;
        uniform float uExplodeFactor;
        uniform float uSphereFactor;
        uniform float uGlowDensity;
        uniform float uRippleTime;
        uniform vec3 uHoverPoint;

        void main() {
          vec3 basePos = mix(position, aSpherePos, uSphereFactor);

          float waveAmp = mix(0.032, 0.045, uSphereFactor);
          basePos.y += sin(uTime * 1.4 + aPhase + aRadial * 4.5) * waveAmp;
          basePos.x += cos(uTime * 1.1 + aPhase * 1.3) * (waveAmp * 0.55);

          float rippleAge = uTime - uRippleTime;
          float rippleBoost = 0.0;
          if (rippleAge >= 0.0 && rippleAge < 2.6) {
            float waveFront = rippleAge * 0.75;
            float band = exp(-pow((aRadial - waveFront) * 6.5, 2.0)) * (1.0 - rippleAge / 2.6);
            basePos += normalize(basePos + vec3(0.0001)) * band * 0.34;
            rippleBoost = band * 0.85;
          }

          vec3 pos = basePos + aExplodeDir * uExplodeFactor;

          vec3 toParticle = pos - uHoverPoint;
          float distHover = length(toParticle);
          float hoverRadius = 1.45;
          if (distHover < hoverRadius) {
            float influence = pow(1.0 - distHover / hoverRadius, 2.0);
            vec3 tangent = vec3(-toParticle.z, 0.35, toParticle.x);
            pos += normalize(toParticle + vec3(0.001)) * influence * 0.28;
            pos += tangent * influence * 0.38;
          }

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float sweepCoord = (aSpherePos.x * 0.65 + aSpherePos.y * 0.75 + aSpherePos.z * 0.45);
          float pulseWave = sin(sweepCoord * 1.35 - uTime * 2.1);
          vShimmer = clamp(smoothstep(0.55, 1.0, pulseWave) * uSphereFactor + rippleBoost, 0.0, 1.2);

          float twinkle = 0.8 + 0.2 * sin(uTime * 2.5 + aPhase * 3.0);
          vAlpha = (twinkle + vShimmer * 0.45) * (0.78 + 0.22 * uGlowDensity);
          vColor = color;

          float flyBoost = 1.0 + uExplodeFactor * 0.85;
          float computedSize = aSize * (16.4 * uPixelRatio) * uGlowDensity * flyBoost * (1.0 + vShimmer * 0.32);
          gl_PointSize = clamp(computedSize / max(-mvPosition.z, 0.45), 1.2, 34.0);
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        varying float vShimmer;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;

          float core = exp(-d * d * 18.0);
          float halo = smoothstep(0.5, 0.05, d) * 0.55;
          float intensity = core + halo;

          vec3 shimmerTint = vec3(1.0, 0.94, 0.82) * vShimmer * 0.42;
          vec3 finalColor = (vColor + shimmerTint) * (0.95 + core * 0.45);
          gl_FragColor = vec4(finalColor, intensity * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    });

    const yinYangPoints = new THREE.Points(particleGeometry, particleMaterial);
    spinGroup.add(yinYangPoints);

    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const gCtx = glowCanvas.getContext("2d");
    const grad = gCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0.0, "rgba(255, 240, 210, 0.55)");
    grad.addColorStop(0.35, "rgba(232, 168, 100, 0.22)");
    grad.addColorStop(0.7, "rgba(150, 50, 30, 0.08)");
    grad.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    gCtx.fillStyle = grad;
    gCtx.fillRect(0, 0, 256, 256);

    const glowTex = new THREE.CanvasTexture(glowCanvas);
    const coreGlowGeo = new THREE.PlaneGeometry(5.6, 5.6);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.68,
      side: THREE.DoubleSide,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    assemblyGroup.add(coreGlowMesh);

    const starPos = new Float32Array(STAR_COUNT * 3);
    const starSizes = new Float32Array(STAR_COUNT);
    const starPhases = new Float32Array(STAR_COUNT);

    for (let i = 0; i < STAR_COUNT; i++) {
      const i3 = i * 3;
      const r = 10 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i3 + 1] = r * Math.cos(phi);
      starPos[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      starSizes[i] = 0.6 + Math.random() * 1.4;
      starPhases[i] = Math.random() * Math.PI * 2;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("aSize", new THREE.BufferAttribute(starSizes, 1));
    starGeo.setAttribute("aPhase", new THREE.BufferAttribute(starPhases, 1));

    const starMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        varying float vTwinkle;
        uniform float uTime;
        uniform float uPixelRatio;

        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          vTwinkle = 0.45 + 0.55 * sin(uTime * 1.6 + aPhase);
          gl_PointSize = clamp((aSize * 12.0 * uPixelRatio) / max(-mvPosition.z, 1.0), 1.0, 6.0);
        }
      `,
      fragmentShader: `
        varying float vTwinkle;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.0, d) * vTwinkle * 0.65;
          gl_FragColor = vec4(0.98, 0.93, 0.84, a);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    const clock = new THREE.Clock();
    let lastTime = 0;
    let rafId = 0;
    let autoEnterTimer = null;
    let hasEntered = false;

    function updateScrollTarget() {
      const maxScroll = Math.max(
        1,
        scrollTrack.offsetHeight - window.innerHeight
      );
      sim.rawScroll = clamp01(window.scrollY / maxScroll);
    }

    function syncAutoScrollUi() {
      if (autoScrollIcon)
        autoScrollIcon.textContent = sim.autoScrolling ? "\u275A\u275A" : "\u25B6";
      if (autoScrollText)
        autoScrollText.textContent = sim.autoScrolling ? "Pause" : "Auto";
    }

    function stopAutoScroll() {
      if (sim.autoScrolling) {
        sim.autoScrolling = false;
        syncAutoScrollUi();
      }
    }

    function onAutoScrollClick() {
      sim.autoScrolling = !sim.autoScrolling;
      if (sim.autoScrolling) {
        if (sim.rawScroll >= 0.98) sim.autoDirection = -1;
        else if (sim.rawScroll <= 0.02) sim.autoDirection = 1;
      }
      syncAutoScrollUi();
    }

    function onToggleDrawerClick() {
      sim.drawerOpen = !sim.drawerOpen;
      if (controlsDrawer)
        controlsDrawer.classList.toggle("hidden", !sim.drawerOpen);
      if (drawerChevron)
        drawerChevron.textContent = sim.drawerOpen ? "\u25BC" : "\u25B2";
    }

    function onSpeedInput(e) {
      sim.rotationMultiplier = parseFloat(e.target.value);
      if (valSpeed)
        valSpeed.textContent = sim.rotationMultiplier.toFixed(1) + "x";
    }

    function onTiltInput(e) {
      sim.discTiltDeg = parseFloat(e.target.value);
      if (valTilt) valTilt.innerHTML = sim.discTiltDeg + "&deg;";
    }

    function onGlowInput(e) {
      sim.glowDensity = parseFloat(e.target.value);
      if (valGlow)
        valGlow.textContent = Math.round(sim.glowDensity * 100) + "%";
    }

    function onRippleClick() {
      particleMaterial.uniforms.uRippleTime.value = clock.getElapsedTime();
    }

    function onResetOrbitClick() {
      sim.orbitYaw = 0;
      sim.orbitPitch = 0;
    }

    function onToggleUiClick() {
      sim.uiHidden = !sim.uiHidden;
      if (heroOverlay) {
        heroOverlay.classList.toggle("opacity-0", sim.uiHidden);
        heroOverlay.classList.toggle("opacity-100", !sim.uiHidden);
      }
      if (toggleUiBtn) {
        toggleUiBtn.textContent = sim.uiHidden ? "Overlay: Off" : "Overlay: On";
      }
    }

    if (autoScrollBtn)
      autoScrollBtn.addEventListener("click", onAutoScrollClick);
    if (toggleDrawerBtn)
      toggleDrawerBtn.addEventListener("click", onToggleDrawerClick);
    if (ctrlSpeed) ctrlSpeed.addEventListener("input", onSpeedInput);
    if (ctrlTilt) ctrlTilt.addEventListener("input", onTiltInput);
    if (ctrlGlow) ctrlGlow.addEventListener("input", onGlowInput);
    if (rippleBtn) rippleBtn.addEventListener("click", onRippleClick);
    if (resetOrbitBtn)
      resetOrbitBtn.addEventListener("click", onResetOrbitClick);
    if (toggleUiBtn) toggleUiBtn.addEventListener("click", onToggleUiClick);

    const raycaster = new THREE.Raycaster();
    const mouseNDC = new THREE.Vector2(99, 99);
    const hoverPointLocal = new THREE.Vector3(999, 999, 999);
    const interactionPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const planeHit = new THREE.Vector3();
    const tempQuat = new THREE.Quaternion();
    const tempVec = new THREE.Vector3();

    function onPointerDown(e) {
      if (e.target.closest("button, input, nav, aside, #controls-drawer"))
        return;
      sim.isDragging = true;
      sim.dragStartX = e.clientX;
      sim.dragStartY = e.clientY;
    }

    function onPointerUp() {
      sim.isDragging = false;
    }

    function onPointerMove(e) {
      if (sim.isDragging) {
        const dx = (e.clientX - sim.dragStartX) / window.innerWidth;
        const dy = (e.clientY - sim.dragStartY) / window.innerHeight;
        sim.orbitYaw = THREE.MathUtils.clamp(
          sim.orbitYaw + dx * 2.4,
          -1.1,
          1.1
        );
        sim.orbitPitch = THREE.MathUtils.clamp(
          sim.orbitPitch + dy * 1.8,
          -0.65,
          0.65
        );
        sim.dragStartX = e.clientX;
        sim.dragStartY = e.clientY;
      }
      sim.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      sim.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseNDC.set(sim.mouseX, sim.mouseY);
    }

    function onPointerLeave() {
      sim.isDragging = false;
      mouseNDC.set(99, 99);
      hoverPointLocal.set(999, 999, 999);
      particleMaterial.uniforms.uHoverPoint.value.copy(hoverPointLocal);
    }

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      const pr = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(pr);
      particleMaterial.uniforms.uPixelRatio.value = pr;
      starMat.uniforms.uPixelRatio.value = pr;
    }

    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("wheel", stopAutoScroll, { passive: true });
    window.addEventListener("touchstart", stopAutoScroll, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);

    function animate() {
      rafId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();
      const dt = Math.min(elapsed - lastTime, 0.05);
      lastTime = elapsed;

      if (sim.autoScrolling) {
        const maxScroll = Math.max(
          1,
          scrollTrack.offsetHeight - window.innerHeight
        );
        const nextY = Math.min(
          maxScroll,
          window.scrollY + sim.autoDirection * dt * (maxScroll * 0.14)
        );
        window.scrollTo({ top: nextY, behavior: "instant" });
        if (nextY >= maxScroll - 2) {
          sim.autoScrolling = false;
          syncAutoScrollUi();
        } else if (nextY <= 2) {
          sim.autoDirection = 1;
        }
      }

      sim.smoothScroll += (sim.rawScroll - sim.smoothScroll) * 0.12;
      const p = sim.smoothScroll;

      if (!hasEntered) {
        if (p >= 0.94 && sim.rawScroll >= 0.98) {
          if (!autoEnterTimer) {
            autoEnterTimer = setTimeout(function () {
              hasEntered = true;
              onEnterPortfolio && onEnterPortfolio();
            }, 750);
          }
        } else if (sim.rawScroll < 0.95 && autoEnterTimer) {
          clearTimeout(autoEnterTimer);
          autoEnterTimer = null;
        }
      }

      const sphereFactor = 1.0 - smoothstep(0.24, 0.54, p);
      const explodeRise = smoothstep(0.28, 0.44, p);
      const explodeFall = 1.0 - smoothstep(0.45, 0.65, p);
      const explodeFactor = explodeRise * explodeFall;
      const horizonEntry = 1.0 - smoothstep(0.55, 0.8, p);

      particleMaterial.uniforms.uExplodeFactor.value = explodeFactor;
      particleMaterial.uniforms.uSphereFactor.value = sphereFactor;
      particleMaterial.uniforms.uGlowDensity.value = sim.glowDensity;
      particleMaterial.uniforms.uTime.value = elapsed;
      starMat.uniforms.uTime.value = elapsed;

      const baseSpinSpeed = THREE.MathUtils.lerp(0.38, 0.16, sphereFactor);
      spinGroup.rotation.y += dt * baseSpinSpeed * sim.rotationMultiplier;
      spinGroup.rotation.z =
        THREE.MathUtils.lerp(0, -0.22, sphereFactor) +
        Math.sin(elapsed * 0.4) * 0.04 * sphereFactor;

      const userDiscPitch = THREE.MathUtils.degToRad(sim.discTiltDeg);
      const discPitch = THREE.MathUtils.lerp(userDiscPitch, 1.52, horizonEntry);
      const spherePitch = 0.16;
      const targetPitch =
        THREE.MathUtils.lerp(discPitch, spherePitch, sphereFactor) -
        sim.mouseY * 0.1 +
        sim.orbitPitch;
      assemblyGroup.rotation.x = targetPitch;

      assemblyGroup.rotation.y = sim.mouseX * 0.22 + sim.orbitYaw;
      assemblyGroup.rotation.z =
        THREE.MathUtils.lerp(-0.1, 0.0, sphereFactor) + sim.mouseX * 0.04;

      const isMobile = window.innerWidth < 768;
      const targetX = isMobile
        ? 0.0
        : THREE.MathUtils.lerp(0.0, 1.55, sphereFactor);
      const targetY = isMobile
        ? THREE.MathUtils.lerp(-0.65, -0.75, sphereFactor)
        : THREE.MathUtils.lerp(-0.55, -0.08, sphereFactor);
      assemblyGroup.position.set(targetX, targetY, 0);

      const baseCamZ = isMobile ? 15.0 : 11.4;
      camera.position.z = baseCamZ - explodeFactor * 2.5;

      coreGlowMesh.rotation.x = THREE.MathUtils.lerp(
        -Math.PI / 2,
        0,
        sphereFactor
      );
      coreGlowMesh.material.opacity =
        0.68 * (1.0 - explodeFactor * 0.85) * sim.glowDensity;

      if (headline1) {
        const h1Opacity = 1.0 - smoothstep(0.24, 0.38, p);
        const h1TranslateY = -smoothstep(0.24, 0.38, p) * 24;
        headline1.style.opacity = h1Opacity.toFixed(3);
        headline1.style.transform =
          "translate3d(0, " + h1TranslateY.toFixed(1) + "px, 0)";
      }

      if (scrollCue) {
        scrollCue.style.opacity = (
          1.0 - smoothstep(0.04, 0.16, p)
        ).toFixed(3);
      }

      if (stageLabel && stageDot) {
        if (p < 0.3) {
          stageLabel.textContent = "01 / 3D Sphere";
          stageDot.className =
            "w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]";
        } else if (p < 0.56) {
          stageLabel.textContent = "02 / Dispersion";
          stageDot.className =
            "w-2 h-2 rounded-full bg-orange-400 shadow-[0_0_8px_#fb923c]";
        } else {
          stageLabel.textContent = "03 / Cosmic Disc";
          stageDot.className =
            "w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185]";
        }
      }

      if (mouseNDC.x <= 1.0 && mouseNDC.y <= 1.0) {
        assemblyGroup.updateMatrixWorld();
        spinGroup.updateMatrixWorld();

        const normalVec = tempVec
          .set(
            0,
            THREE.MathUtils.lerp(1, 0, sphereFactor),
            THREE.MathUtils.lerp(0, 1, sphereFactor)
          )
          .normalize();
        normalVec.applyQuaternion(assemblyGroup.getWorldQuaternion(tempQuat));
        const centerWorld = assemblyGroup.getWorldPosition(
          new THREE.Vector3()
        );
        interactionPlane.setFromNormalAndCoplanarPoint(normalVec, centerWorld);

        raycaster.setFromCamera(mouseNDC, camera);
        if (raycaster.ray.intersectPlane(interactionPlane, planeHit)) {
          hoverPointLocal.copy(planeHit);
          spinGroup.worldToLocal(hoverPointLocal);
          particleMaterial.uniforms.uHoverPoint.value.lerp(
            hoverPointLocal,
            0.25
          );
        }
      }

      starField.rotation.y = elapsed * 0.014 + p * 0.45;
      renderer.render(scene, camera);
    }

    updateScrollTarget();
    animate();

    return function unmountYinYangHero() {
      cancelAnimationFrame(rafId);
      if (autoEnterTimer) clearTimeout(autoEnterTimer);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("wheel", stopAutoScroll);
      window.removeEventListener("touchstart", stopAutoScroll);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);

      if (autoScrollBtn)
        autoScrollBtn.removeEventListener("click", onAutoScrollClick);
      if (toggleDrawerBtn)
        toggleDrawerBtn.removeEventListener("click", onToggleDrawerClick);
      if (ctrlSpeed) ctrlSpeed.removeEventListener("input", onSpeedInput);
      if (ctrlTilt) ctrlTilt.removeEventListener("input", onTiltInput);
      if (ctrlGlow) ctrlGlow.removeEventListener("input", onGlowInput);
      if (rippleBtn) rippleBtn.removeEventListener("click", onRippleClick);
      if (resetOrbitBtn)
        resetOrbitBtn.removeEventListener("click", onResetOrbitClick);
      if (toggleUiBtn)
        toggleUiBtn.removeEventListener("click", onToggleUiClick);

      particleGeometry.dispose();
      particleMaterial.dispose();
      coreGlowGeo.dispose();
      coreGlowMat.dispose();
      glowTex.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  };
})();
