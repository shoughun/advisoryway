document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.innerHTML = open ? ' <i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    });
    nav.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = '<i class="bi bi-list"></i>';
      }),
    );
  }
  const filters = document.querySelectorAll(".filter-button");
  const cards = document.querySelectorAll(".advisor-card[data-country]");
  filters.forEach((button) =>
    button.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      const country = button.dataset.filter;
      cards.forEach((card) => {
        card.hidden = country !== "All" && card.dataset.country !== country;
      });
    }),
  );
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      const status = form.querySelector(".form-status");
      if (status) {
        status.textContent = "Submitting your inquiry…";
      }
    });
  }
});
