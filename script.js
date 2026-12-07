const langButtons = document.querySelectorAll(".language");
let currentLang = "en";
function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang === "kn" ? "kn" : "en";
  document.body.classList.toggle("kn", lang === "kn");
  langButtons.forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  document.querySelectorAll(".groom-name, .bride-name").forEach(el => {
    el.textContent = lang === "kn" ? el.dataset.kn : el.dataset.en;
  });
}
langButtons.forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));

const weddingDate = new Date("2026-12-20T00:00:00+05:30").getTime();
function updateCountdown(){
  let distance = Math.max(0, weddingDate - Date.now());
  const d = Math.floor(distance / 86400000);
  const h = Math.floor((distance % 86400000) / 3600000);
  const m = Math.floor((distance % 3600000) / 60000);
  const s = Math.floor((distance % 60000) / 1000);
  document.getElementById("days").textContent = String(d).padStart(2,"0");
  document.getElementById("hours").textContent = String(h).padStart(2,"0");
  document.getElementById("minutes").textContent = String(m).padStart(2,"0");
  document.getElementById("seconds").textContent = String(s).padStart(2,"0");
}
updateCountdown(); setInterval(updateCountdown,1000);

const audio = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
musicToggle.addEventListener("click", async () => {
  if(audio.paused){
    try { await audio.play(); musicLabel.textContent = "Pause music"; }
    catch(e) { musicLabel.textContent = "Add nasheed.mp3"; }
  } else { audio.pause(); musicLabel.textContent = "Play music"; }
});

// SET YOUR VENUE BELOW. Use the full venue/address exactly as it should appear in Google Maps.
const VENUE_ADDRESS = "";
const mapButton = document.getElementById("mapButton");
if(VENUE_ADDRESS.trim()){
  mapButton.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(VENUE_ADDRESS);
  document.querySelector(".venue .body-copy").textContent = VENUE_ADDRESS;
  document.querySelector(".map-hint").textContent = "Tap the button to open directions in Google Maps.";
}

const welcomeScreen = document.getElementById("welcomeScreen");
document.getElementById("openInvite").addEventListener("click", () => {
  welcomeScreen.classList.add("welcome-hidden");
  document.body.classList.add("invitation-open");
});
