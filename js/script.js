
/* =====================================================
   CHINTHA SIVANANDINI - PERSONAL PORTFOLIO
   Vanilla JavaScript
   ===================================================== */

/* 1. PORTFOLIO CONFIGURATION
   Update your email and LinkedIn URL below.
*/

const PORTFOLIO_CONFIG = {
  contactEmail: "your-email@example.com",

  resume: {
    path: "assets/resume/resume.pdf"
  },

  socials: {
    github: {
      url: "https://github.com/sivanandiniyadav2907-pixel",
      label: "View GitHub Profile"
    },

    linkedin: {
      url: "",
      label: "View LinkedIn Profile"
    }
  },

  journey: [
    {
      stage: "Stage 1",
      title: "WEB DEVELOPMENT FOUNDATIONS",
      description: "Learning HTML and understanding webpage structure."
    },
    {
      stage: "Stage 2",
      title: "STYLING AND RESPONSIVE DESIGN",
      description: "Learning CSS, layouts, Flexbox, Grid, and responsive design."
    },
    {
      stage: "Stage 3",
      title: "JAVASCRIPT DEVELOPMENT",
      description: "Exploring JavaScript fundamentals, DOM manipulation, and interactive websites."
    },
    {
      stage: "Stage 4",
      title: "FUTURE DEVELOPMENT GOALS",
      description: "Improving frontend skills, building real-world projects, and exploring advanced web development."
    }
  ],

  projects: []
};


/* 2. HELPER FUNCTION */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];


/* 3. MOBILE NAVIGATION */

const menuToggle = $("#menu-toggle");
const mainNav = $("#main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  $$(".nav-link", mainNav).forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/* 4. ACTIVE NAVIGATION ON SCROLL */

const sections = $$("main section[id]");
const navLinks = $$(".nav-link");

function updateActiveNavigation() {
  let currentSection = "home";

  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;

    if (top <= window.innerHeight * 0.4) {
      currentSection = section.id;
    }
  });

  navLinks.forEach(link => {
    const active = link.dataset.section === currentSection;

    link.classList.toggle("active", active);

    if (active) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();


/* 5. SCROLL REVEAL ANIMATIONS */

const revealElements = $$(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}


/* 6. HERO TYPING EFFECT */

const typingElement = $("#typing-text");

const typingWords = [
  "Student Developer",
  "Frontend Enthusiast",
  "Creative Problem Solver",
  "Future Software Engineer"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
  if (!typingElement) return;

  const currentWord = typingWords[wordIndex];

  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  typingElement.textContent =
    currentWord.substring(0, characterIndex);

  let delay = deleting ? 45 : 90;

  if (!deleting && characterIndex === currentWord.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
    delay = 400;
  }

  setTimeout(typeEffect, delay);
}

if (typingElement) {
  typeEffect();
}


/* 7. GITHUB AND LINKEDIN LINKS */

function setSocialLinks() {
  $$(".js-github-link").forEach(link => {
    link.href = PORTFOLIO_CONFIG.socials.github.url;
  });

  $$(".js-linkedin-link").forEach(link => {
    if (PORTFOLIO_CONFIG.socials.linkedin.url) {
      link.href = PORTFOLIO_CONFIG.socials.linkedin.url;
    } else {
      link.removeAttribute("href");
      link.addEventListener("click", event => {
        event.preventDefault();
        showToast("LinkedIn profile link will be added soon.");
      });
    }
  });

  $$(".js-github-label").forEach(label => {
    label.textContent = PORTFOLIO_CONFIG.socials.github.label;
  });

  $$(".js-linkedin-label").forEach(label => {
    label.textContent = PORTFOLIO_CONFIG.socials.linkedin.url
      ? PORTFOLIO_CONFIG.socials.linkedin.label
      : "LinkedIn link coming soon";
  });
}

setSocialLinks();


/* 8. RESUME LINKS */

$$(".js-resume-link").forEach(link => {
  link.href = PORTFOLIO_CONFIG.resume.path;
});


/* 9. LEARNING JOURNEY */

function renderJourney() {
  const timeline = $("#timeline-items");

  if (!timeline || !PORTFOLIO_CONFIG.journey.length) return;

  timeline.innerHTML = PORTFOLIO_CONFIG.journey.map((item, index) => `
    <article class="timeline-item reveal">
      <div class="timeline-node" aria-hidden="true">
        <span>${String(index + 1).padStart(2, "0")}</span>
      </div>

      <div class="timeline-card glass-card">
        <span class="stage-tag mono-label">${item.stage}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    </article>
  `).join("");

  $$(".reveal", timeline).forEach(element => {
    element.classList.add("visible");
  });
}

renderJourney();


/* 10. PROJECT SHOWCASE */

function renderProjects() {
  const container = $("#projects-container");

  if (!container || !PORTFOLIO_CONFIG.projects.length) return;

  container.innerHTML = PORTFOLIO_CONFIG.projects.map(project => `
    <article class="project-card glass-card reveal">
      <div class="project-content">
        <h3>${project.title}</h3>
        <p>${project.description}</p>

        <div class="project-tags">
          ${(project.tags || []).map(tag =>
            `<span class="project-tag">${tag}</span>`
          ).join("")}
        </div>

        <div class="project-links">
          ${project.repoUrl
            ? `<a href="${project.repoUrl}" target="_blank"
                rel="noopener noreferrer">GitHub</a>`
            : ""}

          ${project.liveUrl
            ? `<a href="${project.liveUrl}" target="_blank"
                rel="noopener noreferrer">Live Demo</a>`
            : ""}
        </div>
      </div>
    </article>
  `).join("");
}

renderProjects();


/* 11. INTERACTIVE CARD GLOW */

$$(".interactive-card").forEach(card => {
  card.addEventListener("mousemove", event => {
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
});


/* 12. CURSOR SPOTLIGHT */

const spotlight = $("#cursor-spotlight");

if (spotlight && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", event => {
    spotlight.style.left = `${event.clientX}px`;
    spotlight.style.top = `${event.clientY}px`;
  });
}


/* 13. PARTICLE BACKGROUND */

const canvas = $("#particle-canvas");
const context = canvas ? canvas.getContext("2d") : null;

let particles = [];
let animationFrame;

function createParticles() {
  if (!canvas || !context) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const count = Math.min(
    65,
    Math.floor((canvas.width * canvas.height) / 18000)
  );

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.8 + 0.5,
    speed: Math.random() * 0.35 + 0.1
  }));
}

