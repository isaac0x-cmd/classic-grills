/* =========================================================
   EMBER & ROOT — site script
   Content lives in the DATA objects below — edit these to
   change menu items, gallery photos, or testimonials without
   touching any markup.
   ========================================================= */

/* ---------- 1. MENU DATA (edit me) ---------- */
const MENU_DATA = {
    starters: [
      { name: "Suya-Spiced Skewers", price: "₦4,500", desc: "Charcoal beef skewers rolled in yaji spice, grilled tomato, red onion.", tags: ["Spicy", "Gluten-free"] },
      { name: "Smoked Fish Peppersoup", price: "₦5,200", desc: "Catfish smoked over embers, uziza leaf, scotch bonnet broth.", tags: ["Spicy"] },
      { name: "Charred Plantain & Ata", price: "₦3,800", desc: "Flame-blistered plantain, roasted pepper sauce, crushed groundnut.", tags: ["Vegetarian"] },
    ],
    mains: [
      { name: "Ember Jollof & Grilled Chicken", price: "₦8,900", desc: "Smoked party jollof finished over open flame, half grilled chicken.", tags: ["Signature"] },
      { name: "Whole Grilled Tilapia", price: "₦11,500", desc: "Whole fish over wood coals, ata din-din, jollof rice or yam.", tags: ["Gluten-free"] },
      { name: "Suya-Rubbed Short Rib", price: "₦14,000", desc: "48-hour braised short rib finished on the grill, plantain mash.", tags: ["Signature", "Spicy"] },
      { name: "Egusi & Pounded Yam", price: "₦7,200", desc: "Melon seed stew, smoked assorted meat, hand-pounded yam.", tags: ["Gluten-free"] },
    ],
    sides: [
      { name: "Fire-Roasted Corn", price: "₦2,000", desc: "Grilled corn, chili-lime butter.", tags: ["Vegetarian"] },
      { name: "Ewa Agoyin", price: "₦3,200", desc: "Mashed beans, smoked palm oil sauce.", tags: ["Vegetarian"] },
      { name: "Yam Chips & Ata Rodo Aioli", price: "₦2,800", desc: "Twice-fried yam, scotch bonnet aioli.", tags: ["Vegetarian", "Spicy"] },
    ],
    drinks: [
      { name: "Zobo & Ginger Spritz", price: "₦2,500", desc: "Hibiscus, ginger, soda water, orange peel.", tags: ["Non-alcoholic"] },
      { name: "Palm Wine Cocktail", price: "₦4,000", desc: "Fresh palm wine, citrus, bitters.", tags: [] },
      { name: "Chapman", price: "₦3,000", desc: "The classic — grenadine, bitters, citrus, cucumber.", tags: ["Non-alcoholic"] },
    ],
    desserts: [
      { name: "Grilled Pineapple & Chin Chin", price: "₦3,200", desc: "Charred pineapple, crushed chin chin, honey drizzle.", tags: ["Vegetarian"] },
      { name: "Coconut Puff-Puff", price: "₦2,600", desc: "Warm puff-puff, coconut caramel, toasted coconut flakes.", tags: ["Vegetarian"] },
    ],
  };
  
  /* ---------- 2. GALLERY DATA (edit me) ---------- */
  const GALLERY_DATA = [
    { caption: "Embers, first light", gradient: "linear-gradient(160deg, #3a2318, #16130f)" },
    { caption: "Suya on the grill", gradient: "linear-gradient(160deg, #4a2b1c, #1c1712)" },
    { caption: "Palm oil, slow smoked", gradient: "linear-gradient(160deg, #35331f, #14130f)" },
    { caption: "The pass, service time", gradient: "linear-gradient(160deg, #2d2620, #121110)" },
    { caption: "Whole fish, wood coals", gradient: "linear-gradient(160deg, #3f2a20, #17130f)" },
  ];
  
  /* =========================================================
     3. HEADER — scroll state + mobile nav toggle
     ========================================================= */
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });
  
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
  
  document.getElementById("scroll-cue")?.addEventListener("click", () => {
    document.getElementById("philosophy")?.scrollIntoView({ behavior: "smooth" });
  });
  
  document.getElementById("year").textContent = new Date().getFullYear();
  
  /* =========================================================
     4. MENU — build tabs + cards from MENU_DATA
     ========================================================= */
  const menuTabsEl = document.getElementById("menu-tabs");
  const menuGridEl = document.getElementById("menu-grid");
  const categoryLabels = {
    starters: "Starters",
    mains: "Mains",
    sides: "Sides",
    drinks: "Drinks",
    desserts: "Desserts",
  };
  
  function renderMenu(category) {
    menuGridEl.innerHTML = "";
    MENU_DATA[category].forEach((item, i) => {
      const card = document.createElement("article");
      card.className = "menu-card";
      card.style.animationDelay = `${i * 0.06}s`;
      card.innerHTML = `
        <div class="menu-card-top">
          <span class="menu-card-name">${item.name}</span>
          <span class="menu-card-price">${item.price}</span>
        </div>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-tags">
          ${item.tags.map(t => `<span>${t}</span>`).join("")}
        </div>
      `;
      menuGridEl.appendChild(card);
    });
  }
  
  function renderTabs() {
    Object.keys(MENU_DATA).forEach((key, i) => {
      const btn = document.createElement("button");
      btn.className = "menu-tab" + (i === 0 ? " active" : "");
      btn.textContent = categoryLabels[key] || key;
      btn.dataset.category = key;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
      btn.addEventListener("click", () => {
        menuTabsEl.querySelectorAll(".menu-tab").forEach(b => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderMenu(key);
      });
      menuTabsEl.appendChild(btn);
    });
  }
  
  renderTabs();
  renderMenu(Object.keys(MENU_DATA)[0]);
  
  /* =========================================================
     5. GALLERY — build grid from GALLERY_DATA
     ========================================================= */
  const galleryGridEl = document.getElementById("gallery-grid");
  GALLERY_DATA.forEach(item => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.dataset.caption = item.caption;
    div.style.background = item.gradient;
    galleryGridEl.appendChild(div);
  });
  
  /* =========================================================
     6. TESTIMONIALS — simple auto-rotating carousel
     ========================================================= */
  const testimonials = Array.from(document.querySelectorAll(".testimonial"));
  const dotsContainer = document.getElementById("testimonial-dots");
  let activeIndex = 0;
  let testimonialTimer;
  
  testimonials.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = i === 0 ? "active" : "";
    dot.setAttribute("aria-label", `Show testimonial ${i + 1}`);
    dot.addEventListener("click", () => showTestimonial(i, true));
    dotsContainer.appendChild(dot);
  });
  
  function showTestimonial(index, userTriggered) {
    testimonials[activeIndex].classList.remove("active");
    dotsContainer.children[activeIndex].classList.remove("active");
    activeIndex = index;
    testimonials[activeIndex].classList.add("active");
    dotsContainer.children[activeIndex].classList.add("active");
    if (userTriggered) restartTestimonialTimer();
  }
  
  function restartTestimonialTimer() {
    clearInterval(testimonialTimer);
    testimonialTimer = setInterval(() => {
      showTestimonial((activeIndex + 1) % testimonials.length, false);
    }, 6000);
  }
  restartTestimonialTimer();
  
  /* =========================================================
     7. RESERVATION FORM — front-end validation + feedback
     (Wire up your own backend/email service where noted below)
     ========================================================= */
  const reserveForm = document.getElementById("reserve-form");
  const formStatus = document.getElementById("form-status");
  
  reserveForm.addEventListener("submit", (e) => {
    e.preventDefault();
  
    const data = Object.fromEntries(new FormData(reserveForm).entries());
  
    if (!data.name || !data.date || !data.time || !data.guests || !data.phone) {
      formStatus.textContent = "Please fill in all required fields.";
      formStatus.style.color = "#C1502E";
      return;
    }
  
    // ---- Hook your reservation backend / email service here ----
    // Example: fetch("/api/reservations", { method: "POST", body: JSON.stringify(data) })
    console.log("Reservation request:", data);
  
    formStatus.textContent = `Thanks, ${data.name.split(" ")[0]} — we'll confirm your table for ${data.date} at ${data.time} shortly.`;
    formStatus.style.color = "#D9A441";
    reserveForm.reset();
  });
  
  /* =========================================================
     8. EMBER PARTICLE CANVAS — ambient background animation
     ========================================================= */
  const canvas = document.getElementById("ember-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animationId;
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: canvas.height + 10,
      radius: Math.random() * 2 + 0.6,
      speed: Math.random() * 0.8 + 0.3,
      drift: (Math.random() - 0.5) * 0.5,
      alpha: Math.random() * 0.5 + 0.3,
      hue: Math.random() > 0.5 ? "193,80,46" : "217,164,65", // rust or turmeric
    };
  }
  
  function initParticles() {
    const count = Math.min(60, Math.floor(window.innerWidth / 20));
    particles = Array.from({ length: count }, createParticle);
  }
  
  function animateEmbers() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y -= p.speed;
      p.x += p.drift;
      p.alpha -= 0.0015;
  
      if (p.y < -10 || p.alpha <= 0) {
        Object.assign(p, createParticle());
      }
  
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, ${Math.max(p.alpha, 0)})`;
      ctx.fill();
    });
    animationId = requestAnimationFrame(animateEmbers);
  }
  
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  
  if (!prefersReducedMotion) {
    resizeCanvas();
    initParticles();
    animateEmbers();
    window.addEventListener("resize", () => {
      resizeCanvas();
      initParticles();
    });
  } else {
    canvas.style.display = "none";
  }