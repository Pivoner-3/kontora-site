/* ==========================================================================
   Kontora landing — interactions
   ========================================================================== */
(function () {
  "use strict";

  const root = document.documentElement;
  const assetBase = root.dataset.assets || "assets/";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hoverFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ------------------------------------------------------------------------
     Header, mobile nav, scroll progress
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("site-nav");
  const navToggle = document.getElementById("nav-toggle");
  const progress = document.getElementById("scroll-progress");
  let menuOpen = false;

  function setMenu(open, restoreFocus) {
    if (!nav || !navToggle) return;
    menuOpen = open;
    nav.classList.toggle("is-open", open);
    header.classList.toggle("is-menu-open", open);
    document.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");

    if (open) {
      const firstLink = nav.querySelector("a");
      if (firstLink) {
        window.requestAnimationFrame(function () {
          firstLink.focus({ preventScroll: true });
        });
      }
    } else if (restoreFocus) {
      navToggle.focus();
    }
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setMenu(!menuOpen, false);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenu(false, false);
      }
    });

    document.addEventListener("click", function (event) {
      if (!menuOpen) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      setMenu(false, false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuOpen) {
        setMenu(false, true);
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 981px)");
    const handleDesktop = function (event) {
      if (event.matches && menuOpen) setMenu(false, false);
    };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", handleDesktop);
    else if (desktopQuery.addListener) desktopQuery.addListener(handleDesktop);

    // Close the menu if the brand link or any in-page header link is used.
    if (header) {
      header.addEventListener("click", function (event) {
        const link = event.target.closest("a");
        if (link && menuOpen) setMenu(false, false);
      });
    }
  }

  let scrollTicking = false;
  function updateOnScroll() {
    const scrollTop = window.scrollY || root.scrollTop || 0;
    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 12);
    }
    if (progress) {
      const docHeight = root.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
    scrollTicking = false;
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", updateOnScroll);
  updateOnScroll();

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */
  const reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Hero selector
     ------------------------------------------------------------------------ */
  const HEROES = {
    svaron: {
      name: "Сварон",
      klass: "Мечник",
      description:
        "Молодой мечник. Служил в армии, но после ранения оставил службу и стал авантюристом. Справедливый и благородный — из тех, кто не проходит мимо чужой беды.",
      stats: { "Сила": 8, "Ловкость": 6, "Интеллект": 4, "Выносливость": 7 },
      image: assetBase + "img/svaron.png",
      alt: "Сварон — пиксельный спрайт героя из The Return of Souls",
      caption: "Пиксельный спрайт",
      portrait: assetBase + "img/svaron-portrait.png",
      portraitAlt: "Сварон — портрет героя из The Return of Souls",
      placeholder: false
    },
    gaer: {
      name: "Гаер",
      klass: "Ассасин",
      description:
        "Опытный убийца и вор из клана ассасинов. Знает цену деньгам и опасностям подземелий; в отряд влился ради легендарных артефактов.",
      stats: { "Сила": 5, "Ловкость": 9, "Интеллект": 3, "Выносливость": 6 },
      image: assetBase + "img/gaer.png",
      alt: "Гаер — пиксельный спрайт героя из The Return of Souls",
      caption: "Пиксельный спрайт",
      portrait: assetBase + "img/gaer-portrait.png",
      portraitAlt: "Гаер — портрет героя из The Return of Souls",
      placeholder: false
    },
    krein: {
      name: "Крейн",
      klass: "Маг",
      description:
        "Маг, выросший в религии, но отвергший жестокий культ. Ищет истину и способ противостоять ему.",
      stats: { "Сила": 4, "Ловкость": 5, "Интеллект": 9, "Выносливость": 5 },
      image: assetBase + "img/krein-sprite.png",
      alt: "Крейн — пиксельный спрайт героя из The Return of Souls",
      caption: "Пиксельный спрайт",
      portrait: "",
      portraitAlt: "",
      placeholder: false
    },
    ivanis: {
      name: "Иванис",
      klass: "Лучник",
      description:
        "Бывший лучник. Дезертировал, когда его родина погрузилась в войну. Спокойный, молчаливый, слегка заносчивый.",
      stats: { "Сила": 6, "Ловкость": 8, "Интеллект": 4, "Выносливость": 6 },
      image: "",
      alt: "Портрет Иваниса ещё в работе",
      caption: "Портрет в работе",
      portrait: "",
      portraitAlt: "",
      placeholder: true
    }
  };

  // Warm the cache so switching heroes feels instant. Only on pages with the roster:
  // otherwise subpages would request images they do not use.
  if (document.querySelector(".hero-tab")) {
    Object.keys(HEROES).forEach(function (key) {
      [HEROES[key].image, HEROES[key].portrait].forEach(function (source) {
        if (source) {
          const preload = new Image();
          preload.src = source;
        }
      });
    });
  }

  const rosterTabs = Array.prototype.slice.call(document.querySelectorAll(".hero-tab"));
  const rosterPanel = document.getElementById("hero-panel");
  const heroArt = document.getElementById("hero-art");
  const heroPlaceholder = document.getElementById("hero-placeholder");
  const heroArtCaption = document.getElementById("hero-art-caption");
  const heroName = document.getElementById("hero-name");
  const heroClass = document.getElementById("hero-class");
  const heroDesc = document.getElementById("hero-desc");
  const heroStats = document.getElementById("hero-stats");
  const rosterFrame = document.querySelector(".roster__frame");
  const heroCard = document.getElementById("hero-card");
  const heroArtAlt = document.getElementById("hero-art-alt");
  const heroFlipHint = document.getElementById("hero-flip-hint");
  let currentHeroKey = "svaron";
  let heroFlipped = false;

  function pulse(el) {
    if (!el) return;
    el.classList.remove("is-pulsing");
    // restart the CSS animation
    void el.offsetWidth;
    el.classList.add("is-pulsing");
  }

  function renderStats(stats) {
    if (!heroStats) return;
    heroStats.innerHTML = Object.keys(stats)
      .map(function (label) {
        const value = Math.max(0, Math.min(10, stats[label]));
        let segments = "";
        for (let i = 0; i < 10; i += 1) {
          segments += '<span' + (i < value ? ' class="is-on"' : "") + "></span>";
        }
        return (
          '<div class="stat">' +
          '<span class="stat__label">' + label + "</span>" +
          '<div class="stat__bar" aria-hidden="true">' + segments + "</div>" +
          '<span class="stat__value">' + value + "</span>" +
          "</div>"
        );
      })
      .join("");
  }

  function resetFlipInstant() {
    heroFlipped = false;
    if (!heroCard) return;
    const inner = heroCard.querySelector(".hero-card__inner");
    if (inner) {
      inner.style.transition = "none";
      heroCard.classList.remove("is-flipped");
      void inner.offsetWidth;
      inner.style.transition = "";
    } else {
      heroCard.classList.remove("is-flipped");
    }
  }

  function updateFlipUi(hero) {
    if (!heroCard) return;
    const canFlip = Boolean(hero.portrait) && !hero.placeholder;
    heroCard.disabled = !canFlip;
    heroCard.classList.toggle("is-flipped", heroFlipped);
    heroCard.title = canFlip ? "Перевернуть карточку" : "";
    if (heroFlipHint) heroFlipHint.hidden = !canFlip;

    if (canFlip) {
      heroCard.setAttribute(
        "aria-label",
        heroFlipped
          ? "Показать пиксельный спрайт героя " + hero.name
          : "Показать портрет героя " + hero.name
      );
    } else if (hero.placeholder) {
      heroCard.setAttribute("aria-label", "Портрет героя " + hero.name + " ещё в работе");
    } else {
      heroCard.setAttribute("aria-label", "Пиксельный спрайт героя " + hero.name);
    }

    if (heroArtCaption) {
      heroArtCaption.textContent = hero.placeholder
        ? "Портрет в работе"
        : canFlip && heroFlipped
          ? "Портрет"
          : "Пиксельный спрайт";
    }
  }

  function selectHero(key) {
    const hero = HEROES[key];
    if (!hero) return;

    currentHeroKey = key;
    resetFlipInstant();

    rosterTabs.forEach(function (tab) {
      const active = tab.dataset.hero === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.setAttribute("tabindex", active ? "0" : "-1");
    });

    if (heroName) heroName.textContent = hero.name;
    if (heroClass) heroClass.textContent = hero.klass;
    if (heroDesc) heroDesc.textContent = hero.description;
    renderStats(hero.stats);

    if (heroArt) {
      if (hero.placeholder) {
        heroArt.hidden = true;
        heroArt.removeAttribute("src");
      } else {
        heroArt.hidden = false;
        heroArt.src = hero.image;
        heroArt.alt = hero.alt;
        heroArt.removeAttribute("width");
        heroArt.removeAttribute("height");
      }
    }
    if (heroArtAlt) {
      if (hero.portrait) {
        heroArtAlt.hidden = false;
        heroArtAlt.src = hero.portrait;
        heroArtAlt.alt = hero.portraitAlt || "";
      } else {
        heroArtAlt.hidden = true;
        heroArtAlt.removeAttribute("src");
        heroArtAlt.alt = "";
      }
    }
    if (heroPlaceholder) heroPlaceholder.hidden = !hero.placeholder;
    updateFlipUi(hero);

    if (rosterPanel) {
      rosterPanel.setAttribute("aria-labelledby", "tab-" + key);
      pulse(rosterPanel);
    }
    pulse(rosterFrame);
  }

  if (heroCard) {
    heroCard.addEventListener("click", function () {
      const hero = HEROES[currentHeroKey];
      if (!hero || !hero.portrait || hero.placeholder) return;
      heroFlipped = !heroFlipped;
      heroCard.classList.toggle("is-flipped", heroFlipped);
      updateFlipUi(hero);
    });
  }

  if (rosterTabs.length) {
    rosterTabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        selectHero(tab.dataset.hero);
      });

      tab.addEventListener("keydown", function (event) {
        let targetIndex = null;
        if (event.key === "ArrowRight") targetIndex = (index + 1) % rosterTabs.length;
        else if (event.key === "ArrowLeft") targetIndex = (index - 1 + rosterTabs.length) % rosterTabs.length;
        else if (event.key === "Home") targetIndex = 0;
        else if (event.key === "End") targetIndex = rosterTabs.length - 1;

        if (targetIndex !== null) {
          event.preventDefault();
          const nextTab = rosterTabs[targetIndex];
          nextTab.focus();
          selectHero(nextTab.dataset.hero);
        }
      });
    });

    selectHero("svaron");
  }

  /* ------------------------------------------------------------------------
     Copy-to-clipboard
     ------------------------------------------------------------------------ */
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2300);
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        const ok = document.execCommand("copy");
        area.remove();
        if (ok) resolve();
        else reject(new Error("copy command failed"));
      } catch (error) {
        area.remove();
        reject(error);
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  Array.prototype.forEach.call(document.querySelectorAll(".copy-btn"), function (button) {
    const label = button.querySelector("span");
    const iconUse = button.querySelector("use");
    const originalLabel = label ? label.textContent : "Скопировать";
    let resetTimer = null;

    button.addEventListener("click", function () {
      const value = button.dataset.copy || "";
      copyText(value)
        .then(function () {
          showToast("Скопировано: " + value);
          if (label) label.textContent = "Скопировано";
          if (iconUse) iconUse.setAttribute("href", "#icon-check");
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(function () {
            if (label) label.textContent = originalLabel;
            if (iconUse) iconUse.setAttribute("href", "#icon-copy");
          }, 2300);
        })
        .catch(function () {
          showToast("Не получилось скопировать — выдели вручную");
        });
    });
  });

  /* ------------------------------------------------------------------------
     Logo: tilt + pixel sparks + clang
     ------------------------------------------------------------------------ */
  function initLogo() {
    const stage = document.getElementById("logo-stage");
    const canvas = document.getElementById("logo-fx");
    const inner = document.getElementById("logo-inner");
    if (!stage || !canvas || !inner || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colors = ["#f6eedb", "#e0b86e", "#f2d08a", "#ffd889", "#b3483f"];
    let particles = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTime = 0;
    let visible = true;
    let clashTimer = 0;
    let autoTimer = 0;

    function resize() {
      const rect = stage.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, width, height);
    }

    function spawnBurst(x, y, count, small) {
      const isSmall = !!small;
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (isSmall ? 25 : 55) + Math.random() * (isSmall ? 90 : 230);
        const life = (isSmall ? 0.35 : 0.45) + Math.random() * 0.65;
        particles.push({
          kind: "spark",
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (isSmall ? 6 : 28),
          gravity: isSmall ? 80 : 240,
          drag: 0.985,
          life: life,
          maxLife: life,
          size: (isSmall ? 1.5 : 2) + Math.random() * (isSmall ? 2.5 : 4.5),
          color: colors[Math.floor(Math.random() * colors.length)],
          wobble: Math.random() * 6.28
        });
      }
      const flashes = isSmall ? 1 : 2;
      for (let i = 0; i < flashes; i += 1) {
        const life = 0.22 + i * 0.08;
        particles.push({
          kind: "flash",
          x: x,
          y: y,
          life: life,
          maxLife: life,
          delay: i * 0.03
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(function (p) {
        if (p.kind === "flash") {
          const t = 1 - p.life / p.maxLife;
          ctx.globalAlpha = Math.max(0, 1 - t) * 0.9;
          ctx.strokeStyle = "#ffe8b0";
          ctx.lineWidth = 2;
          const r = 5 + t * 30;
          ctx.strokeRect(Math.round(p.x - r), Math.round(p.y - r), Math.round(r * 2), Math.round(r * 2));
        } else {
          ctx.globalAlpha = Math.min(1, p.life / 0.45);
          ctx.fillStyle = p.color;
          const s = Math.round(p.size);
          ctx.fillRect(Math.round(p.x), Math.round(p.y), s, s);
          if (s > 4) {
            ctx.globalAlpha *= 0.6;
            ctx.fillRect(Math.round(p.x) + s, Math.round(p.y) + (p.size > 5 ? 2 : 0), 2, 2);
          }
        }
      });
      ctx.globalAlpha = 1;
    }

    function tick(now) {
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      particles = particles.filter(function (p) {
        p.life -= dt;
        if (p.kind === "flash") return p.life > 0;
        p.vy += p.gravity * dt;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.wobble += dt * 8;
        return p.life > 0;
      });

      draw();
      if (particles.length) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastTime = 0;
      }
    }

    function kick() {
      if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function burstAtEvent(event) {
      const rect = stage.getBoundingClientRect();
      let x = rect.width / 2;
      let y = rect.height * 0.44;
      if (event && event.detail > 0 && typeof event.clientX === "number") {
        x = event.clientX - rect.left;
        y = event.clientY - rect.top;
      }
      spawnBurst(x, y, 26, false);
      kick();
    }

    function onStageClick(event) {
      stage.classList.remove("is-clashing");
      void stage.offsetWidth;
      stage.classList.add("is-clashing");
      window.clearTimeout(clashTimer);
      clashTimer = window.setTimeout(function () {
        stage.classList.remove("is-clashing");
      }, 380);
      burstAtEvent(event);
    }

    function spawnGlint() {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      const x = rect.width * (0.3 + Math.random() * 0.4);
      const y = rect.height * (0.25 + Math.random() * 0.4);
      spawnBurst(x, y, 5, true);
      kick();
    }

    stage.addEventListener("click", onStageClick);

    if (hoverFine) {
      stage.addEventListener("pointerenter", function () {
        if (visible) spawnGlint();
      });

      stage.addEventListener("pointermove", function (event) {
        if (event.pointerType === "touch") return;
        const rect = stage.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        inner.style.setProperty("--ry", (nx * 9).toFixed(2) + "deg");
        inner.style.setProperty("--rx", (-ny * 9).toFixed(2) + "deg");
      });

      function resetTilt() {
        inner.style.setProperty("--ry", "0deg");
        inner.style.setProperty("--rx", "0deg");
      }

      stage.addEventListener("pointerleave", resetTilt);
      stage.addEventListener("blur", resetTilt);
      stage.addEventListener("pointercancel", resetTilt);
    }

    if ("IntersectionObserver" in window) {
      const stageObserver = new IntersectionObserver(
        function (entries) {
          visible = entries[0].isIntersecting;
        },
        { threshold: 0.05 }
      );
      stageObserver.observe(stage);
    }

    autoTimer = window.setInterval(function () {
      if (visible && !document.hidden) spawnGlint();
    }, 5200);
    // keep the timer ID reachable for debugging / future cleanup
    canvas.dataset.autoTimer = String(autoTimer);

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(resize);
      ro.observe(stage);
    } else {
      window.addEventListener("resize", resize);
    }
    resize();

    // expose a small hook for manual testing in the console
    window.KontoraSparks = {
      burst: function (x, y) {
        spawnBurst(
          typeof x === "number" ? x : width / 2,
          typeof y === "number" ? y : height / 2,
          30,
          false
        );
        kick();
      }
    };
  }

  initLogo();

  /* ------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------ */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
