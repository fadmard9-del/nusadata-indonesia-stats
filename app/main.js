// Hash router: #/ overview, #/economy, #/people, #/provinces, #/about.

const ROUTES = {
  "": "overview", "/": "overview", "/economy": "economy",
  "/people": "people", "/provinces": "provinces", "/about": "about",
};

function currentRoute() {
  const raw = location.hash.replace(/^#/, "");
  return ROUTES[raw] ?? "overview";
}

function render() {
  const name = currentRoute();
  const app = document.getElementById("app");
  app.innerHTML = Views[name]();
  document.querySelectorAll(".nav a").forEach((a) =>
    a.classList.toggle("active", a.dataset.nav === name));
  if (name === "provinces") mountProvinces();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
