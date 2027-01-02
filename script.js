"use strict";

function emailLink(subject, message) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
function whatsappLink(message) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}
const serviceMessage = name => "Hi SenDevOps,\n\nI am interested in " + name + ". Please share the details and next steps.\n\nThanks.";

function quoteButton(name) {
  const button = document.createElement("a");
  button.className = "btn btn-small btn-solid quote-link";
  button.href = "#contact";
  button.textContent = "Get a quote ↗";
  button.addEventListener("click", () => {
    showQuoteForm();
    document.getElementById("quoteService").value = name;
    document.getElementById("quoteStatus").textContent = "Selected: " + name + ". Complete the remaining details to prepare your enquiry.";
  });
  return button;
}

function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.className = "service-card";
  card.dataset.category = SERVICE_CATEGORIES[index];
  card.innerHTML = `
    <div class="service-card-top"><span class="service-icon" aria-hidden="true">${service.icon}</span><span class="service-category">${SERVICE_CATEGORIES[index]}</span></div>
    <h3>${service.name}</h3><p>${service.description}</p>
    <div class="service-card-bottom"><div><small>Starting at</small><strong>${service.price}</strong></div><a class="email-inquiry" href="${emailLink("Service inquiry: " + service.name, serviceMessage(service.name))}">Email enquiry ↗</a></div>
  `;
  card.append(quoteButton(service.name));
  return card;
}

function createPackageCard(item, index) {
  const card = document.createElement("article");
  card.className = `package-card ${index === 4 ? "package-featured" : ""}`;
  card.innerHTML = `
    <div class="package-category">${item.label}</div>
    <h3>${item.name}</h3><p>${item.description}</p>
    <small class="price-caption">${item.price === "Custom" ? "Scope-based pricing" : "Starting price"}</small>
    <div class="package-price">${item.price}</div>
    <ul class="check-list">${item.includes.map(feature => `<li>${feature}</li>`).join("")}</ul>
    <div class="package-actions"><a class="package-email" href="${emailLink("Package inquiry: " + item.name, item.message)}">Request via email ↗</a></div>
  `;
  card.querySelector(".package-actions").prepend(quoteButton(item.name));
  return card;
}

function createExperience(item, index) {
  const entry = document.createElement("article");
  entry.className = "timeline-item";
  entry.innerHTML = `
    <div class="timeline-marker"></div>
    <div class="timeline-content">
      <div class="timeline-top"><span class="timeline-period">${item.period}</span>${index === 0 ? '<span class="current-role">Current role</span>' : ""}</div>
      <h3>${item.role}</h3><h4>${item.company}</h4><p class="timeline-location">${item.location}</p>
      <p>${item.description}</p><ul class="experience-points">${item.points.map(point => `<li>${point}</li>`).join("")}</ul>
      <div class="project-tags">${item.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    </div>
  `;
  return entry;
}

function createProjectCard(project, index) {
  const card = document.createElement("article");
  card.className = "project-card";
  const icons = ["☁", "⌘", "↗", "⇆", "◉"];
  card.innerHTML = `
    <div class="project-visual project-visual-${index + 1}"><span class="project-icon" aria-hidden="true">${icons[index % icons.length]}</span><div class="project-visual-track"><i></i><i></i><i></i></div><span class="project-visual-label">${project.category}</span></div>
    <div class="project-content"><span class="project-category">${project.period || project.category}</span><h3>${project.name}</h3><p>${project.description}</p>
    ${project.points ? `<details class="project-detail"><summary>Implementation details</summary><ul class="project-points">${project.points.map(point => `<li>${point}</li>`).join("")}</ul></details>` : ""}
    <div class="project-tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div></div>
  `;
  return card;
}

function renderServices() {
  const grid = document.getElementById("servicesGrid");
  const filters = document.getElementById("serviceFilters");
  const search = document.getElementById("serviceSearch");
  let active = "All";
  const categories = ["All", ...new Set(SERVICE_CATEGORIES)];
  const filterButtons = categories.map(category => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = category; b.className = "filter-button";
    b.setAttribute("aria-pressed", String(category === active));
    b.addEventListener("click", () => {
      active = category;
      filterButtons.forEach(button => button.setAttribute("aria-pressed", String(button.textContent === active)));
      refresh();
    });
    return b;
  });
  filters.replaceChildren(...filterButtons);
  function refresh() {
    const term = search.value.trim().toLowerCase();
    const matches = SERVICES.map((service, index) => ({service, index})).filter(({service, index}) =>
      (active === "All" || active === SERVICE_CATEGORIES[index]) &&
      (!term || [service.name, service.description, service.price, SERVICE_CATEGORIES[index]].join(" ").toLowerCase().includes(term)));
    grid.replaceChildren(...matches.map(({service,index}) => createServiceCard(service,index)));
    document.getElementById("serviceCount").textContent = `${matches.length} of ${SERVICES.length} services`;
    if (!matches.length) {
      const empty = document.createElement("div"); empty.className = "empty-state";
      empty.textContent = "No services match your search. Try a different keyword or category.";
      grid.append(empty);
    }
  }
  search.addEventListener("input", refresh);
  refresh();
}

function showQuoteForm(focus = false) {
  document.getElementById("quoteForm").hidden = false;
  document.getElementById("quoteReview").hidden = true;
  document.getElementById("quoteStep").textContent = "Step 1 of 2 · Your details";
  document.getElementById("quoteProgressReview").classList.remove("is-active");
  document.getElementById("quoteHeading").textContent = "Tell me what you need.";
  document.getElementById("quoteIntro").textContent = "Prepare your project enquiry, then review it before sending.";
  document.getElementById("reviewEmail").removeAttribute("href");
  document.getElementById("reviewWhatsApp").removeAttribute("href");
  document.getElementById("quoteStatus").textContent = "No message is sent until you review and choose a contact method.";
  if (focus) focusQuoteHeading();
}

