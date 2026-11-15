// ============================================================
// PROJECT DATA
// ============================================================

const projects = [
  {
    id: 1,
    name: "Ketegi POS",
    category: "Point of Sale",
    description:
      "A point-of-sale system for managing sales, inventory, products, receipts, and payment workflows, including M-Pesa integration.",
    technologies: ["React", "Express.js", "PostgreSQL"],
    screenshot: "/assets/images/projects/ketegi-pos.png",
    theme: "pos",
    github: "https://github.com/Teddy-1001",
    live: "https://ketegi-pos.vercel.app/",
    featured: true,
  },

  {
    id: 2,
    name: "Kodi.com",
    category: "Property Management",
    description:
      "A rent management platform that helps landlords manage properties, organize tenants, track rent payments, and process M-Pesa transactions.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    screenshot: "/assets/images/projects/kodi-dashboard.png",
    theme: "kodi",
    github: "https://github.com/Teddy-1001",
    live: "https://kodi-com.vercel.app/",
    featured: true,
  },

  {
    id: 3,
    name: "Masangala Wears",
    category: "E-commerce",
    description:
      "A modern online fashion store featuring product collections, shopping cart functionality, wishlists, and customer accounts.",
    technologies: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    screenshot: "/assets/images/projects/masangala-wears.png",
    theme: "wears",
    github: "https://github.com/Teddy-1001",
    live: "https://masangala-wears.vercel.app/",
    featured: true,
  },

  {
    id: 4,
    name: "ACK St Phillips Website",
    category: "Church Website",
    description:
      "A modern church website for ACK St. Phillips Roadblock, Eldoret, providing worship schedules, sermons, ministries, announcements, events, and parish information.",
    technologies: [
      "HTML",
      "Tailwind CSS",
      "JavaScript",
      "EJS",
      "Express.js",
    ],
    screenshot: "/assets/images/projects/ack-st-phillips.png",
    theme: "church",
    github: "https://github.com/Teddy-1001",
    live: "https://ackstphillipschurch.vercel.app/",
    featured: true,
  },
  {
    id: 5,
    name: "Webo Dental",
    category: "Dental Website",
    description:
      "Webo Dental Clinic is a modern, patient‑friendly website designed to make booking dental services simple and stress‑free. Built with a clean Tailwind CSS layout",
    technologies: [
      "HTML",
      "Tailwind CSS",
      "JavaScript",
      "EJS",
      "Express.js",
    ],
    screenshot: "/assets/images/projects/webo-dental.png",
    theme: "dental",
    github: "https://github.com/Teddy-1001",
    live: "https://webo-dental.vercel.app/",
    featured: true,
  }
];


// ============================================================
// DOM ELEMENTS
// ============================================================

const projectsGrid = document.getElementById("projects-grid");

const featuredProjectsGrid = document.getElementById(
  "featured-projects-grid"
);

const filtersContainer = document.getElementById("project-filters");

const projectCount = document.getElementById("project-count");

const emptyState = document.getElementById("empty-state");

let activeFilter = "all";


// ============================================================
// PROJECT THEMES
// ============================================================

const themes = {
  pos: {
    number: "01",
    badge: "bg-[#EE5954]/10 text-[#EE5954]",
    accent: "#EE5954",
  },

  kodi: {
    number: "02",
    badge: "bg-white/10 text-white",
    accent: "#FFFFFF",
  },

  wears: {
    number: "03",
    badge: "bg-neutral-200 text-neutral-800",
    accent: "#171717",
  },

  church: {
    number: "04",
    badge: "bg-ack-purple/10 text-ack-purple",
    accent: "#56358C",
  },
};


// ============================================================
// PROJECT CARD
// ============================================================

