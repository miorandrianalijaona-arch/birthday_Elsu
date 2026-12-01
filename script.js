// ELEMENTS HTML
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");
const openBtn = document.getElementById("openBtn");

const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

const letterBtn = document.getElementById("letterBtn");
const letter = document.getElementById("letter");
const envelope = document.getElementById("envelope");

// OUVERTURE DE LA SURPRISE
openBtn.addEventListener("click", () => {

    welcome.classList.add("hidden");
    mainContent.classList.remove("hidden");
    musicBtn.classList.remove("hidden");

    // Lancement de la musique
    music.play()
        .then(() => {
            musicBtn.classList.add("playing");
        })
        .catch(() => {
            console.log("Clique sur le bouton musique pour lancer la lecture.");
        });

    // Défilement vers le haut
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// BOUTON MUSIQUE
musicBtn.addEventListener("click", () => {

    if (music.paused) {
        music.play()
            .then(() => {
                musicBtn.classList.add("playing");
            })
            .catch(error => {
                console.log("Lecture impossible :", error);
            });

    } else {
        music.pause();
        musicBtn.classList.remove("playing");
    }

});

// OUVERTURE DE LA LETTRE
letterBtn.addEventListener("click", () => {

    letter.classList.toggle("hidden");

    if (letter.classList.contains("hidden")) {
        letterBtn.textContent = "OPEN MY LETTER ♡";
    } else {
        letterBtn.textContent = "CLOSE MY LETTER";
        letter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

});

// ANIMATION DES PHOTOS AU DEFILEMENT
const photoCards = document.querySelectorAll(".photo-card");
const gallery = document.querySelector(".gallery");

if ("IntersectionObserver" in window && gallery && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries) => {

        if (entries.some((entry) => entry.isIntersecting)) {
            photoCards.forEach((photo, index) => {
                window.setTimeout(() => {
                    photo.classList.add("show");
                }, index * 700);
            });
            observer.disconnect();
        }

    }, {
        threshold: 0.15
    });

    document.documentElement.classList.add("js-ready");
    observer.observe(gallery);
}
