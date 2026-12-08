// Interactions du portfolio Bleu Citron
const projects = {
  ardentes: {
    title: "LES ARDENTES",
    role: "STAGE — COMMUNICATION & CAMPING · LIÈGE · JANVIER À JUILLET 2026",
    description: "Au Camping des Ardentes, j’ai participé à la communication d’une expérience à part entière du festival. Community management, création de contenus, coordination et réflexion autour de l’expérience festivaliers : un stage très terrain, au rythme du festival.",
    tags: ["Community management", "Création de contenu", "Festival", "Coordination"],
    videoShort: "sPxFTwQtieg",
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

// Essaie plusieurs emplacements et variantes d'extension/casse pour les médias ajoutés sur GitHub.
function mediaCandidates(filename) {
  const aliases = {
    "ardente-01.jpeg": ["ardentes-01.jpeg", "ardentes-01.jpg", "ardente-01.jpg", "ardentes-1.jpeg", "ardente-1.jpeg"],
    "ardentes-02.jpg": ["ardente-02.jpg", "ardentes-02.jpeg"],
    "ardentes-03.jpg": ["ardente-03.jpg", "ardentes-03.jpeg"],
    "ardentes-04.JPG": ["ardente-04.jpg", "ardentes-04.jpg", "ardentes-04.jpeg"]
  };
  const variants = [filename, ...(aliases[filename] || [])];
  const expanded = variants.flatMap((variant) => {
    const stem = variant.replace(/\.(jpe?g|png|webp)$/i, "");
    const ext = (variant.match(/\.[^.]+$/) || [""])[0];
    const extensions = [...new Set([ext, ".jpg", ".jpeg", ".JPG", ".JPEG", ".png", ".PNG"])].filter(Boolean);
    return extensions.flatMap((extension) => [`${stem}${extension}`, `${stem.toLowerCase()}${extension.toLowerCase()}`]);
  });
  const stem = filename.replace(/\.(jpe?g|png|webp)$/i, "");
  const ext = (filename.match(/\.[^.]+$/) || [""])[0];
  const extensions = [...new Set([ext, ".jpg", ".jpeg", ".JPG", ".JPEG", ".png", ".PNG"])].filter(Boolean);
  const names = [...new Set(extensions.flatMap((extension) => [`${stem}${extension}`, `${stem.toLowerCase()}${extension.toLowerCase()}`]))];
  const allNames = [...new Set([...expanded, ...names])];
  return [...new Set(allNames.flatMap((name) => [`/assets/media/${name}`, `/assets/${name}`, `assets/media/${name}`, `assets/${name}`]))];
}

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
  const photoGrid = project.videoShort ? document.createElement("div") : gallery;
  if (project.videoShort) photoGrid.className = "ardentes-photo-grid";
  gallery.dataset.count = String(project.images.length);
  gallery.className = `modal-gallery gallery-${key}`;
  if (project.videoShort) {
    const videoWrap = document.createElement("div");
    videoWrap.className = "project-video project-video-vertical";
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(project.videoShort)}?playsinline=1&rel=0&enablejsapi=1&mute=1`;
    iframe.title = `${project.title} — vidéo verticale`;
    iframe.className = "project-video-vertical-frame";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    videoWrap.append(iframe);
    gallery.append(videoWrap);
  }
  if (project.video) {
    const video = document.createElement("div");
    video.className = "project-video";
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(project.video)}?playsinline=1&rel=0`;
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
    const candidates = mediaCandidates(filename);
    img.dataset.mediaCandidate = "0";
    img.src = candidates[0];
    img.alt = `${project.title} — visuel ${index + 1}`;
    img.loading = "eager";
    img.decoding = "async";
    img.dataset.filename = filename;
    img.style.aspectRatio = "auto";
    img.onerror = () => {
      const next = Number(img.dataset.mediaCandidate || 0) + 1;
      if (next < candidates.length) {
        img.dataset.mediaCandidate = String(next);
        img.src = candidates[next];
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
  if (project.videoShort) gallery.append(photoGrid);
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
  const filename = img.getAttribute("src").split("/").pop();
  const candidates = mediaCandidates(filename);
  img.dataset.mediaCandidate = "0";
  img.addEventListener("error", () => {
    const next = Number(img.dataset.mediaCandidate || 0) + 1;
    if (next < candidates.length) {
      img.dataset.mediaCandidate = String(next);
      img.src = candidates[next];
    }
  });
});


// Onglet latéral « Découvre-moi en musique ».
const musicTab = document.querySelector('#music-tab');
const musicDrawer = document.querySelector('#music-drawer');
const musicClose = document.querySelector('#music-close');
function setMusicDrawer(open) {
  if (!musicTab || !musicDrawer) return;
  musicDrawer.classList.toggle('is-open', open);
  musicDrawer.setAttribute('aria-hidden', String(!open));
  musicTab.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('music-open', open);
}
musicTab?.addEventListener('click', () => setMusicDrawer(!musicDrawer.classList.contains('is-open')));
musicClose?.addEventListener('click', () => setMusicDrawer(false));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMusicDrawer(false); });

