const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");
const mobileLayout = window.matchMedia("(max-width: 760px)");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuToggle.hidden = false;
menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") === "false");
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuToggle.focus();
  }
});
mobileLayout.addEventListener("change", () => setMenu(false));

const enquiry = document.querySelector("#enquiry-form");
enquiry.addEventListener("submit", () => {
  const occasion = enquiry.querySelector("#occasion").value;
  const date = enquiry.querySelector("#event-date").value;
  const venue = enquiry.querySelector("#venue").value.trim();
  const message = [
    "Hi Chandru Clicks Photography! I'd like to check availability and coverage.",
    `Occasion: ${occasion}`,
  ];

  if (date) {
    const formattedDate = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" })
      .format(new Date(date));
    message.push(`Event date: ${formattedDate}`);
  }

  if (venue) message.push(`Venue or city: ${venue}`);
  enquiry.elements.text.value = message.join("\n");
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption");

document.querySelectorAll("[data-gallery]").forEach((photo) => {
  photo.addEventListener("click", (event) => {
    if (typeof lightbox.showModal !== "function" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    lightboxImage.src = photo.href;
    lightboxImage.alt = photo.querySelector("img").alt;
    lightboxCaption.textContent = photo.dataset.caption;
    lightbox.showModal();
  });
});

lightbox.querySelector("button").addEventListener("click", () => lightbox.close());
