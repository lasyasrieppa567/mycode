const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav a");
const yearEl = document.getElementById("year");
const reveals = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const skillFills = document.querySelectorAll(".skill-fill");
const progressBar = document.getElementById("progressBar");
const toTopBtn = document.getElementById("toTopBtn");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navMenu.classList.contains("show")) {
      navMenu.classList.remove("show");
    }
  });
});

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.86;
  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerBottom) {
      el.classList.add("visible");
    }
  });
}

function animateCounters() {
  counters.forEach((counter) => {
    if (counter.dataset.done === "true") return;
    const counterTop = counter.getBoundingClientRect().top;
    if (counterTop > window.innerHeight * 0.9) return;

    const target = Number(counter.dataset.target || 0);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = `${target}+`;
        counter.dataset.done = "true";
        clearInterval(timer);
        return;
      }
      counter.textContent = String(current);
    }, 28);
  });
}

function animateSkillBars() {
  skillFills.forEach((fill) => {
    if (fill.dataset.done === "true") return;
    const top = fill.getBoundingClientRect().top;
    if (top < window.innerHeight * 0.9) {
      fill.style.width = `${fill.dataset.skillLevel}%`;
      fill.dataset.done = "true";
    }
  });
}

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }

  if (toTopBtn) {
    if (scrollTop > 450) {
      toTopBtn.classList.add("show");
    } else {
      toTopBtn.classList.remove("show");
    }
  }
}

function updateActiveNav() {
  const sections = document.querySelectorAll("main section[id]");
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    const href = link.getAttribute("href");
    if (href === `#${current}`) {
      link.classList.add("active");
    }
    if (window.scrollY < 80 && href === "#home") {
      link.classList.add("active");
    }
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const shouldShow = filter === "all" || category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

if (toTopBtn) {
  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

window.addEventListener("scroll", () => {
  revealOnScroll();
  animateCounters();
  animateSkillBars();
  updateScrollProgress();
  updateActiveNav();
});

revealOnScroll();
animateCounters();
animateSkillBars();
updateScrollProgress();
updateActiveNav();
