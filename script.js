
"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.getElementById("menu-toggle");
  const navigation = document.getElementById("navigation");
  const yearElement = document.getElementById("current-year");

  // Automatically update the footer year
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  if (!menuButton || !navigation) {
    return;
  }

  // Close the mobile navigation
  function closeMenu() {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }

  // Open or close the navigation when the button is clicked
  menuButton.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("is-open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  // Close navigation after selecting a section
  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  // Close navigation with Escape
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Close mobile menu when returning to desktop width
  window.addEventListener("resize", function () {
    if (window.innerWidth > 640) {
      closeMenu();
    }
  });
});
