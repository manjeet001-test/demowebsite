"use strict";

const EXPEDITIONS = [
  {
    id: "patagonia-traverse",
    title: "Patagonia Granite Traverse",
    region: "Chilean Patagonia",
    terrain: "alpine",
    terrainLabel: "Alpine Peaks",
    durationDays: 10,
    durationBucket: "medium",
    difficulty: "Challenging",
    coords: "50.9423° S · 73.4068° W",
    elevation: "1,240m Pass",
    distance: "94 km",
    price: 4290,
    groupMax: 10,
    image: "assets/images/dest-patagonia.jpg",
    summary:
      "Cross the full Torres del Paine backcountry circuit—linking wind-scoured granite passes, Grey Glacier, and private estancia trails.",
    included: [
      "Private mountain refugios & heated geodesic camps",
      "IFMGA bilingual mountain guide & porter support",
      "All regional transfers from Puerto Natales & boat crossings",
      "Chef-prepared hot trail meals & Chilean Patagonian dinners"
    ],
    itinerary: [
      {
        day: "DAY 01–02",
        title: "Puerto Natales & Ascencio Valley",
        detail: "Gear briefing, private transfer into Torres del Paine, and sunrise ascent to the base of the three granite towers."
      },
      {
        day: "DAY 03–05",
        title: "Cuernos & French Valley Amphitheater",
        detail: "Hike beneath hanging glaciers along turquoise Nordenskjöld Lake into the dramatic granite cirque of Valle del Francés."
      },
      {
        day: "DAY 06–08",
        title: "John Gardner Pass & Southern Ice Field",
        detail: "Climb the expedition's high pass for panoramic views over the 15-kilometer Grey Glacier ice sheet, followed by Zodiac navigation."
      },
      {
        day: "DAY 09–10",
        title: "Private Estancia & Farewell Asado",
        detail: "Walk quiet pampas ridgelines spotting guanacos and Andean condors before returning to Puerto Natales."
      }
    ]
  },
  {
    id: "rockies-divide-ridge",
    title: "Canadian Rockies Divide",
    terrain: "alpine",
    terrainLabel: "Alpine Peaks",
    region: "British Columbia & Alberta",
    durationDays: 7,
    durationBucket: "short",
    difficulty: "Moderate",
    coords: "51.4254° N · 116.1773° W",
    elevation: "2,480m Pass",
    distance: "68 km",
    price: 3650,
    groupMax: 8,
    image: "assets/images/hero-alpine.jpg",
    summary:
      "Traverse high larch-lined alpine passes and turquoise glacial basins across the Continental Divide with cozy backcountry lodges.",
    included: [
      "6 nights in remote backcountry alpine lodges",
      "Certified ACMG mountain guide & grizzly-country safety gear",
      "Private Lake Louise & Yoho trailhead shuttles",
      "Mountain chef-prepared breakfasts & hearty lodge dinners"
    ],
    itinerary: [
      {
        day: "DAY 01–02",
        title: "Banff Arrival & Sentinel Pass",
        detail: "Meet in Banff, dial in packs, and climb above golden alpine larches to sweeping vistas over the Valley of the Ten Peaks."
      },
      {
        day: "DAY 03–04",
        title: "Lake O'Hara Alpine Circuit",
        detail: "Hike exposed stone ledges linking Hungabee Glacier moraines, emerald tarns, and historic timber teahouses."
      },
      {
        day: "DAY 05–07",
        title: "Iceline Trail & Emerald Basin",
        detail: "Walk parallel to hanging glaciers along Yoho's dramatic high-elevation moraine bench before returning to Canmore."
      }
    ]
  },
  {
    id: "dolomites-alta-via",
    title: "Dolomites Alta Via Crest",
    region: "South Tyrol, Italy",
    terrain: "alpine",
    terrainLabel: "Alpine Peaks",
    durationDays: 8,
    durationBucket: "medium",
    difficulty: "Moderate",
    coords: "46.5405° N · 12.1357° E",
    elevation: "2,752m Col",
    distance: "76 km",
    price: 3480,
    groupMax: 10,
    image: "assets/images/dest-dolomites.jpg",
    summary:
      "Link pale limestone towers, high alpine meadows, and historic high-altitude rifugi from Lago di Braies to Belluno.",
    included: [
      "Mountain rifugi stays with private bedding & hot showers",
      "Luggage shuttles at valley transfer points",
      "Certified UIAGM alpine guide & via ferrata harness kit",
      "Multi-course Ladin & Tyrolean mountain dining"
    ],
    itinerary: [
      {
        day: "DAY 01–02",
        title: "Lago di Braies to Fanes Plateau",
        detail: "Leave the emerald lake at dawn and ascend quiet switchbacks into a limestone karst plateau carpeted in alpine wildflowers."
      },
      {
        day: "DAY 03–05",
        title: "Lagazuoi Tunnels & Cinque Torri",
        detail: "Traverse WWI high-mountain ridges and watch alpenglow ignite the sheer faces of Tofane and Cinque Torri."
      },
      {
        day: "DAY 06–08",
        title: "Civetta Wall & Cortina Finale",
        detail: "Cross the Passo Giau ridgeline beneath Monte Pelmo and descend into Cortina d'Ampezzo for celebratory espresso & gelato."
      }
    ]
  },
  {
    id: "moab-canyon-traverse",
    title: "Red Rock Canyon Traverse",
    region: "Utah, United States",
    terrain: "canyon",
    terrainLabel: "Desert Canyons",
    durationDays: 6,
    durationBucket: "short",
    difficulty: "Moderate",
    coords: "38.5733° N · 109.5498° W",
    elevation: "1,950m Rim",
    distance: "64 km",
    price: 2590,
    groupMax: 10,
    image: "assets/images/dest-canyon.jpg",
    summary:
      "Navigate sandstone fins, secret slot canyons, and Colorado River rim trails far from main park turnouts with desert naturalist guides.",
    included: [
      "4x4 overland support into remote canyon trailheads",
      "Glamping-grade desert basecamp & boutique Moab lodge",
      "Private canyoneering intro with technical anchors",
      "Sunrise photography & dark-sky stargazing sessions"
    ],
    itinerary: [
      {
        day: "DAY 01–02",
        title: "Island in the Sky & Rim Trails",
        detail: "Hike sweeping sandstone benches suspended 600 meters above the Green and Colorado River confluences."
      },
      {
        day: "DAY 03–04",
        title: "Needles District & Chesler Park",
        detail: "Weave through narrow red-and-white banded sandstone corridors and hidden natural arches in total desert quiet."
      },
      {
        day: "DAY 05–06",
        title: "Slot Canyon Rappels & River Run",
        detail: "Learn clean desert rappelling techniques with expert guides before an afternoon raft float down Fisher Towers."
      }
    ]
  },
  {
    id: "iceland-highland-rift",
    title: "Iceland Volcanic Highlands",
    region: "Landmannalaugar, Iceland",
    terrain: "volcanic",
    terrainLabel: "Volcanic Highlands",
    durationDays: 7,
    durationBucket: "short",
    difficulty: "Challenging",
    coords: "63.9917° N · 19.0611° W",
    elevation: "1,120m Ridge",
    distance: "72 km",
    price: 3890,
    groupMax: 8,
    image: "assets/images/dest-iceland.jpg",
    summary:
      "Trek across rhyolite peaks, steaming geothermal vents, and black basalt canyons along Iceland's wild interior F-roads.",
    included: [
      "Modified Super Jeep highland support & river crossings",
      "Backcountry mountain huts & natural hot-spring stops",
      "Glacier crampon walk on Eyjafjallajökull flank",
      "All Reykjavik airport transfers & Icelandic farm meals"
    ],
    itinerary: [
      {
        day: "DAY 01–02",
        title: "Landmannalaugar Rhyolite Ridges",
        detail: "Arrive via Super Jeep into rainbow-mineral hills and soak in natural geothermal river pools after your first ridge hike."
      },
      {
        day: "DAY 03–04",
        title: "Obsidian Plateaus & Álftavatn",
        detail: "Cross steaming lava fields and descend into emerald glacial lake basins surrounded by volcanic cones."
      },
      {
        day: "DAY 05–07",
        title: "Basalt Canyon & Skógafoss Descent",
        detail: "Follow 26 cascading waterfalls along the Skógá river gorge between two massive ice caps down to the Atlantic coast."
      }
    ]
  },
  {
    id: "fiordland-kepler-sound",
    title: "Fiordland Alpine & Sound",
    region: "South Island, New Zealand",
    terrain: "arctic",
    terrainLabel: "Fjords & Coast",
    durationDays: 12,
    durationBucket: "long",
    difficulty: "Expedition",
    coords: "44.6414° S · 167.8974° E",
    elevation: "1,640m Ridge",
    distance: "108 km",
    price: 4950,
    groupMax: 8,
    image: "assets/images/dest-fiordland.jpg",
    summary:
      "Link knife-edge tussock ridgelines, ancient beech rainforests, and overnight fjord cruising deep inside New Zealand's Southern Alps.",
    included: [
      "Confirmed Great Walk hut passes & heli-drop gear cache",
      "Overnight expedition vessel inside Milford Sound",
      "Certified NZMGA alpine & backcountry leaders",
      "Queenstown pre/post boutique hotel nights"
    ],
    itinerary: [
      {
        day: "DAY 01–04",
        title: "Kepler Ridgeline Traverse",
        detail: "Climb above beech forests onto exposed alpine ridges with 360-degree views of Lake Te Anau and the Murchison Mountains."
      },
      {
        day: "DAY 05–08",
        title: "Routeburn Alpine Crossing",
        detail: "Traverse Harris Saddle beside icy tarns and giant waterfalls tumbling through ancient moss-draped valleys."
      },
      {
        day: "DAY 09–12",
        title: "Milford Sound Kayak & Boat",
        detail: "Board our private vessel under Mitre Peak, paddle beside fur seals at dawn, and celebrate back in Queenstown."
      }
    ]
  }
];

