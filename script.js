
/* ==========================================
   ADEEBA NOUSHEEN — PORTFOLIO 2026–2027
   Main JavaScript
========================================== */


/* 1. COPYRIGHT YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* 2. REDUCED MOTION */

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;


/* 3. SMOOTH NAVIGATION */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
  });
});


/* 4. REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll(
  "main section, .project-sheet, .about-binder"
);

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}


/* 5. ACTIVE NAVIGATION */

const pageSections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(
  '.topbar nav a[href^="#"], .topbar a[href^="#"]'
);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navigationLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  pageSections.forEach((section) => navObserver.observe(section));
}


/* 6. IMAGE LOADING EFFECT */

document.querySelectorAll(
  ".project-photo img, .dashboard-insert img"
).forEach((image) => {
  if (image.complete) {
    image.classList.add("image-loaded");
  } else {
    image.addEventListener("load", () => {
      image.classList.add("image-loaded");
    }, { once: true });
  }
});


/* 7. READING PROGRESS + BACK TO TOP */

const readingProgress = document.getElementById("readingProgress");
const backToTop = document.getElementById("backToTop");

function updateReadingProgress() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;

  if (readingProgress) {
    readingProgress.style.width = `${progress}%`;
  }

  if (backToTop) {
    backToTop.classList.toggle("show", window.scrollY > 500);
  }
}

window.addEventListener("scroll", updateReadingProgress, {
  passive: true
});

window.addEventListener("resize", updateReadingProgress);

updateReadingProgress();

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });
}


/* 8. CUSTOM CURSOR */

const finePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (finePointer) {
  const customCursor = document.createElement("div");
  const cursorDot = document.createElement("div");

  customCursor.className = "custom-cursor";
  cursorDot.className = "cursor-dot";

  customCursor.setAttribute("aria-hidden", "true");
  cursorDot.setAttribute("aria-hidden", "true");

  document.body.appendChild(customCursor);
  document.body.appendChild(cursorDot);

  document.body.classList.add("custom-cursor-enabled");

  window.addEventListener("mousemove", (event) => {
    customCursor.style.left = `${event.clientX}px`;
    customCursor.style.top = `${event.clientY}px`;

    cursorDot.style.left = `${event.clientX}px`;
    cursorDot.style.top = `${event.clientY}px`;

    if (event.target instanceof Element) {
      const interactive = event.target.closest(
        "a, button, .project-filter, .project-details-trigger"
      );

      customCursor.classList.toggle("cursor-hover", !!interactive);
      cursorDot.classList.toggle("cursor-hover", !!interactive);
    }
  });

  document.addEventListener("mouseleave", () => {
    customCursor.style.opacity = "0";
    cursorDot.style.opacity = "0";
  });

  document.addEventListener("mouseenter", () => {
    customCursor.style.opacity = "1";
    cursorDot.style.opacity = "1";
  });
}


/* 9. PROJECT CATEGORY FILTERS */

const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-sheet");

