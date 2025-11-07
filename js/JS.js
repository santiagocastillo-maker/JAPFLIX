/* =====================================================
   🎬 JAPFLIX - Proyecto Final + Tema Navideño 🎄
   Autor: Santiago Castillo
   Cumple las pautas del taller y mantiene diseño moderno.
===================================================== */

let peliculas = [];

// Fetch inicial (sin mostrar aún)
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const resp = await fetch("https://japceibal.github.io/japflix_api/movies-data.json");
    peliculas = await resp.json();
  } catch (error) {
    console.error("Error al cargar películas:", error);
  }

  // Efecto luces y nieve
  animateChristmasLights();
  setInterval(createSnow, 250);
});

// Elementos principales
const lista = document.getElementById("lista");
const btnBuscar = document.getElementById("searchBtn");
const inputBuscar = document.getElementById("searchInput");

// Buscar películas
btnBuscar.addEventListener("click", () => {
  const q = inputBuscar.value.trim().toLowerCase();
  lista.innerHTML = "";

  if (!q) {
    lista.innerHTML = `<li class="list-group-item bg-dark text-center text-muted">🎅 Ingresa un texto para buscar 🎄</li>`;
    return;
  }

  const resultados = peliculas.filter(p =>
    (p.title && p.title.toLowerCase().includes(q)) ||
    (p.genres && p.genres.join(" ").toLowerCase().includes(q)) ||
    (p.tagline && p.tagline.toLowerCase().includes(q)) ||
    (p.overview && p.overview.toLowerCase().includes(q))
  );

  if (!resultados.length) {
    lista.innerHTML = `<li class="list-group-item bg-dark text-center text-muted">❄️ No se encontraron resultados</li>`;
    return;
  }

  resultados.forEach(p => {
    const li = document.createElement("li");
    li.className = "list-group-item bg-dark text-light border-secondary d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <div>
        <h5>${p.title}</h5>
        <p class="mb-0 small text-muted">${p.tagline || "Sin descripción corta"}</p>
      </div>
      <div>${getStars(p.vote_average)}</div>
    `;
    li.addEventListener("click", () => openDetail(p));
    lista.appendChild(li);
  });
});

// Mostrar detalle Offcanvas
function openDetail(p) {
  document.getElementById("detailTitle").textContent = p.title;
  document.getElementById("detailOverview").textContent = p.overview || "Sin descripción disponible.";
  document.getElementById("detailGenres").textContent = p.genres ? p.genres.join(", ") : "Sin género";

  document.getElementById("detailYear").textContent = p.release_date ? p.release_date.slice(0, 4) : "-";
  document.getElementById("detailRuntime").textContent = p.runtime || "N/D";
  document.getElementById("detailBudget").textContent = p.budget ? `$${p.budget.toLocaleString()}` : "N/D";
  document.getElementById("detailRevenue").textContent = p.revenue ? `$${p.revenue.toLocaleString()}` : "N/D";

  const offcanvas = new bootstrap.Offcanvas(document.getElementById("detailOffcanvas"));
  offcanvas.show();
}

// Estrellas
function getStars(vote) {
  const filled = Math.round(vote / 2);
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += `<i class="fa${i <= filled ? "s" : "r"} fa-star text-warning"></i>`;
  }
  return stars;
}

// ✨ Efecto luces navideñas en el título principal
function animateChristmasLights() {
  const heroTitle = document.querySelector(".hero h1");
  if (!heroTitle) return;
  const colors = ["#ff0000", "#00ff00", "#00ffff", "#ffff00", "#ff66ff", "#ffffff"];
  let i = 0;
  setInterval(() => {
    heroTitle.style.textShadow = `
      0 0 10px ${colors[i]},
      0 0 20px ${colors[(i + 1) % colors.length]},
      0 0 40px ${colors[(i + 2) % colors.length]},
      0 0 80px ${colors[(i + 3) % colors.length]}
    `;
    heroTitle.style.color = colors[i];
    i = (i + 1) % colors.length;
  }, 600);
}

// ❄️ Efecto de nieve
function createSnow() {
  const snowflake = document.createElement("div");
  snowflake.classList.add("snowflake");
  snowflake.textContent = "❅";
  snowflake.style.left = Math.random() * window.innerWidth + "px";
  snowflake.style.animationDuration = 5 + Math.random() * 10 + "s";
  snowflake.style.fontSize = 12 + Math.random() * 16 + "px";
  document.body.appendChild(snowflake);
  setTimeout(() => snowflake.remove(), 15000);
}
