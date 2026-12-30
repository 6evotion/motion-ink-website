const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

navigation?.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton?.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const portfolioGallery = document.querySelector("[data-portfolio-gallery]");
if (portfolioGallery) {
  const fragment = document.createDocumentFragment();

  for (let number = 1; number <= 129; number += 1) {
    const figure = document.createElement("figure");
    figure.className = "portfolio-card";

    const image = document.createElement("img");
    image.src = `assets/portfolio/piece-${String(number).padStart(3, "0")}.jpg`;
    image.alt = `Tattoo portfolio piece ${number}`;
    image.loading = number <= 6 ? "eager" : "lazy";
    image.decoding = "async";

    const caption = document.createElement("figcaption");
    caption.textContent = `Portfolio piece ${String(number).padStart(3, "0")}`;

    figure.append(image, caption);
    fragment.append(figure);
  }

  portfolioGallery.append(fragment);
}

const bookingForm = document.querySelector(".booking-form");
const feedback = document.querySelector(".form-feedback");

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const email = bookingForm.dataset.bookingEmail;
  if (!email) {
    feedback.textContent = "The studio booking email is not configured yet.";
    return;
  }

  const data = new FormData(bookingForm);
  const subject = `Tattoo consultation request from ${data.get("name")}`;
  const body = [
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    "",
    "Tattoo idea:",
    data.get("idea"),
    "",
    `Studio news opt-in: ${data.has("updates") ? "Yes" : "No"}`,
  ].join("\n");

  feedback.textContent = "Your email app is opening with the consultation request.";
  window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
