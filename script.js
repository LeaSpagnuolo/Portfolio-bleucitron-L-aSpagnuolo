// Interactions du portfolio Bleu Citron
const projects = {
  ardentes: {
    title: "LES ARDENTES",
    role: "STAGE — COMMUNICATION & CONTENT · LIÈGE · JANVIER À JUILLET 2026",
    description: "Au Camping des Ardentes, j’ai participé à la communication d’une expérience à part entière du festival. Community management, création de contenus, coordination et réflexion autour de l’expérience festivaliers : un stage très terrain, au rythme du festival.",
    tags: ["Community management", "Création de contenu", "Festival", "Coordination"],
    images: ["ardentes-01.jpg", "ardentes-02.jpg", "ardentes-03.jpg", "ardentes-04.jpg"]
  },
  theroof: {
    title: "THE ROOF",
    role: "COMMUNICATION & IDENTITÉ ÉVÉNEMENTIELLE · MONS · 2026",
    description: "Accompagnement d’un projet événementiel dédié aux musiques électroniques. Travail sur la stratégie de marque, la direction artistique, les prises de parole et les contenus qui donnent le ton aux événements.",
    tags: ["Brand strategy", "Direction artistique", "Social media", "Événementiel"],
    images: ["the-roof-logo.png"]
  },
  conception: {
    title: "LA CONCEPTION",
    role: "COMMUNICATION & OPERATIONS · BRUXELLES · AVRIL 2025",
    description: "Un événement mode imaginé et coordonné de la communication à l’accueil du public. Le projet a réuni plus de 200 visiteurs, 30 mannequins et 9 créateurs.",
    tags: ["Communication", "Production", "Coordination", "Mode"],
    images: ["conception-01.jpg", "conception-02.jpg", "conception-03.jpg"]
  },
  chanteole: {
    title: "CHANT D’ÉOLE",
    role: "ÉQUIPE ÉVÉNEMENTIELLE · QUÉVY · 2025 — EN COURS",
    description: "Plus d’un an d’expérience au contact du public dans un domaine viticole belge. Accueil, service et attention portée à l’expérience visiteurs lors d’événements et de moments de réception.",
    tags: ["Accueil", "Hospitality", "Expérience public", "Événementiel"],
    images: ["chant-eole-01.jpg"]
  },
  dansaert: {
    title: "DANSAERT ATHLETICS",
    role: "VENTE & RELATION CLIENT · BRUXELLES",
    description: "Une expérience en boutique qui m’a appris à écouter, conseiller et m’adapter à des profils de clients différents, avec le sens du service et du détail.",
    tags: ["Relation client", "Conseil", "Retail"],
    images: ["dansaert-01.jpg"]
  }
};

const modal = document.querySelector("#project-modal");
const title = document.querySelector("#modal-title");
const kicker = document.querySelector("#modal-kicker");
const role = document.querySelector("#modal-role");
const description = document.querySelector("#modal-description");
const tags = document.querySelector("#modal-tags");
const gallery = document.querySelector("#modal-gallery");
let previousFocus = null;

function openProject(key) {
  const project = projects[key];
  if (!project || !modal) return;
  previousFocus = document.activeElement;
  kicker.textContent = "EXPÉRIENCE / " + String(Object.keys(projects).indexOf(key) + 1).padStart(2, "0");
  title.textContent = project.title;
  role.textContent = project.role;
  description.textContent = project.description;
  tags.replaceChildren(...project.tags.map((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    return span;
  }));
  gallery.replaceChildren();
  gallery.dataset.count = String(project.images.length);
  gallery.className = `modal-gallery gallery-${key}`;
  project.images.forEach((filename, index) => {
    const img = document.createElement("img");
    img.src = `assets/media/${filename}`;
    img.alt = `${project.title} — visuel ${index + 1}`;
    img.loading = "lazy";
    img.decoding = "async";
    img.onerror = () => img.remove();
    gallery.append(img);
  });
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function closeProject() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (previousFocus) previousFocus.focus();
}

document.querySelectorAll("[data-project]").forEach((item) => {
  item.addEventListener("click", () => openProject(item.dataset.project));
  item.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(item.dataset.project);
    }
  });
});
document.querySelectorAll("[data-close-modal]").forEach((item) => item.addEventListener("click", closeProject));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.classList.contains("is-open")) closeProject();
});

// Apparition progressive des éléments au défilement.
const items = document.querySelectorAll('.experience, .project-note, .skills-grid > div');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => { item.classList.add('reveal'); observer.observe(item); });
}
