const THEME_STORAGE_KEY = "little_bean_theme";

var main = typeof document;

const cafeData = {
  name: "Little Bean Cafe",
  tagline: "Small-batch pours and warm mornings by Mia & Leo.",
  heroImage: "./assets/cafe-hero.jpg",
  orderEmail: "orders@littlebeancafe.example",
  navItems: [
    { label: "Home", href: "#home" },
    { label: "Story", href: "#story" },
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Visit", href: "#visit" },
    { label: "Order", href: "#order" },
  ],
  storySteps: [
    {
      step: 1,
      title: "One Tiny Cart & One Machine",
      description: "Mia and Leo started at dawn with a single wooden cart and one espresso machine.",
      image: "./assets/story-cart.jpg",
    },
    {
      step: 2,
      title: "Small-Batch Beans & Baking",
      description: "Neighbors loved the roasted blends, so they added fresh morning pastries.",
      image: "./assets/story-beans.jpg",
    },
    {
      step: 3,
      title: "A Corner of Their Own",
      description: "Regulars helped them move off the sidewalk into a cozy neighborhood room.",
      image: "./assets/cafe-hero.jpg",
    },
    {
      step: 4,
      title: "Little Bean Cafe Today",
      description: "Still pouring daily drinks and warm snacks with the same personal touch.",
      image: "./assets/house-latte.jpg",
    },
  ],
  about: {
    heading: "About Little Bean Cafe",
    subtitle: "A neighborhood corner built on slow mornings and honest ingredients.",
    paragraphs: [
      "Mia and Leo opened Little Bean Cafe to give neighbors a calm spot for freshly pulled espresso, comforting drinks, and oven-warm snacks.",
      "Every cup and pastry is prepared in small batches so regulars always know what to expect when they walk through the door.",
    ],
  },
  filters: ["All", "Hot", "Cold", "Snacks"],
  menuItems: [
    {
      id: "house-latte",
      name: "House Latte",
      priceUSD: 4.75,
      category: "Hot",
      description: "Double espresso folded into steamed milk with a light microfoam cap.",
      details: "Roasted medium-dark for chocolate notes. Available with whole, oat, or almond milk.",
      image: "./assets/house-latte.jpg",
    },
    {
      id: "caramel-cortado",
      name: "Caramel Cortado",
      priceUSD: 4.5,
      category: "Hot",
      description: "Equal parts bold espresso and warm milk finished with roasted caramel.",
      details: "Served in a 4.5 oz glass with house-simmered burnt-sugar caramel drizzle.",
      image: "./assets/caramel-cortado.jpg",
    },
    {
      id: "cold-brew-reserve",
      name: "Cold Brew Reserve",
      priceUSD: 5.0,
      category: "Cold",
      description: "Slow-steeped 18-hour cold brew with notes of cocoa and toasted walnut.",
      details: "Filtered for a smooth, low-acid finish and poured over crystal-clear ice.",
      image: "./assets/cold-brew.jpg",
    },
    {
      id: "butter-croissant",
      name: "Butter Croissant",
      priceUSD: 4.25,
      category: "Snacks",
      description: "Flaky laminated pastry baked golden each morning.",
      details: "Three-day fermented dough folded with cultured butter; best warmed slightly.",
      image: "./assets/butter-croissant.jpg",
    },
    {
      id: "cinnamon-morning-bun",
      name: "Cinnamon Morning Bun",
      priceUSD: 4.95,
      category: "Snacks",
      description: "Swirled brioche dough dusted with cinnamon sugar and vanilla glaze.",
      details: "Baked in cast-iron pans with Ceylon cinnamon and a light Madagascar vanilla finish.",
      image: "./assets/cinnamon-bun.jpg",
    },
    {
      id: "banana-walnut-loaf",
      name: "Banana Walnut Loaf",
      priceUSD: 3.95,
      category: "Snacks",
      description: "Moist ripe-banana slice studded with crunchy roasted walnuts.",
      details: "Contains tree nuts (walnuts); paired well with House Latte or Cold Brew Reserve.",
      image: "./assets/banana-loaf.jpg",
    },
  ],
  hours: "Daily · 7:00 AM – 6:00 PM",
};

