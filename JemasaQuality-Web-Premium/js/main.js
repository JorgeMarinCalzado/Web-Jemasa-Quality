// Jemasa Quality — comportamiento compartido del sitio
(function () {
  "use strict";

  // Menú móvil
  var toggle = document.querySelector(".nav-toggle");
  var navlinks = document.querySelector(".navlinks");
  if (toggle && navlinks) {
    toggle.addEventListener("click", function () {
      var open = navlinks.getAttribute("data-open") === "true";
      navlinks.setAttribute("data-open", String(!open));
      toggle.setAttribute("aria-expanded", String(!open));
    });
    navlinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navlinks.setAttribute("data-open", "false");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Revelado suave al hacer scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Aviso de cookies (guarda la elección en localStorage)
  var banner = document.querySelector("[data-cookie-banner]");
  if (banner) {
    var KEY = "jq-cookie-choice";
    try {
      if (!localStorage.getItem(KEY)) {
        banner.setAttribute("data-visible", "true");
      }
    } catch (e) { /* localStorage no disponible: no mostramos el banner */ }

    banner.querySelectorAll("[data-cookie-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        try { localStorage.setItem(KEY, btn.getAttribute("data-cookie-choice")); } catch (e) {}
        banner.setAttribute("data-visible", "false");
      });
    });
  }

  // Marca el enlace de navegación de la página actual
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navlinks a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === here || (here === "" && href === "index.html")) {
      a.setAttribute("aria-current", "page");
    }
  });
})();