const SPOTLIGHT_TABS = {
  route: [
    "Guided crossing of John Gardner Pass overlooking the Southern Patagonian Ice Field",
    "Private Zodiac boat approach to Grey Glacier terminal wall",
    "Sunrise ascent to Mirador Las Torres ahead of day-hiker crowds"
  ],
  camps: [
    "Handpicked mountain refugios and heated dome camps with full-size beds",
    "Chef-prepared lamb asado, fresh baked trail bread, and Chilean reserve wines",
    "Guaranteed off-grid power, hot showers, and dry gear rooms every night"
  ],
  gear: [
    "Complimentary 4-season trekking poles, gaiters, and satellite emergency beacons",
    "1:5 guide-to-guest ratio with Wilderness First Responder medical kits",
    "Pre-departure conditioning plan & 1-on-1 packing video call with your lead guide"
  ]
};

const FIELD_NOTES = [
  {
    id: "layering-system",
    category: "GEAR BRIEFING",
    readTime: "4 MIN READ",
    title: "The 3-Layer Alpine System That Survives Patagonian Wind",
    image: "assets/images/dest-patagonia.jpg",
    excerpt:
      "How to build a lightweight kit that shifts from calm sunlit granite ascents to 70 km/h ridge gusts in under ninety seconds.",
    content: [
      "Southern Patagonia can cycle through four seasons before lunch. The secret to staying warm without overheating on steep climbs isn't heavy puffies—it's moisture management and rapid ventilation.",
      "Start with a 150g merino-blend base layer that stays warm even when damp. Pair it with a breathable grid-fleece midlayer you can keep on while moving, and reserve your down belay jacket strictly for summit breaks and camp.",
      "Finally, choose a 3-layer waterproof hardshell with generous pit-zips and a helmet-compatible storm hood. On Crestline departures, your guide checks every pack before Day 1 so you carry zero dead weight."
    ]
  },
  {
    id: "fiordland-timing",
    category: "ROUTE INTEL",
    readTime: "5 MIN READ",
    title: "Why Shoulder-Season Fjord Light Beats Peak Summer Crowds",
    image: "assets/images/dest-fiordland.jpg",
    excerpt:
      "Trekking Fiordland and alpine passes in late spring trades packed trailheads for mist-draped waterfalls and empty granite summits.",
    content: [
      "Most visitors flock to famous backcountry corridors in peak midsummer, queuing along narrow ridgelines. Shift your departure by five weeks and the wilderness transforms.",
      "Early-season mist clings to sheer rainforest cliffs while snowmelt feeds hundreds of temporary cascades plunging straight into glassy fjord waters.",
      "Our small-group itineraries time ridge ascents and dawn kayak launches for quiet first-light windows—giving you dramatic peaks without the traffic."
    ]
  },
  {
    id: "highland-water",
    category: "EXPEDITION PREP",
    readTime: "3 MIN READ",
    title: "Crossing Iceland's Interior: Lessons From the Basalt Rivers",
    image: "assets/images/dest-iceland.jpg",
    excerpt:
      "Glacial river crossings demand calm pacing, proper trekking poles, and dry-bag discipline. Here is how our guides prepare every crew.",
    content: [
      "Beyond the paved Ring Road, Iceland's F-roads lead into a surreal world of obsidian plateaus and glacial braided rivers fed by midday snowmelt.",
      "Crossing cold braided currents safely starts with timing: river levels peak in late afternoon and drop sharply overnight. We plan technical crossings for crisp morning windows.",
      "Every traveler packs dedicated neoprene river shoes and dual waterproof dry sacks inside their pack liner—keeping sleeping layers bone-dry no matter what the highlands throw at us."
    ]
  }
];

