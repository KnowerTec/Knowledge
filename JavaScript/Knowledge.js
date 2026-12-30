// Knoledge — búsqueda, filtros y menú móvil
const searchInput = document.querySelector("#searchInput");
const cards = [...document.querySelectorAll(".platform-card")];
const filterButtons = [...document.querySelectorAll(".filter-button")];
const emptyState = document.querySelector("#emptyState");
const platformCount = document.querySelector("#platformCount");
const toast = document.querySelector("#toast");
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

let activeFilter = "todas";
let toastTimer;

//Fecha
let mostrarFecha = document.getElementById('fecha');
let mostrarReloj = document.getElementById('reloj');
let showYear = document.getElementById("year");
let fecha = new Date();
let mesAnyo = ['Enero','Febrero', 'Marzo','abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
let diaSemana = ['Domingo','Lunes', 'Martes','Miércoles','Jueves','Viernes','Sábado'];
mostrarFecha.innerHTML = `${diaSemana[fecha.getDay()]}, ${fecha.getDate()} de ${mesAnyo[fecha.getMonth()]} de ${fecha.getFullYear()}`;
setInterval(()=>{
  let hora = new Date();
  mostrarReloj.innerHTML = hora.toLocaleTimeString();
},1000);

//Año
document.querySelector("#currentYear").textContent = new Date().getFullYear();

function updateCards() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  let visible = 0;

  cards.forEach((card) => {
    const categoryMatch = activeFilter === "todas" || card.dataset.category === activeFilter;
    const searchText = `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase("es");
    const searchMatch = !query || searchText.includes(query);
    const show = categoryMatch && searchMatch;
    card.hidden = !show;
    if (show) visible++;
  });

  platformCount.textContent = visible;
  emptyState.hidden = visible !== 0;
}

searchInput.addEventListener("input", updateCards);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    updateCards();
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

// Sustituye data-url en cada tarjeta por la URL real de tu proyecto.
// Si data-url está vacío, se muestra una indicación en lugar de navegar.
document.querySelectorAll(".platform-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    const destination = link.dataset.url.trim();
    if (!destination) {
      event.preventDefault();
      showToast("Añade la dirección de esta plataforma en el atributo data-url del HTML.");
      return;
    }
    event.preventDefault();
    window.location.href = destination;
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});