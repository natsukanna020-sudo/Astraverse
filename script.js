/* =========================================
   ASTRAVERSE — CHARACTER DATABASE 2.3
   Official Anime Fandom Website
========================================= */

const characters = [
  {
    id: "akihiko",
    characterCode: "AST-001",
    name: "Kannazuki Akihiko",
    category: "Featured",
    status: "Main Character",
    universe: "AKIHIKO Universe",
    image: "assets/characters/akihiko.png",
    tagline: "A quiet soul beneath the midnight sky.",
    overview: "A gentle and thoughtful individual who finds meaning in music and the stories surrounding him.",
    information: {
      Birthday: "October 31",
      Gender: "Male",
      Universe: "AKIHIKO Universe"
    },
    personality: ["Gentle", "Thoughtful", "Reserved"],
    story: "Behind his quiet expression lies a world filled with thoughts, dreams, and stories waiting to be told.",
    relationships: [],
    gallery: [],
    additionalSections: []
  },
  {
    id: "kensuke",
    characterCode: "AST-002",
    name: "Kensuke Akakura",
    category: "Featured",
    status: "Supporting Character",
    universe: "AKIHIKO Universe",
    image: "assets/characters/kensuke.png",
    tagline: "A dependable friend with a warm heart.",
    overview: "A caring and dependable individual who values the people closest to him.",
    information: {
      Gender: "Male",
      Universe: "AKIHIKO Universe"
    },
    personality: ["Caring", "Gentle", "Dependable"],
    story: "His presence brings warmth and reassurance to the people around him.",
    relationships: [],
    gallery: [],
    additionalSections: []
  },
  {
    id: "karina",
    characterCode: "AST-003",
    name: "Kannazuki Karina",
    category: "Featured",
    status: "Supporting Character",
    universe: "AKIHIKO Universe",
    image: "assets/characters/karina.png",
    tagline: "A cheerful spark in every story.",
    overview: "A lively and mischievous girl who loves getting attention, but always cares deeply about her family.",
    information: {
      Gender: "Female",
      Universe: "AKIHIKO Universe"
    },
    personality: ["Cheerful", "Mischievous", "Playful"],
    story: "Her energetic personality often brings unexpected moments into everyday life.",
    relationships: [],
    gallery: [],
    additionalSections: []
  },
  {
    id: "arata",
    characterCode: "AST-004",
    name: "Arata Akihiko Archibald",
    category: "Featured",
    status: "Main Character",
    universe: "Archibald Universe",
    image: "assets/characters/arata.png",
    tagline: "The little prince of a forgotten kingdom.",
    overview: "A young prince whose gentle nature and mysterious past make him an important part of the Archibald story.",
    information: {
      Gender: "Male",
      Universe: "Archibald Universe"
    },
    personality: ["Gentle", "Curious", "Kind"],
    story: "His journey is connected to a kingdom filled with secrets, memories, and royal legacy.",
    relationships: [],
    gallery: [],
    additionalSections: []
  },
  {
    id: "zeo",
    characterCode: "AST-005",
    name: "Zeo Archibald",
    category: "Featured",
    status: "Supporting Character",
    universe: "Archibald Universe",
    image: "assets/characters/zeo.png",
    tagline: "A little prince with a bright spirit.",
    overview: "A young member of the Archibald family with his own place in the royal story.",
    information: {
      Gender: "Male",
      Universe: "Archibald Universe"
    },
    personality: ["Bright", "Friendly", "Playful"],
    story: "His story unfolds alongside the people who make the Archibald family special.",
    relationships: [],
    gallery: [],
    additionalSections: []
  },
  {
    id: "zen",
    characterCode: "AST-006",
    name: "Zen Archibald",
    category: "Featured",
    status: "Supporting Character",
    universe: "Archibald Universe",
    image: "assets/characters/zen.png",
    tagline: "A little prince with a world of his own.",
    overview: "A young prince whose personality adds another dimension to the Archibald family.",
    information: {
      Gender: "Male",
      Universe: "Archibald Universe"
    },
    personality: ["Playful", "Curious", "Warm"],
    story: "His experiences are closely connected to his family and their shared adventures.",
    relationships: [],
    gallery: [],
    additionalSections: []
  },
  {
    id: "ikuya",
    characterCode: "AST-007",
    name: "Ikuya Archibald",
    category: "Featured",
    status: "Supporting Character",
    universe: "Archibald Universe",
    image: "assets/characters/ikuya.png",
    tagline: "A composed soul with quiet elegance.",
    overview: "A quiet and reserved member of the Archibald family who carries himself with natural composure.",
    information: {
      Gender: "Male",
      Universe: "Archibald Universe"
    },
    personality: ["Quiet", "Composed", "Reserved"],
    story: "Though he rarely expresses much, his presence holds its own importance within the family.",
    relationships: [],
    gallery: [],
    additionalSections: []
  }
];


/* =========================================
   1. CHARACTER DATABASE
========================================= */

const characterGrid = document.getElementById("characterGrid");
const characterSearch = document.getElementById("characterSearch");
const characterFilter = document.getElementById("characterFilter");
const noCharacters = document.getElementById("noCharacters");


