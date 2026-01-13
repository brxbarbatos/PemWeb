
(function () {
  "use strict";


  const preloader = document.querySelector("#preloader");
  window.addEventListener("load", () => {
    if (preloader) preloader.remove();
  });

  const scrollTopBtn = document.querySelector(".scroll-top");

  function toggleScrollTop() {
    if (!scrollTopBtn) return;
    if (window.scrollY > 100) {
      scrollTopBtn.classList.add("active");
    } else {
      scrollTopBtn.classList.remove("active");
    }
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  window.addEventListener("load", toggleScrollTop);
  document.addEventListener("scroll", toggleScrollTop);

  window.addEventListener("load", () => {
    if (window.AOS) {
      AOS.init({
        duration: 600,
        easing: "ease-in-out",
        once: true,
        mirror: false,
      });
    }
  });


  const selectTyped = document.querySelector(".typed");
  if (selectTyped && window.Typed) {
    let typedStrings = selectTyped.getAttribute("data-typed-items");
    if (typedStrings) {
      typedStrings = typedStrings.split(",");
      new Typed(".typed", {
        strings: typedStrings,
        loop: true,
        typeSpeed: 80,
        backSpeed: 40,
        backDelay: 2000,
      });
    }
  }


  const skillsBlocks = document.querySelectorAll(".skills-animation");

  if (skillsBlocks.length && window.Waypoint) {
    skillsBlocks.forEach((block) => {
      new Waypoint({
        element: block,
        offset: "80%",
        handler: function () {
          const bars = block.querySelectorAll(".progress-bar");
          bars.forEach((bar) => {
            const value = bar.getAttribute("aria-valuenow") || "0";
            bar.style.width = value + "%";
          });
          this.destroy();
        },
      });
    });
  } else {
  
    window.addEventListener("load", () => {
      const bars = document.querySelectorAll(".skills-animation .progress-bar");
      bars.forEach((bar) => {
        const value = bar.getAttribute("aria-valuenow") || "0";
        bar.style.width = value + "%";
      });
    });
  }


  const navLinks = document.querySelectorAll(".navmenu a[href^='#']");

  function navmenuScrollspy() {
    const position = window.scrollY + 120;

    navLinks.forEach((link) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;

      const section = document.querySelector(id);
      if (!section) return;

      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;

      if (position >= top && position < bottom) {
        document
          .querySelectorAll(".navmenu a.active")
          .forEach((el) => el.classList.remove("active"));
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("load", navmenuScrollspy);
  document.addEventListener("scroll", navmenuScrollspy);
})();

