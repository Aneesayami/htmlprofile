(function () {
  /* ------------------------------------------------------------------ */
  /*  VERIFIED DATA — ANISH MANANDHAR                                   */
  /* ------------------------------------------------------------------ */
  const PROFILE = {
    name: "Anish Manandhar",
    location: "Kuleshwor-14, Kathmandu, Nepal",
    email: "aneesayami@gmail.com",
    phone: "+977 980-3088104",
    phoneRaw: "+9779803088104",
    cv: "./assets/Anish_Manandhar_Resume.pdf",
  };

  const STAR_MAP_NODES = [
    {
      t: "Anish Manandhar",
      c: "Portrait · Kathmandu",
      detail: "Teller Operator & Management Graduate",
      hi: "#5a4516",
      img: "./assets/anish-suit.jpg",
      x: 30,
      y: 20,
    },
    {
      t: "SparkCon 2083",
      c: "IME Life Insurance",
      detail: "Corporate Culture & Professional Communication Training",
      hi: "#4d1f3f",
      img: "./assets/DSC06413.jpg",
      x: 24,
      y: 31,
    },
    {
      t: "SparkCon 2082",
      c: "IME Life Insurance",
      detail: "Leadership & Professional Training",
      hi: "#4d1f3f",
      img: "./assets/SparkCon 2025.png",
      x: 30,
      y: 37,
    },
    {
      t: "IME Life Insurance Company Limited ",
      c: "Corporate/Digital Underwriting · 2y 3m",
      detail: "Lainchour, Kathmandu · Sep 2024 — Present",
      hi: "#5a4516",
      img: "./assets/office.jpg",
      x: 28,
      y: 47,
    },
    {
      t: "Satkar Co-op",
      c: "Teller Operator · 2y 7m",
      detail: "Samakhusi, Kathmandu · Nov 2020 — June 2023",
      hi: "#4a2233",
      img: "./assets/anish-profile.jpg",
      x: 25,
      y: 61,
    },
    {
      t: "BBS Graduate",
      c: "Henry Ford Int'l College",
      detail: "Tribhuvan University · Graduated 2018",
      hi: "#5a2a16",
      img: "./assets/anish 1.jpg",
      x: 22,
      y: 75,
    },
    {
      t: "Tech One Global",
      c: "Admin Assistant · 11m",
      detail: "Banshidhar Marg · Mar 2016 — Feb 2017",
      hi: "#33471f",
      img: "./assets/CCI02082021_0004.jpg",
      x: 17,
      y: 90,
    },
    {
      t: "NCC Bank Ltd",
      c: "Trade Finance Unit · 3m",
      detail: "Bagbazar, Kathmandu · Oct 2015 — Jan 2016",
      hi: "#2a2a55",
      img: "./assets/CCI02082021_0002.jpg",
      x: 23,
      y: 85,
    },
    {
      t: "Intermediate Graduate",
      c: "Jubiland College",
      detail: "HSEB · Graduated 2014",
      hi: "#5a2a16",
      img: "./assets/1000417393.jpg",
      x: 34,
      y: 70,
    },
    {
      t: "EDU Global Foundation",
      c: "Advance office package · 3m",
      detail: "Kalanki,Kathmandu · April 2014 — July 2014",
      hi: "#2a2a55",
      img: "./assets/certificate.jpg",
      x: 39,
      y: 66,
    },
    {
      t: "SLC · 73.13%",
      c: "Kamal English Boarding",
      detail: "Government of Nepal · Distinction (2012)",
      hi: "#16494a",
      img: "./assets/school.jpg",
      x: 52,
      y: 54,
    },
    { x: 58, y: 51 },
    { x: 61, y: 41 },
    { x: 66, y: 45 },
    { x: 68, y: 53 },
    { x: 66, y: 63 },
    { x: 61, y: 66 },
    { x: 59, y: 60 },
  ];

  const STAR_MAP_EDGES = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 8],
    [8, 9],
    [9, 10],
    [10, 11],
    [11, 12],
    [12, 13],
    [13, 14],
    [14, 15],
    [15, 16],
    [16, 17],
    [17, 11],
  ];

  const EXPERIENCE_COLUMNS = [
    {
      id: "Ime Life Insurance",
      title: "IME Life Insurance Company Limited",
      role: "Digital Insurance Operations & Corporate Underwriting Management",
      period: "Sep 2024 — Present",
      location: "Lainchour, Kathmandu",
      focus: "Corporate & Digital Insurance Operations",
      term: "2 yrs 3 Mth",
      responsibilities: [
        "Managed and supported digital insurance operations, including online policy issuance, renewal, revival, and customer services.",
        "Supported corporate and group insurance operations, including group policy processing, premium calculation, and policy administration.",
        "Coordinated the development and enhancement of digital insurance products and services.",
        "payment gateway integration, digital payment solutions, transaction monitoring, and reconciliation processes.",
        "Coordinated with IT teams and vendors to enhance systems and automate workflows.",
      ],
    },
    {
      id: "satkar",
      title: "Satkar Saving and Credit Co-operative Limited",
      role: "Financial Transaction Management & Customer Service",
      period: "Nov 2020 — June 2023",
      location: "Samakhusi, Kathmandu",
      focus: "Teller Operator",
      term: "2 yrs 7 Mth",
      responsibilities: [
        "Handled daily cash deposits, withdrawals, and financial transactions.",
        "Prepared and processed deposit slips, withdrawal slips, and customer paperwork.",
        "Assisted customers with financial services, transaction procedures, and general inquiries.",
        "Maintained cash records and performed end-of-day cash balancing.",
        "Managed telephone inquiries and provided timely customer support.",
      ],
    },
    {
      id: "techone",
      title: "Tech One Global Nepal Pvt Limited",
      role: "Administrative Operations & Customer Support",
      period: "Mar 2016 — Feb 2017",
      location: "Banshidhar Marg",
      focus: "Administrative Assistant",
      term: "11 Months",
      responsibilities: [
        "Followed up with customers and handled their queries",
        "Developed and maintained the office filing system",
        "Managed office supply orders and researched suppliers to identify cost-effective deals.",
        "Maintained contact lists and updated administrative records.",
        "Prepared, submitted, and reconciled office expense reports.",
      ],
    },
    {
      id: "ncc",
      title: "Nepal Credit & Commerce Bank Limited",
      role: "Trade Finance Operations & Documentation",
      period: "Oct 2015 — Jan 2016",
      location: "Bagbazar, Kathmandu",
      focus: "Banking Operations – Centralized Trade Finance Unit",
      term: "3 Months · Intern",
      responsibilities: [
        "Filing and preparing centralized trade documents",
        "Statement printing and document scanning",
        "Helping customers at the Centralized Trade Finance Unit",
      ],
    },
  ];

  const HOME_ROLES_DATA = [
    {
      period: "Sep 2024 — Present · Lainchour, Kathmandu, Nepal",
      title: "IME Life Insurance Company Limited",
      subtitle:
        "Digital Insurance Operations & Corporate Underwriting Management",
      bullets: [
        "Manage end-to-end digital policy issuance, online renewals, and lapsed policy revival workflows.",
        "Process corporate and group insurance underwriting, member additions/deletions, and premium schedules.",
        "Oversee digital payment gateway integrations, daily settlement reconciliation, and exception handling.",
        "Collaborate with internal IT teams and payment vendors to test and deploy underwriting system enhancements.",
      ],
    },
    {
      period: "Nov 2023 — June 2023 · samakhusi, Kathmandu, Nepal",
      title: "Satkar Saving & Credit Co-operative Ltd.",
      subtitle: "Front-Line Teller Operations & Member Account Services",
      bullets: [
        "Executed high-accuracy daily cash deposits, withdrawals, and cheque clearing operations.",
        "Performed strict day-end cash teller balancing and vault reconciliation.",
        "Managed member onboarding, KYC documentation, and recurring savings/loan ledger updates.",
      ],
    },
    {
      period: "March 2016 — Feb 2017 ·  Banshidhar Marg, Kathmandu, Nepal",
      title: "Tech One Global Nepal Pvt Limited",
      subtitle: "Administrative Operations & Customer Support",
      bullets: [
        "Followed up with customers and handled their queries",
        "Developed and maintained the office filing system",
        "Managed office supply orders and researched suppliers to identify cost-effective deals.",
      ],
    },
    {
      period: "March 2016 — Feb 2017 · Bagbazar, Kathmandu, Nepal",
      title: "Commercial Banking & Corporate Administration",
      subtitle: "Finance, Accounting & Organizational Management",
      bullets: [
        "Assisted with centralized trade finance documentation including Letters of Credit (LC) and Bank Guarantees.",
        "Maintained structured physical and digital compliance filing systems for audit readiness.",
        "Coordinated office procurement, vendor billing verification, and operational expense tracking.",
      ],
    },
  ];

  /* ------------------------------------------------------------------ */
  /*  UTILITY: SHUTTER AUDIO                                            */
  /* ------------------------------------------------------------------ */
  let sharedAudioCtx = null;
  function playShutterSound() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AC();
      const ctx = sharedAudioCtx;
      const n = Math.floor(ctx.sampleRate * 0.07);
      const b = ctx.createBuffer(1, n, ctx.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < n; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
      }
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      gain.gain.value = 0.22;
      src.buffer = b;
      src.connect(gain).connect(ctx.destination);
      src.start();
    } catch (_) {}
  }

  /* ------------------------------------------------------------------ */
  /*  1. SHUTTER PRELOADER                                              */
  /* ------------------------------------------------------------------ */
  function initPreloader() {
    const el = document.getElementById("cinema-preloader");
    const brand = document.getElementById("preloader-brand");
    const pctEl = document.getElementById("preloader-pct");
    if (!el || !brand || !pctEl) return;

    let p = 0;
    const t = setInterval(function () {
      p += Math.random() * 11 + 4;
      if (p >= 100) {
        p = 100;
        clearInterval(t);
        pctEl.textContent = "100%";
        brand.style.backgroundImage =
          "linear-gradient(90deg, #fff 100%, #222 100%)";
        setTimeout(function () {
          el.style.clipPath = "inset(0 0 100% 0)";
          setTimeout(function () {
            el.style.display = "none";
          }, 1150);
        }, 280);
      } else {
        const floorP = Math.floor(p);
        pctEl.textContent = floorP + "%";
        brand.style.backgroundImage =
          "linear-gradient(90deg, #fff " + floorP + "%, #222 " + floorP + "%)";
      }
    }, 65);
  }

  /* ------------------------------------------------------------------ */
  /*  2. STUDIO CURSOR                                                  */
  /* ------------------------------------------------------------------ */
  function initStudioCursor() {
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const dot = document.getElementById("studio-cursor-dot");
    const ring = document.getElementById("studio-cursor-ring");
    const labelEl = document.getElementById("studio-cursor-label");
    if (!fine || !dot || !ring || !labelEl) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    window.addEventListener(
      "mousemove",
      function (e) {
        mx = e.clientX;
        my = e.clientY;
        dot.style.transform = "translate(" + mx + "px, " + my + "px)";
      },
      { passive: true }
    );

    document.addEventListener("mouseover", function (e) {
      const t =
        e.target && e.target.closest
          ? e.target.closest("[data-cur], a, button, input, textarea")
          : null;
      const isBig = Boolean(t);
      const lbl = t && t.dataset ? t.dataset.cur || "" : "";

      if (isBig) {
        ring.classList.remove(
          "w-[38px]",
          "h-[38px]",
          "-ml-[19px]",
          "-mt-[19px]",
          "bg-transparent"
        );
        ring.classList.add(
          "w-[78px]",
          "h-[78px]",
          "-ml-[39px]",
          "-mt-[39px]",
          "bg-[#e8b83a]/[0.10]"
        );
      } else {
        ring.classList.remove(
          "w-[78px]",
          "h-[78px]",
          "-ml-[39px]",
          "-mt-[39px]",
          "bg-[#e8b83a]/[0.10]"
        );
        ring.classList.add(
          "w-[38px]",
          "h-[38px]",
          "-ml-[19px]",
          "-mt-[19px]",
          "bg-transparent"
        );
      }

      if (lbl) {
        labelEl.textContent = lbl;
        labelEl.classList.remove("hidden");
      } else {
        labelEl.textContent = "";
        labelEl.classList.add("hidden");
      }
    });

    function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = "translate(" + rx + "px, " + ry + "px)";
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------ */
  /*  3. SWELLING GOLD RULER (64 Ticks)                                 */
  /* ------------------------------------------------------------------ */
  function initSwellingGoldRuler() {
    const ruler = document.getElementById("swelling-gold-ruler");
    if (!ruler) return;

    ruler.innerHTML = "";
    for (let i = 0; i < 64; i++) {
      const tick = document.createElement("i");
      tick.className =
        "block h-[1px] w-[5px] bg-[#e8b83a] opacity-60 origin-left transition-[transform,opacity] duration-100 ease-linear";
      ruler.appendChild(tick);
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    window.addEventListener(
      "mousemove",
      function (e) {
        if (ruler.offsetParent === null) return;
        const r = ruler.getBoundingClientRect();
        const children = ruler.children;
        const y = e.clientY;
        for (let i = 0; i < children.length; i++) {
          const ty =
            r.top + 8 + i * ((r.height - 16) / (children.length - 1));
          const d = Math.abs(y - ty);
          const f = Math.max(0, 1 - d / 140);
          children[i].style.transform = "scaleX(" + (1 + f * 5.5) + ")";
          children[i].style.opacity = String(0.5 + f * 0.5);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------ */
  /*  4. CONSTELLATION SKY                                              */
  /* ------------------------------------------------------------------ */
  let constellationStarted = false;
  function startConstellationSky() {
    if (constellationStarted) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const c = document.getElementById("constellation-sky");
    if (!c) return;
    constellationStarted = true;
    const x = c.getContext("2d");

    let W = 0;
    let H = 0;
    let S = [];
    const placed = [];
    const tr = [];
    let shoot = null;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;

    function rs() {
      W = c.width = window.innerWidth;
      H = c.height = window.innerHeight;
      const count = Math.min(130, ((W * H) / 9000) | 0);
      S = Array.from({ length: count }, function () {
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: Math.random() * 1.3 + 0.4,
          t: Math.random() * 6,
          z: Math.random() * 0.9 + 0.1,
          u: 0,
        };
      });
    }

    window.addEventListener("resize", rs);
    window.addEventListener(
      "mousemove",
      function (e) {
        mx = e.clientX;
        my = e.clientY;
      },
      { passive: true }
    );

    window.addEventListener("click", function (e) {
      const shell = document.getElementById("portfolio-shell");
      if (!shell || shell.classList.contains("hidden")) return;
      if (
        e.target &&
        e.target.closest &&
        e.target.closest(
          "a, button, input, textarea, .darkroom-photo, .starmap-node, .atlas-lb"
        )
      ) {
        return;
      }
      placed.push({
        x: e.clientX,
        y: e.clientY,
        vx: 0,
        vy: 0,
        r: 2.2,
        t: 0,
        z: 0.3,
        u: 1,
      });
      if (placed.length > 8) placed.shift();
    });

    rs();
    setInterval(function () {
      if (!shoot) {
        shoot = { x: Math.random() * W * 0.7, y: Math.random() * H * 0.3, l: 0 };
      }
    }, 5500);

    function draw() {
      x.clearRect(0, 0, W, H);
      const ox = mx - W / 2;
      const oy = my - H / 2;
      const all = S.concat(placed);

      for (let i = 0; i < all.length; i++) {
        const p = all[i];
        p.x += p.vx;
        p.y += p.vy;
        p.t += 0.03;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        p.px = p.x - ox * p.z * 0.05;
        p.py = p.y - oy * p.z * 0.05;

        const dm = Math.hypot(p.px - mx, p.py - my);
        x.fillStyle =
          "rgba(255,226,150," +
          (p.u ? 1 : (0.55 + 0.45 * Math.sin(p.t)) * 0.8) +
          ")";
        x.beginPath();
        x.arc(
          p.px,
          p.py,
          p.r + (dm < 150 ? 1.2 * (1 - dm / 150) : 0),
          0,
          Math.PI * 2
        );
        x.fill();
      }

      for (let i = 0; i < all.length; i++) {
        const a = all[i];
        for (let j = i + 1; j < all.length; j++) {
          const b = all[j];
          const dd = Math.hypot(a.px - b.px, a.py - b.py);
          const m = a.u && b.u ? 260 : 120;
          if (dd < m) {
            x.strokeStyle =
              "rgba(232,184,58," + (1 - dd / m) * 0.35 + ")";
            x.lineWidth = 0.6;
            x.beginPath();
            x.moveTo(a.px, a.py);
            x.lineTo(b.px, b.py);
            x.stroke();
          }
        }
        const dm = Math.hypot(a.px - mx, a.py - my);
        if (dm < 200) {
          x.strokeStyle =
            "rgba(255,235,170," + (1 - dm / 200) * 0.8 + ")";
          x.lineWidth = 0.8;
          x.beginPath();
          x.moveTo(a.px, a.py);
          x.lineTo(mx, my);
          x.stroke();
          if (!a.u) {
            a.x += (mx - a.px) * 0.0015;
            a.y += (my - a.py) * 0.0015;
          }
        }
      }

      tr.push([mx, my]);
      if (tr.length > 24) tr.shift();
      for (let i = 1; i < tr.length; i++) {
        const f = i / tr.length;
        x.strokeStyle = "rgba(255,226,150," + f * 0.55 + ")";
        x.lineWidth = f * 3;
        x.lineCap = "round";
        x.beginPath();
        x.moveTo(tr[i - 1][0], tr[i - 1][1]);
        x.lineTo(tr[i][0], tr[i][1]);
        x.stroke();
      }

      if (shoot) {
        const s = shoot;
        s.l++;
        const px = s.x + s.l * 9;
        const py = s.y + s.l * 4;
        const g = x.createLinearGradient(px, py, px - 110, py - 49);
        g.addColorStop(0, "rgba(255,240,190,.9)");
        g.addColorStop(1, "rgba(255,240,190,0)");
        x.strokeStyle = g;
        x.lineWidth = 1.4;
        x.beginPath();
        x.moveTo(px, py);
        x.lineTo(px - 110, py - 49);
        x.stroke();
        if (px > W || s.l > 150) shoot = null;
      }

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------ */
  /*  5. LIVE STUDIO CLOCK + MOON PHASE                                 */
  /* ------------------------------------------------------------------ */
  function initStudioClock() {
    const MOON_NAMES = [
      "New moon",
      "Waxing crescent",
      "First quarter",
      "Waxing gibbous",
      "Full moon",
      "Waning gibbous",
      "Last quarter",
      "Waning crescent",
    ];
    const MOON_ICONS = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];

    const timeEl = document.getElementById("studio-clock-time");
    const moonEl = document.getElementById("studio-clock-moon");
    if (!timeEl || !moonEl) return;

    function update() {
      timeEl.textContent = new Date().toLocaleTimeString([], { hour12: false });
    }
    update();
    setInterval(update, 1000);

    const ph =
      ((((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588 +
        29.530588) %
        29.530588) /
      29.530588;
    const k = Math.round(ph * 8) % 8;
    moonEl.textContent = MOON_ICONS[k] + " " + MOON_NAMES[k];
  }

  /* ------------------------------------------------------------------ */
  /*  6. MAGNETIC BUTTONS, SPOTLIGHT CARDS, COUNT-UP & REVEAL           */
  /* ------------------------------------------------------------------ */
  function initEffects() {
    // Magnetic buttons
    document.querySelectorAll(".js-magnetic").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        const rect = el.getBoundingClientRect();
        const rx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
        const ry = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
        el.style.transform = "translate(" + rx + "px, " + ry + "px)";
      });
      el.addEventListener("mouseleave", function () {
        el.style.transform = "translate(0px, 0px)";
      });
    });

    // Atlas spotlight cards
    document.querySelectorAll(".atlas-spotlight-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--x", e.clientX - rect.left + "px");
        card.style.setProperty("--y", e.clientY - rect.top + "px");
      });
    });

    // Gold spotlight overlay cards (About, Experience, Contact)
    document.querySelectorAll(".js-spotlight-card").forEach(function (card) {
      const overlay = card.querySelector(".js-spotlight-glow");
      if (!overlay) return;
      card.addEventListener("mousemove", function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        overlay.style.background =
          "radial-gradient(420px circle at " +
          x +
          "px " +
          y +
          "px, rgba(243, 183, 30, 0.14), transparent 75%)";
      });
    });

    // Scroll progress bar on Home page
    const progressEl = document.getElementById("home-scroll-progress");
    window.addEventListener(
      "scroll",
      function () {
        if (!progressEl) return;
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressEl.style.width = pct + "%";
      },
      { passive: true }
    );
  }

  function observeRevealsAndCounters() {
    const revealEls = document.querySelectorAll(".reveal-up");
    const revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      revealObs.observe(el);
    });

    const counterEls = document.querySelectorAll("[data-count-to]");
    const countObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          if (el.dataset.counted === "1") return;
          el.dataset.counted = "1";

          const to = parseFloat(el.dataset.countTo || "0");
          const decimals = parseInt(el.dataset.countDecimals || "0", 10);
          const suffix = el.dataset.countSuffix || "";
          const duration = 1400;
          const start = performance.now();

          function step(now) {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            const val = eased * to;
            el.textContent =
              (decimals > 0 ? val.toFixed(decimals) : Math.round(val)) +
              suffix;
            if (t < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.3 }
    );
    counterEls.forEach(function (el) {
      countObs.observe(el);
    });
  }

  /* ------------------------------------------------------------------ */
  /*  7. STAR MAP GALLERY + LIGHTBOX                                    */
  /* ------------------------------------------------------------------ */
  let lightboxIdx = -1;
  let starMapPanBound = false;

  function renderStarMapGallery() {
    const svg = document.getElementById("starmap-svg");
    const world = document.getElementById("starmap-world");
    const mobileGrid = document.getElementById("starmap-mobile-grid");
    const container = document.getElementById("starmap-container");
    if (!svg || !world || !mobileGrid) return;

    // SVG dashed lines
    svg.innerHTML = STAR_MAP_EDGES.map(function (pair) {
      const a = STAR_MAP_NODES[pair[0]];
      const b = STAR_MAP_NODES[pair[1]];
      return (
        '<line class="starmap-line" x1="' +
        a.x +
        '" y1="' +
        a.y +
        '" x2="' +
        b.x +
        '" y2="' +
        b.y +
        '" />'
      );
    }).join("");

    // Remove previous node buttons
    world.querySelectorAll(".starmap-node").forEach(function (n) {
      n.remove();
    });

    STAR_MAP_NODES.forEach(function (p, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-cur", "Open");
      btn.setAttribute("aria-label", p.t || "Star " + (i + 1));
      btn.style.left = p.x + "%";
      btn.style.top = p.y + "%";
      btn.className =
        "starmap-node group absolute -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-transparent border-0 hover:z-20 focus:outline-none";

      let inner =
        '<i class="starmap-pulse absolute left-1/2 top-1/2 w-[9px] h-[9px] -ml-[4.5px] -mt-[4.5px] bg-[#fff3c9] rounded-full shadow-[0_0_14px_3px_rgba(232,184,58,0.75)] transition-transform duration-300 group-hover:scale-50"></i>';

      if (p.t) {
        const wCls = p.img === "./assets/DSC06413.jpg" ? "w-[220px]" : "w-[180px]";
        const hCls = p.img === "./assets/DSC06413.jpg" ? "h-[165px]" : "h-[120px]";
        inner +=
          '<span class="pointer-events-none absolute left-1/2 top-1/2 ' +
          wCls +
          ' -translate-x-1/2 -translate-y-1/2 scale-[0.2] opacity-0 group-hover:-translate-y-[62%] group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(.77,0,.18,1)] bg-[#0c0c0c] border border-[#e8b83a] p-2 text-left block shadow-2xl">' +
          '<span style="background-image:url(\'' +
          p.img +
          "'), radial-gradient(ellipse at 50% 35%, " +
          p.hi +
          ', #070707 80%); background-size: cover; background-position: center top;" class="block ' +
          hCls +
          ' w-full"></span>' +
          '<b class="block font-display font-normal text-[15px] mt-2 text-[#f2efe9]">' +
          p.t +
          "</b>" +
          '<small class="block text-[9px] tracking-[0.18em] uppercase text-[#888] mt-0.5">' +
          p.c +
          "</small>" +
          "</span>";
      }

      btn.innerHTML = inner;
      btn.addEventListener("click", function () {
        playShutterSound();
        openStarLightbox(i);
      });
      world.appendChild(btn);
    });

    // Mobile grid fallback
    mobileGrid.innerHTML = "";
    STAR_MAP_NODES.forEach(function (p, i) {
      if (!p.t) return;
      const card = document.createElement("button");
      card.type = "button";
      card.className =
        "text-left bg-[#0c0c12] border border-[#e8b83a]/30 p-3 hover:border-[#e8b83a] transition-colors";
      card.innerHTML =
        '<div class="relative h-44 w-full overflow-hidden">' +
        '<img src="' +
        p.img +
        '" alt="' +
        p.t +
        '" class="w-full h-full object-cover object-top" />' +
        "</div>" +
        '<p class="font-display text-lg text-white mt-3">' +
        p.t +
        "</p>" +
        '<p class="text-[10px] uppercase tracking-[0.2em] text-[#e8b83a] mt-0.5">' +
        p.c +
        "</p>";
      card.addEventListener("click", function () {
        openStarLightbox(i);
      });
      mobileGrid.appendChild(card);
    });

    // Desktop panoramic cursor pan
    if (!starMapPanBound && container) {
      starMapPanBound = true;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (!reduced) {
        let mx = window.innerWidth / 2;
        let wx = 0;
        window.addEventListener(
          "mousemove",
          function (e) {
            mx = e.clientX;
          },
          { passive: true }
        );
        function panLoop() {
          const box = document.getElementById("starmap-container");
          const wEl = document.getElementById("starmap-world");
          if (box && wEl && box.offsetParent !== null) {
            const s = box.getBoundingClientRect();
            const ratio = Math.min(Math.max((mx - s.left) / s.width, 0), 1);
            const targetX = -ratio * s.width * 0.6;
            wx += (targetX - wx) * 0.06;
            wEl.style.transform = "translateX(" + wx + "px)";
          }
          requestAnimationFrame(panLoop);
        }
        requestAnimationFrame(panLoop);
      }
    }
  }

  function openStarLightbox(idx) {
    const node = STAR_MAP_NODES[idx];
    if (!node || !node.t) return;
    lightboxIdx = idx;
    const lb = document.getElementById("starmap-lightbox");
    const imgBox = document.getElementById("lb-image-box");
    const titleEl = document.getElementById("lb-title");
    const catEl = document.getElementById("lb-cat");
    const detailEl = document.getElementById("lb-detail");
    if (!lb || !imgBox || !titleEl || !catEl || !detailEl) return;

    const aspectCls =
      node.img === "./assets/DSC06413.jpg"
        ? "aspect-[9/9]"
        : node.img === "./assets/school.jpg" ||
          node.img === "./assets/certificate.jpg"
        ? "aspect-[20/15]"
        : "aspect-[3/4]";

    imgBox.className =
      "w-[min(78vw,400px)] " +
      aspectCls +
      " border border-[#e8b83a] shadow-[0_24px_80px_rgba(0,0,0,0.9)]";
    imgBox.style.backgroundImage =
      "url('" +
      node.img +
      "'), radial-gradient(ellipse at 50% 38%, " +
      node.hi +
      ", #080808 78%)";
    imgBox.style.backgroundSize = "cover";
    imgBox.style.backgroundPosition = "center top";

    titleEl.textContent = node.t;
    catEl.textContent = node.c;
    detailEl.textContent = node.detail;

    lb.classList.remove("hidden");
    lb.classList.add("flex");
    requestAnimationFrame(function () {
      lb.style.clipPath = "circle(100% at 50% 50%)";
      lb.style.opacity = "1";
    });
  }

  function closeStarLightbox() {
    const lb = document.getElementById("starmap-lightbox");
    if (!lb || lightboxIdx < 0) return;
    lightboxIdx = -1;
    lb.style.clipPath = "circle(0% at 50% 50%)";
    lb.style.opacity = "0";
    setTimeout(function () {
      if (lightboxIdx < 0) {
        lb.classList.add("hidden");
        lb.classList.remove("flex");
      }
    }, 450);
  }

  function stepStarLightbox(delta) {
    if (lightboxIdx < 0) return;
    let next = lightboxIdx;
    for (let k = 0; k < STAR_MAP_NODES.length; k++) {
      next = (next + delta + STAR_MAP_NODES.length) % STAR_MAP_NODES.length;
      if (STAR_MAP_NODES[next] && STAR_MAP_NODES[next].t) {
        openStarLightbox(next);
        return;
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /*  8. MODALS (HOME ROLE MODAL + EXPERIENCE JOB MODAL)                */
  /* ------------------------------------------------------------------ */
  let activeJobIdx = -1;

  function openHomeRoleModal(idx) {
    const role = HOME_ROLES_DATA[idx];
    const modal = document.getElementById("role-modal");
    if (!role || !modal) return;

    document.getElementById("role-modal-period").textContent = role.period;
    document.getElementById("role-modal-title").textContent = role.title;
    document.getElementById("role-modal-subtitle").textContent = role.subtitle;
    const ul = document.getElementById("role-modal-bullets");
    ul.innerHTML = "";
    role.bullets.forEach(function (b) {
      const li = document.createElement("li");
      li.textContent = b;
      ul.appendChild(li);
    });
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  function closeHomeRoleModal() {
    const modal = document.getElementById("role-modal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  function openJobModal(idx) {
    const job = EXPERIENCE_COLUMNS[idx];
    const modal = document.getElementById("job-modal");
    if (!job || !modal) return;
    activeJobIdx = idx;

    document.getElementById("job-modal-meta").textContent =
      "0" + (idx + 1) + " · " + job.period + " · " + job.term;
    document.getElementById("job-modal-title").textContent = job.title;
    document.getElementById("job-modal-role").textContent =
      job.role + " — " + job.location;

    const ul = document.getElementById("job-modal-bullets");
    ul.innerHTML = "";
    job.responsibilities.forEach(function (r) {
      const li = document.createElement("li");
      li.className = "flex items-start gap-3 text-sm text-[#cccccc]";
      li.innerHTML =
        '<span class="w-1.5 h-1.5 rounded-full bg-[#e8b83a] mt-2 shrink-0"></span><span>' +
        r +
        "</span>";
      ul.appendChild(li);
    });

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  function closeJobModal() {
    const modal = document.getElementById("job-modal");
    if (!modal) return;
    activeJobIdx = -1;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  /* ------------------------------------------------------------------ */
  /*  9. MAIN APPLICATION NAVIGATION & BOOTSTRAP                        */
  /* ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initPreloader();
    initStudioCursor();
    initSwellingGoldRuler();
    initStudioClock();
    initEffects();
    renderStarMapGallery();
    observeRevealsAndCounters();

    const cosmicSection = document.getElementById("cosmic-intro");
    const portfolioShell = document.getElementById("portfolio-shell");
    const mobileMenu = document.getElementById("mobile-menu-dropdown");
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    const menuIconOpen = document.getElementById("mobile-menu-icon-open");
    const menuIconClose = document.getElementById("mobile-menu-icon-close");

    let activePage = "home";
    let unmountYinYang = null;

    function setMobileMenu(open) {
      if (!mobileMenu) return;
      mobileMenu.classList.toggle("hidden", !open);
      if (menuIconOpen) menuIconOpen.classList.toggle("hidden", open);
      if (menuIconClose) menuIconClose.classList.toggle("hidden", !open);
    }

    if (mobileToggle) {
      mobileToggle.addEventListener("click", function () {
        const isClosed = mobileMenu && mobileMenu.classList.contains("hidden");
        setMobileMenu(Boolean(isClosed));
      });
    }

    function navigateTo(pageId) {
      setMobileMenu(false);
      closeStarLightbox();
      closeJobModal();
      closeHomeRoleModal();
      activePage = pageId;

      document.querySelectorAll("[data-page-panel]").forEach(function (panel) {
        const match = panel.getAttribute("data-page-panel") === pageId;
        panel.classList.toggle("hidden", !match);
      });

      document
        .querySelectorAll(".js-nav-link[data-page]")
        .forEach(function (btn) {
          const isOn = btn.getAttribute("data-page") === pageId;
          btn.classList.toggle("on", isOn);
          if (btn.classList.contains("js-mobile-nav-link")) {
            btn.classList.toggle("text-[#e8b83a]", isOn);
            btn.classList.toggle("text-[#cccccc]", !isOn);
          }
        });

      window.scrollTo({ top: 0, behavior: "smooth" });
      if (pageId === "home" || pageId === "about" || pageId === "experience") {
        setTimeout(observeRevealsAndCounters, 50);
      }
    }

    function enterPortfolio() {
      if (unmountYinYang) {
        unmountYinYang();
        unmountYinYang = null;
      }
      if (cosmicSection) cosmicSection.classList.add("hidden");
      if (portfolioShell) {
        portfolioShell.classList.remove("hidden");
        portfolioShell.classList.add("flex");
      }
      startConstellationSky();
      navigateTo("home");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function openCosmicIntro() {
      setMobileMenu(false);
      closeStarLightbox();
      closeJobModal();
      closeHomeRoleModal();

      if (portfolioShell) {
        portfolioShell.classList.add("hidden");
        portfolioShell.classList.remove("flex");
      }
      if (cosmicSection) cosmicSection.classList.remove("hidden");
      if (unmountYinYang) unmountYinYang();
      unmountYinYang = window.mountYinYangHero(enterPortfolio);
    }

    // Mount Yin-Yang Hero on load behind preloader
    unmountYinYang = window.mountYinYangHero(enterPortfolio);

    // Enter Portfolio button
    const enterBtn = document.getElementById("enter-portfolio-btn");
    if (enterBtn) enterBtn.addEventListener("click", enterPortfolio);

    let toastTimer = null;
    const toastBanner = document.getElementById("home-toast");
    const toastMessage = document.getElementById("home-toast-message");
    function showHomeToast(message) {
      if (!toastBanner || !toastMessage) return;
      toastMessage.textContent = message;
      toastBanner.classList.remove("translate-y-24", "opacity-0");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastBanner.classList.add("translate-y-24", "opacity-0");
      }, 2800);
    }

    document
      .querySelectorAll("[data-social-url], [data-social-message]")
      .forEach(function (button) {
        button.addEventListener("click", function () {
          if (button.dataset.socialMessage) return;
          const url = button.dataset.socialUrl;
          if (url.startsWith("viber://")) {
            window.location.href = url;
            return;
          }
          window.open(url, "_blank", "noopener,noreferrer");
        });
      });

    // Cosmic 3D replay buttons
    document.querySelectorAll(".js-open-cosmic").forEach(function (btn) {
      btn.addEventListener("click", openCosmicIntro);
    });

    // Page navigation links
    document
      .querySelectorAll(".js-nav-link[data-page]")
      .forEach(function (btn) {
        btn.addEventListener("click", function () {
          navigateTo(btn.getAttribute("data-page"));
        });
      });

    // Home Download CV button + toast
    const downloadBtn = document.getElementById("home-download-cv-btn");
    if (downloadBtn) {
      downloadBtn.addEventListener("click", function () {
        showHomeToast("Downloading CV dossier...");
        const a = document.createElement("a");
        a.href = PROFILE.cv;
        a.download = "Anish_Manandhar_Resume.pdf";
        a.click();
      });
    }

    // Home Timeline Role Cards
    document.querySelectorAll("[data-home-role]").forEach(function (card) {
      const idx = parseInt(card.getAttribute("data-home-role"), 10);
      card.addEventListener("click", function () {
        openHomeRoleModal(idx);
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHomeRoleModal(idx);
        }
      });
    });

    const roleModal = document.getElementById("role-modal");
    if (roleModal) {
      roleModal.addEventListener("click", function (e) {
        if (e.target === roleModal) closeHomeRoleModal();
      });
    }
    document
      .querySelectorAll(".js-close-role-modal")
      .forEach(function (btn) {
        btn.addEventListener("click", closeHomeRoleModal);
      });

    // Experience Explore Buttons + Modal
    document.querySelectorAll("[data-job-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openJobModal(parseInt(btn.getAttribute("data-job-idx"), 10));
      });
    });

    const jobModal = document.getElementById("job-modal");
    if (jobModal) {
      jobModal.addEventListener("click", function (e) {
        if (e.target === jobModal) closeJobModal();
      });
    }
    document.querySelectorAll(".js-close-job-modal").forEach(function (btn) {
      btn.addEventListener("click", closeJobModal);
    });
    const jobPrevBtn = document.getElementById("job-prev-btn");
    const jobNextBtn = document.getElementById("job-next-btn");
    if (jobPrevBtn) {
      jobPrevBtn.addEventListener("click", function () {
        if (activeJobIdx >= 0) {
          openJobModal(
            (activeJobIdx - 1 + EXPERIENCE_COLUMNS.length) %
              EXPERIENCE_COLUMNS.length
          );
        }
      });
    }
    if (jobNextBtn) {
      jobNextBtn.addEventListener("click", function () {
        if (activeJobIdx >= 0) {
          openJobModal((activeJobIdx + 1) % EXPERIENCE_COLUMNS.length);
        }
      });
    }

    // Star Map Lightbox controls
    const lb = document.getElementById("starmap-lightbox");
    if (lb) {
      lb.addEventListener("click", function (e) {
        if (e.target === lb) closeStarLightbox();
      });
    }
    const lbClose = document.getElementById("lb-close-btn");
    const lbPrev = document.getElementById("lb-prev-btn");
    const lbNext = document.getElementById("lb-next-btn");
    if (lbClose) lbClose.addEventListener("click", closeStarLightbox);
    if (lbPrev) {
      lbPrev.addEventListener("click", function (e) {
        e.stopPropagation();
        stepStarLightbox(-1);
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", function (e) {
        e.stopPropagation();
        stepStarLightbox(1);
      });
    }

    // Global Keyboard shortcuts (Escape / Arrows)
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeStarLightbox();
        closeJobModal();
        closeHomeRoleModal();
      } else if (lightboxIdx >= 0) {
        if (e.key === "ArrowRight") stepStarLightbox(1);
        if (e.key === "ArrowLeft") stepStarLightbox(-1);
      } else if (activeJobIdx >= 0) {
        if (e.key === "ArrowRight") {
          openJobModal((activeJobIdx + 1) % EXPERIENCE_COLUMNS.length);
        }
        if (e.key === "ArrowLeft") {
          openJobModal(
            (activeJobIdx - 1 + EXPERIENCE_COLUMNS.length) %
              EXPERIENCE_COLUMNS.length
          );
        }
      }
    });

    // Sidebar Newsletter form
    const nlForm = document.getElementById("sidebar-newsletter-form");
    const nlDone = document.getElementById("sidebar-newsletter-done");
    const nlInput = document.getElementById("sidebar-em");
    if (nlForm && nlDone && nlInput) {
      nlForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (nlInput.value.trim()) {
          nlForm.classList.add("hidden");
          nlDone.classList.remove("hidden");
        }
      });
    }

    // Contact Copy Buttons
    document.querySelectorAll("[data-copy-val]").forEach(function (btn) {
      let copyTimer = null;
      btn.addEventListener("click", function () {
        const val = btn.getAttribute("data-copy-val");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(function () {});
        }
        const idle = btn.querySelector(".js-copy-idle");
        const done = btn.querySelector(".js-copy-done");
        if (idle && done) {
          idle.classList.add("hidden");
          done.classList.remove("hidden");
          if (copyTimer) clearTimeout(copyTimer);
          copyTimer = setTimeout(function () {
            idle.classList.remove("hidden");
            done.classList.add("hidden");
          }, 1800);
        }
      });
    });

    // Contact Form Submit + Confetti
    const contactForm = document.getElementById("contact-form");
    const contactSuccess = document.getElementById("contact-success");
    const contactResetBtn = document.getElementById("contact-reset-btn");
    if (contactForm && contactSuccess) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        contactForm.classList.add("hidden");
        contactSuccess.classList.remove("hidden");
        try {
          if (typeof window.confetti === "function") {
            window.confetti({
              particleCount: 55,
              spread: 68,
              origin: { y: 0.7 },
              colors: ["#e8b83a", "#fff4c2", "#ffffff", "#d9a912"],
            });
          }
        } catch (_) {}
      });
    }
    if (contactResetBtn && contactForm && contactSuccess) {
      contactResetBtn.addEventListener("click", function () {
        contactForm.reset();
        contactSuccess.classList.add("hidden");
        contactForm.classList.remove("hidden");
      });
    }
  });
})();
