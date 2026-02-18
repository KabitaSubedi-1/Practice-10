// ===== Helpers =====
const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];

function setToast(msg) {
  const toast = $("#toast");
  toast.textContent = msg;
  toast.style.opacity = "1";
  clearTimeout(setToast._t);
  setToast._t = setTimeout(() => (toast.style.opacity = "0.9"), 2200);
}

// ===== Theme =====
const themeBtn = $("#themeBtn");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  themeBtn.textContent = theme === "light" ? "🌙" : "☀️";
}

const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme ? savedTheme : "dark");

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "light" ? "dark" : "light");
});

// ===== Mobile menu =====
const hamburger = $("#hamburger");
const menu = $("#menu");

hamburger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(open));
});

$$(".menu .link").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// ===== Scroll progress bar =====
const progress = $("#progress");
window.addEventListener("scroll", () => {
  const doc = document.documentElement;
  const scrollTop = doc.scrollTop;
  const height = doc.scrollHeight - doc.clientHeight;
  const pct = height ? (scrollTop / height) * 100 : 0;
  progress.style.width = `${pct}%`;
});

// ===== Typewriter code block =====
const codeLines = [
  "const projects = ['Landing Page', 'Java OOP', 'Fake Review Detection'];",
  "",
  "function buildPortfolio(name) {",
  "  return {",
  "    name,",
  "    skills: ['HTML', 'CSS', 'JavaScript'],",
  "    mindset: 'Keep learning 💪',",
  "    projects,",
  "  };",
  "}",
  "",
  "console.log(buildPortfolio('Kabil'));"
];

const typeTarget = $("#typeTarget");
let i = 0, j = 0;

function typeLoop() {
  if (!typeTarget) return;

  if (i < codeLines.length) {
    const line = codeLines[i];
    if (j <= line.length) {
      typeTarget.textContent =
        codeLines.slice(0, i).join("\n") + "\n" + line.slice(0, j);
      j++;
      setTimeout(typeLoop, 18);
    } else {
      i++;
      j = 0;
      setTimeout(typeLoop, 120);
    }
  }
}
typeLoop();

// ===== Animated counters (on view) =====
function animateCounter(el) {
  const target = Number(el.dataset.count || "0");
  const duration = 800;
  const start = performance.now();

  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const val = Math.floor(target * p);
    el.textContent = String(val);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counters = $$(".num[data-count]");
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

counters.forEach(c => io.observe(c));

// ===== Project filters =====
const filterBtns = $$(".filter");
const projectCards = $$(".p-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const tag = btn.dataset.filter;
    projectCards.forEach(card => {
      const tags = (card.dataset.tags || "").split(" ");
      const show = tag === "all" || tags.includes(tag);
      card.style.display = show ? "flex" : "none";
    });
  });
});

// ===== Contact form validation =====
const form = $("#contactForm");

function showError(fieldId, msg) {
  const small = $(`.error[data-for="${fieldId}"]`);
  if (small) small.textContent = msg;
}

function clearErrors() {
  $$(".error").forEach(e => (e.textContent = ""));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();

  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const message = $("#message").value.trim();

  let ok = true;

  if (name.length < 2) {
    showError("name", "Name must be at least 2 characters.");
    ok = false;
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    showError("email", "Please enter a valid email address.");
    ok = false;
  }

  if (message.length < 10) {
    showError("message", "Message must be at least 10 characters.");
    ok = false;
  }

  if (!ok) return;

  form.reset();
  setToast("✅ Message validated! (Connect to EmailJS/Formspree to actually send.)");
});

// ===== Footer year =====
$("#year").textContent = String(new Date().getFullYear());
