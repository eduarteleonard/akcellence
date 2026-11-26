/* ========================================
   MOBILE MENU
======================================== */

function toggleMenu() {

    const navMenu = document.getElementById("navMenu");

    navMenu.classList.toggle("active");

}


/* ========================================
   CLOSE MENU AFTER CLICKING A LINK
======================================== */

const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        document.getElementById("navMenu").classList.remove("active");

    });

});


/* ========================================
   HEADER SHADOW WHEN SCROLLING
======================================== */

window.addEventListener("scroll", function() {

    const header = document.querySelector("header");

    if (window.scrollY > 30) {

        header.style.boxShadow =
            "0 5px 18px rgba(0, 0, 0, 0.25)";

    } else {

        header.style.boxShadow =
            "0 3px 15px rgba(0, 0, 0, 0.18)";

    }

}); 

/* ========================================
   ABOUT IMAGE CAROUSEL
======================================== */

const aboutTrack = document.getElementById("aboutCarouselTrack");
const aboutPrev = document.getElementById("aboutPrev");
const aboutNext = document.getElementById("aboutNext");
const aboutDots = document.getElementById("aboutCarouselDots");

if (aboutTrack && aboutPrev && aboutNext && aboutDots) {

    const aboutSlides = aboutTrack.querySelectorAll(".carousel-slide");

    let aboutIndex = 0;
    let aboutInterval = null;

    const totalSlides = aboutSlides.length;

    // CREATE DOTS
    aboutSlides.forEach((slide, index) => {

        const dot = document.createElement("button");

        dot.classList.add("carousel-dot");

        dot.setAttribute(
            "aria-label",
            `Go to image ${index + 1}`
        );

        if (index === 0) {
            dot.classList.add("active");
        }

        dot.addEventListener("click", () => {

            showAboutSlide(index);
            restartAboutCarousel();

        });

        aboutDots.appendChild(dot);

    });

    const dots = aboutDots.querySelectorAll(".carousel-dot");


    // SHOW IMAGE
    function showAboutSlide(index) {

        if (totalSlides === 0) return;

        aboutIndex = (index + totalSlides) % totalSlides;

        aboutTrack.style.transform =
            `translateX(-${aboutIndex * 100}%)`;

        // UPDATE ACTIVE DOT
        dots.forEach((dot, dotIndex) => {

            dot.classList.toggle(
                "active",
                dotIndex === aboutIndex
            );

        });

    }


    // NEXT IMAGE
    function nextAboutSlide() {

        showAboutSlide(aboutIndex + 1);

    }


    // PREVIOUS IMAGE
    function prevAboutSlide() {

        showAboutSlide(aboutIndex - 1);

    }


    // START AUTO SLIDE
    function startAboutCarousel() {

        clearInterval(aboutInterval);

        aboutInterval = setInterval(() => {

            nextAboutSlide();

        }, 4500);

    }


    // RESTART AUTO SLIDE
    function restartAboutCarousel() {

        startAboutCarousel();

    }


    // NEXT BUTTON
    aboutNext.addEventListener("click", () => {

        nextAboutSlide();
        restartAboutCarousel();

    });


    // PREVIOUS BUTTON
    aboutPrev.addEventListener("click", () => {

        prevAboutSlide();
        restartAboutCarousel();

    });


    // PAUSE WHEN HOVERING
    const aboutCarousel = document.querySelector(".about-carousel");

    if (aboutCarousel) {

        aboutCarousel.addEventListener("mouseenter", () => {

            clearInterval(aboutInterval);

        });

        aboutCarousel.addEventListener("mouseleave", () => {

            startAboutCarousel();

        });

    }


    // START CAROUSEL
    startAboutCarousel();

}
