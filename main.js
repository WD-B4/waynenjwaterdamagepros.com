/* Navigation behaviour. One breakpoint (900px) shared with main.css. Double-quoted strings only. */
(function () {
  "use strict";
  var BP = 900;
  var root = document.documentElement;
  var body = document.body;
  var toggle = document.getElementById("navtoggle");
  var nav = document.getElementById("mainnav");
  var mq = window.matchMedia("(max-width: " + BP + "px)");

  function setOpen(open) {
    if (!toggle || !nav) { return; }
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    body.classList.toggle("nav-open", open);
    root.style.overflow = open ? "hidden" : "";
  }

  function measure() {
    var tb = document.querySelector(".topbar");
    var hd = document.querySelector(".sitehead");
    var tbh = 0;
    if (tb && getComputedStyle(tb).display !== "none") { tbh = tb.getBoundingClientRect().height; }
    var scrolled = window.pageYOffset || 0;
    var topOffset = Math.max(0, tbh - scrolled);
    if (hd) {
      var h = hd.getBoundingClientRect().height;
      root.style.setProperty("--head-h-m", h + "px");
    }
    root.style.setProperty("--topbar-h", topOffset + "px");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      measure();
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    window.addEventListener("scroll", function () { if (body.classList.contains("nav-open")) { measure(); } }, { passive: true });
    window.addEventListener("resize", function () { measure(); if (!mq.matches) { setOpen(false); } });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setOpen(false);
        var openItems = document.querySelectorAll(".nav-item.open");
        for (var i = 0; i < openItems.length; i++) {
          openItems[i].classList.remove("open");
          var b = openItems[i].querySelector(".droptoggle");
          if (b) { b.setAttribute("aria-expanded", "false"); }
        }
      }
    });
  }

  var drops = document.querySelectorAll(".nav-item .droptoggle");
  for (var d = 0; d < drops.length; d++) {
    drops[d].addEventListener("click", function (e) {
      var item = e.currentTarget.parentNode;
      var willOpen = !item.classList.contains("open");
      var all = document.querySelectorAll(".nav-item.open");
      for (var k = 0; k < all.length; k++) {
        all[k].classList.remove("open");
        var bb = all[k].querySelector(".droptoggle");
        if (bb) { bb.setAttribute("aria-expanded", "false"); }
      }
      if (willOpen) {
        item.classList.add("open");
        e.currentTarget.setAttribute("aria-expanded", "true");
      }
    });
  }

  document.addEventListener("click", function (e) {
    if (mq.matches) { return; }
    if (!e.target.closest || e.target.closest(".nav-item")) { return; }
    var all = document.querySelectorAll(".nav-item.open");
    for (var k = 0; k < all.length; k++) {
      all[k].classList.remove("open");
      var bb = all[k].querySelector(".droptoggle");
      if (bb) { bb.setAttribute("aria-expanded", "false"); }
    }
  });

  /* Hide the floating call button while the footer or the final call band is on screen. */
  var fc = document.getElementById("floatcall");
  if (fc && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".sitefoot, .ctaband, .mapsec");
    var seen = [];
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var idx = seen.indexOf(entries[i].target);
        if (entries[i].isIntersecting && idx < 0) { seen.push(entries[i].target); }
        if (!entries[i].isIntersecting && idx >= 0) { seen.splice(idx, 1); }
      }
      fc.classList.toggle("is-hidden", seen.length > 0);
    });
    for (var t = 0; t < targets.length; t++) { io.observe(targets[t]); }
  }
  measure();
})();
