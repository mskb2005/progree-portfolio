// Set footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Theme switcher saved in localStorage
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const THEME_KEY = "shakeeb-portfolio-theme";

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (err) {
    // Storage may be blocked in some browsers
  }
}

try {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
} catch (err) {
  // Default dark theme stays active
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });
}

// Mobile menu toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Fallback scroll progress bar for browsers without CSS scroll timelines
const scrollProgress = document.getElementById("scrollProgress");
const supportsScrollTimeline =
  window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()");

if (scrollProgress && !supportsScrollTimeline) {
  const updateProgress = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
    scrollProgress.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

// Reveal cards gently as you scroll
const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => {
    item.classList.add("will-reveal");
    observer.observe(item);
  });
}

// Project filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.getAttribute("data-filter");

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    projectCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      const show = filter === "all" || category === filter;
      card.classList.toggle("is-hidden", !show);
      if (show) {
        card.classList.add("is-visible");
      }
    });
  });
});

// Check already-loaded images that failed before onerror ran
document.querySelectorAll(".photo-frame img, .project-media img").forEach((img) => {
  if (img.complete && img.naturalWidth === 0) {
    img.parentElement.classList.add("is-fallback");
  }
});

// Project details modal
const projectData = {
  "task-dashboard": {
    category: "Full-Stack Web App",
    status: "Complete",
    statusClass: "pill-done",
    title: "Task Dashboard (CRUD + SQLite)",
    description:
      "Built for Task 3 of the Progree Full Stack Development internship. The frontend calls a Node.js and Express API with async/await fetch requests. Users can add tasks, mark them complete, rename them, delete them, and keep all data saved in SQLite (tasks.db).",
    tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express", "SQLite"],
    image: "images/task-dashboard.png",
    fallbackClass: "media-blue",
    fallbackLabel: "CRUD + SQLite",
    fallbackTitle: "Task Dashboard",
    fallbackCode: "GET / POST / PUT / DELETE",
    links: [
      { label: "View GitHub Code", url: "https://github.com/mskb2005/progree-task-dashboard", primary: true }
    ]
  },
  "mini-store": {
    category: "Full-Stack Web App",
    status: "Complete",
    statusClass: "pill-done",
    title: "Progree Mini Store (JWT + SQLite)",
    description:
      "Built for Task 4 of the Progree internship. Users register with bcryptjs hashed passwords (10 salt rounds), log in with a 2-hour JWT token, keep items in localStorage after refreshing, run a local sandbox checkout, and watch product stock drop in SQLite (store.db).",
    tech: ["Node.js", "Express", "JWT", "bcryptjs", "SQLite", "localStorage"],
    image: "images/ecommerce.png",
    fallbackClass: "media-teal",
    fallbackLabel: "JWT + Sandbox Pay",
    fallbackTitle: "Mini Store",
    fallbackCode: "POST /api/checkout",
    links: [
      { label: "View GitHub Code", url: "https://github.com/mskb2005/progree-ecommerce", primary: true }
    ]
  },
  "portfolio": {
    category: "Frontend Website",
    status: "Live",
    statusClass: "pill-done",
    title: "Responsive Portfolio Website",
    description:
      "Built for Task 2 of the Progree internship and upgraded with a dark/light switcher, scroll progress bar, gentle scroll reveal transitions, project filters, and a popup detail view. Uses plain HTML5, CSS3, and JavaScript with no heavy frameworks.",
    tech: ["HTML5", "CSS Grid", "Flexbox", "JavaScript", "GitHub Pages"],
    image: "images/portfolio.png",
    fallbackClass: "media-indigo",
    fallbackLabel: "Live on GitHub Pages",
    fallbackTitle: "Portfolio Site",
    fallbackCode: "HTML5 / CSS3 / JS",
    links: [
      { label: "Open Live Site", url: "https://mskb2005.github.io/progree-portfolio/", primary: true },
      { label: "View GitHub Code", url: "https://github.com/mskb2005/progree-portfolio", primary: false }
    ]
  },
  "kinderbooks": {
    category: "Story App",
    status: "In Progress",
    statusClass: "pill-active",
    title: "KinderBooks (kinderbooks.com)",
    description:
      "A personalized kids' storytelling app built around each child's own likes, interests, and reading preferences.",
    tech: ["Storytelling", "Web App", "Personalized Content"],
    image: "images/kinderbooks.png",
    fallbackClass: "media-amber",
    fallbackLabel: "Personalized Stories",
    fallbackTitle: "kinderbooks.com",
    fallbackCode: "Built for kids",
    links: [
      { label: "Visit kinderbooks.com", url: "https://kinderbooks.com", primary: true }
    ]
  }
};

const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalVisual = document.getElementById("modalVisual");
const modalCategory = document.getElementById("modalCategory");
const modalStatus = document.getElementById("modalStatus");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalTech = document.getElementById("modalTech");
const modalLinks = document.getElementById("modalLinks");

let lastFocusedCard = null;

function renderModalFallback(data) {
  modalVisual.className = `modal-visual ${data.fallbackClass}`;
  modalVisual.innerHTML = "";
  const box = document.createElement("div");
  box.className = "media-fallback";
  const label = document.createElement("span");
  label.className = "mock-label";
  label.textContent = data.fallbackLabel;
  const title = document.createElement("span");
  title.className = "mock-title";
  title.textContent = data.fallbackTitle;
  const code = document.createElement("span");
  code.className = "mock-code";
  code.textContent = data.fallbackCode;
  box.append(label, title, code);
  modalVisual.appendChild(box);
}

function openModal(id, triggerEl) {
  const data = projectData[id];
  if (!data || !modal) return;

  lastFocusedCard = triggerEl || null;
  modalCategory.textContent = data.category;
  modalStatus.textContent = data.status;
  modalStatus.className = `status-pill ${data.statusClass}`;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.description;

  modalVisual.className = "modal-visual";
  modalVisual.innerHTML = "";
  const img = document.createElement("img");
  img.src = data.image;
  img.alt = data.title;
  img.addEventListener("error", () => renderModalFallback(data));
  modalVisual.appendChild(img);

  modalTech.innerHTML = "";
  data.tech.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalTech.appendChild(li);
  });

  modalLinks.innerHTML = "";
  data.links.forEach((link) => {
    const a = document.createElement("a");
    a.href = link.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = link.label;
    a.className = link.primary ? "btn btn-primary" : "btn btn-ghost";
    modalLinks.appendChild(a);
  });

  modal.hidden = false;
  requestAnimationFrame(() => {
    modal.classList.add("is-open");
  });
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  if (!modal || modal.hidden) return;
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
  setTimeout(() => {
    modal.hidden = true;
    if (lastFocusedCard) {
      lastFocusedCard.focus();
    }
  }, 200);
}

projectCards.forEach((card) => {
  const id = card.getAttribute("data-project");
  card.addEventListener("click", () => openModal(id, card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(id, card);
    }
  });
});

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});