const STORAGE_KEY = "crestline_saved_expeditions_v1";

const state = {
  terrain: "all",
  duration: "all",
  keyword: "",
  sort: "featured",
  savedIds: loadSavedIds(),
  activeSpotlightTab: "route"
};

function loadSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistSavedIds() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedIds));
  } catch {
    // Ignore storage quota errors in restricted contexts
  }
}

function formatPrice(amount) {
  return "$" + Number(amount).toLocaleString("en-US");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function getFilteredExpeditions() {
  let list = EXPEDITIONS.filter((trip) => {
    if (state.terrain !== "all" && trip.terrain !== state.terrain) {
      return false;
    }
    if (state.duration !== "all" && trip.durationBucket !== state.duration) {
      return false;
    }
    if (state.keyword.trim()) {
      const q = state.keyword.trim().toLowerCase();
      const haystack = `${trip.title} ${trip.region} ${trip.terrainLabel} ${trip.summary}`.toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === "duration-asc") {
    list = [...list].sort((a, b) => a.durationDays - b.durationDays);
  }

  return list;
}

function renderDestinations() {
  const grid = document.getElementById("destinationsGrid");
  const emptyState = document.getElementById("emptyState");
  const statusEl = document.getElementById("resultsStatus");
  const resetBtn = document.getElementById("resetFiltersBtn");

  const trips = getFilteredExpeditions();
  const hasFilters =
    state.terrain !== "all" || state.duration !== "all" || state.keyword.trim() !== "" || state.sort !== "featured";

  resetBtn.hidden = !hasFilters;
  statusEl.textContent = `SHOWING ${trips.length} OF ${EXPEDITIONS.length} ACTIVE EXPEDITIONS`;

  if (trips.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  grid.innerHTML = trips
    .map((trip) => {
      const isSaved = state.savedIds.includes(trip.id);
      const badgeClass =
        trip.difficulty === "Expedition" ? "difficulty-badge difficulty-badge--expedition" : "difficulty-badge";

      return `
        <article class="trip-card">
          <div class="trip-card__media">
            <img src="${trip.image}" alt="${trip.title} in ${trip.region}" loading="lazy" />
            <div class="trip-card__overlay"></div>
            <div class="trip-card__top">
              <span class="${badgeClass}">${trip.difficulty}</span>
              <button
                class="bookmark-btn ${isSaved ? "is-saved" : ""}"
                type="button"
                data-save-id="${trip.id}"
                aria-label="${isSaved ? "Remove from saved" : "Save expedition"}"
              >
                <svg viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
              </button>
            </div>
            <span class="trip-card__coords">${trip.coords}</span>
          </div>

          <div class="trip-card__body">
            <span class="trip-card__region">${trip.region} · ${trip.terrainLabel}</span>
            <h3 class="trip-card__title">${trip.title}</h3>
            <p class="trip-card__summary">${trip.summary}</p>

            <div class="trip-card__stats">
              <span>${trip.durationDays} DAYS</span>
              <span>·</span>
              <span>${trip.distance}</span>
              <span>·</span>
              <span>${trip.elevation}</span>
            </div>

            <div class="trip-card__footer">
              <div class="trip-price">
                <small>FROM</small>
                <strong>${formatPrice(trip.price)}</strong>
              </div>
              <button class="btn btn-dark btn-sm" type="button" data-inspect-id="${trip.id}">
                View Itinerary
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderFieldNotes() {
  const container = document.getElementById("notesGrid");
  container.innerHTML = FIELD_NOTES.map(
    (note) => `
      <article class="note-card">
        <div class="note-card__img">
          <img src="${note.image}" alt="${note.title}" loading="lazy" />
        </div>
        <div class="note-card__body">
          <div class="note-card__meta">
            <span>${note.category}</span>
            <span>${note.readTime}</span>
          </div>
          <h3>${note.title}</h3>
          <p>${note.excerpt}</p>
          <button class="note-read-btn" type="button" data-note-id="${note.id}">Read Dispatch →</button>
        </div>
      </article>
    `
  ).join("");
}

function renderSavedUI() {
  const countEl = document.getElementById("savedCount");
  const listEl = document.getElementById("savedList");
  countEl.textContent = String(state.savedIds.length);

  if (state.savedIds.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <h3>No Saved Expeditions Yet</h3>
        <p>Tap the bookmark icon on any expedition card to build your shortlist.</p>
      </div>
    `;
    return;
  }

  const savedTrips = EXPEDITIONS.filter((t) => state.savedIds.includes(t.id));
  listEl.innerHTML = savedTrips
    .map(
      (trip) => `
      <div class="saved-item">
        <img src="${trip.image}" alt="${trip.title}" />
        <div>
          <span class="mono-tag">${trip.durationDays} DAYS · ${formatPrice(trip.price)}</span>
          <h4>${trip.title}</h4>
          <div class="saved-item__actions">
            <button type="button" class="saved-item__book" data-book-id="${trip.id}">Book This Route</button>
            <button type="button" class="saved-item__remove" data-save-id="${trip.id}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function toggleSaved(id) {
  const exists = state.savedIds.includes(id);
  const trip = EXPEDITIONS.find((t) => t.id === id);
  if (exists) {
    state.savedIds = state.savedIds.filter((item) => item !== id);
    if (trip) showToast(`Removed ${trip.title} from shortlist`);
  } else {
    state.savedIds = [...state.savedIds, id];
    if (trip) showToast(`Saved ${trip.title} to your shortlist`);
  }
  persistSavedIds();
  renderDestinations();
  renderSavedUI();
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
}

function openItineraryModal(tripId) {
  const trip = EXPEDITIONS.find((t) => t.id === tripId);
  if (!trip) return;

  const body = document.getElementById("itineraryModalBody");
  body.innerHTML = `
    <div class="itinerary-hero">
      <img src="${trip.image}" alt="${trip.title}" />
      <div class="itinerary-hero__scrim"></div>
      <div class="itinerary-hero__info">
        <span class="mono-tag">${trip.region} · ${trip.coords}</span>
        <h2 id="modalTitle">${trip.title}</h2>
      </div>
    </div>

    <div class="itinerary-body">
      <div class="itinerary-stats-bar">
        <div><span>Duration</span><strong>${trip.durationDays} Days</strong></div>
        <div><span>Distance</span><strong>${trip.distance}</strong></div>
        <div><span>Max Elevation</span><strong>${trip.elevation}</strong></div>
        <div><span>Group Limit</span><strong>Max ${trip.groupMax} Guests</strong></div>
      </div>

      <p>${trip.summary}</p>

      <h3>Route Breakdown</h3>
      <div class="timeline">
        ${trip.itinerary
          .map(
            (step) => `
          <div class="timeline-item">
            <span class="timeline-day">${step.day}</span>
            <div>
              <h4>${step.title}</h4>
              <p>${step.detail}</p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <h3>Included Logistics</h3>
      <ul class="check-list" style="color: var(--text-dark); margin-bottom: 1.5rem;">
        ${trip.included.map((item) => `<li style="color: var(--text-dark);">${item}</li>`).join("")}
      </ul>

      <div class="itinerary-modal-footer">
        <div class="trip-price">
          <small>ALL-INCLUSIVE EXPEDITION RATE</small>
          <strong>${formatPrice(trip.price)} <span style="font-size:0.9rem;font-family:var(--font-sans);font-weight:500;">/ person</span></strong>
        </div>
        <button class="btn btn-primary btn-lg" type="button" id="modalReserveBtn">
          Reserve This Expedition
        </button>
      </div>
    </div>
  `;

  document.getElementById("modalReserveBtn").addEventListener("click", () => {
    closeModal("itineraryModal");
    openBookingModal(trip.id);
  });

  openModal("itineraryModal");
}

function openNoteModal(noteId) {
  const note = FIELD_NOTES.find((n) => n.id === noteId);
  if (!note) return;

  const body = document.getElementById("noteModalBody");
  body.innerHTML = `
    <span class="section-kicker">${note.category} · ${note.readTime}</span>
    <h2 id="noteModalTitle" style="font-family:var(--font-display);font-size:2.2rem;line-height:1.05;margin:0.35rem 0 1rem;text-transform:uppercase;">${note.title}</h2>
    <img src="${note.image}" alt="${note.title}" style="border-radius:12px;margin-bottom:1.25rem;aspect-ratio:16/9;object-fit:cover;width:100%;" />
    ${note.content.map((p) => `<p style="color:var(--text-muted);margin:0 0 1rem;">${p}</p>`).join("")}
    <div style="margin-top:1.5rem;padding-top:1rem;border-top:1px solid var(--border-light);display:flex;justify-content:flex-end;">
      <button type="button" class="btn btn-primary" data-close-note>Back to Expeditions</button>
    </div>
  `;

  body.querySelector("[data-close-note]").addEventListener("click", () => closeModal("noteModal"));
  openModal("noteModal");
}

function populateBookingTrips() {
  const select = document.getElementById("bookingTrip");
  select.innerHTML = EXPEDITIONS.map(
    (trip) => `<option value="${trip.id}">${trip.title} — ${trip.durationDays} Days (${formatPrice(trip.price)})</option>`
  ).join("");
}

function updateBookingTotal() {
  const tripId = document.getElementById("bookingTrip").value;
  const guests = Math.max(1, parseInt(document.getElementById("bookingGuests").value, 10) || 1);
  const includeGear = document.getElementById("bookingGear").checked;

  const trip = EXPEDITIONS.find((t) => t.id === tripId) || EXPEDITIONS[0];
  const gearCost = includeGear ? 180 * guests : 0;
  const total = trip.price * guests + gearCost;

  document.getElementById("bookingTotal").textContent = formatPrice(total);
}

function openBookingModal(preselectedTripId) {
  const form = document.getElementById("bookingForm");
  const success = document.getElementById("bookingSuccess");
  form.hidden = false;
  success.hidden = true;

  if (preselectedTripId) {
    document.getElementById("bookingTrip").value = preselectedTripId;
  }
  updateBookingTotal();
  openModal("bookingModal");
}

function renderSpotlightTab(tabKey) {
  state.activeSpotlightTab = tabKey;
  document.querySelectorAll(".s-tab").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.tab === tabKey);
  });

  const items = SPOTLIGHT_TABS[tabKey] || SPOTLIGHT_TABS.route;
  document.getElementById("spotlightPanel").innerHTML = `
    <ul class="check-list">
      ${items.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;
}

function resetAllFilters() {
  state.terrain = "all";
  state.duration = "all";
  state.keyword = "";
  state.sort = "featured";

  document.getElementById("searchKeyword").value = "";
  document.getElementById("searchTerrain").value = "all";
  document.getElementById("searchDuration").value = "all";
  document.getElementById("sortSelect").value = "featured";

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.filter === "all");
  });

  renderDestinations();
}

function bindEvents() {
  // Hero Search Form
  document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.keyword = document.getElementById("searchKeyword").value;
    state.terrain = document.getElementById("searchTerrain").value;
    state.duration = document.getElementById("searchDuration").value;

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.filter === state.terrain);
    });

    renderDestinations();
    document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
  });

  // Terrain Filter Pills
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.terrain = pill.dataset.filter;
      document.getElementById("searchTerrain").value = state.terrain;
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      renderDestinations();
    });
  });

  // Sort Select
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderDestinations();
  });

  // Reset Buttons
  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

  // Destinations Grid Delegation
  document.getElementById("destinationsGrid").addEventListener("click", (e) => {
    const saveBtn = e.target.closest("[data-save-id]");
    if (saveBtn) {
      toggleSaved(saveBtn.dataset.saveId);
      return;
    }
    const inspectBtn = e.target.closest("[data-inspect-id]");
    if (inspectBtn) {
      openItineraryModal(inspectBtn.dataset.inspectId);
    }
  });

  // Field Notes Delegation
  document.getElementById("notesGrid").addEventListener("click", (e) => {
    const noteBtn = e.target.closest("[data-note-id]");
    if (noteBtn) {
      openNoteModal(noteBtn.dataset.noteId);
    }
  });

  // Spotlight Tabs & Buttons
  document.querySelectorAll(".s-tab").forEach((btn) => {
    btn.addEventListener("click", () => renderSpotlightTab(btn.dataset.tab));
  });
  document.getElementById("spotlightInspectBtn").addEventListener("click", () => {
    openItineraryModal("patagonia-traverse");
  });
  document.getElementById("spotlightBookBtn").addEventListener("click", () => {
    openBookingModal("patagonia-traverse");
  });

  // Booking Triggers
  document.getElementById("headerBookBtn").addEventListener("click", () => openBookingModal());
  document.getElementById("mobileBookBtn").addEventListener("click", () => {
    document.getElementById("mobileNav").hidden = true;
    openBookingModal();
  });
  document.getElementById("bannerBookBtn").addEventListener("click", () => openBookingModal());
  document.getElementById("footerBookLink").addEventListener("click", () => openBookingModal());

  // Booking Form Interactions
  document.getElementById("bookingTrip").addEventListener("change", updateBookingTotal);
  document.getElementById("bookingGear").addEventListener("change", updateBookingTotal);

  document.getElementById("guestsMinus").addEventListener("click", () => {
    const input = document.getElementById("bookingGuests");
    input.value = String(Math.max(1, parseInt(input.value, 10) - 1));
    updateBookingTotal();
  });

  document.getElementById("guestsPlus").addEventListener("click", () => {
    const input = document.getElementById("bookingGuests");
    input.value = String(Math.min(10, parseInt(input.value, 10) + 1));
    updateBookingTotal();
  });

  document.getElementById("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const trip = EXPEDITIONS.find((t) => t.id === document.getElementById("bookingTrip").value);
    const name = document.getElementById("bookingName").value.trim();
    const email = document.getElementById("bookingEmail").value.trim();
    const month = document.getElementById("bookingMonth").value;
    const guests = document.getElementById("bookingGuests").value;
    const total = document.getElementById("bookingTotal").textContent;

    document.getElementById("bookingForm").hidden = true;
    document.getElementById("bookingSuccess").hidden = false;
    document.getElementById("bookingSuccessText").textContent =
      `Thanks, ${name}! Your ${guests}-traveler inquiry for ${trip.title} (${month}, est. ${total}) has been logged. Our route architects will send your expedition dossier to ${email}.`;
    showToast("Expedition inquiry submitted!");
  });

  // Saved Drawer
  document.getElementById("openSavedBtn").addEventListener("click", () => openModal("savedDrawer"));
  document.getElementById("footerSavedLink").addEventListener("click", () => openModal("savedDrawer"));
  document.getElementById("closeSavedBtn").addEventListener("click", () => closeModal("savedDrawer"));

  document.getElementById("savedList").addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-save-id]");
    if (removeBtn) {
      toggleSaved(removeBtn.dataset.saveId);
      return;
    }
    const bookBtn = e.target.closest("[data-book-id]");
    if (bookBtn) {
      closeModal("savedDrawer");
      openBookingModal(bookBtn.dataset.bookId);
    }
  });

  // Close Modals via Backdrop or Close Buttons
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  ["itineraryModal", "noteModal", "bookingModal", "savedDrawer"].forEach((id) => {
    document.getElementById(id).addEventListener("click", (e) => {
      if (e.target.id === id) {
        closeModal(id);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["itineraryModal", "noteModal", "bookingModal", "savedDrawer"].forEach(closeModal);
    }
  });

  // Mobile Menu
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  mobileBtn.addEventListener("click", () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    mobileBtn.setAttribute("aria-expanded", String(!isOpen));
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Newsletter Form
  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletterEmail");
    showToast(`Subscribed ${emailInput.value.trim()} to Crestline Trail Releases!`);
    emailInput.value = "";
  });
}

function init() {
  populateBookingTrips();
  renderDestinations();
  renderFieldNotes();
  renderSavedUI();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);
