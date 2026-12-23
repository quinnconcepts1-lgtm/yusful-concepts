/* ============================================================
   YUSFUL CONCEPTS — Site interactions
   Sticky nav, mobile menu, reveals, filters, lightbox, FAQ
   ============================================================ */
(function () {
  "use strict";

  var WA_NUMBER = "2348147810502";

  /* ---------- Sticky header state ---------- */
  var header = document.querySelector("[data-header]");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");
  if (navToggle && mobileNav) {
    var closeNav = function () {
      navToggle.classList.remove("is-open");
      mobileNav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      document.body.style.overflow = "";
      navToggle.setAttribute("aria-expanded", "false");
    };
    navToggle.addEventListener("click", function () {
      var open = !mobileNav.classList.contains("is-open");
      navToggle.classList.toggle("is-open", open);
      mobileNav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      navToggle.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- Active nav link ---------- */
  var path = window.location.pathname.split("/").pop() || "index.html";
  var inServices = window.location.pathname.indexOf("/services/") !== -1 ||
    path === "services.html";
  document.querySelectorAll("[data-nav] a").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    var target = href.split("/").pop();
    var active = false;
    if (target === path) active = true;
    else if (target === "services.html" && inServices) active = true;
    else if ((target === "index.html" || href === "./" || href === "/") &&
      (path === "" || path === "index.html")) active = true;
    if (active) a.classList.add("is-active");
  });

  /* ---------- Scroll reveals ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(function (el, i) {
        if (!el.style.getPropertyValue("--d")) {
          var delay = (i % 4) * 0.08;
          el.style.setProperty("--d", delay + "s");
        }
        io.observe(el);
      });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  /* ---------- Portfolio filters ---------- */
  var filterBar = document.querySelector("[data-filters]");
  if (filterBar) {
    var items = document.querySelectorAll("[data-category]");
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      filterBar.querySelectorAll("[data-filter]").forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      var cat = btn.getAttribute("data-filter");
      items.forEach(function (item) {
        var show = cat === "all" || item.getAttribute("data-category") === cat;
        item.classList.toggle("is-hidden", !show);
      });
    });
  }

  /* ---------- Image lightbox ---------- */
  var lightboxTargets = document.querySelectorAll("[data-lightbox]");
  if (lightboxTargets.length) {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Image preview");
    lb.innerHTML =
      '<button class="lightbox__close" aria-label="Close preview">&times;</button>' +
      '<img alt="">';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img");
    var lbClose = lb.querySelector(".lightbox__close");
    var openLb = function (src, alt) {
      lbImg.src = src;
      lbImg.alt = alt || "";
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
      lbClose.focus();
    };
    var closeLb = function () {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
    };
    lightboxTargets.forEach(function (el) {
      el.style.cursor = "zoom-in";
      el.addEventListener("click", function () {
        openLb(el.currentSrc || el.src, el.alt);
      });
    });
    lbClose.addEventListener("click", closeLb);
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLb();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lb.classList.contains("is-open")) closeLb();
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll("[data-faq]").forEach(function (faq) {
    faq.addEventListener("click", function (e) {
      var q = e.target.closest(".faq__q");
      if (!q) return;
      var item = q.parentElement;
      var answer = item.querySelector(".faq__a");
      var isOpen = item.classList.contains("is-open");
      faq.querySelectorAll(".faq__item").forEach(function (other) {
        other.classList.remove("is-open");
        var a = other.querySelector(".faq__a");
        if (a) a.style.maxHeight = null;
        var bq = other.querySelector(".faq__q");
        if (bq) bq.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        answer.style.maxHeight = answer.scrollHeight + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Floating WhatsApp button ---------- */
  var waFloat = document.createElement("a");
  waFloat.className = "wa-float";
  waFloat.href = "https://wa.me/" + WA_NUMBER +
    "?text=" + encodeURIComponent(
      "Hello Yusful Concepts, I would like to discuss a project."
    );
  waFloat.target = "_blank";
  waFloat.rel = "noopener noreferrer";
  waFloat.setAttribute("aria-label", "Chat with Yusful Concepts on WhatsApp");
  waFloat.innerHTML =
    '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">' +
    '<path d="M16.04 3C9.06 3 3.4 8.66 3.4 15.64c0 2.23.58 4.4 1.68 6.32L3.3 29l7.2-1.75a12.6 12.6 0 0 0 5.53 1.3h.01c6.98 0 12.64-5.66 12.64-12.64C28.68 8.66 23.02 3 16.04 3zm0 22.96h-.01c-1.67 0-3.3-.45-4.73-1.29l-.34-.2-3.65.88.97-3.56-.22-.36a10.05 10.05 0 0 1-1.55-5.37c0-5.58 4.54-10.12 10.13-10.12 2.7 0 5.24 1.05 7.15 2.96a10.05 10.05 0 0 1 2.96 7.16c0 5.58-4.54 10.12-10.12 10.12zm5.56-7.57c-.3-.15-1.8-.89-2.08-.99-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.19-.18.2-.35.23-.65.08-.3-.15-1.28-.47-2.44-1.5-.9-.8-1.51-1.8-1.69-2.1-.18-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.65-.94-2.25-.25-.6-.5-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.23 5.12 4.53.72.3 1.28.49 1.71.63.72.23 1.37.2 1.9.12.57-.09 1.8-.74 2.05-1.45.25-.71.25-1.32.18-1.45-.08-.12-.28-.2-.58-.35z"/>' +
    "</svg>";
  document.body.appendChild(waFloat);

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
