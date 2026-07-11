/* =========================================================
   MARBLE — small enhancements
   - Mobile nav toggle
   - Reveal-on-scroll for sections & cards
   - Smooth in-page anchor scrolling with offset for sticky nav
   - Subtle parallax on hero marble
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Mobile nav ---------- */
  const toggle = document.getElementById("navToggle");
  const mobile = document.getElementById("navMobile");

  if (toggle && mobile) {
    toggle.addEventListener("click", function () {
      const open = mobile.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    mobile.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobile.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    ".section, .hero__content, .quote blockquote, .work__item, .writing__item, .process__card"
  );

  revealTargets.forEach(function (el) {
    el.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    revealTargets.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Smooth scroll with nav offset ---------- */
  const nav = document.querySelector(".nav");
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = nav ? nav.offsetHeight + 8 : 0;
      const top =
        target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });

  /* ---------- Hero parallax ---------- */
  const heroMarble = document.querySelector(".hero__marble");
  if (heroMarble && window.matchMedia("(pointer: fine)").matches) {
    const hero = document.querySelector(".hero");
    hero.addEventListener("mousemove", function (e) {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroMarble.style.transform =
        "translate(" + x * -40 + "px, " + y * -40 + "px)";
    });
    hero.addEventListener("mouseleave", function () {
      heroMarble.style.transform = "translate(0, 0)";
    });
  }

  /* ---------- Nav shadow on scroll ---------- */
  let lastY = 0;
  window.addEventListener(
    "scroll",
    function () {
      const y = window.scrollY;
      if (nav) {
        nav.style.boxShadow =
          y > 20 ? "0 8px 24px -12px rgba(30,28,23,0.15)" : "none";
      }
      lastY = y;
    },
    { passive: true }
  );

  /* ---------- Year in footer ---------- */
  const year = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(year);
  });
})();
