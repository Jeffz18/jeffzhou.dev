/* ============================================================
   Jeff (Jianhui) Zhou — Credibility Site
   Interactions: scroll reveal, metric count-up, mobile nav
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Footer year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Mobile nav toggle ---- */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("nav-menu");

  function closeMenu() {
    if (!nav) return;
    nav.classList.remove("is-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  if (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  /* ---- Nav scrolled state ---- */
  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 12) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Metric count-up ---- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-target"));
    if (isNaN(target)) return;
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1400;
    var startTime = null;

    function render(value) {
      el.textContent = prefix + value.toFixed(decimals) + suffix;
    }

    function frame(now) {
      if (startTime === null) startTime = now;
      var p = Math.min((now - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      render(target * eased);
      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        render(target);
      }
    }
    requestAnimationFrame(frame);
  }

  function finalizeCount(el) {
    var target = parseFloat(el.getAttribute("data-target"));
    if (isNaN(target)) return;
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    el.textContent = prefix + target.toFixed(decimals) + suffix;
  }

  /* ---- Reveal on scroll (+ trigger counts) ---- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var counts = Array.prototype.slice.call(document.querySelectorAll(".count"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
    counts.forEach(finalizeCount);
    return;
  }

  var observer = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      el.classList.add("is-visible");
      var innerCounts = el.querySelectorAll(".count");
      for (var i = 0; i < innerCounts.length; i++) {
        if (!innerCounts[i].dataset.counted) {
          innerCounts[i].dataset.counted = "1";
          animateCount(innerCounts[i]);
        }
      }
      obs.unobserve(el);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

  reveals.forEach(function (el) { observer.observe(el); });

  /* Safety net: counts not wrapped in a .reveal still animate on view */
  var strayCounts = counts.filter(function (c) { return !c.closest(".reveal"); });
  if (strayCounts.length) {
    var countObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        if (!entry.target.dataset.counted) {
          entry.target.dataset.counted = "1";
          animateCount(entry.target);
        }
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    strayCounts.forEach(function (el) { countObserver.observe(el); });
  }
})();
