import particleScriptUrl from "particles.js/particles.js?url";
import { setupGallery } from "./gallery.js";

setupGallery();

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const phone = window.matchMedia("(max-width: 479px)");
const tablet = window.matchMedia("(max-width: 991px)");
const treatment = document.querySelector(".treatment");
const booking = document.querySelector(".booking .action");

function syncBookingId() {
  // Keep the original booking IDs used by the production tag manager.
  booking.id = tablet.matches ? "calendybutton3" : "calendybutton2";
}
syncBookingId();
tablet.addEventListener("change", syncBookingId);

function syncTreatment() {
  if (phone.matches && !motion.matches) {
    if (!treatment.currentSrc) treatment.load();
    treatment.play().catch(() => { /* The poster remains visible if autoplay is unavailable. */ });
  } else {
    treatment.pause();
  }
}
syncTreatment();
phone.addEventListener("change", syncTreatment);
motion.addEventListener("change", syncTreatment);

// particles.js 2.0 uses classic-script globals. Vite emits its original file locally.
const script = document.createElement("script");
script.src = particleScriptUrl;
script.addEventListener("load", async () => {
  await document.fonts.ready;
  window.particlesJS("particles-js", {
    particles: {
      number: {value: 80, density: {enable: true, value_area: 800}},
      color: {value: "#e96232"},
      shape: {type: "circle"},
      opacity: {value: 0.5, random: false},
      size: {value: 3, random: true},
      line_linked: {enable: false},
      move: {enable: !motion.matches, speed: 5, direction: "left", straight: false, out_mode: "out"}
    },
    interactivity: {
      detect_on: "canvas",
      events: {onhover: {enable: true, mode: "repulse"}, onclick: {enable: true, mode: "push"}, resize: true},
      modes: {repulse: {distance: 200, duration: 0.4}, push: {particles_nb: 4}}
    },
    retina_detect: true
  });
  const field = window.pJSDom[0].pJS;
  function syncParticles() {
    field.particles.move.enable = !motion.matches;
    field.canvas.el.style.pointerEvents = motion.matches ? "none" : "";
    cancelAnimationFrame(field.fn.drawAnimFrame);
    if (!motion.matches) field.fn.vendors.draw();
  }
  syncParticles();
  motion.addEventListener("change", syncParticles);
});
document.head.append(script);

if (import.meta.env.PROD && ["www.danielchizickmassage.com", "danielchizickmassage.com"].includes(location.hostname)) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({"gtm.start": Date.now(), event: "gtm.js"});
  const analytics = document.createElement("script");
  analytics.async = true;
  analytics.src = "https://www.googletagmanager.com/gtm.js?id=GTM-MTX5S7B";
  document.head.append(analytics);
}
