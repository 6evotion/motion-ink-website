const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const bookingForm = document.querySelector(".booking-form");
const feedback = document.querySelector(".form-feedback");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const email = bookingForm.dataset.bookingEmail;
  if (!email || email === "hello@example.com") {
    feedback.textContent = "The studio needs to add its real booking email before requests can be sent.";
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
