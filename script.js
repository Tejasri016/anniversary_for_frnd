// =========================
// LOADER
// =========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 2500);

});



// =========================
// AOS INITIALIZE
// =========================

AOS.init({

    duration: 1400,
    once: true

});



// =========================
// MUSIC CONTROL
// =========================
const introMusic =
document.getElementById("introMusic");


const bgMusic =
document.getElementById("bgMusic");

const journeyBtn =
document.querySelector(".journey-btn");

const galleryMusic =
document.getElementById("galleryMusic");

const finalMusic =
document.getElementById("finalMusic");

document.addEventListener("click", () => {

    introMusic.volume = 0.5;
    introMusic.play();

}, { once:true });

journeyBtn.addEventListener("click", () => {

    introMusic.pause();
    introMusic.currentTime = 0;

    bgMusic.volume = 0.5;
    bgMusic.play();

    document.querySelector(".hero")
    .scrollIntoView({
        behavior:"smooth"
    });

});



// =========================
// CELEBRATION CONFETTI
// =========================

let fireworksInterval;
let isCelebrating = false;
const celebrateBtn = document.getElementById("celebrateBtn");
celebrateBtn.addEventListener("click", () => {

    if (!isCelebrating) {
        document.getElementById("fireworkSound").play();
        // START CELEBRATION
        galleryMusic.pause();
        isCelebrating = true;

        celebrateBtn.innerHTML = "Forever Together ❤️";

        confetti({
            particleCount: 200,
            spread: 180,
            origin: { y: 0.6 }
        });

        fireworksInterval = setInterval(() => {

            confetti({
                particleCount: 150,
                spread: 360,
                startVelocity: 50,
                origin: {
                    x: Math.random(),
                    y: Math.random() - 0.2
                }
            });

        }, 800);

    } else {

        // STOP CELEBRATION
        isCelebrating = false;

        celebrateBtn.innerHTML = "🎉 Click To Celebrate";

        clearInterval(fireworksInterval);

    }

});

// =========================
// IMAGE HOVER EFFECT
// =========================

const galleryBtn =
document.getElementById("galleryBtn");

galleryBtn.addEventListener("click", () => {

    bgMusic.pause();
    bgMusic.currentTime = 0;

    galleryMusic.volume = 0.5;
    galleryMusic.play();

});

const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach((item) => {

    item.addEventListener("mouseenter", () => {

        item.style.transform = "rotate(2deg)";

    });

    item.addEventListener("mouseleave", () => {

        item.style.transform = "rotate(0deg)";

    });

});



// =========================
// PARALLAX EFFECT
// =========================

window.addEventListener("scroll", () => {

    const scrollY = window.scrollY;

    const video = document.querySelector(".bg-video");

    video.style.transform =
        `scale(1.1) translateY(${scrollY * 0.2}px)`;

});



// =========================
// TIMELINE GLOW EFFECT
// =========================

const timelineCards =
document.querySelectorAll(".timeline-content");

window.addEventListener("scroll", () => {

    timelineCards.forEach((card) => {

        const rect = card.getBoundingClientRect();

        if(rect.top < window.innerHeight - 100){

            card.style.boxShadow =
            "0 0 30px rgba(212,175,55,0.35)";

        }

    });

});



// =========================
// TYPEWRITER EFFECT
// =========================


const finalTitle =
document.querySelector(".final-content h1");

const originalText = finalTitle.innerText;

finalTitle.textContent = finalTitle.textContent.trim();

let index = 0;

function typeEffect(){

    if(index < originalText.length){

        finalTitle.innerText += originalText.charAt(index);

        index++;

        setTimeout(typeEffect, 60);

    }

}


// START WHEN FINAL SECTION VISIBLE

window.addEventListener("scroll", () => {

    const finalSection =
    document.querySelector(".final-section");

    const rect =
    finalSection.getBoundingClientRect();

    if(rect.top < window.innerHeight - 150){

        if(finalTitle.innerText === ""){

            typeEffect();

        }

    }

});



// =========================
// FLOATING GOLD PARTICLES
// =========================

function createParticle(){

    const particle =
    document.createElement("span");

    particle.classList.add("particle");

    document.body.appendChild(particle);

    const size =
    Math.random() * 5 + 2;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    particle.style.left =
    Math.random() * window.innerWidth + "px";

    particle.style.animationDuration =
    Math.random() * 5 + 3 + "s";

    setTimeout(() => {

        particle.remove();

    }, 8000);

}

setInterval(createParticle, 300);



// =========================
// SCROLL REVEAL NAV EFFECT
// =========================

window.addEventListener("scroll", () => {

    const sections =
    document.querySelectorAll("section");

    sections.forEach((section) => {

        const rect =
        section.getBoundingClientRect();

        if(rect.top < window.innerHeight - 100){

            section.style.opacity = "1";
            section.style.transform = "translateY(0px)";

        }

    });

});

// =========================
// ROSE PETALS
// =========================

function createRosePetal(){

    const petal =
    document.createElement("div");

    petal.classList.add("petal");

    petal.innerHTML = "🌹";

    petal.style.left =
    Math.random() * window.innerWidth + "px";

    petal.style.animationDuration =
    Math.random() * 5 + 5 + "s";

    petal.style.fontSize =
    Math.random() * 20 + 15 + "px";

    document.body.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, 10000);

}

setInterval(createRosePetal, 1200);

// =========================
// HEART CURSOR TRAIL
// =========================

document.addEventListener("mousemove", (e) => {

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";

    heart.innerHTML = "❤️";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 1000);

});

// =========================
// GALLERY MODAL
// =========================

const modal =
document.getElementById("memoryModal");

const modalImg =
document.getElementById("modalImage");

const closeModal =
document.getElementById("closeModal");

document.querySelectorAll(".gallery-item img")
.forEach((img) => {

    img.addEventListener("click", () => {

        modal.style.display = "flex";

        modalImg.src = img.src;

    });

});

closeModal.addEventListener("click", () => {

    modal.style.display = "none";

});

function goToSection(sectionId){

    document
    .getElementById(sectionId)
    .scrollIntoView({

        behavior:"smooth"

    });

}

function goToFinalSection(){

    // Scroll to final section
    document
    .getElementById("final-section")
    .scrollIntoView({
        behavior:"smooth"
    });

    // Stop other songs
    introMusic.pause();
    bgMusic.pause();
    galleryMusic.pause();

    introMusic.currentTime = 0;
    bgMusic.currentTime = 0;
    galleryMusic.currentTime = 0;

    // Play final song
    finalMusic.currentTime = 0;
    finalMusic.volume = 0.7;
    finalMusic.play();
}