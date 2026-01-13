// Navbar shadow + scroll-top visibility
document.addEventListener("scroll", () => {
  const nav = document.getElementById("nav");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const y = window.scrollY;

  if (nav) {
    if (y > 10) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }

  if (scrollTopBtn) {
    if (y > 250) scrollTopBtn.classList.add("visible");
    else scrollTopBtn.classList.remove("visible");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  // Burger menu
  const burger = document.getElementById("navBurger");
  const mobile = document.getElementById("navMobile");

  if (burger && mobile) {
    burger.addEventListener("click", () => {
      mobile.classList.toggle("open");
    });

    mobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobile.classList.remove("open");
      });
    });
  }

  // Scroll ke blok fitur
  const scrollBtn = document.getElementById("scrollToWhy");
  const whySection = document.getElementById("why");
  if (scrollBtn && whySection) {
    scrollBtn.addEventListener("click", () => {
      whySection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Scroll to top button
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }

  // Mini simulator
  const priceInput = document.getElementById("simPrice");
  const incomeInput = document.getElementById("simIncome");
  const priceLabel = document.getElementById("simPriceLabel");
  const incomeLabel = document.getElementById("simIncomeLabel");
  const monthsText = document.getElementById("simMonthsText");
  const progressFill = document.getElementById("simProgressFill");
  const progressPercent = document.getElementById("simProgressPercent");

  function formatRupiah(n) {
    return "Rp " + Number(n).toLocaleString("id-ID");
  }

  function updateSim() {
    const price = Number(priceInput.value);
    const income = Number(incomeInput.value);

    priceLabel.textContent = formatRupiah(price);
    incomeLabel.textContent = formatRupiah(income);

    if (income <= 0) return;

    const months = Math.ceil(price / income);
    monthsText.innerHTML = `Butuh sekitar <strong>${months} bulan</strong>.`;

    let ratio = 0;
    if (months <= 3) ratio = 1;
    else if (months <= 6) ratio = 0.8;
    else if (months <= 12) ratio = 0.5;
    else ratio = 0.25;

    const percent = Math.round(ratio * 100);
    progressFill.style.width = `${percent}%`;
    progressPercent.textContent = `${percent}%`;
  }

  if (priceInput && incomeInput) {
    priceInput.addEventListener("input", updateSim);
    incomeInput.addEventListener("input", updateSim);
    updateSim();
  }

  // Count-up untuk statistik strip
  const statsStrip = document.getElementById("statsStrip");
  const statNumbers = document.querySelectorAll(".stat-number");
  let statsAnimated = false;

  function animateStats() {
    if (statsAnimated) return;
    statsAnimated = true;

    statNumbers.forEach((el) => {
      const target = Number(el.getAttribute("data-target") || "0");
      let current = 0;
      const duration = 900;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        current = Math.floor(progress * target);
        el.textContent = current + (target === 100 ? "%" : "+");
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    });
  }

  if (statsStrip && "IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateStats();
            statsObserver.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    statsObserver.observe(statsStrip);
  } else if (statsStrip) {
    animateStats();
  }
});
