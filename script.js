/* ============================================================
   THE MOMENTUM ERA — script.js
   Handles three things:
   1. Mobile menu open/close
   2. Sticky-navbar shadow on scroll
   3. Scroll-reveal animations (fade/slide in on scroll)
   Smooth scrolling itself is handled in CSS (scroll-behavior).
============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  // Respect system preference: skip scroll animations when reduced motion is on
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. MOBILE MENU ---------- */
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (navToggle && mobileNav) {
    // Toggle the menu open/closed when the hamburger is tapped
    navToggle.addEventListener("click", function () {
      const isOpen = mobileNav.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    // Close the menu after tapping any link inside it
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });

    // Close menu with Escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNav.classList.contains("open")) {
        mobileNav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
        navToggle.focus();
      }
    });
  }

  /* ---------- 2. STICKY NAVBAR SHADOW ---------- */
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    // Add a subtle shadow once the page is scrolled a little
    const onScroll = function () {
      navbar.classList.toggle("scrolled", window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // run once on load
  }

  /* ---------- 3. SCROLL-REVEAL ANIMATIONS ---------- */
  const revealItems = document.querySelectorAll(".reveal");

  // Show everything immediately when the user prefers reduced motion
  if (prefersReducedMotion) {
    revealItems.forEach(function (item) { item.classList.add("visible"); });
  } else if ("IntersectionObserver" in window) {
    // If the browser supports IntersectionObserver, reveal items as they
    // scroll into view. Otherwise, just show everything immediately.
    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target); // animate only once
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("visible"); });
  }

  /* ---------- 4. AUTO-UPDATE FOOTER YEAR ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

});
