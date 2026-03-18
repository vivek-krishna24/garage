const storageKey = "garage-theme";
const themeToggle = document.querySelector(".theme-toggle");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const reservationForm = document.getElementById("reservation-form");
const reservationStatus = document.getElementById("form-status");
const newsletterForm = document.getElementById("newsletter-form");
const newsletterStatus = document.getElementById("newsletter-status");
const revealItems = document.querySelectorAll(".reveal");

const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
const savedTheme = localStorage.getItem(storageKey);
const initialTheme = savedTheme || preferredTheme;

document.body.dataset.theme = initialTheme;

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.body.dataset.theme === "light" ? "dark" : "light";
  document.body.dataset.theme = nextTheme;
  localStorage.setItem(storageKey, nextTheme);
});

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  nav?.classList.toggle("is-open", !isOpen);
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle?.setAttribute("aria-expanded", "false");
    nav?.classList.remove("is-open");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const setMinimumDate = () => {
  const dateField = reservationForm?.querySelector('input[name="date"]');

  if (!dateField) {
    return;
  }

  const today = new Date();
  const year = today.getFullYear();
  const month = `${today.getMonth() + 1}`.padStart(2, "0");
  const day = `${today.getDate()}`.padStart(2, "0");
  dateField.min = `${year}-${month}-${day}`;
};

setMinimumDate();

reservationForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!reservationForm.checkValidity()) {
    reservationStatus.textContent = "Please complete all required reservation details.";
    reservationForm.reportValidity();
    return;
  }

  const formData = new FormData(reservationForm);
  const name = formData.get("name");
  const date = formData.get("date");
  const time = formData.get("time");
  const guests = formData.get("guests");

  reservationStatus.textContent = `Thanks, ${name}. Your request for ${guests} on ${date} at ${time} is ready to send.`;
  reservationForm.reset();
  setMinimumDate();
});

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const emailInput = newsletterForm.querySelector("input");

  if (!emailInput.checkValidity()) {
    newsletterStatus.textContent = "Enter a valid email to join the list.";
    emailInput.reportValidity();
    return;
  }

  newsletterStatus.textContent = "You are on the list for specials, events, and courtyard updates.";
  newsletterForm.reset();
});

window.addEventListener("click", (event) => {
  if (!nav || !navToggle) {
    return;
  }

  const clickInsideNav = nav.contains(event.target) || navToggle.contains(event.target);

  if (!clickInsideNav) {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});