function createFeaturedProjectCard(project) {
  const theme = themes[project.theme] || themes.pos;

  const technologies = project.technologies
    .map(
      (technology) => `
        <span class="rounded-full bg-neutral-900 px-3 py-1.5 text-xs font-medium text-neutral-200 cursor-pointer">
          ${technology}
        </span>
      `
    )
    .join("");

  return `
    <article
      class="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#050505] bg-[#050505] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
    >

      <!-- PROJECT IMAGE -->
      <div class="relative aspect-[16/10] overflow-hidden bg-neutral-100">

        <img
          src="${project.screenshot}"
          alt="${project.name} project screenshot"
          class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          onerror="this.onerror=null; this.src='https://placehold.co/800x500/f5f5f5/737373?text=Project+Preview';"
        />

        <!-- IMAGE OVERLAY -->
        <div
          class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70"
        ></div>


        <!-- CATEGORY -->
        <span
          class="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-medium text-white backdrop-blur-md"
        >
          ${project.category}
        </span>

        <!-- EXTERNAL LINK -->
        ${
          project.live
            ? `
              <a
                href="${project.live}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit ${project.name}"
                class="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-900 transition-all duration-300 hover:scale-110 hover:bg-neutral-900 hover:text-white"
              >
                <i class="fa-solid fa-arrow-up-right-from-square text-sm"></i>
              </a>
            `
            : ""
        }

      </div>


      <!-- PROJECT CONTENT -->
      <div class="flex flex-1 flex-col p-6">

        <!-- PROJECT TITLE -->
        <div class="mb-3 flex items-start justify-between gap-4">

          <div>
            <h3
              class="text-xl font-bold tracking-tight text-neutral-200 transition-colors duration-300 group-hover:text-accent"
            >
              ${project.name}
            </h3>

            <p class="mt-1 text-xs font-medium uppercase tracking-wider text-neutral-400">
              ${project.category}
            </p>
          </div>

          <span
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 transition-all duration-300 group-hover:bg-accent group-hover:text-neutral-900"
          >
            <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
          </span>

        </div>


        <!-- DESCRIPTION -->
        <p class="mb-6 flex-1 text-sm leading-7 text-neutral-300">
          ${project.description}
        </p>


        <!-- TECHNOLOGIES -->
        <div class="mb-6 flex flex-wrap gap-2">
          ${technologies}
        </div>


        <!-- DIVIDER -->
        <div class="mb-5 h-px w-full bg-neutral-600"></div>


        <!-- PROJECT LINKS -->
        <div class="flex items-center justify-between gap-3">

          <a
            href="${project.github}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-sm font-semibold text-neutral-300 transition-colors duration-300 hover:text-accent"
          >
            <i class="fa-brands fa-github text-lg"></i>
            Source Code
          </a>

          ${
            project.live
              ? `
                <a
                  href="${project.live}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-accent hover:text-neutral-900"
                >
                  View Project
                  <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </a>
              `
              : `
                <span class="rounded-full bg-neutral-100 px-4 py-2.5 text-xs font-semibold text-neutral-400">
                  Coming Soon
                </span>
              `
          }

        </div>

      </div>

    </article>
  `;
}


// ============================================================
// CONTINUOUS FEATURED PROJECT CAROUSEL
// ============================================================

let marqueeAnimation = null;
let marqueePosition = 0;
let marqueeSpeed = 18;
let previousFrameTime = 0;
let isMarqueePaused = false;
let marqueeResizeTimeout = null;
let marqueeLoopDistance = 0;

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;


// ============================================================
// GET FEATURED PROJECTS
// ============================================================

function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}


// ============================================================
// DETERMINE VISIBLE CARDS
// ============================================================

function getFeaturedVisibleCards() {
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 768) return 2;

  return 3;
}


// ============================================================
// RENDER FEATURED CAROUSEL
// ============================================================

function renderFeaturedProject() {
  if (!featuredProjectsGrid) return;

  cancelAnimationFrame(marqueeAnimation);

  const featuredProjects = getFeaturedProjects();

  if (!featuredProjects.length) {
    featuredProjectsGrid.innerHTML = "";
    return;
  }

  const repeatedProjects = [
    ...featuredProjects,
    ...featuredProjects,
  ];

  featuredProjectsGrid.innerHTML = `
    <div
      id="featured-carousel-track"
      class="flex w-max gap-6 will-change-transform"
    >

      ${repeatedProjects
        .map(
          (project) => `
            <div class="featured-carousel-item shrink-0">
              ${createFeaturedProjectCard(project)}
            </div>
          `
        )
        .join("")}

    </div>
  `;

  marqueePosition = 0;
  previousFrameTime = 0;

  updateMarqueeCardWidths();

  const track = document.getElementById(
    "featured-carousel-track"
  );

  track.style.transform = "translate3d(0, 0, 0)";

  if (!prefersReducedMotion && !isMarqueePaused) {
    startContinuousMarquee();
  }
}


// ============================================================
// RESPONSIVE CARD WIDTHS
// ============================================================

function updateMarqueeCardWidths() {
  if (!featuredProjectsGrid) return;

  const track = document.getElementById(
    "featured-carousel-track"
  );

  if (!track) return;

  const featuredProjects = getFeaturedProjects();

  const visibleCards = getFeaturedVisibleCards();

  const gap = 24;

  const viewportWidth = featuredProjectsGrid.clientWidth;

  const cardWidth =
    (viewportWidth - gap * (visibleCards - 1)) /
    visibleCards;

  track.querySelectorAll(".featured-carousel-item").forEach(
    (item) => {
      item.style.width = `${cardWidth}px`;
    }
  );

  // Calculate exact loop distance using the second set.
  const secondSetFirstCard = track.children[
    featuredProjects.length
  ];

  if (secondSetFirstCard) {
    marqueeLoopDistance =
      secondSetFirstCard.getBoundingClientRect().left -
      track.getBoundingClientRect().left;
  }
}


// ============================================================
// CONTINUOUS ANIMATION
// ============================================================

