document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("projects-grid");
  const cards = Array.from(grid?.querySelectorAll(".project-item") || []);
  const filters = Array.from(document.querySelectorAll(".filter-btn"));
  const search = document.getElementById("projectSearch");
  const count = document.getElementById("numOfProjects");
  const clear = document.getElementById("clearSearch");
  const empty = document.getElementById("emptyState");
  const reset = document.getElementById("resetFilters");
  const year = document.getElementById("year");
  let activeFilter = "all";

  if (year) year.textContent = String(new Date().getFullYear());

  const normalize = (value) => (value || "").trim().toLowerCase();

  function renderProjects() {
    const term = normalize(search?.value);
    let visible = 0;

    cards.forEach((card) => {
      const category = normalize(card.dataset.category);
      const searchable = normalize(card.dataset.search + " " + card.textContent);
      const matchesCategory = activeFilter === "all" || category === activeFilter;
      const matchesSearch = !term || searchable.includes(term);
      const show = matchesCategory && matchesSearch;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (count) count.textContent = visible === cards.length
      ? `Showing all ${cards.length} projects`
      : `Showing ${visible} of ${cards.length} projects`;
    if (empty) empty.hidden = visible !== 0;
    if (grid) grid.hidden = visible === 0;
    if (clear) clear.hidden = !term;
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = normalize(button.dataset.filter) || "all";
      filters.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      renderProjects();
    });
  });

  search?.addEventListener("input", renderProjects);
  clear?.addEventListener("click", () => {
    if (search) {
      search.value = "";
      search.focus();
    }
    renderProjects();
  });

  function resetFilters() {
    activeFilter = "all";
    if (search) search.value = "";
    filters.forEach((button) => {
      const selected = normalize(button.dataset.filter) === "all";
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    renderProjects();
  }

  reset?.addEventListener("click", resetFilters);
  renderProjects();
});