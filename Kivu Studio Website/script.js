const menuToggle = document.querySelector(".menu-toggle");
const menuPanel = document.querySelector(".menu-panel");
const navItems = [
  ["home", "index.html", "Home"],
  ["services", "our-services.html", "Services"],
  ["team", "team.html", "Team"],
  ["gallery", "gallery.html", "Gallery"],
  ["approach", "our-approach.html", "Approach"],
  ["contact", "contact.html", "Contact"]
];

if (menuToggle && menuPanel) {
  menuToggle.querySelector(".menu-toggle-label").textContent = "Menu";
  const currentPage = { work: "services", portfolio: "services" }[document.body.dataset.page] || document.body.dataset.page;
  menuPanel.replaceChildren();
  const menuLabel = document.createElement("p");
  menuLabel.className = "eyebrow";
  menuLabel.textContent = "Explore";
  menuPanel.append(menuLabel);
  const menuPill = document.createElement("span");
  menuPill.className = "menu-pill";
  menuPill.setAttribute("aria-hidden", "true");
  menuPanel.append(menuPill);
  navItems.forEach(([page, href, label], index) => {
    const link = document.createElement("a");
    link.href = href;
    link.dataset.nav = page;
    link.textContent = label;
    if (page === "contact") link.classList.add("nav-cta");
    if (page === currentPage) link.setAttribute("aria-current", "page");
    menuPanel.append(link);
  });
  const menuNote = document.createElement("div");
  menuNote.className = "menu-note";
  menuNote.textContent = "Innovating the future.";
  menuPanel.append(menuNote);
  const movePill = (link) => {
    if (!link || window.matchMedia("(max-width: 900px)").matches) return;
    const navBounds = menuPanel.getBoundingClientRect();
    const linkBounds = link.getBoundingClientRect();
    menuPill.style.width = `${linkBounds.width}px`;
    menuPill.style.transform = `translateX(${linkBounds.left - navBounds.left}px)`;
    menuPill.classList.add("is-visible");
  };
  const activeLink = menuPanel.querySelector("[aria-current='page']");
  menuPanel.addEventListener("pointerover", (event) => {
    const link = event.target.closest("a:not(.nav-cta)");
    if (link) movePill(link);
  });
  menuPanel.addEventListener("pointerleave", () => movePill(activeLink));
  window.addEventListener("resize", () => {
    const isMobile = window.matchMedia("(max-width: 900px)").matches;
    if (isMobile) menuPanel.hidden = menuToggle.getAttribute("aria-expanded") !== "true";
    else menuPanel.hidden = false;
    movePill(activeLink);
  });
  if (window.matchMedia("(min-width: 901px)").matches) menuPanel.hidden = false;
  requestAnimationFrame(() => movePill(activeLink));
  if (document.fonts) document.fonts.ready.then(() => movePill(activeLink));

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".menu-toggle-label").textContent = "Menu";
    menuPanel.hidden = true;
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.querySelector(".menu-toggle-label").textContent = isOpen ? "Menu" : "Close";
    menuPanel.hidden = isOpen;
  });

  menuPanel.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

}

const siteHeader = document.querySelector(".site-header");
const scrollLine = document.createElement("div");
scrollLine.className = "scroll-line";
scrollLine.setAttribute("aria-hidden", "true");
document.body.prepend(scrollLine);
const updateScrollState = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  document.documentElement.style.setProperty("--scroll-progress", maxScroll > 0 ? String(window.scrollY / maxScroll) : "0");
  if (siteHeader) siteHeader.classList.toggle("scrolled", window.scrollY > 35);
};
window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const revealItems = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.body.classList.add("has-reveal");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((element) => revealObserver.observe(element));
} else {
  revealItems.forEach((element) => element.classList.add("is-visible"));
}

