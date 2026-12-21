(() => {
  const controls = document.querySelector(".publications-filter");
  const publications = document.querySelectorAll(".paper-box[data-publication-type]");
  if (!controls || !publications.length) return;

  const filters = controls.querySelectorAll("button[data-publication-filter]");

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.publicationFilter;

      publications.forEach((publication) => {
        publication.hidden = category !== "all" && publication.dataset.publicationType !== category;
      });

      filters.forEach((filter) => {
        filter.setAttribute("aria-pressed", String(filter === button));
      });
    });
  });

  controls.hidden = false;
})();
