/* Dr. Jesús Alberto Muraira — interacciones del sitio */
(function () {
  "use strict";

  /* =====================================================
     CONFIGURACIÓN — actualiza aquí los datos de contacto.
     Deja el número de WhatsApp con lada de país, sin signos
     ni espacios. Ej. México Monterrey: 528112345678
     ===================================================== */
  const CONFIG = {
    whatsapp: "", // ej. "528112345678"  (déjalo vacío mientras no lo tengas)
    whatsappMsg: "Hola, me gustaría agendar una consulta con el Dr. Muraira.",
    instagram: "" // ej. "https://instagram.com/tu_usuario"
  };

  /* Aplica los enlaces de WhatsApp e Instagram donde correspondan */
  document.querySelectorAll("[data-wa-link]").forEach((a) => {
    if (CONFIG.whatsapp) {
      a.href =
        "https://wa.me/" + CONFIG.whatsapp +
        "?text=" + encodeURIComponent(CONFIG.whatsappMsg);
    } else {
      a.href = "pages/contacto.html";
      if (a.closest("body").querySelector(".banner")) a.href = "contacto.html";
    }
  });
  document.querySelectorAll("[data-ig-link]").forEach((a) => {
    if (CONFIG.instagram) a.href = CONFIG.instagram;
  });

  /* Header: fondo al hacer scroll */
  const header = document.querySelector(".header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menú móvil */
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", (e) => {
        // El disparador "Procedimientos" solo abre el submenú: no navega ni cierra el menú.
        if (a.classList.contains("nav__drop-toggle")) {
          e.preventDefault();
          return;
        }
        links.classList.remove("open");
        toggle.classList.remove("open");
        document.body.style.overflow = "";
      })
    );
  }

  /* Animaciones al hacer scroll */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* Parallax sutil del video de filosofía (transición hero → video → doctor) */
  const pMedia = document.querySelector(".philosophy__media");
  const pVideo = document.querySelector(".philosophy__video");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (pMedia && pVideo && !reduceMotion) {
    let ticking = false;
    const updateParallax = () => {
      const r = pMedia.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // Progreso del centro de la franja a través del viewport: -1 (abajo) → 1 (arriba)
      const raw = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
      const progress = Math.max(-1, Math.min(1, raw));
      const shift = progress * 22; // px de desplazamiento vertical
      pVideo.style.transform = "scale(1.08) translateY(" + shift.toFixed(1) + "px)";
      ticking = false;
    };
    const requestParallax = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    };
    window.addEventListener("scroll", requestParallax, { passive: true });
    window.addEventListener("resize", requestParallax, { passive: true });
    updateParallax();
  }

  /* Año dinámico en el pie */
  const yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();

  /* Formulario de contacto (demo — sin backend todavía) */
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (status) {
        status.textContent =
          "Gracias. Este formulario aún no está conectado a un servicio de correo; por ahora escríbenos por WhatsApp.";
        status.style.color = "var(--gold-deep)";
      }
    });
  }
})();