projectFilters.forEach((filterButton) => {
  filterButton.setAttribute(
    "aria-pressed",
    filterButton.dataset.filter === "all" ? "true" : "false"
  );

  filterButton.addEventListener("click", () => {
    const selectedCategory = filterButton.dataset.filter;

    if (!selectedCategory) return;

    /* Update active button */

    projectFilters.forEach((button) => {
      const isActive = button === filterButton;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    /* Show matching projects */

    projectCards.forEach((card) => {
      const cardCategory = card.dataset.category;

      const shouldShow =
        selectedCategory === "all" ||
        cardCategory === selectedCategory;

      card.hidden = !shouldShow;
    });
  });
});


/* ==========================================
   PROJECT POPUP — COMPLETE CASE STUDIES
========================================== */

const projectCaseStudies = {
  "TERRAFLUX": [
    {
      heading: "01 / THE PROBLEM SPACE",
      text: "Weather-related risks and disasters create challenges for communities that need timely information to understand changing conditions and prepare for emergencies."
    },
    {
      heading: "02 / THE PROJECT APPROACH",
      text: "TERRAFLUX is a weather risk and disaster response project developed as a digital solution. It brings together a React and TypeScript interface with Python and FastAPI backend technologies."
    },
    {
      heading: "03 / THE LEARNING",
      text: "This project provided hands-on experience with frontend and backend development, API integration and exploring how technology can support disaster management."
    }
  ],

  "KISAN MITRA": [
    {
      heading: "01 / THE PROBLEM SPACE",
      text: "Farmers need accessible information and practical support when identifying plant diseases and making farming decisions."
    },
    {
      heading: "02 / THE PROJECT APPROACH",
      text: "Kisan Mitra is an AI-powered farming companion designed for Android. It combines Kotlin, Jetpack Compose and AI integration to create a mobile experience for farming support."
    },
    {
      heading: "03 / THE LEARNING",
      text: "The project helped explore Android application development, building interfaces with Jetpack Compose and bringing AI-powered features into a mobile application."
    }
  ],

  "SMARTSPEND": [
    {
      heading: "01 / THE PROBLEM SPACE",
      text: "Tracking personal expenses and understanding spending habits can be difficult without a clear view of where money goes."
    },
    {
      heading: "02 / THE PROJECT APPROACH",
      text: "SmartSpend is an AI-powered personal expense tracker built using Python, machine learning, NLP, SQLite and scikit-learn."
    },
    {
      heading: "03 / THE LEARNING",
      text: "This project brought together programming, data handling and machine learning concepts to explore how intelligent features can support personal finance tracking."
    }
  ],

  "CRAVE METRICS": [
    {
      heading: "01 / THE PROBLEM SPACE",
      text: "Business sales data contains useful patterns, but raw information can be difficult to interpret without effective analysis and visualisation."
    },
    {
      heading: "02 / THE PROJECT APPROACH",
      text: "Crave Metrics is a data analytics project built with Excel and Power BI. It focuses on data cleaning, exploring sales information and presenting observations through an interactive dashboard."
    },
    {
      heading: "03 / THE LEARNING",
      text: "The project strengthened practical skills in data preparation, dashboard creation, data visualisation and communicating business observations through analytics."
    }
  ],

  "TAQWA": [
    {
      heading: "01 / THE PROJECT IDEA",
      text: "Taqwa is a mindful Islamic productivity platform designed to bring useful daily spiritual practices and resources together in one digital experience."
    },
    {
      heading: "02 / THE PROJECT APPROACH",
      text: "The platform brings together prayer timings, Quran listening, Dhikr tracking, Islamic guidance and daily spiritual productivity features. It is developed using Next.js, JavaScript, Firebase, Tailwind CSS and APIs."
    },
    {
      heading: "03 / THE LEARNING",
      text: "Building Taqwa provided experience in modern web application development, working with Firebase and APIs, and creating a connected digital experience around everyday user needs."
    }
  ],

  "VULNERABILITY ASSESSMENT": [
    {
      heading: "01 / THE SECURITY OBJECTIVE",
      text: "Understanding network exposure and identifying potential weaknesses are important steps in evaluating the security of systems and services."
    },
    {
      heading: "02 / THE PROJECT APPROACH",
      text: "This practical cybersecurity assessment explores network discovery, open-port identification, service enumeration and vulnerability scanning in a controlled lab environment using Nmap and OpenVAS."
    },
    {
      heading: "03 / THE LEARNING",
      text: "The exercise provided hands-on exposure to network reconnaissance and vulnerability assessment concepts using Nmap, OpenVAS, Kali Linux and VirtualBox."
    }
  ]
};


/* POPUP ELEMENTS */

const projectModal = document.getElementById("projectModal");
const modalClose = projectModal?.querySelector(".project-modal-close");
const modalOverlay = projectModal?.querySelector(".project-modal-overlay");

const modalTitle = document.getElementById("modalProjectTitle");

const modalSubtitle =
  document.getElementById("modalProjectSubtitle") ||
  projectModal?.querySelector(".modal-subtitle");

const modalTags = document.getElementById("modalProjectTags");
const modalStory = projectModal?.querySelector(".modal-story");

const modalLiveLink = document.getElementById("modalLiveLink");
const modalGithubLink = document.getElementById("modalGithubLink");

let previousTrigger = null;


/* ADD CASE STUDY CONTENT */

function displayProjectStory(projectName) {
  if (!modalStory) return;

  modalStory.replaceChildren();

  const sections = projectCaseStudies[projectName] || [];

  sections.forEach((section) => {
    const sectionBox = document.createElement("section");
    sectionBox.className = "modal-story-section";

    const heading = document.createElement("h3");
    heading.textContent = section.heading;

    const paragraph = document.createElement("p");
    paragraph.textContent = section.text;

    sectionBox.append(heading, paragraph);
    modalStory.appendChild(sectionBox);
  });
}


/* OPEN PROJECT POPUP */

function openProjectModal(button) {
  if (
    !projectModal ||
    !modalTitle ||
    !modalSubtitle ||
    !modalTags ||
    !modalStory
  ) return;

  const projectCard = button.closest(".project-sheet");
  if (!projectCard) return;

  previousTrigger = button;

  const titleElement = projectCard.querySelector("h3");
  const subtitleElement = projectCard.querySelector(".project-subtitle");

  const projectName = titleElement
    ? titleElement.textContent
        .replace(/\s+/g, " ")
        .trim()
        .replace(/[.]+$/, "")
        .toUpperCase()
    : "PROJECT";

  modalTitle.textContent = projectName;

  modalSubtitle.textContent = subtitleElement
    ? subtitleElement.textContent.trim()
    : "";

  /* TECHNOLOGY TAGS */

  modalTags.replaceChildren();

  projectCard.querySelectorAll(".project-tags span").forEach((tag) => {
    const tagItem = document.createElement("span");
    tagItem.textContent = tag.textContent.trim();
    modalTags.appendChild(tagItem);
  });

  /* CASE STUDY TEXT */

  displayProjectStory(projectName);

  /* PROJECT LINKS */

  const links = Array.from(
    projectCard.querySelectorAll(".project-actions a")
  );

  const github = links.find((link) =>
    link.href.includes("github.com")
  );

  const live = links.find((link) =>
    link.href.startsWith("http") &&
    !link.href.includes("github.com")
  );

  if (modalLiveLink) {
    if (live) {
      modalLiveLink.href = live.href;
      modalLiveLink.textContent = "VIEW LIVE PROJECT ↗";
      modalLiveLink.hidden = false;
      modalLiveLink.target = "_blank";
      modalLiveLink.rel = "noopener noreferrer";
    } else {
      modalLiveLink.hidden = true;
      modalLiveLink.removeAttribute("href");
    }
  }

  if (modalGithubLink) {
    if (github) {
      modalGithubLink.href = github.href;
      modalGithubLink.textContent = "VIEW SOURCE ON GITHUB ↗";
      modalGithubLink.hidden = false;
      modalGithubLink.target = "_blank";
      modalGithubLink.rel = "noopener noreferrer";
    } else {
      modalGithubLink.hidden = true;
      modalGithubLink.removeAttribute("href");
    }
  }

  /* SHOW POPUP */

  projectModal.hidden = false;
  projectModal.classList.add("active");
  projectModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  if (modalClose) modalClose.focus();
}


/* OPEN BUTTON EVENTS */

document.querySelectorAll(".project-details-trigger").forEach((button) => {
  button.addEventListener("click", () => {
    openProjectModal(button);
  });
});


/* CLOSE POPUP */

function closeProjectModal() {
  if (!projectModal || projectModal.hidden) return;

  projectModal.classList.remove("active");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  projectModal.hidden = true;

  if (previousTrigger) {
    previousTrigger.focus();
    previousTrigger = null;
  }
}

modalClose?.addEventListener("click", closeProjectModal);
modalOverlay?.addEventListener("click", closeProjectModal);


/* ESCAPE KEY */

document.addEventListener("keydown", (event) => {
  if (!projectModal || projectModal.hidden) return;

  if (event.key === "Escape") {
    closeProjectModal();
  }
});