function animateMarquee(timestamp) {
  if (isMarqueePaused || prefersReducedMotion) return;

  if (!previousFrameTime) {
    previousFrameTime = timestamp;
  }

  const deltaTime = Math.min(
    timestamp - previousFrameTime,
    50
  );

  previousFrameTime = timestamp;

  const track = document.getElementById(
    "featured-carousel-track"
  );

  if (!track || !marqueeLoopDistance) return;

  // Move continuously.
  marqueePosition += marqueeSpeed * (deltaTime / 1000);

  // Seamless looping.
  marqueePosition %= marqueeLoopDistance;

  track.style.transform =
    `translate3d(-${marqueePosition}px, 0, 0)`;

  marqueeAnimation = requestAnimationFrame(animateMarquee);
}


// ============================================================
// START ANIMATION
// ============================================================

function startContinuousMarquee() {
  if (prefersReducedMotion || isMarqueePaused) return;

  cancelAnimationFrame(marqueeAnimation);

  previousFrameTime = 0;

  marqueeAnimation = requestAnimationFrame(animateMarquee);
}


// ============================================================
// PAUSE AND RESUME
// ============================================================

function pauseMarquee() {
  if (isMarqueePaused) return;

  isMarqueePaused = true;

  cancelAnimationFrame(marqueeAnimation);
}


function resumeMarquee() {
  if (!isMarqueePaused) return;

  isMarqueePaused = false;

  previousFrameTime = 0;

  startContinuousMarquee();
}


// ============================================================
// HOVER EVENTS
// ============================================================

if (featuredProjectsGrid) {
  featuredProjectsGrid.addEventListener(
    "mouseenter",
    pauseMarquee
  );

  featuredProjectsGrid.addEventListener(
    "mouseleave",
    resumeMarquee
  );

  // Keyboard accessibility.
  featuredProjectsGrid.addEventListener(
    "focusin",
    pauseMarquee
  );

  featuredProjectsGrid.addEventListener(
    "focusout",
    (event) => {
      if (
        !featuredProjectsGrid.contains(event.relatedTarget)
      ) {
        resumeMarquee();
      }
    }
  );
}


// ============================================================
// RESPONSIVE RESIZING
// ============================================================

window.addEventListener("resize", () => {
  clearTimeout(marqueeResizeTimeout);

  marqueeResizeTimeout = setTimeout(() => {
    cancelAnimationFrame(marqueeAnimation);

    updateMarqueeCardWidths();

    if (marqueeLoopDistance > 0) {
      marqueePosition %= marqueeLoopDistance;
    }

    const track = document.getElementById(
      "featured-carousel-track"
    );

    if (track) {
      track.style.transform =
        `translate3d(-${marqueePosition}px, 0, 0)`;
    }

    previousFrameTime = 0;

    if (!isMarqueePaused && !prefersReducedMotion) {
      startContinuousMarquee();
    }
  }, 200);
});


// ============================================================
// PROJECT FILTERS
// ============================================================

function renderFilters() {
  if (!filtersContainer) return;

  const categories = [
    "all",
    ...new Set(projects.map((project) => project.category)),
  ];

  filtersContainer.innerHTML = categories
    .map((category) => {
      const isActive = activeFilter === category;

      const label =
        category === "all" ? "All Projects" : category;

      return `
        <button
          type="button"
          data-filter="${category}"
          class="rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] ${
            isActive
              ? "border-neutral-900 bg-neutral-900 text-white"
              : "border-neutral-200 bg-gray-900 text-neutral-100 hover:border-neutral-300 hover:text-neutral-200"
          }"
          aria-pressed="${isActive}"
        >
          ${label}
        </button>
      `;
    })
    .join("");
}


// ============================================================
// RENDER PROJECTS
// ============================================================

function renderProjects() {
  if (!projectsGrid) return;

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  // Update project count.
  if (projectCount) {
    projectCount.textContent = filteredProjects.length;
  }

  // Empty state.
  if (!filteredProjects.length) {
    projectsGrid.innerHTML = "";

    if (emptyState) {
      emptyState.classList.remove("hidden");
    }

    return;
  }

  if (emptyState) {
    emptyState.classList.add("hidden");
  }

  // Render project cards.
  projectsGrid.innerHTML = filteredProjects
    .map((project) => createFeaturedProjectCard(project))
    .join("");
}


// ============================================================
// FILTER CLICK EVENTS
// ============================================================

if (filtersContainer) {
  filtersContainer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");

    if (!button) return;

    activeFilter = button.dataset.filter;

    renderFilters();
    renderProjects();
  });
}


// ============================================================
// INITIALIZE PROJECTS
// ============================================================

function initializeProjects() {
  renderFilters();
  renderProjects();
  renderFeaturedProject();
}


// ============================================================
// CURRENT YEAR
// ============================================================

const currentYear = document.getElementById("current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


// ============================================================
// INITIALIZE
// ============================================================

initializeProjects();