function toggleDropDown(dropdown, menu, isOpen) {
  dropdown.classList.toggle("open", isOpen);
  menu.style.height = isOpen ? `${menu.scrollHeight}px` : 0;
}

const closeAllDropdowns = () => {
  document
    .querySelectorAll(".dropdown-container.open")
    .forEach((openDropdown) => {
      toggleDropDown(
        openDropdown,
        openDropdown.querySelector(".dropdown-menu"),
        false
      );
    });
};

document.querySelectorAll(".dropdown-toggle").forEach((dropdownToggle) => {
  if (!dropdownToggle) return;

  dropdownToggle.addEventListener("click", (e) => {
    e.preventDefault();

    const dropdown = e.target.closest(".dropdown-container");
    const menu = dropdown.querySelector(".dropdown-menu");
    const isOpen = dropdown.classList.contains("open");

    closeAllDropdowns();

    toggleDropDown(dropdown, menu, !isOpen);
  });
});

const sidebarToggle = document.querySelector(".sidebar-toggle");

if (sidebarToggle) {
  sidebarToggle.addEventListener("click", () => {
    closeAllDropdowns();

    document.querySelector(".sidebar").classList.toggle("collapsed");
  });
}
