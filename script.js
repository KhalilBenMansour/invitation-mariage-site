const openButton = document.querySelector("#openInvitation");
const intro = document.querySelector("#intro");
const invitation = document.querySelector("#invitation");

openButton.addEventListener("click", () => {
  openButton.classList.add("opening");
  openButton.setAttribute("aria-expanded", "true");

  window.setTimeout(() => {
    intro.classList.add("is-open");
    invitation.classList.add("visible");
    invitation.setAttribute("aria-hidden", "false");
  }, 950);

  window.setTimeout(() => {
    intro.hidden = true;
  }, 1750);
});

const weddingDate = new Date("2027-09-26T17:00:00");

function updateCountdown() {
  const distance = Math.max(0, weddingDate.getTime() - Date.now());
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);

  document.querySelector("#days").textContent = String(days).padStart(3, "0");
  document.querySelector("#hours").textContent = String(hours).padStart(2, "0");
  document.querySelector("#minutes").textContent = String(minutes).padStart(2, "0");
  document.querySelector("#seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});