function focusQuoteHeading() {
  document.getElementById("quoteHeading").focus({preventScroll: true});
  document.querySelector(".quote-card").scrollIntoView({block: "start", behavior: "auto"});
}

function initQuoteForm() {
  const select = document.getElementById("quoteService");
  const addGroup = (label, options) => {
    const group = document.createElement("optgroup"); group.label = label;
    options.forEach(item => { const option = document.createElement("option"); option.value = item.name; option.textContent = item.name + " (" + item.price + ")"; group.append(option); });
    select.append(group);
  };
  addGroup("Individual services", SERVICES); addGroup("Packages", PACKAGES);
  const other = document.createElement("option"); other.value = "Custom / consultation"; other.textContent = "Custom / consultation"; select.append(other);
  const form = document.getElementById("quoteForm");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const f = new FormData(form);
    const name = f.get("name").trim();
    const requirements = f.get("requirements").trim();
    if (!name || !requirements) {
      document.getElementById("quoteStatus").textContent = "Please enter your name and project requirements.";
      return;
    }
    const service = f.get("service");
    const selected = [...SERVICES, ...PACKAGES].find(item => item.name === service);
    const price = selected && selected.price !== "Custom" ? selected.price : "Scope-based";
    const budget = f.get("budget") || "To discuss";
    const timeline = f.get("timeline") || "Flexible / to discuss";
    const message = `Hi SenDevOps,\n\nI would like a project quotation.\n\nName: ${name}\nService / package: ${service}\nIndicative starting price: ${price}\nBudget: ${budget}\nTimeline: ${timeline}\n\nRequirements:\n${requirements}\n\nPlease share the next steps. Thank you!`;

    // Render client-entered text as text, not HTML.
    const values = {reviewService: service, reviewPrice: price, reviewName: name, reviewBudget: budget, reviewTimeline: timeline, reviewRequirements: requirements};
    Object.entries(values).forEach(([id, value]) => { document.getElementById(id).textContent = value; });
    document.getElementById("reviewEmail").href = emailLink("Project quote: " + service, message);
    document.getElementById("reviewWhatsApp").href = whatsappLink(message);
    document.getElementById("reviewStatus").textContent = "Your chosen app opens with this message. Review it there and send when ready.";
    form.hidden = true;
    document.getElementById("quoteReview").hidden = false;
    document.getElementById("quoteStep").textContent = "Step 2 of 2 · Review enquiry";
    document.getElementById("quoteProgressReview").classList.add("is-active");
    document.getElementById("quoteHeading").textContent = "Review your enquiry.";
    document.getElementById("quoteIntro").textContent = "Check your details and selected service before continuing.";
    focusQuoteHeading();

  });
  document.getElementById("editQuote").addEventListener("click", () => showQuoteForm(true));
  document.getElementById("reviewEmail").addEventListener("click", () => {
    document.getElementById("reviewStatus").textContent = "Your email application can open the prepared enquiry. Review and send it there.";
  });
  document.getElementById("reviewWhatsApp").addEventListener("click", () => {
    document.getElementById("reviewStatus").textContent = "WhatsApp can open the prepared enquiry. Review and send it there.";
  });
}

function render() {
  document.title = BUSINESS_NAME + " | Cloud Infrastructure, DevOps & Automation";
  document.getElementById("heroDescription").textContent = HERO.description;
  document.getElementById("terminalTitle").textContent = HERO.terminalTitle;
  initQuoteForm();
  renderServices();
  document.getElementById("packagesGrid").replaceChildren(...PACKAGES.map(createPackageCard));
  document.getElementById("experienceTimeline").replaceChildren(...EXPERIENCE.map(createExperience));
  document.getElementById("projectsGrid").replaceChildren(...PROJECTS.map(createProjectCard));
  document.getElementById("techGrid").innerHTML = TECHNOLOGIES.map(technology => `<span class="tech-pill">${technology}</span>`).join("");
  document.getElementById("aboutTitle").textContent = ABOUT.title;
  document.getElementById("aboutDescription").textContent = ABOUT.description;
  document.getElementById("contactTitle").textContent = CONTACT.title;
  document.getElementById("contactDescription").textContent = CONTACT.description;
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("linkedinLink").href = PROFILE.linkedin;
  document.getElementById("githubLink").href = PROFILE.github;
  document.getElementById("education").textContent = PROFILE.education;
  document.getElementById("trainingList").replaceChildren(...PROFILE.training.map(text => { const li = document.createElement("li"); li.textContent = text; return li; }));
  document.getElementById("contactEmail").href = emailLink("DevOps / Cloud Project Inquiry", "Hi SenDevOps,\n\nI would like to discuss a project.\n\nProject requirements:\n\nPreferred timeline:\n\nBudget:\n\nThanks.");
  document.getElementById("contactEmailLabel").textContent = CONTACT_EMAIL;
  const whatsappButton = document.getElementById("contactWhatsApp");
  if (CONTACT.whatsapp) whatsappButton.href = whatsappLink("Hi SenDevOps, I would like to discuss a Cloud / DevOps project.\n\nProject requirements:\n\nPreferred timeline:\n\nBudget:\n\nPlease share the details.");
  else whatsappButton.hidden = true;
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const closeMenu = () => { navLinks.classList.remove("nav-open"); menuToggle.setAttribute("aria-expanded", "false"); };
  menuToggle.addEventListener("click", () => { const open = navLinks.classList.toggle("nav-open"); menuToggle.setAttribute("aria-expanded", String(open)); });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
}
document.addEventListener("DOMContentLoaded", render);
