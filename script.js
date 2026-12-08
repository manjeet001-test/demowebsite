const ITINERARIES = {
  "kashmir-heaven": {
    title: "Kashmir Heaven on Earth (6D/5N)",
    price: "₹18,999 per person",
    days: [
      "Day 1: Arrive in Srinagar, check into a luxury Dal Lake houseboat & evening Shikara ride.",
      "Day 2: Mughal Gardens tour (Nishat Bagh, Shalimar Bagh) & Shankaracharya Temple.",
      "Day 3: Excursion to Gulmarg — Gondola cable car ride & snow meadows.",
      "Day 4: Drive to Pahalgam via saffron fields of Pampore & Awantipora ruins.",
      "Day 5: Pahalgam Betaab Valley, Aru Valley & Lidder River leisure.",
      "Day 6: Breakfast & drop at Srinagar Airport with warm memories."
    ]
  },
  "royal-rajasthan": {
    title: "Royal Rajasthan Heritage Trail (7D/6N)",
    price: "₹21,999 per person",
    days: [
      "Day 1: Arrive in Jaipur, evening visit to Nahargarh Fort sunset viewpoint.",
      "Day 2: Amber Fort, Hawa Mahal, City Palace & Jantar Mantar guided walk.",
      "Day 3: Drive to Jodhpur, check into heritage haveli & Clock Tower bazaar.",
      "Day 4: Mehrangarh Fort, Jaswant Thada & blue-walled old city walk.",
      "Day 5: Transfer to Udaipur via Ranakpur Jain Temples.",
      "Day 6: City Palace Udaipur, Saheliyon-ki-Bari & sunset boat ride on Lake Pichola.",
      "Day 7: Departure transfer from Udaipur Airport or Railway Station."
    ]
  },
  "kerala-bliss": {
    title: "Kerala Backwaters & Munnar (5D/4N)",
    price: "₹16,499 per person",
    days: [
      "Day 1: Arrive in Kochi — Fort Kochi walk, Chinese Fishing Nets & Kathakali show.",
      "Day 2: Scenic drive to Munnar past Cheeyappara Waterfalls & spice gardens.",
      "Day 3: Eravikulam National Park, Mattupetty Dam & tea museum.",
      "Day 4: Drive to Alleppey & board your private kettuvallam houseboat (all meals included).",
      "Day 5: Morning backwater cruise, disembark & transfer to Kochi Airport."
    ]
  },
  "goa-escape": {
    title: "Goa Sun, Sand & Heritage (4D/3N)",
    price: "₹12,499 per person",
    days: [
      "Day 1: Arrive in Goa, resort check-in & sunset at Candolim/Calangute beach.",
      "Day 2: North Goa forts (Aguada & Chapora), Vagator cliffs & evening Mandovi River cruise.",
      "Day 3: Old Goa UNESCO churches, Latin Quarter Fontainhas walk & Palolem beach leisure.",
      "Day 4: Breakfast, local cashew market stop & airport drop."
    ]
  },
  "ladakh-expedition": {
    title: "Ladakh Himalayan Expedition (7D/6N)",
    price: "₹24,999 per person",
    days: [
      "Day 1: Arrive in Leh, full day rest & acclimatization.",
      "Day 2: Sham Valley — Magnetic Hill, Sangam confluence & Hall of Fame.",
      "Day 3: Cross Khardung La Pass (17,582 ft) into Nubra Valley & Hunder sand dunes.",
      "Day 4: Turtuk border village excursion & Diskit Monastery.",
      "Day 5: Drive via Shyok Valley to Pangong Tso lakefront camp.",
      "Day 6: Sunrise at Pangong Lake, return to Leh via Chang La Pass.",
      "Day 7: Morning departure from Leh Kushok Bakula Rimpochee Airport."
    ]
  },
  "varanasi-taj": {
    title: "Taj & Sacred Varanasi Soul (6D/5N)",
    price: "₹15,499 per person",
    days: [
      "Day 1: Arrive in Delhi, Qutub Minar & India Gate heritage circuit.",
      "Day 2: Express drive to Agra, Mehtab Bagh sunset view of the Taj Mahal.",
      "Day 3: Sunrise Taj Mahal visit, Agra Fort & overnight train/flight to Varanasi.",
      "Day 4: Arrive Varanasi, Kashi Vishwanath Corridor & evening Dashashwamedh Ganga Aarti.",
      "Day 5: Sunrise boat ride across the Ghats & Sarnath Buddhist heritage excursion.",
      "Day 6: Morning leisure & airport/station departure."
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  // Navbar scroll styling & active section tracking
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    let currentId = "home";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  hamburgerBtn.addEventListener("click", () => {
    const isExpanded = hamburgerBtn.getAttribute("aria-expanded") === "true";
    hamburgerBtn.setAttribute("aria-expanded", String(!isExpanded));
    mobileMenu.hidden = isExpanded;
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburgerBtn.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
    });
  });

  // Destination category filter
  const destPills = document.querySelectorAll("[data-dest-filter]");
  const destCards = document.querySelectorAll(".dest-card");

  destPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.destFilter;
      destPills.forEach((p) => {
        p.classList.toggle("active", p === pill);
        p.setAttribute("aria-selected", String(p === pill));
      });
      destCards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  // Package filtering
  const packageFilterSelect = document.getElementById("packageFilterSelect");
  const packageCards = document.querySelectorAll(".pkg-card");

  const filterPackages = (dest, duration = "any") => {
    packageFilterSelect.value = dest;
    packageCards.forEach((card) => {
      const matchesDest = dest === "all" || card.dataset.pkgDest === dest;
      const matchesDur = duration === "any" || card.dataset.pkgDuration === duration;
      card.hidden = !(matchesDest && matchesDur);
    });
  };

  packageFilterSelect.addEventListener("change", (e) => {
    filterPackages(e.target.value, "any");
  });

  document.querySelectorAll(".js-filter-packages, .js-footer-dest").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const dest = trigger.dataset.targetDest;
      filterPackages(dest, "any");
      document.getElementById("packages").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Hero quick trip finder
  const tripFinderForm = document.getElementById("tripFinderForm");
  tripFinderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dest = document.getElementById("finderDestination").value;
    const duration = document.getElementById("finderDuration").value;
    filterPackages(dest, duration);
    // Fallback if strict dest + duration combination has 0 cards
    const anyVisible = Array.from(packageCards).some((c) => !c.hidden);
    if (!anyVisible) {
      filterPackages(dest, "any");
    }
    document.getElementById("packages").scrollIntoView({ behavior: "smooth" });
  });

  // Itinerary & Booking Modal
  const modal = document.getElementById("tripModal");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  const openModal = (html) => {
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  document.querySelectorAll(".js-open-itinerary").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = ITINERARIES[btn.dataset.pkgId];
      if (!data) return;
      const daysHtml = data.days
        .map((day) => {
          const [label, ...rest] = day.split(":");
          return `<li><strong>${label}:</strong>${rest.join(":")}</li>`;
        })
        .join("");
      openModal(`
        <span class="modal-eyebrow">Day-by-Day Itinerary</span>
        <h3 class="modal-title" id="modalTitle">${data.title}</h3>
        <p style="margin:0;color:var(--saffron);font-weight:700;">Starting at ${data.price}</p>
        <ul class="itinerary-days">${daysHtml}</ul>
        <button type="button" class="btn btn-primary btn-block" id="modalBookTrigger">
          Book or Customize This Package
        </button>
      `);
      document.getElementById("modalBookTrigger").addEventListener("click", () => {
        closeModal();
        prefillInquiry(data.title);
      });
    });
  });

  const prefillInquiry = (pkgName) => {
    const msgInput = document.getElementById("leadMessage");
    const destSelect = document.getElementById("leadDestination");
    msgInput.value = `Interested in booking: ${pkgName}. Please share dates and availability.`;
    const lower = pkgName.toLowerCase();
    for (const option of destSelect.options) {
      if (lower.includes(option.value.split(" ")[0].toLowerCase())) {
        destSelect.value = option.value;
        break;
      }
    }
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("leadName").focus(), 450);
  };

  document.querySelectorAll(".js-book-pkg").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefillInquiry(btn.dataset.pkgName);
    });
  });

  // Contact Form Submission
  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("leadName").value.trim();
    const destination = document.getElementById("leadDestination").value;
    contactFeedback.textContent = `Thank you, ${name}! Our specialist will call or WhatsApp you within 2 hours with your ${destination} itinerary.`;
    contactForm.reset();
  });
});