function renderCharacters(data) {
  if (!characterGrid) return;

  characterGrid.innerHTML = "";

  if (data.length === 0) {
    if (noCharacters) noCharacters.style.display = "block";
    return;
  }

  if (noCharacters) noCharacters.style.display = "none";

  data.forEach(character => {
    const card = document.createElement("article");
    card.className = "character-card";

    card.innerHTML = `
      <a href="profile.html?id=${character.id}" class="character-card-link">

        <div class="character-art">
          <img
            src="${character.image}"
            alt="${character.name}"
            loading="lazy"
            onerror="this.style.display='none'"
          >

          <span class="character-category">
            ✦ ${character.category.toUpperCase()}
          </span>
        </div>

        <div class="card-info">
          <span class="character-code">${character.characterCode}</span>

          <h3>${character.name}</h3>

          <p class="character-tagline">
            ${character.tagline}
          </p>

          <span class="card-button">
            VIEW CHARACTER <span>↗</span>
          </span>
        </div>

      </a>
    `;

    characterGrid.appendChild(card);
  });
}


/* =========================================
   2. SEARCH & FILTER
========================================= */

function filterCharacters() {
  if (!characterGrid) return;

  const searchValue = characterSearch
    ? characterSearch.value.toLowerCase().trim()
    : "";

  const filterValue = characterFilter
    ? characterFilter.value
    : "All";

  const filtered = characters.filter(character => {
    const matchesSearch =
      character.name.toLowerCase().includes(searchValue) ||
      character.universe.toLowerCase().includes(searchValue) ||
      character.characterCode.toLowerCase().includes(searchValue);

    const matchesFilter =
      filterValue === "All" ||
      character.universe === filterValue;

    return matchesSearch && matchesFilter;
  });

  renderCharacters(filtered);
}

if (characterSearch) {
  characterSearch.addEventListener("input", filterCharacters);
}

if (characterFilter) {
  characterFilter.addEventListener("change", filterCharacters);
}


/* =========================================
   3. CHARACTER PROFILE
========================================= */

function renderProfile() {
  const profileContent = document.getElementById("profileContent");

  if (!profileContent) return;

  const params = new URLSearchParams(window.location.search);
  const characterId = params.get("id");

  const character = characters.find(item => item.id === characterId);

  if (!character) {
    profileContent.innerHTML = `
      <div class="empty-message">
        <h2>Character Not Found</h2>
        <p>The character you are looking for does not exist.</p>
        <a href="index.html#characters">Back to Characters</a>
      </div>
    `;
    return;
  }

  document.title = `${character.name} | ASTRAVERSE`;

  const informationHTML = Object.entries(character.information || {})
    .map(([key, value]) => `
      <div class="detail-item">
        <span>${key}</span>
        <strong>${value}</strong>
      </div>
    `).join("");

  const personalityHTML = (character.personality || [])
    .map(item => `<span class="personality-tag">${item}</span>`)
    .join("");

  const relationshipsHTML = (character.relationships || [])
    .map(item => `
      <div class="relationship-card">
        <h3>${item.name || item.character || ""}</h3>
        <p>${item.description || item.relation || ""}</p>
      </div>
    `).join("");

  const galleryHTML = (character.gallery || [])
    .map(image => `
      <div class="profile-gallery-item">
        <img src="${typeof image === "string" ? image : image.image}"
             alt="${character.name}"
             loading="lazy">
      </div>
    `).join("");

  profileContent.innerHTML = `
    <section class="profile-header">

      <div class="profile-image">
        <img src="${character.image}" alt="${character.name}">
      </div>

      <div class="profile-intro">
        <span class="character-code">${character.characterCode}</span>
        <span class="profile-status">${character.status}</span>

        <h1>${character.name}</h1>

        <p class="profile-tagline">${character.tagline}</p>

        <p>${character.overview}</p>

        <span class="profile-universe">${character.universe}</span>
      </div>

    </section>

    <nav class="profile-nav">
      <a href="#profile-information">INFORMATION</a>
      <a href="#profile-personality">PERSONALITY</a>
      <a href="#profile-story">STORY</a>
      <a href="#profile-relationships">RELATIONSHIPS</a>
      <a href="#profile-gallery">GALLERY</a>
    </nav>

    <section class="profile-section" id="profile-information">
      <span class="section-label">01 — CHARACTER DATA</span>
      <h2>Information</h2>

      <div class="profile-details">
        ${informationHTML}
      </div>

      <p class="profile-description">${character.overview}</p>
    </section>

    <section class="profile-section" id="profile-personality">
      <span class="section-label">02 — PERSONALITY</span>
      <h2>Beyond the Surface</h2>

      <div class="personality-tags">
        ${personalityHTML}
      </div>
    </section>

    <section class="profile-section profile-story" id="profile-story">
      <span class="section-label">03 — CHARACTER STORY</span>
      <h2>Story</h2>
      <p>${character.story}</p>
    </section>

    <section class="profile-section" id="profile-relationships">
      <span class="section-label">04 — CONNECTIONS</span>
      <h2>Relationships</h2>

      <div class="relationships-grid">
        ${relationshipsHTML || "<p>No relationship information available yet.</p>"}
      </div>
    </section>

    <section class="profile-section" id="profile-gallery">
      <span class="section-label">05 — VISUAL ARCHIVE</span>
      <h2>Gallery</h2>

      <div class="profile-gallery-grid">
        ${galleryHTML || "<p>No gallery images available yet.</p>"}
      </div>
    </section>

    <div class="character-switcher">
      <a href="index.html#characters">← BACK TO CHARACTER DATABASE</a>
    </div>
  `;
}


/* =========================================
   4. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isActive = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isActive);
    menuToggle.textContent = isActive ? "✕" : "☰";
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}


/* =========================================
   5. INITIALIZE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderCharacters(characters);
  renderProfile();
});