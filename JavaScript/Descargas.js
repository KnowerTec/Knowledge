const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-button");
const resourceCards = document.querySelectorAll(".resource-card");
const emptyState = document.getElementById("emptyState");
const resourceCount = document.getElementById("resourceCount");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

let activeFilter = "todos";

function filterResources() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("es");
  let visibleCount = 0;

  resourceCards.forEach((card) => {
    const category = card.dataset.category;
    const searchableText = `${card.dataset.search} ${card.innerText}`.toLocaleLowerCase("es");
    const matchesCategory = activeFilter === "todos" || category === activeFilter;
    const matchesSearch = searchableText.includes(searchTerm);
    const isVisible = matchesCategory && matchesSearch;

    card.hidden = !isVisible;
    if (isVisible) visibleCount++;
  });

  emptyState.hidden = visibleCount !== 0;
  resourceCount.textContent = `${visibleCount} ${visibleCount === 1 ? "recurso" : "recursos"}`;
}

searchInput.addEventListener("input", filterResources);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    filterResources();
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  });
});

document.getElementById("currentYear").textContent = new Date().getFullYear();
filterResources();
