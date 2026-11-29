const pages = [...document.querySelectorAll(".page")];
const toast = document.getElementById("toast");
let toastTimer;

function showPage() {
  const requested = window.location.hash.slice(1) || "home";
  const pageId = pages.some(page => page.id === requested) ? requested : "home";

  pages.forEach(page => {
    const active = page.id === pageId;
    page.hidden = !active;
    page.classList.toggle("active", active);
  });
  document.querySelectorAll("[data-page-link]").forEach(link => {
    if (link.dataset.pageLink === pageId) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("hashchange", showPage);
showPage();

const memoryLightbox = document.getElementById("memoryLightbox");
const memoryLightboxImage = document.getElementById("memoryLightboxImage");
const memoryLightboxCaption = document.getElementById("memoryLightboxCaption");
document.querySelectorAll(".memory-print-open").forEach(button => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    memoryLightboxImage.src = image.currentSrc || image.src;
    memoryLightboxImage.alt = image.alt;
    memoryLightboxCaption.textContent = button.dataset.caption;
    memoryLightbox.showModal();
  });
});
document.getElementById("closeMemoryLightbox").addEventListener("click", () => memoryLightbox.close());
memoryLightbox.addEventListener("click", event => {
  if (event.target === memoryLightbox) memoryLightbox.close();
});