function animateParticles() {
  if (!canvas || !context) return;

  context.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(particle => {
    particle.y -= particle.speed;

    if (particle.y < 0) {
      particle.y = canvas.height;
      particle.x = Math.random() * canvas.width;
    }

    context.beginPath();
    context.arc(
      particle.x,
      particle.y,
      particle.radius,
      0,
      Math.PI * 2
    );

    context.fillStyle = "rgba(0, 229, 255, 0.5)";
    context.fill();
  });

  animationFrame = requestAnimationFrame(animateParticles);
}

if (canvas && context) {
  createParticles();

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    animateParticles();
  }

  window.addEventListener("resize", () => {
    cancelAnimationFrame(animationFrame);
    createParticles();

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animateParticles();
    }
  });
}


/* 14. TIMELINE SCROLL PROGRESS */

function updateTimelineProgress() {
  const timeline = $("#journey-timeline");
  const progress = $("#timeline-progress");

  if (!timeline || !progress) return;

  const rect = timeline.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  const total = rect.height + windowHeight * 0.5;
  const travelled = windowHeight * 0.7 - rect.top;

  const percentage = Math.max(
    0,
    Math.min(100, (travelled / total) * 100)
  );

  progress.style.height = `${percentage}%`;
}

window.addEventListener("scroll", updateTimelineProgress);
updateTimelineProgress();


/* 15. CONTACT FORM */

const contactForm = $("#contact-form");

function setFieldError(id, message) {
  const errorElement = $(`#error-${id}`);
  const input = $(`#contact-${id}`);

  if (errorElement) errorElement.textContent = message;

  if (input) {
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }
}

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = $("#contact-name").value.trim();
    const email = $("#contact-email").value.trim();
    const subject = $("#contact-subject").value.trim();
    const message = $("#contact-message").value.trim();

    let valid = true;

    ["name", "email", "subject", "message"].forEach(field => {
      setFieldError(field, "");
    });

    if (!name) {
      setFieldError("name", "Please enter your name.");
      valid = false;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError("email", "Please enter a valid email address.");
      valid = false;
    }

    if (!subject) {
      setFieldError("subject", "Please enter a subject.");
      valid = false;
    }

    if (!message) {
      setFieldError("message", "Please enter your message.");
      valid = false;
    }

    const status = $("#form-status");

    if (!valid) {
      if (status) status.textContent = "Please correct the highlighted fields.";
      return;
    }

    if (
      !PORTFOLIO_CONFIG.contactEmail ||
      PORTFOLIO_CONFIG.contactEmail === "your-email@example.com"
    ) {
      if (status) {
        status.textContent = "Please configure your contact email in script.js.";
      }
      return;
    }

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    if (status) {
      status.textContent = "Opening your email application...";
    }

    window.location.href =
      `mailto:${PORTFOLIO_CONFIG.contactEmail}` +
      `?subject=${mailSubject}&body=${mailBody}`;
  });
}


/* 16. BACK TO TOP BUTTONS */

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

const floatingTop = $("#floating-top-btn");
const footerTop = $("#back-to-top-footer");

if (floatingTop) {
  floatingTop.addEventListener("click", scrollToTop);
}

if (footerTop) {
  footerTop.addEventListener("click", scrollToTop);
}

window.addEventListener("scroll", () => {
  if (floatingTop) {
    floatingTop.classList.toggle("show", window.scrollY > 500);
  }
});


/* 17. TOAST NOTIFICATION */

function showToast(message) {
  const toast = $("#toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}


/* 18. HEADER SCROLL EFFECT */

const siteHeader = $("#site-header");

window.addEventListener("scroll", () => {
  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", window.scrollY > 30);
  }
});


/* 19. PAGE LOADED */

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-loaded");
});

console.log("🚀 Chintha Sivanandini Portfolio Loaded Successfully!");
