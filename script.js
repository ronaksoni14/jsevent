const menuBtn = document.getElementById("menuBtn");
const menuOverlay = document.getElementById("menuOverlay");
const closeMenu = document.getElementById("closeMenu");

if (menuBtn && menuOverlay) {
    menuBtn.addEventListener("click", function () {
        menuOverlay.classList.add("show");
    });
}

if (closeMenu && menuOverlay) {
    closeMenu.addEventListener("click", function () {
        menuOverlay.classList.remove("show");
    });
}

if (menuOverlay) {
    menuOverlay.addEventListener("click", function (event) {
        if (event.target === menuOverlay) {
            menuOverlay.classList.remove("show");
        }
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        if (menuOverlay) menuOverlay.classList.remove("show");
        if (aboutModal) aboutModal.classList.remove("show");
    }
});

function downloadCV() {
    const link = document.createElement("a");
    link.href = "ronak-soni-cv.pdf";
    link.download = "Ronak-Soni-CV.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
}

const downloadBtn = document.getElementById("downloadBtn");
const menuDownloadBtn = document.getElementById("menuDownloadBtn");

if (downloadBtn) {
    downloadBtn.addEventListener("click", downloadCV);
}

if (menuDownloadBtn) {
    menuDownloadBtn.addEventListener("click", function () {
        downloadCV();
        if (menuOverlay) menuOverlay.classList.remove("show");
    });
}

function updateDateTime() {
    const dateTimeEl = document.getElementById("dateTime");
    if (!dateTimeEl) return;

    const now = new Date();

    const date = now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    const time = now.toLocaleTimeString("en-IN");

    dateTimeEl.textContent = date + " | " + time;
}

updateDateTime();
setInterval(updateDateTime, 1000);

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            let current = 0;
            const increment = Math.max(1, Math.ceil(target / 100));

            const timer = setInterval(function () {
                current += increment;

                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }

                counter.textContent = current;
            }, 20);

            counterObserver.unobserve(counter);
        }
    });
});

counters.forEach(function (counter) {
    counterObserver.observe(counter);
});

const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        tabButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        tabContents.forEach(function (content) {
            content.classList.remove("active");
        });

        button.classList.add("active");

        const selectedTab = document.getElementById(button.dataset.tab);
        if (selectedTab) {
            selectedTab.classList.add("active");
        }
    });
});

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
        const faqItem = question.parentElement;
        const isAlreadyActive = faqItem.classList.contains("active");

        document.querySelectorAll(".faq-item").forEach(function (item) {
            item.classList.remove("active");
            const otherIcon = item.querySelector(".faq-question span");
            if (otherIcon) {
                otherIcon.textContent = "+";
            }
        });

        const icon = question.querySelector("span");
        if (!isAlreadyActive) {
            faqItem.classList.add("active");
            if (icon) {
                icon.textContent = "−";
            }
        }
    });
});

const projectTrack = document.getElementById("projectTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentSlide = 0;

function getVisibleCards() {
    if (window.innerWidth <= 600) {
        return 1;
    }

    if (window.innerWidth <= 900) {
        return 2;
    }

    return 3;
}

function updateSlider() {
    if (!projectTrack) return;

    const cards = projectTrack.querySelectorAll(".project-card");
    if (cards.length === 0) return;

    const visibleCards = getVisibleCards();
    const maxSlide = Math.max(0, cards.length - visibleCards);

    currentSlide = Math.max(0, Math.min(currentSlide, maxSlide));

    const gap = parseFloat(getComputedStyle(projectTrack).gap) || 20;
    const cardWidth = cards[0].getBoundingClientRect().width;
    const maxOffset = Math.max(0, projectTrack.scrollWidth - projectTrack.parentElement.clientWidth);
    const targetOffset = Math.min(maxOffset, currentSlide * (cardWidth + gap));

    projectTrack.style.transform = `translateX(-${targetOffset}px)`;
}

if (nextBtn && projectTrack) {
    nextBtn.addEventListener("click", function () {
        const maxSlide = Math.max(
            0,
            projectTrack.children.length - getVisibleCards()
        );

        currentSlide = currentSlide >= maxSlide ? 0 : currentSlide + 1;

        updateSlider();
    });
}

if (prevBtn && projectTrack) {
    prevBtn.addEventListener("click", function () {
        const maxSlide = Math.max(
            0,
            projectTrack.children.length - getVisibleCards()
        );

        currentSlide = currentSlide <= 0 ? maxSlide : currentSlide - 1;

        updateSlider();
    });
}

window.addEventListener("resize", updateSlider);

const contactForm = document.getElementById("contactForm");
const formError = document.getElementById("formError");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "" || email === "" || message === "") {
            formError.textContent = "Please fill all fields.";
            return;
        }

        if (!emailPattern.test(email)) {
            formError.textContent = "Please enter a valid email address.";
            return;
        }

        formError.textContent = "";
        alert("Your form has been validated successfully!");
        contactForm.reset();
    });
}

const aboutBtn = document.getElementById("aboutBtn");
const aboutModal = document.getElementById("aboutModal");
const closeModal = document.getElementById("closeModal");

if (aboutBtn && aboutModal) {
    aboutBtn.addEventListener("click", function () {
        aboutModal.classList.add("show");
    });
}

if (closeModal && aboutModal) {
    closeModal.addEventListener("click", function () {
        aboutModal.classList.remove("show");
    });
}

if (aboutModal) {
    aboutModal.addEventListener("click", function (event) {
        if (event.target === aboutModal) {
            aboutModal.classList.remove("show");
        }
    });
}

updateSlider();