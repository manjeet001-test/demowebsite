/* ==========================================================================
   JAMWAL HERITAGE — Interactive Logic & Chronicles Data
   ========================================================================== */

(() => {
  "use strict";

  const LINEAGE_DATA = {
    suryavansh: {
      badges: ["Ikshvaku Dynasty", "Suryavanshi", "Bharadwaj Gotra"],
      title: "Suryavanshi (Solar Dynasty) Origins",
      lead:
        "Traditional Rajput genealogies and court chronicles trace the Jamwal house to the ancient Suryavanshi line of Ayodhya.",
      points: [
        "Claimed descent from Lord Rama through his elder son, Kusha (Raghuvanshi lineage).",
        "Many Jamwal and allied Dogra Rajput families record their spiritual lineage under the Bharadwaj gotra.",
        "Solar symbolism—radiant sun crests, honor (dharma), and stewardship—remains central to family iconography."
      ],
      note:
        "Chronicle Note: As with many classical Rajput genealogies, early dynastic origins blend bardic tradition with medieval historical memory."
    },
    agnigarv: {
      badges: ["Shivalik Foothills", "Early Migration", "Duggar"],
      title: "Migration to the Shivalik Foothills",
      lead:
        "Oral histories recount a northward movement from the Indo-Gangetic plains into the outer Himalayan valleys under Raja Agnigarv.",
      points: [
        "Settled across the strategic foothills between the Ravi and Chenab rivers—historically known as Durgara (Duggar).",
        "Adapted to rugged hill terrain, establishing fortified ridges, trade routes, and small autonomous hill chiefdoms.",
        "Laid the cultural groundwork for the Dogri-speaking Rajput confederation."
      ],
      note:
        "Duggar's geography fostered resilient hill polities that preserved regional autonomy for centuries."
    },
    jambulochan: {
      badges: ["Tawi River", "Jambupura", "Bahu Fort"],
      title: "Raja Jambu Lochan & the Founding of Jammu",
      lead:
        "Legend tells of Raja Jambu Lochan discovering a tiger and a goat drinking peacefully together beside the Tawi River.",
      points: [
        "Seeing the peaceful scene as an auspicious omen, Jambu Lochan established a new capital named Jambupura, which evolved into Jammu.",
        "His brother, Raja Bahu Lochan, is traditionally credited with founding Bahu Fort on the opposite rocky bank of the Tawi.",
        "The twin legacies of Bahu Fort and Jammu city remain the geographical heart of Jamwal heritage."
      ],
      note:
        "Bahu Fort today houses the revered shrine of Bawe Wali Mata (Mahakali), the Kuldevi of the Jamwal clan."
    },
    jamwal: {
      badges: ["Toponymic Surname", "Title: Mian", "Ruling House"],
      title: "Origin of 'Jamwal' & the Honorific 'Mian'",
      lead:
        "Derived directly from 'Jammu', the surname Jamwal signifies the ruling clan and royal scions of the Jammu principality.",
      points: [
        "Sometimes spelled 'Jammwal' in modern usage, the name denotes ancestral belonging to Jambupura / Jammu.",
        "Within the Punjab Hills and Duggar social order, royal scions and noble cadet branches bore the title 'Mian' (for example, Mian Dido Jamwal).",
        "Members served as rulers, chieftains, courtiers, and military commanders across northern India."
      ],
      note:
        "The honorific 'Mian' in the Shivalik hills specifically denoted Rajput princes and kinsmen of ruling Rajas."
    },
    branches: {
      badges: ["Jasrotia", "Mankotia", "Sambyal", "Minhas / Manhas"],
      title: "Allied Dogra Rajput Branches",
      lead:
        "Over generations, cadet lines of the Jamwal ruling house established neighboring hill principalities and distinct sub-clans.",
      points: [
        "Jasrotia: Originating from the historic hill state of Jasrota.",
        "Mankotia: Associated with the principality of Mankot (modern Ramkot).",
        "Sambyal: Ruling offshoot rooted in the strategic town of Samba.",
        "Minhas / Manhas: A closely allied and widely settled offshoot sharing common Dogra Rajput ancestry."
      ],
      note:
        "Together, these clans formed the cultural and martial backbone of the Dogra Rajput community."
    }
  };

  const TIMELINE_DATA = [
    {
      id: "jambu-legend",
      era: "founding",
      year: "Ancient Era",
      title: "Founding of Jambupura & Bahu Fort",
      summary:
        "According to traditional Dogra chronicles, Raja Jambu Lochan founded Jambupura (Jammu) along the Tawi River after witnessing a tiger and a goat drink side by side, while Raja Bahu Lochan built Bahu Fort across the river.",
      tags: ["Jambu Lochan", "Tawi River", "Oral Tradition"]
    },
    {
      id: "hill-states",
      era: "founding",
      year: "Medieval Period",
      title: "Hill Chieftains of Durgara",
      summary:
        "Jamwal rulers governed Jammu and surrounding Shivalik tracts between the Chenab and Ravi rivers, negotiating shifting alliances and tributary autonomy through the Delhi Sultanate and Mughal eras.",
      tags: ["Duggar", "Shivalik Hills", "Autonomy"]
    },
    {
      id: "mian-dido",
      era: "resistance",
      year: "1780–1821",
      title: "Mian Dido Jamwal's Resistance",
      summary:
        "Celebrated in Dogra ballads as a fearless defender of local autonomy, Mian Dido led guerrilla resistance in the Jammu hills against Sikh imperial expansion before falling in battle in 1821.",
      tags: ["Folk Hero", "Jammu Hills", "Valor"]
    },
    {
      id: "raj-tilak",
      era: "empire",
      year: "1822",
      title: "Raj Tilak at Jia Pota Ghat",
      summary:
        "Recognizing Gulab Singh Jamwal's military leadership, Maharaja Ranjit Singh conferred the formal Raj Tilak of Jammu upon him beneath a banyan tree at Jia Pota Ghat in Akhnoor.",
      tags: ["Gulab Singh", "Akhnoor", "Chenab River"]
    },
    {
      id: "treaty-amritsar",
      era: "empire",
      year: "1846",
      title: "Treaty of Amritsar & the Dogra Dynasty",
      summary:
        "Following the First Anglo-Sikh War, Maharaja Gulab Singh consolidated Jammu, Kashmir, Ladakh, and Baltistan into the princely state of Jammu and Kashmir—ruled by his Jamwal successors Ranbir Singh, Pratap Singh, and Hari Singh.",
      tags: ["Treaty of Amritsar", "Dogra Empire", "Statehood"]
    },
    {
      id: "accession-1947",
      era: "modern",
      year: "Oct 1947",
      title: "Accession & Brigadier Rajinder Singh's Stand",
      summary:
        "Maharaja Hari Singh signed the Instrument of Accession to India on 26 October 1947, while Chief of Staff Brigadier Rajinder Singh Jamwal led a legendary delaying stand at Uri—earning India's first Maha Vir Chakra posthumously.",
      tags: ["Instrument of Accession", "Uri", "First MVC"]
    }
  ];

  const CULTURE_DATA = {
    kuldevi: {
      title: "Bawe Wali Mata — Sacred Kuldevi of the Jamwals",
      paragraphs: [
        "Enshrined within the ancient ramparts of Bahu Fort overlooking the Tawi River, Bawe Wali Mata (Mahakali) serves as the principal tutelary goddess (Kuldevi) of the Jamwal clan and the Dogra royal house.",
        "Maharaja Gulab Singh and subsequent Dogra rulers deeply patronized the shrine, attributing the protection and legitimacy of their dynasty to the Goddess."
      ],
      highlights: [
        "Biannual Navratri melas gather families and devotees from across Duggar.",
        "Traditional offerings, folk hymns (bhents), and ancestral rituals anchor family milestones.",
        "The fort complex symbolizes both spiritual devotion and martial guardianship over Jammu."
      ],
      symbol: "🔱",
      quote: "Seated high above the Tawi, Bahu Fort unites the fortress of stone with the sanctuary of the Mother.",
      caption: "Bahu Fort & Mahakali Shrine, Jammu"
    },
    pahari: {
      title: "Pahari Miniature Painting & Court Patronage",
      paragraphs: [
        "From the 17th to 19th centuries, the Rajput courts of Jammu and neighboring Basohli nurtured one of South Asia's most celebrated painting traditions: Pahari miniature art.",
        "Basohli works became renowned worldwide for luminous primary colors, bold outlines, and expressive devotion, while the Jammu school captured royal portraits and epic narratives."
      ],
      highlights: [
        "Vibrant visual cycles illustrating the Ramayana, Mahabharata, Rasamanjari, and Gita Govinda.",
        "Distinctive use of beetle-wing iridescence and mineral pigments in Basohli miniatures.",
        "Refined court portraiture documenting Dogra rulers, nobles, and hill life."
      ],
      symbol: "🎨",
      quote: "Rich ochre, vermilion, and gold leaf turned Dogra devotion into timeless miniature poetry.",
      caption: "Basohli & Jammu Schools of Pahari Art"
    },
    folk: {
      title: "Dogri Language, Kud Dance & Seasonal Festivals",
      paragraphs: [
        "Jamwal identity is woven into the broader Dogra cultural tapestry—centered on the Dogri language, seasonal harvest celebrations, and vibrant hill folk music.",
        "Festivals like Lohri and Baisakhi bring communities together around bonfires, river fairs, and traditional Dogra cuisine."
      ],
      highlights: [
        "Kud Dance: Performed through the night in hill tracts (Udhampur, Patnitop, Doda) in gratitude to Gram Devtas.",
        "Accompanied by traditional instruments including the narsingha (curved horn), drums, and flute.",
        "Heroic Dogri ballads (karkas) preserve legends of figures like Mian Dido and General Zorawar Singh."
      ],
      symbol: "🥁",
      quote: "Beneath starlit Shivalik skies, the circle of Kud turns to the call of the narsingha.",
      caption: "Folk Traditions of Duggar Desh"
    },
    temples: {
      title: "The City of Temples & Architectural Legacy",
      paragraphs: [
        "Under Maharaja Gulab Singh and Maharaja Ranbir Singh, Jammu experienced an architectural renaissance that earned it the lasting title 'City of Temples.'",
        "Dogra builders blended North Indian shikhara forms with regional hill craftsmanship across shrines, palaces, and ghats."
      ],
      highlights: [
        "Raghunath Temple complex in Jammu—initiated by Maharaja Gulab Singh and completed by Maharaja Ranbir Singh.",
        "Mubarak Mandi Palace complex blending Rajasthani, Mughal, and European elements.",
        "Restoration of sacred ghats along the Chenab and Tawi rivers."
      ],
      symbol: "🛕",
      quote: "Stone spires and palace courtyards still echo the vision of 19th-century Dogra builders.",
      caption: "Raghunath Temple & Mubarak Mandi Heritage"
    }
  };

  const GLOSSARY_ITEMS = [
    {
      term: "Suryavanshi",
      sub: "Solar Lineage",
      meaning:
        "Tracing ancestry to the Surya (Sun) and Ikshvaku dynasty of Ayodhya—specifically through Kusha, son of Lord Rama."
    },
    {
      term: "Duggar",
      sub: "Durgara Homeland",
      meaning:
        "The cultural region between the Chenab and Ravi rivers encompassing Jammu, Udhampur, Kathua, and neighboring Shivalik hills."
    },
    {
      term: "Mian",
      sub: "Noble Honorific",
      meaning:
        "A traditional title of distinction in the Jammu and Punjab hills granted to princes and noble scions of ruling Rajput clans."
    },
    {
      term: "Kuldevi",
      sub: "Tutelary Goddess",
      meaning:
        "The ancestral protective deity of a clan. For Jamwals, Bawe Wali Mata (Mahakali) at Bahu Fort holds supreme reverence."
    },
    {
      term: "Raj Tilak",
      sub: "Coronation Mark",
      meaning:
        "The ceremonial forehead mark of sovereignty—famously conferred on Maharaja Gulab Singh at Jia Pota Ghat in 1822."
    },
    {
      term: "Kud",
      sub: "Ritual Folk Dance",
      meaning:
        "A rhythmic circular night dance of the Jammu hills performed to thank local deities (Gram Devtas) for harvest and protection."
    }
  ];

  const LEGACY_FIGURES = [
    {
      id: "gulab-singh",
      name: "Maharaja Gulab Singh Jamwal",
      category: "royalty",
      categoryLabel: "Royalty & Statesmen",
      era: "1792–1857",
      summary: "Founder of the Dogra Dynasty and first Maharaja of the princely state of Jammu & Kashmir.",
      bio: [
        "Born into a Jamwal Rajput family, Gulab Singh rose rapidly as a distinguished commander in Maharaja Ranjit Singh's court.",
        "After receiving the Raj Tilak of Jammu in 1822, he unified neighboring hill territories and—through the 1846 Treaty of Amritsar—established the princely state of Jammu and Kashmir.",
        "He laid down administrative, judicial, and temple-patronage foundations that defined the region for over a century."
      ]
    },
    {
      id: "mian-dido",
      name: "Mian Dido Jamwal",
      category: "military",
      categoryLabel: "Military & Valor",
      era: "1780–1821",
      summary: "Legendary Dogra folk hero who led fierce hill resistance to defend local Jammu autonomy.",
      bio: [
        "Belonging to a noble cadet branch of the Jamwal clan, Mian Dido became a symbol of defiance in early 19th-century Jammu.",
        "Using the rugged Trikuta and Shivalik terrain, he waged protracted guerrilla resistance against external control before falling in combat in 1821.",
        "His courage remains immortalized in Dogri folk songs and regional memory."
      ]
    },
    {
      id: "rajinder-singh",
      name: "Brigadier Rajinder Singh Jamwal, MVC",
      category: "military",
      categoryLabel: "Military & Valor",
      era: "1899–1947",
      summary: "Chief of Staff of the J&K State Forces; posthumous recipient of India's first Maha Vir Chakra.",
      bio: [
        "In October 1947, leading a small force of around 150 soldiers, Brigadier Rajinder Singh marched to Uri to halt invading raiders advancing toward Srinagar.",
        "Under orders to hold 'to the last man and last bullet,' he demolished the Uri bridge and delayed the advance for vital days—enabling the Indian Army airlift to save Srinagar.",
        "His sacrifice on 26–27 October 1947 earned him the nickname 'Saviour of Kashmir' and India's first Maha Vir Chakra."
      ]
    },
    {
      id: "hari-singh",
      name: "Maharaja Hari Singh",
      category: "royalty",
      categoryLabel: "Royalty & Statesmen",
      era: "1895–1961",
      summary: "Last ruling Maharaja of Jammu & Kashmir who signed the 1947 Instrument of Accession.",
      bio: [
        "Ascending the throne in 1925, Maharaja Hari Singh championed progressive social reforms, expanding public schooling and opening temples across communities.",
        "On 26 October 1947, he signed the Instrument of Accession integrating Jammu and Kashmir into the Dominion of India."
      ]
    },
    {
      id: "karan-singh",
      name: "Dr. Karan Singh",
      category: "royalty",
      categoryLabel: "Royalty & Statesmen",
      era: "b. 1931",
      summary: "Statesman, scholar, Sadr-e-Riyasat, first Governor of J&K, and Union Cabinet Minister.",
      bio: [
        "Son of Maharaja Hari Singh, Dr. Karan Singh entered public life at eighteen as Regent and later served as Sadr-e-Riyasat and first Governor of Jammu and Kashmir.",
        "A noted author, philosopher, and parliamentarian, he also served as India's Ambassador to the United States and Union Minister across multiple portfolios."
      ]
    },
    {
      id: "ranveer-jamwal",
      name: "Colonel Ranveer Singh Jamwal",
      category: "military",
      categoryLabel: "Military & Valor",
      era: "Contemporary",
      summary: "Decorated Indian Army officer and mountaineer who has scaled Mount Everest multiple times.",
      bio: [
        "An accomplished officer of the Jammu & Kashmir Rifles and High Altitude Warfare specialist, Col. Ranveer Singh Jamwal is among India's foremost military mountaineers.",
        "He has led and completed multiple Everest expeditions and earned honors including the Sena Medal and MacGregor Medal."
      ]
    },
    {
      id: "generals-jamwal",
      name: "Lt. Gen. Anup & Lt. Gen. Kuldip Singh Jamwal",
      category: "military",
      categoryLabel: "Military & Valor",
      era: "Modern Era",
      summary: "Distinguished Indian Army general officers reflecting the clan's multi-generational service.",
      bio: [
        "Continuing the martial legacy of the Jammu and Kashmir Rifles and Indian Armed Forces, senior officers from the Jamwal family have held top command appointments.",
        "Alongside naval and air officers from the clan, they exemplify enduring dedication to national defense."
      ]
    },
    {
      id: "narsingh-dev",
      name: "Narsingh Dev Jamwal",
      category: "arts",
      categoryLabel: "Arts, Cinema & Sports",
      era: "1931–2023",
      summary: "Celebrated Dogri playwright, novelist, and painter preserving Duggar literary culture.",
      bio: [
        "A towering figure in Dogri literature and theatre, Narsingh Dev Jamwal wrote dozens of plays, novels, and essays capturing Dogra life and values.",
        "He received national recognition including the Sahitya Akademi Award for his contributions to Dogri letters."
      ]
    },
    {
      id: "vidyut-jammwal",
      name: "Vidyut Jammwal",
      category: "arts",
      categoryLabel: "Arts, Cinema & Sports",
      era: "Contemporary",
      summary: "Renowned Indian action star, producer, and global exponent of Kalaripayattu.",
      bio: [
        "Born into an Army officer's family with roots in Jammu, Vidyut Jammwal rose to prominence in Indian cinema through high-octane action films such as the Commando franchise.",
        "Trained in Kalaripayattu from childhood, he actively promotes traditional Indian martial arts worldwide."
      ]
    },
    {
      id: "ayush-jamwal",
      name: "Ayush Jamwal",
      category: "arts",
      categoryLabel: "Arts, Cinema & Sports",
      era: "Contemporary",
      summary: "Indian domestic cricketer representing the modern sporting presence of the community.",
      bio: [
        "A left-arm spinner and all-rounder in Indian domestic cricket, Ayush Jamwal has competed across List A and T20 tournaments.",
        "Alongside emerging athletes from Jammu and Himachal, he carries the Jamwal name onto modern sporting fields."
      ]
    }
  ];

  const QUIZ_QUESTIONS = [
    {
      question: "Which legendary ruler is traditionally credited with founding Jammu (Jambupura) along the Tawi River?",
      options: [
        "Raja Jambu Lochan",
        "Maharaja Ranbir Singh",
        "General Zorawar Singh",
        "Raja Hari Singh"
      ],
      correct: 0,
      explanation:
        "Traditional chronicles credit Raja Jambu Lochan with founding Jambupura after seeing a tiger and a goat drink peacefully together by the Tawi River."
    },
    {
      question: "Where is the shrine of Bawe Wali Mata, the principal Kuldevi of the Jamwal clan, located?",
      options: [
        "Raghunath Temple",
        "Bahu Fort",
        "Jia Pota Ghat",
        "Basohli Palace"
      ],
      correct: 1,
      explanation:
        "Bawe Wali Mata (Mahakali) is enshrined inside Bahu Fort overlooking the Tawi River in Jammu."
    },
    {
      question: "In which year was the Treaty of Amritsar signed, establishing Maharaja Gulab Singh's rule over Jammu & Kashmir?",
      options: ["1822", "1846", "1857", "1947"],
      correct: 1,
      explanation:
        "Gulab Singh received the Raj Tilak of Jammu in 1822 and formally established the princely state of Jammu and Kashmir via the Treaty of Amritsar in 1846."
    },
    {
      question: "Who was posthumously awarded India's first Maha Vir Chakra for his heroic delaying action at Uri in October 1947?",
      options: [
        "Mian Dido Jamwal",
        "Col. Ranveer Singh Jamwal",
        "Brigadier Rajinder Singh Jamwal",
        "Dr. Karan Singh"
      ],
      correct: 2,
      explanation:
        "Brigadier Rajinder Singh Jamwal, Chief of Staff of the J&K State Forces, held back invaders at Uri so Indian forces could land in Srinagar."
    }
  ];

  /* ---------------- State ---------------- */
  let activeLineage = "suryavansh";
  let activeEra = "all";
  let activeMilestoneIdx = 0;
  let activeCulture = "kuldevi";
  let activeCategory = "all";
  let searchQuery = "";
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;

  /* ---------------- Theme Toggle ---------------- */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("jamwal-theme", theme);
    if (theme === "parchment") {
      themeIcon.textContent = "☾";
      themeLabel.textContent = "Royal Night";
    } else {
      themeIcon.textContent = "☀";
      themeLabel.textContent = "Parchment";
    }
  }

  const savedTheme = localStorage.getItem("jamwal-theme") || "royal";
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "royal" ? "parchment" : "royal";
    applyTheme(next);
  });

  /* ---------------- Mobile Nav ---------------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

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

  /* ---------------- Scroll Progress & Active Section ---------------- */
  const scrollProgress = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;

    let currentId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 160) {
        currentId = sec.id;
      }
    });

    navItems.forEach((item) => {
      const target = item.getAttribute("href").slice(1);
      item.classList.toggle("active", target === currentId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Animated Counters & Reveals ---------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  function animateCounters() {
    const counters = document.querySelectorAll("[data-count]");
    counters.forEach((el) => {
      const target = Number(el.dataset.count);
      const duration = 1100;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    });
  }
  animateCounters();

  /* ---------------- Hero Crest Subtle Parallax ---------------- */
  const crestStage = document.getElementById("crestStage");
  if (crestStage && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    window.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      crestStage.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }

  /* ---------------- Ambient Golden Ember Canvas ---------------- */
  const canvas = document.getElementById("emberCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && ctx && !reducedMotion) {
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -Math.random() * 0.35 - 0.12,
      alpha: Math.random() * 0.55 + 0.15
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function drawEmbers() {
      ctx.clearRect(0, 0, width, height);
      const isParchment = htmlEl.getAttribute("data-theme") === "parchment";

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = isParchment
          ? `rgba(169, 123, 24, ${p.alpha * 0.5})`
          : `rgba(242, 211, 116, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(drawEmbers);
    }
    drawEmbers();
  }

  /* ---------------- Lineage Explorer ---------------- */
  const lineageButtons = document.querySelectorAll(".lineage-node");
  const lineageDetail = document.getElementById("lineageDetail");

  function renderLineage(key) {
    const data = LINEAGE_DATA[key];
    if (!data) return;

    lineageButtons.forEach((btn) => {
      const selected = btn.dataset.node === key;
      btn.classList.toggle("active", selected);
      btn.setAttribute("aria-selected", String(selected));
    });

    lineageDetail.innerHTML = `
      <div class="badge-row">
        ${data.badges.map((b) => `<span class="badge">${b}</span>`).join("")}
      </div>
      <h3>${data.title}</h3>
      <p class="lead">${data.lead}</p>
      <ul class="detail-points">
        ${data.points.map((pt) => `<li>${pt}</li>`).join("")}
      </ul>
      <div class="detail-note">${data.note}</div>
    `;
  }

  lineageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLineage = btn.dataset.node;
      renderLineage(activeLineage);
    });
  });
  renderLineage(activeLineage);

  /* ---------------- History Timeline ---------------- */
  const eraPills = document.querySelectorAll(".timeline-controls .pill");
  const timelineRail = document.getElementById("timelineRail");
  const timelineSpotlight = document.getElementById("timelineSpotlight");
  const timelineCounter = document.getElementById("timelineCounter");
  const prevMilestoneBtn = document.getElementById("prevMilestone");
  const nextMilestoneBtn = document.getElementById("nextMilestone");

  function getFilteredTimeline() {
    return activeEra === "all"
      ? TIMELINE_DATA
      : TIMELINE_DATA.filter((item) => item.era === activeEra);
  }

  function renderTimeline() {
    const list = getFilteredTimeline();
    if (activeMilestoneIdx >= list.length) activeMilestoneIdx = 0;
    if (activeMilestoneIdx < 0) activeMilestoneIdx = list.length - 1;

    timelineRail.innerHTML = list
      .map(
        (item, idx) => `
      <button
        type="button"
        class="timeline-item ${idx === activeMilestoneIdx ? "active" : ""}"
        data-idx="${idx}"
      >
        <span class="timeline-item-title">${item.title}</span>
        <span class="timeline-year">${item.year}</span>
      </button>
    `
      )
      .join("");

    const activeItem = list[activeMilestoneIdx];
    timelineCounter.textContent = `${activeMilestoneIdx + 1} / ${list.length}`;

    timelineSpotlight.innerHTML = `
      <div class="spotlight-year">${activeItem.year}</div>
      <h3>${activeItem.title}</h3>
      <p>${activeItem.summary}</p>
      <div class="spotlight-meta">
        ${activeItem.tags.map((t) => `<span class="badge">${t}</span>`).join("")}
      </div>
    `;

    timelineRail.querySelectorAll(".timeline-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMilestoneIdx = Number(btn.dataset.idx);
        renderTimeline();
      });
    });
  }

  eraPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      eraPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeEra = pill.dataset.era;
      activeMilestoneIdx = 0;
      renderTimeline();
    });
  });

  prevMilestoneBtn.addEventListener("click", () => {
    const len = getFilteredTimeline().length;
    activeMilestoneIdx = (activeMilestoneIdx - 1 + len) % len;
    renderTimeline();
  });

  nextMilestoneBtn.addEventListener("click", () => {
    const len = getFilteredTimeline().length;
    activeMilestoneIdx = (activeMilestoneIdx + 1) % len;
    renderTimeline();
  });

  renderTimeline();

  /* ---------------- Culture Tabs & Flip Cards ---------------- */
  const cultureTabs = document.querySelectorAll(".tab-btn");
  const culturePanel = document.getElementById("culturePanel");
  const flipGrid = document.getElementById("flipGrid");

  function renderCulture(key) {
    const data = CULTURE_DATA[key];
    if (!data) return;

    cultureTabs.forEach((tab) => {
      const selected = tab.dataset.culture === key;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });

    culturePanel.innerHTML = `
      <div>
        <h3>${data.title}</h3>
        ${data.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        <ul class="culture-highlights">
          ${data.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>
      <div class="culture-art-box">
        <div class="culture-art-symbol" aria-hidden="true">${data.symbol}</div>
        <p class="culture-art-quote">“${data.quote}”</p>
        <div class="culture-art-caption">${data.caption}</div>
      </div>
    `;
  }

  cultureTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCulture = tab.dataset.culture;
      renderCulture(activeCulture);
    });
  });
  renderCulture(activeCulture);

  function renderGlossaryCards() {
    flipGrid.innerHTML = GLOSSARY_ITEMS.map(
      (item) => `
      <div class="flip-card" tabindex="0" role="button" aria-pressed="false" aria-label="${item.term}: ${item.sub}">
        <div class="flip-card-inner">
          <div class="flip-face flip-front">
            <strong>${item.term}</strong>
            <span>${item.sub}</span>
          </div>
          <div class="flip-face flip-back">
            <p>${item.meaning}</p>
          </div>
        </div>
      </div>
    `
    ).join("");

    flipGrid.querySelectorAll(".flip-card").forEach((card) => {
      const toggleFlip = () => {
        const flipped = card.classList.toggle("flipped");
        card.setAttribute("aria-pressed", String(flipped));
      };
      card.addEventListener("click", toggleFlip);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFlip();
        }
      });
    });
  }
  renderGlossaryCards();

  /* ---------------- Legacy Grid + Modal ---------------- */
  const legacyGrid = document.getElementById("legacyGrid");
  const legacyEmpty = document.getElementById("legacyEmpty");
  const legacySearch = document.getElementById("legacySearch");
  const categoryPills = document.querySelectorAll(".legacy-toolbar .pill");

  const figureModal = document.getElementById("figureModal");
  const modalClose = document.getElementById("modalClose");
  const modalContent = document.getElementById("modalContent");

  function openModal(figure) {
    modalContent.innerHTML = `
      <span class="badge">${figure.categoryLabel}</span>
      <span class="badge">${figure.era}</span>
      <h3 id="modalTitle">${figure.name}</h3>
      <p class="lead">${figure.summary}</p>
      <ul class="detail-points">
        ${figure.bio.map((line) => `<li>${line}</li>`).join("")}
      </ul>
    `;
    figureModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    figureModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  figureModal.addEventListener("click", (e) => {
    if (e.target === figureModal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !figureModal.classList.contains("hidden")) {
      closeModal();
    }
  });

  function renderLegacy() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = LEGACY_FIGURES.filter((f) => {
      const matchesCat = activeCategory === "all" || f.category === activeCategory;
      const haystack = `${f.name} ${f.era} ${f.summary} ${f.categoryLabel} ${f.bio.join(" ")}`.toLowerCase();
      const matchesQuery = !query || haystack.includes(query);
      return matchesCat && matchesQuery;
    });

    legacyEmpty.classList.toggle("hidden", filtered.length > 0);
    legacyGrid.innerHTML = filtered
      .map(
        (f) => `
      <article class="legacy-card" tabindex="0" data-id="${f.id}" role="button" aria-label="Read biography of ${f.name}">
        <div>
          <div class="legacy-card-top">
            <span class="badge">${f.categoryLabel}</span>
            <span class="legacy-era">${f.era}</span>
          </div>
          <h3>${f.name}</h3>
          <p>${f.summary}</p>
        </div>
        <span class="card-link">Read chronicle →</span>
      </article>
    `
      )
      .join("");

    legacyGrid.querySelectorAll(".legacy-card").forEach((card) => {
      const figure = LEGACY_FIGURES.find((f) => f.id === card.dataset.id);
      if (!figure) return;
      card.addEventListener("click", () => openModal(figure));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(figure);
        }
      });
    });
  }

  categoryPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      categoryPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeCategory = pill.dataset.category;
      renderLegacy();
    });
  });

  legacySearch.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderLegacy();
  });

  renderLegacy();

  /* ---------------- Interactive Chronicle Quiz ---------------- */
  const quizContainer = document.getElementById("quizContainer");

  function renderQuiz() {
    if (quizIndex >= QUIZ_QUESTIONS.length) {
      quizContainer.innerHTML = `
        <div class="quiz-result">
          <p class="quiz-question">Chronicle Complete — You scored ${quizScore} out of ${QUIZ_QUESTIONS.length}.</p>
          <p style="color: var(--text-secondary); margin-bottom: 18px;">
            ${
              quizScore === QUIZ_QUESTIONS.length
                ? "Outstanding command of Duggar and Jamwal heritage!"
                : "Great effort exploring the chronicles of Jammu and the Dogra legacy."
            }
          </p>
          <button class="btn btn-primary btn-sm" id="restartQuiz" type="button">Retake Quiz</button>
        </div>
      `;
      document.getElementById("restartQuiz").addEventListener("click", () => {
        quizIndex = 0;
        quizScore = 0;
        quizAnswered = false;
        renderQuiz();
      });
      return;
    }

    const q = QUIZ_QUESTIONS[quizIndex];
    quizContainer.innerHTML = `
      <p class="quiz-question">${quizIndex + 1}. ${q.question}</p>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, idx) =>
              `<button type="button" class="quiz-option" data-opt="${idx}">${opt}</button>`
          )
          .join("")}
      </div>
      <div class="quiz-feedback hidden" id="quizFeedback"></div>
      <div class="quiz-footer">
        <span style="font-size: 0.88rem; color: var(--text-muted);">
          Question ${quizIndex + 1} of ${QUIZ_QUESTIONS.length} · Score: ${quizScore}
        </span>
        <button type="button" class="btn btn-primary btn-sm hidden" id="nextQuizBtn">
          ${quizIndex === QUIZ_QUESTIONS.length - 1 ? "See Score" : "Next Question →"}
        </button>
      </div>
    `;

    const optionBtns = quizContainer.querySelectorAll(".quiz-option");
    const feedbackEl = document.getElementById("quizFeedback");
    const nextBtn = document.getElementById("nextQuizBtn");

    optionBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const picked = Number(btn.dataset.opt);
        const isCorrect = picked === q.correct;
        if (isCorrect) quizScore += 1;

        optionBtns.forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.correct) b.classList.add("correct");
          else if (idx === picked && !isCorrect) b.classList.add("wrong");
        });

        feedbackEl.textContent = `${isCorrect ? "Correct! " : "Not quite. "}${q.explanation}`;
        feedbackEl.classList.remove("hidden");
        nextBtn.classList.remove("hidden");
      });
    });

    nextBtn.addEventListener("click", () => {
      quizIndex += 1;
      quizAnswered = false;
      renderQuiz();
    });
  }

  renderQuiz();
})();
