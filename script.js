
/* =================================
   BIRTHDAY WEBSITE
   NAVY GOLD EDITION
================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =================================
       ELEMENTS
    ================================= */

    const cover = document.getElementById("cover");
    const mainPage = document.getElementById("mainPage");
    const openBtn = document.getElementById("openBtn");

    const musicBtn = document.getElementById("musicBtn");
    const music = document.getElementById("music");

    const floatingLayer = document.getElementById("floatingLayer");

    const galleryImage = document.getElementById("galleryImage");
    const galleryCaption = document.getElementById("galleryCaption");
    const slider = document.getElementById("slider");
    const sliderDots = document.getElementById("sliderDots");
    const sparkleContainer = document.getElementById("sparkleContainer");

    const envelopeBtn = document.getElementById("envelopeBtn");
    const birthdayLetter = document.getElementById("birthdayLetter");

    const surpriseBtn = document.getElementById("surpriseBtn");
    const surpriseMessage = document.getElementById("surpriseMessage");

    const reminderBtn = document.getElementById("reminderBtn");
    const reminderMessage = document.getElementById("reminderMessage");


    /* =================================
       OPEN COVER
    ================================= */

    if (openBtn) {
        openBtn.addEventListener("click", function () {

            if (cover) {
                cover.classList.add("cover-closing");

                setTimeout(function () {
                    cover.style.display = "none";
                }, 650);
            }

            if (mainPage) {
                mainPage.classList.remove("hidden");
                mainPage.style.display = "block";
            }

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            createFloatingItems();
            initializeReveal();

            if (music) {
                music.play().then(function () {
                    updateMusicButton(true);
                }).catch(function () {
                    updateMusicButton(false);
                });
            }

        });
    }


    /* =================================
       MUSIC BUTTON
    ================================= */

    function updateMusicButton(isPlaying) {

        if (!musicBtn) return;

        const musicLabel = musicBtn.querySelector(".music-label");
        const musicIcon = musicBtn.querySelector(".music-icon");

        if (musicIcon) {
            musicIcon.textContent = isPlaying ? "♫" : "♪";
        }

        if (musicLabel) {
            musicLabel.textContent = isPlaying ? "Music On" : "Music Off";
        }

    }

    if (musicBtn && music) {

        musicBtn.addEventListener("click", function () {

            if (music.paused) {

                music.play().then(function () {
                    updateMusicButton(true);
                }).catch(function () {
                    updateMusicButton(false);
                });

            } else {

                music.pause();
                updateMusicButton(false);

            }

        });

        music.addEventListener("ended", function () {
            updateMusicButton(false);
        });

    }


    /* =================================
       FLOATING HEARTS & STARS
    ================================= */

    function createFloatingItems() {

        if (!floatingLayer) return;

        const symbols = ["✦", "✧", "♡", "♥", "⋆", "·"];

        function createItem() {

            const item = document.createElement("span");

            item.classList.add("float-item");

            item.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            item.style.left = Math.random() * 100 + "%";
            item.style.fontSize = (10 + Math.random() * 15) + "px";

            item.style.setProperty(
                "--duration",
                (7 + Math.random() * 6) + "s"
            );

            item.style.setProperty(
                "--drift",
                (Math.random() * 100 - 50) + "px"
            );

            floatingLayer.appendChild(item);

            setTimeout(function () {
                item.remove();
            }, 14000);

        }

        for (let i = 0; i < 15; i++) {
            setTimeout(createItem, i * 250);
        }

        if (!window.floatingInterval) {
            window.floatingInterval = setInterval(createItem, 900);
        }

    }


    /* =================================
       GALLERY DATA
    ================================= */

    const photos = [
        {
            image: "first.jpeg",
            caption: "Our first date"
        },
        {
            image: "kebaya.jpeg",
            caption: "Fotbar pertama kita"
        },
        {
            image: "nonton.jpeg",
            caption: "A little memory with you"
        },
        {
            image: "jersey1.jpeg",
            caption: "I love u"
        },
        {
            image: "jersey2.jpeg",
            caption: "A moment worth keeping"
        }
    ];

    let currentPhoto = 0;
    let slideTimeout;


    /* =================================
       DISPLAY PHOTO
    ================================= */

    function showPhoto(index) {

        if (!galleryImage) return;

        currentPhoto = (index + photos.length) % photos.length;

        const photo = photos[currentPhoto];

        const polaroid = galleryImage.closest(".polaroid");

        clearTimeout(slideTimeout);

        if (polaroid) {
            polaroid.classList.remove("slide-in");
            polaroid.classList.add("slide-out");
        }

        slideTimeout = setTimeout(function () {

            galleryImage.src = photo.image;
            galleryImage.alt = photo.caption;

            if (galleryCaption) {
                galleryCaption.textContent = photo.caption;
            }

            if (polaroid) {
                polaroid.classList.remove("slide-out");

                void polaroid.offsetWidth;

                polaroid.classList.add("slide-in");
            }

            updateDots();
            createSparkles();

        }, 180);

    }


    /* =================================
       INITIAL GALLERY
    ================================= */

    function initializeGallery() {

        if (!galleryImage) return;

        galleryImage.src = photos[0].image;
        galleryImage.alt = photos[0].caption;

        if (galleryCaption) {
            galleryCaption.textContent = photos[0].caption;
        }

        createDots();
        updateDots();

    }

    initializeGallery();


    /* =================================
       CHANGE PHOTO
    ================================= */

    window.changePhoto = function (direction) {
        showPhoto(currentPhoto + direction);
    };


    /* =================================
       GALLERY DOTS
    ================================= */

    function createDots() {

        if (!sliderDots) return;

        sliderDots.innerHTML = "";

        photos.forEach(function (photo, index) {

            const dot = document.createElement("button");

            dot.type = "button";
            dot.setAttribute("aria-label", "Foto " + (index + 1));

            if (index === currentPhoto) {
                dot.classList.add("active");
            }

            dot.addEventListener("click", function () {
                showPhoto(index);
            });

            sliderDots.appendChild(dot);

        });

    }

    function updateDots() {

        if (!sliderDots) return;

        const dots = sliderDots.querySelectorAll("button");

        dots.forEach(function (dot, index) {

            dot.classList.toggle(
                "active",
                index === currentPhoto
            );

        });

    }


    /* =================================
       SWIPE & DRAG GALLERY
    ================================= */

    if (slider) {

        let startX = 0;
        let endX = 0;
        let isDragging = false;

        slider.addEventListener("touchstart", function (event) {

            startX = event.touches[0].clientX;

        }, { passive: true });

        slider.addEventListener("touchend", function (event) {

            endX = event.changedTouches[0].clientX;

            const distance = endX - startX;

            if (Math.abs(distance) > 45) {
                window.changePhoto(distance < 0 ? 1 : -1);
            }

        });

        slider.addEventListener("mousedown", function (event) {

            startX = event.clientX;
            isDragging = true;

        });

        slider.addEventListener("mouseup", function (event) {

            if (!isDragging) return;

            endX = event.clientX;

            const distance = endX - startX;

            if (Math.abs(distance) > 45) {
                window.changePhoto(distance < 0 ? 1 : -1);
            }

            isDragging = false;

        });

        slider.addEventListener("mouseleave", function () {
            isDragging = false;
        });

    }


    /* =================================
       SPARKLE EFFECT
    ================================= */

    function createSparkles() {

        if (!sparkleContainer) return;

        const symbols = ["✦", "✧", "⋆", "♡"];

        for (let i = 0; i < 8; i++) {

            const sparkle = document.createElement("span");

            sparkle.classList.add("gallery-sparkle");

            sparkle.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            sparkle.style.left = Math.random() * 100 + "%";
            sparkle.style.top = Math.random() * 100 + "%";

            sparkleContainer.appendChild(sparkle);

            setTimeout(function () {
                sparkle.remove();
            }, 1100);

        }

    }


    /* =================================
       ENVELOPE LETTER
    ================================= */

    if (envelopeBtn && birthdayLetter) {

        envelopeBtn.setAttribute("aria-expanded", "false");

        envelopeBtn.addEventListener("click", function () {

            const isOpened =
                envelopeBtn.classList.toggle("opened");

            envelopeBtn.setAttribute(
                "aria-expanded",
                isOpened
            );

            if (isOpened) {

                birthdayLetter.classList.remove("hidden");
                birthdayLetter.classList.add("show");

                setTimeout(function () {

                    birthdayLetter.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }, 450);

            } else {

                birthdayLetter.classList.remove("show");
                birthdayLetter.classList.add("hidden");

            }

        });

    }


    /* =================================
       SURPRISE BUTTON
    ================================= */

    if (surpriseBtn && surpriseMessage) {

        surpriseMessage.classList.add("hidden");

        surpriseBtn.addEventListener("click", function () {

            const isHidden =
                surpriseMessage.classList.contains("hidden");

            surpriseMessage.classList.toggle("hidden");

            if (isHidden) {
                createSparkles();
            }

        });

    }


    /* =================================
       REMINDER BUTTON
    ================================= */

    if (reminderBtn && reminderMessage) {

        reminderMessage.classList.add("hidden");

        reminderBtn.setAttribute("aria-expanded", "false");

        reminderBtn.addEventListener("click", function () {

            const isHidden =
                reminderMessage.classList.contains("hidden");

            reminderMessage.classList.toggle("hidden");

            reminderBtn.setAttribute(
                "aria-expanded",
                String(isHidden)
            );

        });

    }


    /* =================================
       SCROLL REVEAL
    ================================= */

    let revealObserver;

    function initializeReveal() {

        const revealElements = document.querySelectorAll(
            ".reveal, .intro, .gallery-section, .message-section, .surprise-section"
        );

        if ("IntersectionObserver" in window) {

            if (revealObserver) {
                revealObserver.disconnect();
            }

            revealObserver = new IntersectionObserver(function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        revealObserver.unobserve(entry.target);

                    }

                });

            }, {
                threshold: 0.12
            });

            revealElements.forEach(function (element) {

                revealObserver.observe(element);

            });

        } else {

            revealElements.forEach(function (element) {
                element.classList.add("visible");
            });

        }

    }

});
