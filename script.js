/* ==========================================================================
   JOSEPH SEBY — PERSONAL PORTFOLIO
   Vanilla JavaScript (ES6+) | Zero Dependencies | Static & Offline Ready
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     0. DYNAMIC ACCENT THEME SYSTEM
     ------------------------------------------------------------------------ */
  const THEMES = {
    green: { label: "Acid Green", rgb: "123, 255, 74" },
    cyan: { label: "Cyber Cyan", rgb: "0, 240, 255" },
    amber: { label: "Solar Amber", rgb: "255, 184, 0" },
    violet: { label: "Ultraviolet", rgb: "192, 132, 255" }
  };
  const THEME_KEYS = Object.keys(THEMES);
  let activeTheme = "green";
  let accentRgb = THEMES.green.rgb;

  function applyTheme(name, notify = false) {
    const key = THEMES[name] ? name : "green";
    activeTheme = key;
    accentRgb = THEMES[key].rgb;
    document.documentElement.setAttribute("data-theme", key);

    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-set-theme") === key);
    });

    try {
      localStorage.setItem("js-portfolio-theme", key);
    } catch {
      /* Ignore storage errors on restricted file:// contexts */
    }

    if (notify) {
      showToast(`Accent theme switched to ${THEMES[key].label}.`);
    }
  }

  try {
    const savedTheme = localStorage.getItem("js-portfolio-theme");
    if (savedTheme && THEMES[savedTheme]) applyTheme(savedTheme, false);
  } catch {
    /* Ignore storage errors */
  }

  /* ------------------------------------------------------------------------
     0B. SLEEK INTRO PRELOADER CURTAIN
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById("preloader");
  if (preloader) {
    const hidePreloader = () => preloader.classList.add("is-done");
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem("js-preloader-seen") === "1";
      sessionStorage.setItem("js-preloader-seen", "1");
    } catch {
      alreadySeen = false;
    }

    if (prefersReducedMotion || alreadySeen) {
      hidePreloader();
    } else {
      setTimeout(hidePreloader, 860);
    }
  }

  /* ------------------------------------------------------------------------
     PROJECT DETAILS DATA (used by Quick-View Modal)
     Replace placeholder URLs in handlePlaceholderLinks when deploying live.
     ------------------------------------------------------------------------ */
  const PROJECT_DATA = {
    "smart-helmet": {
      index: "PROJECT 01 · CONCEPT",
      title: "Smart Helmet System",
      image: "assets/images/smart-helmet.jpg",
      alt: "Smart Helmet System concept hardware visual",
      description:
        "A road safety project combining helmet detection, accident detection, GPS tracking and emergency alerts — designed around helping riders stay safer through timely automated awareness.",
      highlights: [
        "Helmet-worn detection concept",
        "Impact & accident detection logic",
        "GPS location tracking integration",
        "Automated emergency alert workflow"
      ],
      tags: ["Helmet Detection", "Accident Sensing", "GPS Tracking", "Emergency Alerts"]
    },
    "rivo-rentals": {
      index: "PROJECT 02 · LIVE",
      title: "Rivo Vehicle Rentals",
      image: "assets/images/rivo-rentals.jpg",
      alt: "Rivo Vehicle Rentals concept visual set in Kerala",
      description:
        "A vehicle rental website concept for discovering and renting cars and bikes across Kerala with clear browsing, responsive layout patterns, and a clean booking flow concept.",
      highlights: [
        "Car & bike discovery interface",
        "Kerala-focused rental concept",
        "Responsive mobile-first layout",
        "Clean UI/UX browsing flow"
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "UI/UX Design"],
      liveUrl: "https://jjo727404-cmyk.github.io/rental/#price"
    },
    "rivo-digital": {
      index: "PROJECT 03 · CONCEPT",
      title: "Rivo Digital",
      image: "assets/images/rivo-digital.jpg",
      alt: "Rivo Digital abstract smoked glass concept visual",
      description:
        "A digital services brand concept focused on providing creative and digital solutions — emphasizing modern visual identity, web presence, and approachable digital experiences.",
      highlights: [
        "Minimalist dark brand direction",
        "Service-oriented layout architecture",
        "Digital presence concept",
        "Creative web experience focus"
      ],
      tags: ["Brand Concept", "UI/UX Design", "Web Design", "Digital Solutions"]
    }
  };

  /* ------------------------------------------------------------------------
     1. FOOTER YEAR & LIVE KERALA (IST) CLOCK
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const heroClock = document.getElementById("hero-clock");
  const mobileClock = document.getElementById("mobile-clock");

  function updateKeralaClock() {
    try {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date()).toUpperCase() + " IST";

      if (heroClock) heroClock.textContent = formatted;
      if (mobileClock) mobileClock.textContent = formatted;
    } catch {
      if (heroClock) heroClock.textContent = "IST (UTC+5:30)";
      if (mobileClock) mobileClock.textContent = "IST (UTC+5:30)";
    }
  }

  updateKeralaClock();
  setInterval(updateKeralaClock, 30000);

  /* ------------------------------------------------------------------------
     2. TOAST NOTIFICATION HELPER
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  const toastMsgEl = document.getElementById("toast-message");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsgEl) return;
    toastMsgEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3600);
  }

  /* ------------------------------------------------------------------------
     3. HEADER SCROLL STATE, PROGRESS BAR & BACK TO TOP RING
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");
  const ringFill = document.getElementById("progress-ring-fill");
  const ringCircumference = 2 * Math.PI * 21; // r = 21

  if (ringFill) {
    ringFill.style.strokeDasharray = String(ringCircumference);
    ringFill.style.strokeDashoffset = String(ringCircumference);
  }

  function onScrollUpdate() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

    if (header) header.classList.toggle("is-scrolled", scrollY > 36);
    if (scrollProgress) scrollProgress.style.width = `${(ratio * 100).toFixed(2)}%`;

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollY > 420);
    }

    if (ringFill) {
      ringFill.style.strokeDashoffset = String(ringCircumference * (1 - ratio));
    }
  }

  window.addEventListener("scroll", onScrollUpdate, { passive: true });
  onScrollUpdate();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     4. RESPONSIVE MOBILE NAVIGATION MENU
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  function setMobileMenuOpen(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.classList.contains("is-open");
      setMobileMenuOpen(!isOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.classList.contains("is-open")) {
        setMobileMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820 && menuToggle.classList.contains("is-open")) {
        setMobileMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. ACTIVE NAVIGATION HIGHLIGHTING (INTERSECTION OBSERVER)
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll("main section[id]");
  const allNavLinks = document.querySelectorAll("[data-nav]");

  function highlightNav(id) {
    allNavLinks.forEach((link) => {
      const matches = link.getAttribute("data-nav") === id;
      link.classList.toggle("is-active", matches);
      if (matches) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            highlightNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     6. SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. TYPING TEXT ANIMATION (PROFESSIONAL INTERESTS)
     ------------------------------------------------------------------------ */
  const typingEl = document.getElementById("typing-text");
  const interests = [
    "Web Development",
    "UI/UX Design",
    "Artificial Intelligence",
    "Digital Services",
    "Software Development",
    "Creative Technology"
  ];

  if (typingEl && !prefersReducedMotion) {
    let wordIndex = 0;
    let charIndex = interests[0].length;
    let isDeleting = true;

    function typeLoop() {
      const currentWord = interests[wordIndex];
      if (isDeleting) {
        charIndex -= 1;
        typingEl.textContent = currentWord.slice(0, charIndex);
      } else {
        charIndex += 1;
        typingEl.textContent = currentWord.slice(0, charIndex);
      }

      let delay = isDeleting ? 42 : 78;

      if (!isDeleting && charIndex === currentWord.length) {
        delay = 1900;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % interests.length;
        delay = 360;
      }

      setTimeout(typeLoop, delay);
    }

    setTimeout(typeLoop, 1800);
  }

  /* ------------------------------------------------------------------------
     8. SUBTLE HERO CANVAS CONSTELLATION / PARTICLE NETWORK
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("hero-canvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: null, y: null, active: false };

    function resizeCanvas() {
      const heroRect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = heroRect.width;
      height = heroRect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 24 : 46;
      particles = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: Math.random() * 1.6 + 0.8
      }));
    }

    function drawCanvas() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentRgb}, 0.38)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - dist / 135) * 0.13})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        if (mouse.active && mouse.x !== null) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mDist = Math.hypot(mdx, mdy);
          if (mDist < 170) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - mDist / 170) * 0.25})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(drawCanvas);
    }

    const heroSection = document.getElementById("home");
    if (heroSection) {
      heroSection.addEventListener("pointermove", (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      });
      heroSection.addEventListener("pointerleave", () => {
        mouse.active = false;
      });
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    requestAnimationFrame(drawCanvas);
  }

  /* ------------------------------------------------------------------------
     9. SPOTLIGHT BORDER FOLLOW, PROFILE 3D TILT & MAGNETIC BUTTONS
     ------------------------------------------------------------------------ */
  const spotlightCards = document.querySelectorAll(".spotlight-card");
  spotlightCards.forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const profileCard = document.getElementById("profile-card");

  if (isFinePointer && !prefersReducedMotion) {
    if (profileCard) {
      profileCard.addEventListener("pointermove", (e) => {
        const rect = profileCard.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        profileCard.style.transform = `rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
      });
      profileCard.addEventListener("pointerleave", () => {
        profileCard.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    // Subtle custom cursor halo
    const cursorDot = document.getElementById("cursor-dot");
    const cursorRing = document.getElementById("cursor-ring");
    if (cursorDot && cursorRing) {
      let cx = 0;
      let cy = 0;
      let rx = 0;
      let ry = 0;

      document.addEventListener("pointermove", (e) => {
        cx = e.clientX;
        cy = e.clientY;
        cursorDot.style.opacity = "1";
        cursorRing.style.opacity = "1";
        cursorDot.style.left = `${cx}px`;
        cursorDot.style.top = `${cy}px`;
      });

      document.addEventListener("pointerleave", () => {
        cursorDot.style.opacity = "0";
        cursorRing.style.opacity = "0";
      });

      const hoverTargets = "a, button, .project-media, .interest-tag";
      document.addEventListener("pointerover", (e) => {
        if (e.target.closest(hoverTargets)) {
          cursorRing.classList.add("is-hovering");
        }
      });
      document.addEventListener("pointerout", (e) => {
        if (e.target.closest(hoverTargets)) {
          cursorRing.classList.remove("is-hovering");
        }
      });

      function animateCursor() {
        rx += (cx - rx) * 0.16;
        ry += (cy - ry) * 0.16;
        cursorRing.style.left = `${rx}px`;
        cursorRing.style.top = `${ry}px`;
        requestAnimationFrame(animateCursor);
      }
      requestAnimationFrame(animateCursor);
    }
  }

  /* ------------------------------------------------------------------------
     10. SKILLS FILTER TABS
     ------------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll(".filter-tab");
  const skillCards = document.querySelectorAll(".skill-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");

      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !shouldShow);
        if (shouldShow) card.classList.add("is-visible");
      });
    });
  });

  /* ------------------------------------------------------------------------
     11. SERVICES ACCORDION & PRE-FILL CONTACT SUBJECT
     ------------------------------------------------------------------------ */
  const serviceRows = document.querySelectorAll(".service-row");
  const subjectInput = document.getElementById("contact-subject");

  serviceRows.forEach((row) => {
    const trigger = row.querySelector(".service-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = row.classList.contains("is-open");
      serviceRows.forEach((other) => {
        other.classList.remove("is-open");
        const btn = other.querySelector(".service-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        row.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.querySelectorAll("[data-prefill-subject]").forEach((link) => {
    link.addEventListener("click", () => {
      const subject = link.getAttribute("data-prefill-subject");
      if (subjectInput && subject) {
        subjectInput.value = subject;
        setTimeout(() => subjectInput.focus(), 550);
      }
    });
  });

  /* ------------------------------------------------------------------------
     12. PROJECT QUICK-VIEW MODAL & PLACEHOLDER LINK HANDLERS
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImage = document.getElementById("modal-image");
  const modalIndex = document.getElementById("modal-index");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");
  const modalActions = document.getElementById("modal-actions");
  const modalLiveLink = document.getElementById("modal-live-link");
  const modalNote = document.getElementById("modal-note");

  function openProjectModal(key) {
    const data = PROJECT_DATA[key];
    if (!data || !modalBackdrop) return;

    modalIndex.textContent = data.index;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;
    modalImage.src = data.image;
    modalImage.alt = data.alt;

    modalHighlights.innerHTML = data.highlights
      .map((item) => `<div class="modal-highlight">${item}</div>`)
      .join("");

    modalTags.innerHTML = data.tags.map((tag) => `<li>${tag}</li>`).join("");

    if (modalActions && modalLiveLink) {
      if (data.liveUrl) {
        modalLiveLink.href = data.liveUrl;
        modalActions.hidden = false;
      } else {
        modalActions.hidden = true;
      }
    }

    if (modalNote) {
      modalNote.hidden = Boolean(data.liveUrl);
    }

    modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    const open = () => openProjectModal(trigger.getAttribute("data-open-modal"));
    trigger.addEventListener("click", open);
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });

  // Honest Placeholder Link Handler (No Fake URLs)
  document.querySelectorAll("[data-placeholder-link]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kind = btn.getAttribute("data-placeholder-link");
      const name = btn.getAttribute("data-project-name") || "this item";
      showToast(`${kind} for ${name} is a placeholder link — add the real URL before publishing.`);
    });
  });

  /* ------------------------------------------------------------------------
     13. COPY TO CLIPBOARD BUTTONS
     ------------------------------------------------------------------------ */
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      showToast(successMsg);
    } catch {
      showToast("Could not copy automatically. Please select and copy manually.");
    }
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-copy");
      if (value) copyText(value, `Copied: ${value}`);
    });
  });

  /* ------------------------------------------------------------------------
     14. CONTACT FORM VALIDATION & MAILTO SUBMISSION
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formResult = document.getElementById("form-result");
  const mailtoDirectLink = document.getElementById("mailto-direct-link");
  const copyDraftBtn = document.getElementById("copy-draft-btn");
  const recipientEmail = "josephseby2007@gmail.com";

  let lastFormattedDraft = "";

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) input.classList.toggle("is-invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  if (contactForm) {
    // Clear error live while typing
    ["name", "email", "subject", "message"].forEach((key) => {
      const input = document.getElementById(`contact-${key}`);
      if (input) {
        input.addEventListener("input", () => {
          setFieldError(`contact-${key}`, `error-${key}`, "");
        });
      }
    });

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const subject = document.getElementById("contact-subject").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      let valid = true;

      if (name.length < 2) {
        setFieldError("contact-name", "error-name", "Please enter your name (at least 2 characters).");
        valid = false;
      } else {
        setFieldError("contact-name", "error-name", "");
      }

      if (!isValidEmail(email)) {
        setFieldError("contact-email", "error-email", "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError("contact-email", "error-email", "");
      }

      if (subject.length < 3) {
        setFieldError("contact-subject", "error-subject", "Please enter a short subject.");
        valid = false;
      } else {
        setFieldError("contact-subject", "error-subject", "");
      }

      if (message.length < 10) {
        setFieldError("contact-message", "error-message", "Please write at least 10 characters in your message.");
        valid = false;
      } else {
        setFieldError("contact-message", "error-message", "");
      }

      if (!valid) {
        showToast("Please fix the highlighted fields before continuing.");
        return;
      }

      const bodyText = `Hi Joseph,\n\n${message}\n\n---\nFrom: ${name}\nReply-to: ${email}`;
      lastFormattedDraft = `Subject: ${subject}\n\n${bodyText}`;

      const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

      if (mailtoDirectLink) mailtoDirectLink.href = mailtoHref;
      if (formResult) formResult.hidden = false;

      showToast("Validation passed — opening your email draft.");
      window.location.href = mailtoHref;
    });
  }

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener("click", () => {
      if (lastFormattedDraft) {
        copyText(lastFormattedDraft, "Email draft copied to clipboard.");
      }
    });
  }

  /* ------------------------------------------------------------------------
     15. THEME SWITCHER BUTTONS
     ------------------------------------------------------------------------ */
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const nextIndex = (THEME_KEYS.indexOf(activeTheme) + 1) % THEME_KEYS.length;
      applyTheme(THEME_KEYS[nextIndex], true);
    });
  }

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.getAttribute("data-set-theme"), true);
    });
  });

  /* ------------------------------------------------------------------------
     16. INTERACTIVE DEVELOPER TERMINAL
     ------------------------------------------------------------------------ */
  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");
  const terminalOutput = document.getElementById("terminal-output");
  const termHistory = [];
  let termHistoryIndex = -1;

  function appendTermLine(text, className = "term-line") {
    if (!terminalOutput) return;
    const div = document.createElement("div");
    div.className = className;
    div.textContent = text;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function runTerminalCommand(raw) {
    const cmd = raw.trim();
    if (!cmd || !terminalOutput) return;

    termHistory.push(cmd);
    termHistoryIndex = termHistory.length;
    appendTermLine(`joseph@kerala ~ % ${cmd}`, "term-line term-cmd-echo");

    const parts = cmd.toLowerCase().split(/\s+/);
    const rootCmd = parts[0];
    const arg = parts[1];

    switch (rootCmd) {
      case "help":
        appendTermLine("Available: whoami, college, skills, projects, interests, contact, theme [green|cyan|amber|violet], clear", "term-line term-accent");
        break;
      case "whoami":
        appendTermLine("Joseph Seby — Information Technology Student, Creative Developer & Technology Enthusiast.");
        break;
      case "college":
        appendTermLine("Vishwajyothi College, Vazhakulam — Kerala, India.");
        break;
      case "skills":
        appendTermLine("Programming: C, Python, Java");
        appendTermLine("Web: HTML5, CSS3, JavaScript");
        appendTermLine("Other: UI/UX Design, Git & GitHub, Responsive Web Design, Problem Solving");
        break;
      case "projects":
        appendTermLine("01. Smart Helmet System — Road safety concept (helmet/accident detection, GPS, alerts)");
        appendTermLine("02. Rivo Vehicle Rentals — LIVE: https://jjo727404-cmyk.github.io/rental/#price", "term-line term-accent");
        appendTermLine("03. Rivo Digital — Digital services brand concept");
        break;
      case "interests":
        appendTermLine("Web Development · UI/UX Design · Artificial Intelligence · Digital Services · Software Development · Creative Technology");
        break;
      case "contact":
        appendTermLine("Email: josephseby2007@gmail.com — or scroll to #contact to compose a draft.");
        break;
      case "theme": {
        if (arg && THEMES[arg]) {
          applyTheme(arg, true);
          appendTermLine(`Accent switched to ${THEMES[arg].label}.`, "term-line term-accent");
        } else {
          const next = THEME_KEYS[(THEME_KEYS.indexOf(activeTheme) + 1) % THEME_KEYS.length];
          applyTheme(next, true);
          appendTermLine(`Accent cycled to ${THEMES[next].label}. (Tip: theme green | cyan | amber | violet)`, "term-line term-accent");
        }
        break;
      }
      case "clear":
        terminalOutput.innerHTML = "";
        break;
      default:
        appendTermLine(`command not found: ${rootCmd} — type "help" to see available commands.`, "term-line term-muted");
    }
  }

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runTerminalCommand(terminalInput.value);
      terminalInput.value = "";
    });

    terminalInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && termHistory.length) {
        e.preventDefault();
        termHistoryIndex = Math.max(0, termHistoryIndex - 1);
        terminalInput.value = termHistory[termHistoryIndex] || "";
      } else if (e.key === "ArrowDown" && termHistory.length) {
        e.preventDefault();
        termHistoryIndex = Math.min(termHistory.length, termHistoryIndex + 1);
        terminalInput.value = termHistory[termHistoryIndex] || "";
      }
    });
  }

  document.querySelectorAll(".term-chip[data-cmd]").forEach((chip) => {
    chip.addEventListener("click", () => {
      runTerminalCommand(chip.getAttribute("data-cmd"));
      if (terminalInput) terminalInput.focus();
    });
  });

  /* ------------------------------------------------------------------------
     17. COMMAND PALETTE QUICK-LAUNCHER (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */
  const cmdPalette = document.getElementById("cmd-palette");
  const cmdOpenBtn = document.getElementById("cmd-open-btn");
  const cmdCloseBtn = document.getElementById("cmd-close-btn");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");

  const COMMANDS = [
    { label: "Go to Home", group: "Navigate", action: () => { window.location.hash = "#home"; } },
    { label: "Go to About Me", group: "Navigate", action: () => { window.location.hash = "#about"; } },
    { label: "Go to Skills", group: "Navigate", action: () => { window.location.hash = "#skills"; } },
    { label: "Go to Featured Projects", group: "Navigate", action: () => { window.location.hash = "#projects"; } },
    { label: "Go to Services", group: "Navigate", action: () => { window.location.hash = "#services"; } },
    { label: "Go to Contact", group: "Navigate", action: () => { window.location.hash = "#contact"; } },
    {
      label: "Open Rivo Vehicle Rentals Live Demo ↗",
      group: "Project",
      action: () => window.open("https://jjo727404-cmyk.github.io/rental/#price", "_blank", "noopener,noreferrer")
    },
    { label: "Quick View: Smart Helmet System", group: "Project", action: () => openProjectModal("smart-helmet") },
    { label: "Quick View: Rivo Digital", group: "Project", action: () => openProjectModal("rivo-digital") },
    { label: "Copy Email Address", group: "Action", action: () => copyText(recipientEmail, `Copied: ${recipientEmail}`) },
    { label: "Theme: Acid Green", group: "Theme", action: () => applyTheme("green", true) },
    { label: "Theme: Cyber Cyan", group: "Theme", action: () => applyTheme("cyan", true) },
    { label: "Theme: Solar Amber", group: "Theme", action: () => applyTheme("amber", true) },
    { label: "Theme: Ultraviolet", group: "Theme", action: () => applyTheme("violet", true) }
  ];

  let cmdFiltered = [...COMMANDS];
  let cmdSelected = 0;

  function renderCmdList() {
    if (!cmdList) return;
    if (!cmdFiltered.length) {
      cmdList.innerHTML = `<div class="cmd-empty">No matching commands found.</div>`;
      return;
    }

    cmdList.innerHTML = cmdFiltered
      .map(
        (item, idx) =>
          `<button type="button" class="cmd-item${idx === cmdSelected ? " is-selected" : ""}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === cmdSelected}">
            <span class="cmd-item-label">${item.label}</span>
            <span class="cmd-item-group">${item.group}</span>
          </button>`
      )
      .join("");

    cmdList.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = cmdFiltered[Number(btn.getAttribute("data-cmd-idx"))];
        closeCmdPalette();
        if (chosen) chosen.action();
      });
    });
  }

  function openCmdPalette() {
    if (!cmdPalette) return;
    cmdPalette.hidden = false;
    document.body.classList.add("modal-open");
    if (cmdInput) {
      cmdInput.value = "";
      cmdFiltered = [...COMMANDS];
      cmdSelected = 0;
      renderCmdList();
      setTimeout(() => cmdInput.focus(), 20);
    }
  }

  function closeCmdPalette() {
    if (!cmdPalette || cmdPalette.hidden) return;
    cmdPalette.hidden = true;
    if (!modalBackdrop || modalBackdrop.hidden) {
      document.body.classList.remove("modal-open");
    }
  }

  if (cmdOpenBtn) cmdOpenBtn.addEventListener("click", openCmdPalette);
  if (cmdCloseBtn) cmdCloseBtn.addEventListener("click", closeCmdPalette);
  if (cmdPalette) {
    cmdPalette.addEventListener("click", (e) => {
      if (e.target === cmdPalette) closeCmdPalette();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener("input", () => {
      const q = cmdInput.value.trim().toLowerCase();
      cmdFiltered = COMMANDS.filter(
        (item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
      );
      cmdSelected = 0;
      renderCmdList();
    });

    cmdInput.addEventListener("keydown", (e) => {
      if (!cmdFiltered.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdSelected = (cmdSelected + 1) % cmdFiltered.length;
        renderCmdList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdSelected = (cmdSelected - 1 + cmdFiltered.length) % cmdFiltered.length;
        renderCmdList();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = cmdFiltered[cmdSelected];
        closeCmdPalette();
        if (chosen) chosen.action();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdPalette && cmdPalette.hidden) {
        openCmdPalette();
      } else {
        closeCmdPalette();
      }
    } else if (e.key === "Escape" && cmdPalette && !cmdPalette.hidden) {
      closeCmdPalette();
    }
  });

  /* ------------------------------------------------------------------------
     18. MAGNETIC BUTTONS, HERO PARALLAX & SUBTLE CLICK RIPPLE
     ------------------------------------------------------------------------ */
  if (isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
        el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });

    const auraOne = document.querySelector(".hero-aura-one");
    const auraTwo = document.querySelector(".hero-aura-two");
    window.addEventListener(
      "scroll",
      () => {
        const sy = Math.min(window.scrollY, 900);
        if (auraOne) auraOne.style.transform = `translate3d(0, ${sy * 0.12}px, 0)`;
        if (auraTwo) auraTwo.style.transform = `translate3d(0, ${-sy * 0.08}px, 0)`;
      },
      { passive: true }
    );
  }

  if (!prefersReducedMotion) {
    document.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 580);
    });
  }
})();
