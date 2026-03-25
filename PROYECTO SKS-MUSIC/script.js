const enterBtn = document.getElementById("enterBtn");
const intro = document.getElementById("intro");
const main = document.getElementById("mainContent");
const bgVideo = document.querySelector(".bg-video");

/* ---- FIX DEFINITIVO PARA GITHUB PAGES ---- */
function initVideo() {
    if (!bgVideo) return;

    bgVideo.muted = true;
    bgVideo.style.opacity = "1";
    bgVideo.style.display = "block";

    //  ESTO ES LO QUE FALTABA
    bgVideo.load();

    const playPromise = bgVideo.play();
    if (playPromise !== undefined) {
        playPromise.catch(() => {});
    }
}

/* inicializar al cargar */
window.addEventListener("DOMContentLoaded", initVideo);

/* asegurar en primera interacción */
document.addEventListener("click", initVideo, { once: true });
document.addEventListener("touchstart", initVideo, { once: true });

/* ENTER */
enterBtn.addEventListener("click", () => {
    initVideo();

    intro.classList.add("exit");

    setTimeout(() => {
        intro.style.display = "none";
        main.classList.remove("hidden");
        main.classList.add("show");
    }, 800);
});

/* SCROLL REVEAL */
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    },
    { threshold: 0.2 }
);

reveals.forEach(el => observer.observe(el));







