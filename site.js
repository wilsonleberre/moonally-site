(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  /* ---------- Header shadow on scroll ---------- */
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu (open/close, Escape, focus trap) ---------- */
  if (toggle && nav) {
    var focusables = function () {
      return Array.prototype.slice.call(nav.querySelectorAll("a, button"));
    };
    function setOpen(open) {
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var first = focusables()[0];
        if (first) first.focus();
      } else {
        toggle.focus();
      }
    }
    toggle.addEventListener("click", function () {
      setOpen(!document.body.classList.contains("nav-open"));
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (!document.body.classList.contains("nav-open")) return;
      if (e.key === "Escape") { e.preventDefault(); setOpen(false); return; }
      if (e.key === "Tab") {
        var items = focusables();
        if (!items.length) return;
        var first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); toggle.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); toggle.focus(); }
        else if (!e.shiftKey && document.activeElement === toggle) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === toggle) { e.preventDefault(); last.focus(); }
      }
    });
    // Close the menu if the viewport grows past the mobile breakpoint
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && document.body.classList.contains("nav-open")) setOpen(false);
    });
  }

  /* ---------- FAQ: one open at a time (fallback for browsers without <details name>) ---------- */
  var supportsDetailsName = "name" in document.createElement("details");
  if (!supportsDetailsName) {
    document.querySelectorAll(".faq-list").forEach(function (list) {
      list.addEventListener("toggle", function (e) {
        var d = e.target;
        if (!d.open || !d.classList.contains("faq-item")) return;
        list.querySelectorAll("details.faq-item[open]").forEach(function (o) { if (o !== d) o.open = false; });
      }, true);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
    // Safety net: anything still hidden after 2.5s becomes visible
    setTimeout(function () { reveals.forEach(function (el) { el.classList.add("in"); }); }, 2500);
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Mobile sticky CTA: show once the hero is out of view ---------- */
  var hero = document.querySelector(".hero");
  var sticky = document.querySelector(".sticky-cta");
  if (hero && sticky && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        document.body.classList.toggle("cta-visible", !e.isIntersecting && e.boundingClientRect.top < 0);
      });
    }, { threshold: 0 }).observe(hero);
  }
})();