function setUpPhotoGift(giftId, buttonId, photoId) {
  const gift = document.getElementById(giftId);
  const button = document.getElementById(buttonId);
  const photo = document.getElementById(photoId);
  button.addEventListener("click", () => {
    photo.hidden = false;
    window.requestAnimationFrame(() => gift.classList.add("is-open"));
    button.setAttribute("aria-expanded", "true");
    button.disabled = true;
    window.setTimeout(() => photo.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  });
}

setUpPhotoGift("birthdayGift", "birthdayGiftButton", "birthdayGiftPhoto");

const birthdayWishScene = document.getElementById("birthdayWishScene");
const birthdayWishButton = document.getElementById("birthdayWishButton");
birthdayWishButton.addEventListener("click", () => {
  birthdayWishScene.classList.add("wish-made");
  birthdayWishButton.setAttribute("aria-pressed", "true");
  birthdayWishButton.textContent = "WISH SENT! ❤️✨";
  birthdayWishButton.disabled = true;
});

const garageVisual = document.getElementById("garageVisual");
const engineToggle = document.getElementById("engineToggle");
const engineButtonLabel = document.getElementById("engineButtonLabel");
const engineStatus = document.getElementById("engineStatus");
const garageBike = document.querySelector(".garage-bike");
const riderMemeButton = document.getElementById("riderMemeButton");
const riderMemeMessage = document.getElementById("riderMemeMessage");
const rideToggle = document.getElementById("rideToggle");
const rideButtonLabel = document.getElementById("rideButtonLabel");
const throttleInput = document.getElementById("throttleInput");
const throttleValue = document.getElementById("throttleValue");
const throttleFill = document.getElementById("throttleFill");
const throttleHint = document.getElementById("throttleHint");

const riderMemes = [
  "Happy Birthday, Kuchu Puchu! Aaj cake ka biggest piece tumhara… par ek bite mujhe bhi dena.",
  "Janamdin mubarak, handsome! Aaj tumhari saari silly harkatein officially maaf. Kal se phir complaints shuru. ♥",
  "Happy Birthday to my favourite person! Hamesha aise hi haste raho—meri bakwaas sunte hue bhi.",
  "Birthday rule: tension bilkul nahi, cake full, aur pyaar unlimited. Samjhe, birthday boy?",
  "Ek saal aur bade ho gaye… par cute toh abhi bhi utne hi ho. Thoda sa zyada annoying bhi, but I love you!",
  "Aaj wish maango, candles bujhao, aur photo mein aankhein khuli rakhna please. Happy Birthday!",
  "Happy Birthday, mera pyaara Kuchu Puchu! Tumhara din special ho—aur cake ka last piece mere liye bacha ho. ♥"
];
let lastRiderMemeIndex = -1;

riderMemeButton.addEventListener("click", () => {
  let nextIndex = Math.floor(Math.random() * riderMemes.length);
  if (nextIndex === lastRiderMemeIndex) nextIndex = (nextIndex + 1) % riderMemes.length;
  lastRiderMemeIndex = nextIndex;
  riderMemeMessage.textContent = riderMemes[nextIndex];
});

function updateThrottle() {
  const throttle = Number(throttleInput.value);
  const engineRunning = engineToggle.getAttribute("aria-pressed") === "true";
  throttleValue.value = `${throttle}%`;
  throttleFill.style.width = `${throttle}%`;
  throttleInput.setAttribute("aria-valuetext", `${throttle}% throttle`);
  garageVisual.classList.toggle("revving", engineRunning && throttle > 0);
  garageVisual.style.setProperty("--rev-speed", `${Math.max(0.06, 0.12 - throttle * 0.0006).toFixed(3)}s`);
  garageVisual.style.setProperty("--throttle-glow", `rgba(238, 67, 80, ${(0.2 + throttle / 250).toFixed(2)})`);

  if (!engineRunning) throttleHint.textContent = "Turn the key to wake this beast.";
  else if (throttle === 0) throttleHint.textContent = "Idle. The neighbours haven't complained yet.";
  else if (throttle >= 75) throttleHint.textContent = `Full send at ${throttle}% — straight to the cake shop?`;
  else throttleHint.textContent = `A respectable ${throttle}% — scenic-route energy.`;
}

engineToggle.addEventListener("click", () => {
  const engineRunning = engineToggle.getAttribute("aria-pressed") !== "true";
  engineToggle.setAttribute("aria-pressed", String(engineRunning));
  garageVisual.classList.toggle("engine-running", engineRunning);
  engineButtonLabel.textContent = engineRunning ? "ENGINE ON — LET IT THUMP" : "TURN THE KEY";
  throttleInput.disabled = !engineRunning;
  rideToggle.disabled = !engineRunning;
  if (!engineRunning) {
    throttleInput.value = "0";
    rideToggle.setAttribute("aria-pressed", "false");
    rideButtonLabel.textContent = "START OUR RIDE";
    garageVisual.classList.remove("ride-in-progress");
  }
  updateThrottle();
  engineStatus.textContent = engineRunning
    ? "Engine on. The whole neighbourhood knows it's his birthday."
    : "Engine off. He's still talking about the exhaust.";
});

throttleInput.addEventListener("input", updateThrottle);
updateThrottle();

document.querySelectorAll("[data-bike-paint]").forEach(button => {
  button.addEventListener("click", () => {
    garageBike.dataset.paint = button.dataset.bikePaint;
    document.querySelectorAll("[data-bike-paint]").forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
    });
  });
});

const rideStatus = document.getElementById("rideStatus");
const rideRoutes = {
  sunset: "Sunset loop selected. One more stop, one more kiss, then home together. ♥",
  chai: "Chai pit stop selected. I’ll bring the snacks; you promise it’s a short ride. ♥",
  "long-way": "Long way home selected. Destination: nowhere. Company: my favourite person. ♥"
};
document.querySelectorAll("[data-ride-route]").forEach(button => {
  button.addEventListener("click", () => {
    const route = button.dataset.rideRoute;
    garageVisual.dataset.route = route;
    rideStatus.textContent = rideRoutes[route];
    document.querySelectorAll("[data-ride-route]").forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
    });
  });
});

rideToggle.addEventListener("click", () => {
  const rideStarted = rideToggle.getAttribute("aria-pressed") !== "true";
  rideToggle.setAttribute("aria-pressed", String(rideStarted));
  rideButtonLabel.textContent = rideStarted ? "PAUSE OUR RIDE" : "START OUR RIDE";
  garageVisual.classList.toggle("ride-in-progress", rideStarted);
  rideStatus.textContent = rideStarted
    ? "Off we go, Vivek! The long way is better when I’m with you. ♥"
    : "Ride paused. I’m still not ready to go home. ♥";
});

function announce(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}
