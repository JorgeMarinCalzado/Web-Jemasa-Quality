// Jemasa Quality — interacciones premium (cursor, magnetismo, revelados)
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isFinePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;

  /* ---------- 1. Cursor de nivel de obra ---------- */
  if (isFinePointer && !reducedMotion) {
    document.documentElement.classList.add("has-custom-cursor");
    var dot = document.querySelector(".cursor-dot");
    var ring = document.querySelector(".cursor-ring");
    var label = ring ? ring.querySelector(".cursor-label") : null;

    if (dot && ring) {
      var mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
      var dotX = mouseX, dotY = mouseY, ringX = mouseX, ringY = mouseY;

      window.addEventListener("mousemove", function (e) {
        mouseX = e.clientX; mouseY = e.clientY;
      });

      (function raf() {
        dotX += (mouseX - dotX) * 0.35;
        dotY += (mouseY - dotY) * 0.35;
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        dot.style.transform = "translate(" + dotX + "px," + dotY + "px) translate(-50%,-50%)";
        ring.style.transform = "translate(" + ringX + "px," + ringY + "px) translate(-50%,-50%)";
        requestAnimationFrame(raf);
      })();

      document.querySelectorAll(".project-card figure").forEach(function (el) {
        el.dataset.cursor = "Ver";
      });
      document.querySelectorAll('a[href^="tel:"]').forEach(function (el) {
        el.dataset.cursor = "Llamar";
      });
      document.querySelectorAll('a[href*="wa.me"]').forEach(function (el) {
        el.dataset.cursor = "WhatsApp";
      });

      document.querySelectorAll("a, button, input, textarea, .btn, .project-card figure").forEach(function (el) {
        el.addEventListener("mouseenter", function () {
          ring.classList.add("is-hover");
          if (el.dataset.cursor) {
            ring.classList.add("is-active");
            if (label) label.textContent = el.dataset.cursor;
          }
        });
        el.addEventListener("mouseleave", function () {
          ring.classList.remove("is-hover", "is-active");
          if (label) label.textContent = "";
        });
      });
    }

    /* ---------- 2. Botones magnéticos ---------- */
    document.querySelectorAll(".btn").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var relX = e.clientX - (r.left + r.width / 2);
        var relY = e.clientY - (r.top + r.height / 2);
        btn.style.transform = "translate(" + relX * 0.25 + "px, " + relY * 0.35 + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });

    /* ---------- 3. Foco tipo linterna sobre la foto del hero ---------- */
    document.querySelectorAll(".hero-media").forEach(function (media) {
      var spot = document.createElement("div");
      spot.className = "spotlight";
      media.appendChild(spot);
      media.addEventListener("mousemove", function (e) {
        var r = media.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width) * 100;
        var y = ((e.clientY - r.top) / r.height) * 100;
        media.style.setProperty("--sx", x + "%");
        media.style.setProperty("--sy", y + "%");
      });
    });
  }

  /* ---------- 4. Textura de grano ---------- */
  if (!reducedMotion) {
    var grain = document.createElement("div");
    grain.className = "grain-overlay";
    grain.setAttribute("aria-hidden", "true");
    document.body.appendChild(grain);
  }

  /* ---------- 5. Revelado de titulares palabra a palabra ---------- */
  function splitWords(el) {
    var text = el.textContent.trim();
    el.textContent = "";
    el.classList.add("split-ready");
    text.split(" ").forEach(function (word, i, arr) {
      var wrap = document.createElement("span");
      wrap.className = "split-word";
      var inner = document.createElement("span");
      inner.textContent = word;
      inner.style.transitionDelay = i * 45 + "ms";
      wrap.appendChild(inner);
      el.appendChild(wrap);
      if (i < arr.length - 1) el.appendChild(document.createTextNode(" "));
    });
  }

  var splitTargets = document.querySelectorAll(".hero h1, .page-header h1, .section-head h2");
  if (reducedMotion) {
    // deja el texto intacto, sin dividir ni animar
  } else {
    splitTargets.forEach(splitWords);

    var splitIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            splitIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    document.querySelectorAll(".split-ready").forEach(function (el) { splitIO.observe(el); });

    // el titular del hero se revela nada más cargar, no al hacer scroll
    var heroH1 = document.querySelector(".hero h1.split-ready");
    if (heroH1) {
      setTimeout(function () { heroH1.classList.add("is-revealed"); }, 60);
    }
  }

  /* ---------- 6. Revelado de imágenes al hacer scroll ---------- */
  document.querySelectorAll(".hero-media, .service-media, .project-card figure").forEach(function (el) {
    el.classList.add("img-reveal");
  });
  var imgTargets = document.querySelectorAll(".img-reveal");
  if ("IntersectionObserver" in window) {
    var imgIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            imgIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    imgTargets.forEach(function (el) { imgIO.observe(el); });
  } else {
    imgTargets.forEach(function (el) { el.classList.add("is-revealed"); });
  }
  // el hero se revela de inmediato, no al hacer scroll (ya está a la vista)
  var heroMedia = document.querySelector(".hero .img-reveal");
  if (heroMedia) setTimeout(function () { heroMedia.classList.add("is-revealed"); }, 60);

  /* ---------- 7. Cifras que cuentan al entrar en pantalla ---------- */
  var stats = document.querySelectorAll(".stats-row .stat");
  function animateStat(el) {
    el.classList.add("is-revealed");
    if (reducedMotion) return;
    var valueEl = el.querySelector(".n");
    var text = valueEl.textContent.trim();
    var match = text.match(/^(\d+)(.*)$/);
    if (!match) return;
    var target = parseInt(match[1], 10);
    var suffix = match[2];
    var start = null;
    var dur = 1100;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      valueEl.textContent = Math.round(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (stats.length && "IntersectionObserver" in window) {
    var statIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateStat(entry.target);
            statIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    stats.forEach(function (el) { statIO.observe(el); });
  } else {
    stats.forEach(function (el) { el.classList.add("is-revealed"); });
  }
})();
