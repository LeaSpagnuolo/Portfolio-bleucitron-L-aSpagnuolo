// Interactions du portfolio Bleu Citron
const projects = {
  ardentes: {
    title: "LES ARDENTES",
    role: "STAGE — COMMUNICATION & CAMPING · LIÈGE · JANVIER À JUILLET 2026",
    description: "Au Camping des Ardentes, j’ai participé à la communication d’une expérience à part entière du festival. Community management, création de contenus, coordination et réflexion autour de l’expérience festivaliers : un stage très terrain, au rythme du festival.",
    tags: ["Community management", "Création de contenu", "Festival", "Coordination"],
    videoFile: "ardentes-video.mov",
    images: ["ardente-01.jpeg", "ardentes-02.jpg", "ardentes-03.jpg", "ardentes-04.JPG"]
  },
  theroof: {
    title: "THE ROOF",
    role: "COMMUNICATION & IDENTITÉ ÉVÉNEMENTIELLE · MONS · 2026",
    description: "The Roof est un concept événementiel dédié à la musique électronique. L’univers s’inspire des scènes house et techno, avec des formats Rave & Run et Open Air. Je participe à construire son identité, sa direction artistique et sa communication.",
    tags: ["Événement électro & sportif", "Rave & Run", "Open Air", "Communication"],
    images: ["the-roof-logo.png"]
  },
  conception: {
    title: "LA CONCEPTION",
    role: "COMMUNICATION & OPERATIONS · BRUXELLES · AVRIL 2025",
    description: "La Conception est un événement qui fait dialoguer la mode et la musique. J’ai imaginé ce concept et participé à sa communication et à sa coordination, en réunissant plus de 200 visiteurs, 30 mannequins et 9 créateurs autour d’un même univers.",
    tags: ["Événement mode & musique", "Communication", "Coordination", "Production"],
    video: "JKFGwq4qybk",
    images: []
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
    description: "Dansaert Athletics est une salle de sport bruxelloise où je participe à la vie quotidienne de la structure. En parallèle du contact avec les membres, je contribue à sa communication, notamment par la création et la publication de stories pour ses réseaux sociaux.",
    tags: ["Salle de sport", "Communication", "Stories", "Réseaux sociaux"],
    images: ["dansaert-01.jpg"]
  }
};

const modal = document.querySelector("#project-modal");
// Le dialogue est déplacé directement dans body pour éviter les contextes de superposition
// créés par les sections et garantir un vrai fond opaque sur toute la fenêtre.
if (modal && modal.parentElement !== document.body) document.body.append(modal);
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
  modal.querySelector(".modal-panel").dataset.project = key;
  description.textContent = project.description;
  tags.replaceChildren(...project.tags.map((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    return span;
  }));
  gallery.replaceChildren();
  const photoGrid = project.videoFile ? document.createElement("div") : gallery;
  if (project.videoFile) photoGrid.className = "ardentes-photo-grid";
  gallery.dataset.count = String(project.images.length);
  gallery.className = `modal-gallery gallery-${key}`;
  if (project.videoFile) {
    const videoWrap = document.createElement("div");
    videoWrap.className = "project-video project-video-file";
    const video = document.createElement("video");
    video.src = `assets/media/${project.videoFile}`;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.poster = "assets/interview-event.jpg";
    video.setAttribute("aria-label", `${project.title} — vidéo portrait`);
    video.addEventListener("error", () => {
      if (!video.dataset.triedRoot) {
        video.dataset.triedRoot = "true";
        video.src = `assets/${project.videoFile}`;
        video.load();
      } else {
        videoWrap.classList.add("media-unavailable");
      }
    });
    videoWrap.append(video);
    gallery.append(videoWrap);
  }
  if (project.video) {
    const video = document.createElement("div");
    video.className = "project-video";
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(project.video)}`;
    iframe.title = `${project.title} — vidéo du projet`;
    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    video.append(iframe);
    gallery.append(video);
  }
  project.images.forEach((filename, index) => {
    const img = document.createElement("img");
    img.src = `assets/media/${filename}`;
    img.alt = `${project.title} — visuel ${index + 1}`;
    img.loading = "eager";
    img.decoding = "async";
    img.dataset.filename = filename;
    img.style.aspectRatio = "auto";
    img.onerror = () => {
      if (!img.dataset.triedRoot) {
        img.dataset.triedRoot = "true";
        img.src = `assets/${filename}`;
        return;
      }
      const fallback = document.createElement("div");
      fallback.className = "media-fallback";
      fallback.textContent = `PHOTO NON CHARGÉE · ${filename}`;
      fallback.setAttribute("role", "img");
      fallback.setAttribute("aria-label", `Fichier média introuvable : ${filename}`);
      img.replaceWith(fallback);
      gallery.classList.add("has-missing-media");
    };
    photoGrid.append(img);
  });
  if (project.videoFile) gallery.append(photoGrid);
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

// Duplication du bandeau pour un défilement fluide sur toute la largeur.
document.querySelectorAll(".ticker div").forEach((ticker) => {
  if (!ticker.dataset.looped) {
    ticker.innerHTML = `${ticker.innerHTML} ${ticker.innerHTML}`;
    ticker.dataset.looped = "true";
  }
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


// Compatibilité des chemins médias : essaie assets/media/ si le fichier n'est pas à la racine de assets/.
document.querySelectorAll("img").forEach((img) => {
  if (img.closest(".modal-gallery")) return;
  img.addEventListener("error", () => {
    if (img.dataset.pathFallback) return;
    img.dataset.pathFallback = "true";
    const clean = img.getAttribute("src").replace(/^\.\//, "");
    const filename = clean.split("/").pop();
    img.src = clean.startsWith("assets/media/") ? `assets/${filename}` : `assets/media/${filename}`;
  });
});