function formatUSD(amount)
{
  return `USD $${amount.toFixed(2)}`;
}

function createTimeline(steps)
{
  return steps
    .map(
      (item) => `
        <article class="timeline-step" data-step="${item.step}">
          <img src="${item.image}" alt="${item.title}" />
          <div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function createMenuCards(items)
{
  return items
    .map(
      (item) => `
        <article class="menu-card">
          <img src="${item.image}" alt="${item.name} (${item.category})" />
          <div class="menu-card-body">
            <div class="menu-card-top">
              <h3 class="menu-card-title">${item.name}</h3>
              <span class="menu-price">${formatUSD(item.priceUSD)}</span>
            </div>
            <p class="menu-card-desc">${item.description}</p>
            <button class="read-more-btn" type="button" data-item-id="${item.id}">
              Read more
            </button>
          </div>
        </article>
      `
    )
    .join("");
}

function setupScrollHighlight(header)
{
  const links = [...header.querySelectorAll(".nav-links a")];
  const targets = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) =>
    {
      entries.forEach((entry) =>
      {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach((link) =>
        {
          link.classList.toggle("is-lit", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
  );

  targets.forEach((section) => observer.observe(section));
}

function applySavedTheme(themeBtn)
{
  const isNight = localStorage.getItem(THEME_STORAGE_KEY) === "night";
  document.documentElement.dataset.theme = isNight ? "night" : "day";
  themeBtn.setAttribute("aria-pressed", String(isNight));
  themeBtn.textContent = isNight ? "Day" : "Night";
}

function getTimeGreeting(cafeName, date = new Date())
{
  const hour = date.getHours();
  if (hour < 12) return `Good morning! Welcome to ${cafeName} — fresh pours are ready.`;
  if (hour < 17) return `Good afternoon! Welcome to ${cafeName} — grab a pick-me-up.`;
  return `Good evening! Welcome to ${cafeName} — cozy up for a nightcap.`;
}

function getSelectedOrderItems(form, menuItems)
{
  const checkedIds = new Set(
    [...form.querySelectorAll('input[name="orderItems"]:checked')].map(
      (input) => input.value
    )
  );
  return menuItems.filter((item) => checkedIds.has(item.id));
}

function buildOrderMailto({ emailTo, customerName, customerEmail, selectedItems, notes, totalUSD })
{
  const subject = encodeURIComponent(`Little Bean Cafe Order — ${customerName}`);
  const lines = [
    `Hello Mia & Leo,`,
    ``,
    `My name is ${customerName} (${customerEmail}).`,
    `I would like to order:`,
    ...selectedItems.map((item) => `- ${item.name} (${formatUSD(item.priceUSD)})`),
    `Estimated Total: ${formatUSD(totalUSD)}`,
  ];

  if (notes)
  {
    lines.push(``, `Notes: ${notes}`);
  }

  const body = encodeURIComponent(lines.join("\n"));
  return `mailto:${encodeURIComponent(emailTo)}?subject=${subject}&body=${body}`;
}

function createCafeFrame(data)
{
  const root = document.getElementById("app");
  let activeFilter = "All";

  const header = document.createElement("header");
  header.innerHTML = `
    <nav class="navbar" aria-label="Primary">
      <a class="brand" href="#home">${data.name}</a>
      <div class="nav-actions">
        <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Toggle menu">
          Menu
        </button>
        <ul class="nav-links">
          ${data.navItems
      .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
      .join("")}
        </ul>
        <button id="night-toggle" class="theme-btn" type="button" aria-pressed="false">
          Night
        </button>
      </div>
    </nav>
  `;

  main = document.createElement("main");

  main.innerHTML = `
    <section id="home" class="hero">
      <img src="${data.heroImage}" alt="Interior of ${data.name}" />
      <div class="hero-content">
        <h1>Welcome to ${data.name}</h1>
        <p>${data.tagline}</p>
        <a class="cta-btn" href="#menu">Explore Menu</a>
      </div>
    </section>

    <section id="story" class="section" aria-labelledby="story-heading">
      <div class="section-header">
        <h2 id="story-heading">How Little Bean Cafe Began</h2>
        <p>Four steps from one tiny cart to your neighborhood spot.</p>
      </div>
      <div class="timeline">
        ${createTimeline(data.storySteps)}
      </div>
    </section>

    <section id="about" class="section" aria-labelledby="about-heading">
      <div class="section-header">
        <h2 id="about-heading">${data.about.heading}</h2>
        <p>${data.about.subtitle}</p>
      </div>
      <div class="about-box">
        ${data.about.paragraphs.map((text) => `<p>${text}</p>`).join("")}
      </div>
    </section>

    <section id="menu" class="section" aria-labelledby="menu-heading">
      <div class="section-header">
        <h2 id="menu-heading">Drinks &amp; Snacks</h2>
        <p>Tap a filter to narrow the menu; every price is in USD $.</p>
      </div>
      <div class="filter-bar" role="group" aria-label="Filter menu by category">
        ${data.filters
      .map(
        (category) => `
              <button
                class="filter-btn ${category === activeFilter ? "is-active" : ""}"
                type="button"
                data-filter="${category}"
              >
                ${category}
              </button>
            `
      )
      .join("")}
      </div>
      <div id="menu-grid" class="menu-grid"></div>
    </section>
    <section id="order" class="section" aria-labelledby="order-heading">
      <div class="section-header">
        <h2 id="order-heading">Order Ahead</h2>
        <p>Check what you would like and open your order in your email app.</p>
      </div>
      <div class="order-card">
        <p id="cafe-greeting" class="cafe-greeting" aria-live="polite">
          ${getTimeGreeting(data.name)}
        </p>

        <form id="cafe-order-form" class="order-form" novalidate>
          <div class="form-row">
            <div class="form-field">
              <label for="customer-name">Your name</label>
              <input id="customer-name" name="customerName" type="text" required placeholder="Alex Rivera" />
            </div>
            <div class="form-field">
              <label for="customer-email">Your email</label>
              <input id="customer-email" name="customerEmail" type="email" required placeholder="alex@example.com" />
            </div>
          </div>

          <fieldset class="checklist-fieldset">
            <legend class="checklist-legend">What would you like?</legend>
            <div class="checklist-grid">
              ${data.menuItems
      .map(
        (item) => `
                    <label class="check-item">
                      <input type="checkbox" name="orderItems" value="${item.id}" />
                      <span>${item.name} (${formatUSD(item.priceUSD)})</span>
                    </label>
                  `
      )
      .join("")}
            </div>
          </fieldset>

          <div class="form-field">
            <label for="order-notes">Extra notes (optional)</label>
            <textarea id="order-notes" name="notes" rows="2" placeholder="Oat milk, extra warm, no napkin..."></textarea>
          </div>

          <p id="order-total" class="order-summary-line">Selected total: USD $0.00</p>
          <p id="order-error" class="form-error" role="alert"></p>

          <button class="submit-order-btn" type="submit">Open Order in Email App</button>
        </form>
      </div>
    </section>
  `;
  const modal = document.createElement("div");
  modal.id = "item-modal";
  modal.className = "modal-backdrop";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="modal-card">
      <img id="modal-image" src="" alt="" />
      <div class="modal-body">
        <div class="modal-header">
          <h3 id="modal-title"></h3>
          <button id="modal-close" class="modal-close" type="button" aria-label="Close pop-up">✕</button>
        </div>
        <p id="modal-meta" class="modal-meta"></p>
        <p id="modal-details" class="modal-details"></p>
      </div>
    </div>
  `;

  const footer = document.createElement("footer");
  footer.id = "visit";
  footer.className = "footer";
  const year = new Date().getFullYear();
  footer.innerHTML = `
    <span>${data.name} · ${data.hours}</span>
    <span>© ${year} ${data.name}</span>
  `;

  root.replaceChildren(header, main, footer, modal);

  // Mobile nav toggle
  const toggleBtn = header.querySelector(".menu-toggle");
  const navLinks = header.querySelector(".nav-links");
  toggleBtn.addEventListener("click", () =>
  {
    const isOpen = navLinks.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Persistent Night mode toggle
  const themeBtn = header.querySelector("#night-toggle");
  applySavedTheme(themeBtn);
  themeBtn.addEventListener("click", () =>
  {
    const nextIsNight = document.documentElement.dataset.theme !== "night";
    localStorage.setItem(THEME_STORAGE_KEY, nextIsNight ? "night" : "day");
    applySavedTheme(themeBtn);
  });

  // Menu filter logic
  const menuGrid = main.querySelector("#menu-grid");
  const filterButtons = [...main.querySelectorAll(".filter-btn")];

  function renderMenu()
  {
    const visibleItems =
      activeFilter === "All"
        ? data.menuItems
        : data.menuItems.filter((item) => item.category === activeFilter);
    menuGrid.innerHTML = createMenuCards(visibleItems);
  }

  filterButtons.forEach((btn) =>
  {
    btn.addEventListener("click", () =>
    {
      activeFilter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderMenu();
    });
  });

  renderMenu();

  // Read more modal logic
  const modalTitle = modal.querySelector("#modal-title");
  const modalMeta = modal.querySelector("#modal-meta");
  const modalDetails = modal.querySelector("#modal-details");
  const modalImage = modal.querySelector("#modal-image");
  const modalClose = modal.querySelector("#modal-close");

  function openModal(item)
  {
    modalImage.src = item.image;
    modalImage.alt = item.name;
    modalTitle.textContent = item.name;
    modalMeta.textContent = `${item.category} · ${formatUSD(item.priceUSD)}`;
    modalDetails.textContent = `${item.description} ${item.details}`;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    modalClose.focus();
  }

  function closeModal()
  {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  menuGrid.addEventListener("click", (event) =>
  {
    const btn = event.target.closest(".read-more-btn");
    if (!btn) return;
    const item = data.menuItems.find((entry) => entry.id === btn.dataset.itemId);
    if (item) openModal(item);
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) =>
  {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) =>
  {
    if (event.key === "Escape" && modal.classList.contains("is-open"))
    {
      closeModal();
    }
  });

  setupScrollHighlight(header);
}

createCafeFrame(cafeData);
const orderForm = main.querySelector("#cafe-order-form");
const orderTotal = main.querySelector("#order-total");
const orderError = main.querySelector("#order-error");

function updateOrderTotal()
{
  const selected = getSelectedOrderItems(orderForm, data.menuItems);
  const total = selected.reduce((sum, item) => sum + item.priceUSD, 0);
  orderTotal.textContent = `Selected total: ${formatUSD(total)}`;
  return selected;
}

orderForm.addEventListener("change", () =>
{
  orderError.textContent = "";
  updateOrderTotal();
});

orderForm.addEventListener("submit", (event) =>
{
  event.preventDefault();

  const nameInput = orderForm.querySelector("#customer-name");
  const emailInput = orderForm.querySelector("#customer-email");
  const notesInput = orderForm.querySelector("#order-notes");

  const customerName = nameInput.value.trim();
  const customerEmail = emailInput.value.trim();
  const notes = notesInput.value.trim();
  const selectedItems = updateOrderTotal();

  if (!customerName)
  {
    orderError.textContent = "Please enter your name before sending your order.";
    nameInput.focus();
    return;
  }

  if (!customerEmail || !emailInput.checkValidity())
  {
    orderError.textContent = "Please enter a valid email address.";
    emailInput.focus();
    return;
  }

  if (selectedItems.length === 0)
  {
    orderError.textContent = "Please check at least one drink or snack.";
    return;
  }

  orderError.textContent = "";
  const totalUSD = selectedItems.reduce((sum, item) => sum + item.priceUSD, 0);
  const mailtoUrl = buildOrderMailto({
    emailTo: data.orderEmail || "orders@littlebeancafe.example",
    customerName,
    customerEmail,
    selectedItems,
    notes,
    totalUSD,
  });

  window.location.href = mailtoUrl;
});