// Les vidéos YouTube démarrent avec le son uniquement pendant le survol/focus du cadre.
// Elles sont mises en pause et coupées dès que le cadre quitte le viewport ou perd le survol.
(function setupHoverVideoSound() {
  const heroFrame = document.querySelector('.hero-video-embed');
  if (!heroFrame) return;
  let apiReady = false;
  const players = new Map();
  const active = new Set();
  const frameToPlayer = new WeakMap();
  function loadApi() {
    if (window.YT?.Player) { apiReady = true; initPlayers(); return; }
    if (document.querySelector('script[data-youtube-iframe-api]')) return;
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.dataset.youtubeIframeApi = 'true';
    document.head.append(tag);
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { previous?.(); apiReady = true; initPlayers(); };
  }
  function attachFrame(frame) {
    if (!frame || frame.dataset.soundReady) return;
    frame.dataset.soundReady = 'true';
    const start = () => {
      const player = frameToPlayer.get(frame);
      if (!player) return;
      active.add(frame);
      try { player.unMute(); player.setVolume(75); player.playVideo(); } catch (_) {}
    };
    const stop = () => {
      const player = frameToPlayer.get(frame);
      active.delete(frame);
      if (!player) return;
      try { player.mute(); player.pauseVideo(); } catch (_) {}
    };
    const host = frame.closest('.photo-video-hero, .project-video-vertical') || frame.parentElement;
    host.addEventListener('pointerenter', start);
    host.addEventListener('pointerleave', stop);
    host.addEventListener('focusin', start);
    host.addEventListener('focusout', stop);
    frame._stopHoverSound = stop;
    const visibility = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (!entry.isIntersecting) stop(); });
    }, { threshold: 0.12 });
    visibility.observe(host);
  }
  function initPlayers() {
    if (!apiReady) return;
    document.querySelectorAll('iframe.hero-video-embed, iframe.project-video-vertical-frame').forEach(frame => {
      if (frameToPlayer.has(frame)) return;
      if (!frame.id) frame.id = `yt-hover-${Math.random().toString(36).slice(2)}`;
      try {
        const player = new YT.Player(frame.id, { events: { onReady: event => { frameToPlayer.set(frame, event.target); event.target.mute(); attachFrame(frame); } } });
      } catch (_) {}
    });
  }
  // Hero is present at initial load; project iframe is registered when its modal opens.
  loadApi();
  const observer = new MutationObserver(() => {
    if (apiReady) initPlayers();
    const modal = document.querySelector('.project-modal');
    if (modal && !modal.classList.contains('is-open')) {
      document.querySelectorAll('iframe.project-video-vertical-frame').forEach(frame => frame._stopHoverSound?.());
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
})();