const serviceTabs = [...document.querySelectorAll(".service-tab")];
if (serviceTabs.length) {
  const services = [
    { id: "systems", label: "Management systems", kicker: "Built around your workflow", description: "Management systems that bring your information and day-to-day operations together.", href: "our-services.html#management-systems", art: "web", headline: "Make work\nflow a little\nbetter.", sticker: "✳" },
    { id: "apps", label: "Mobile apps", kicker: "Useful wherever you go", description: "Friendly mobile apps designed around the people who rely on them.", href: "our-services.html#mobile-apps", art: "app", headline: "A better\ntool for\neveryday.", sticker: "↗" },
    { id: "robotics", label: "Robotics & hardware", kicker: "Ideas you can touch", description: "Practical robotics and hardware projects, from early prototypes to real-world solutions.", href: "our-services.html#robotics-hardware", art: "skills", headline: "Build it.\nTest it.\nMake it real.", sticker: "∞" },
    { id: "websites", label: "Websites", kicker: "Made for your next step", description: "Fast, modern websites that work on every phone, with the support to keep them running.", href: "our-services.html#websites", art: "marketing", headline: "Made to\nmove you\nforward.", sticker: "↗" }
  ];
  const description = document.querySelector("#service-description");
  const kicker = document.querySelector("#service-kicker");
  const serviceLink = document.querySelector("#service-link");
  const deckArt = document.querySelector("#deck-art");
  const deckTitle = document.querySelector("#deck-browser-title");
  const deckSticker = document.querySelector("#deck-sticker");
  const deckLabel = document.querySelector("#deck-label");
  const deckNumber = document.querySelector("#deck-number");
  const pauseButton = document.querySelector("#deck-pause");
  let activeIndex = 0;
  let isPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer;

  const showService = (index) => {
    activeIndex = index;
    const service = services[index];
    serviceTabs.forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    kicker.textContent = service.kicker;
    description.textContent = service.description;
    serviceLink.href = service.href;
    deckArt.className = `deck-art deck-${service.art} deck-changing`;
    deckTitle.textContent = service.headline;
    deckSticker.textContent = service.sticker;
    deckLabel.textContent = service.label;
    deckNumber.textContent = `${String(index + 1).padStart(2, "0")} / ${String(services.length).padStart(2, "0")}`;
    window.setTimeout(() => deckArt.classList.remove("deck-changing"), 500);
  };

  const startCarousel = () => {
    window.clearInterval(timer);
    if (!isPaused) timer = window.setInterval(() => showService((activeIndex + 1) % services.length), 5000);
  };

  serviceTabs.forEach((tab, index) => tab.addEventListener("click", () => {
    showService(index);
    startCarousel();
  }));
  pauseButton.addEventListener("click", () => {
    isPaused = !isPaused;
    pauseButton.setAttribute("aria-pressed", String(isPaused));
    pauseButton.textContent = isPaused ? "Play cards" : "Pause cards";
    startCarousel();
  });
  showService(0);
  pauseButton.setAttribute("aria-pressed", String(isPaused));
  pauseButton.textContent = isPaused ? "Play cards" : "Pause cards";
  startCarousel();
}

const builder = document.querySelector("#idea-builder");
if (builder) {
  const steps = [...builder.querySelectorAll(".builder-step")];
  const result = builder.querySelector(".builder-result");
  const progress = document.querySelectorAll(".builder-progress span");
  let currentStep = 0;

  const showStep = (step) => {
    currentStep = step;
    steps.forEach((element, index) => { element.hidden = index !== step; });
    progress.forEach((element, index) => element.classList.toggle("progress-active", index <= step));
    document.querySelector(".builder-progress").setAttribute("aria-label", `Step ${step + 1} of ${steps.length}`);
  };

  builder.querySelectorAll(".builder-next").forEach((button) => {
    button.addEventListener("click", () => showStep(Math.min(currentStep + 1, steps.length - 1)));
  });
  builder.querySelectorAll(".builder-back").forEach((button) => {
    button.addEventListener("click", () => showStep(Math.max(currentStep - 1, 0)));
  });
  builder.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = builder.elements.name.value.trim() || "Your next big idea";
    const category = builder.elements.category.value;
    const color = ["sunset", "garden", "berry"].includes(builder.elements.color.value) ? builder.elements.color.value : "sunset";
    const extras = new FormData(builder).getAll("extras");
    const extrasMarkup = extras.length
      ? extras.map((extra) => `<li>${escapeHtml(extra)}</li>`).join("")
      : "<li>Make it clear and easy to use</li>";
    steps.forEach((element) => { element.hidden = true; });
    result.hidden = false;
    result.innerHTML = `<span class="eyebrow">Your website idea</span><h3>${escapeHtml(name)}</h3><p>A ${escapeHtml(category.toLowerCase())} website, shaped around what you want people to do.</p><div class="preview-card preview-${color}"><div><span>MADE FOR YOU</span><br><strong>${escapeHtml(name)}</strong></div><span class="preview-swatch" aria-hidden="true"></span></div><ul class="check-list">${extrasMarkup}</ul><a class="button button-outline" href="contact.html">Talk to us about it <span>↗</span></a><button class="text-link builder-reset" type="button">Start again</button>`;
    result.querySelector(".builder-reset").addEventListener("click", () => {
      builder.reset();
      result.hidden = true;
      showStep(0);
    });
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`InnovaTeens Tech Foundation enquiry — ${data.get("topic")}`);
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nLooking for: ${data.get("topic")}\n\n${data.get("message")}`);
    document.querySelector("#form-status").textContent = "Opening an email addressed to ayvantrevis@gmail.com. Review it and press Send in your mail app.";
    window.location.href = `mailto:ayvantrevis@gmail.com?subject=${subject}&body=${body}`;
  });
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[character]);
}
