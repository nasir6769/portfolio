
// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navigationLinks = document.querySelectorAll(".nav-links a");

function setMenu(open) {
    navLinks.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);

    menuToggle.textContent = open ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("open"));
});

navigationLinks.forEach(link => {
    link.addEventListener("click", () => {
        setMenu(false);
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        setMenu(false);
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        setMenu(false);
    }
});


// ==============================
// TYPING ANIMATION
// ==============================

const typingText = document.getElementById("typingText");

const roles = [
    "Full Stack Developer",
    "React Developer",
    "Backend Developer",
    "Software Engineering Student"
];

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function typeRole() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent =
        currentRole.substring(0, characterIndex);

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && characterIndex === currentRole.length) {
        isDeleting = true;
        speed = 1800;
    }

    else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeRole, speed);
}

if (!reducedMotion) {
    typeRole();
}


// ==============================
// SCROLL REVEAL ANIMATIONS
// ==============================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion) {

    document.documentElement.classList.add("js-enabled");

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);
                }

            });

        },

        {
            threshold: 0.08
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}


// ==============================
// ACTIVE NAVIGATION HIGHLIGHT
// ==============================

const sections = document.querySelectorAll("main section[id]");

function highlightNavigation() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });

    // Highlight Contact when reaching the bottom.

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10
    ) {
        currentSection = "contact";
    }

    navigationLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );

    });
}


// ==============================
// BACK TO TOP BUTTON
// ==============================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    backToTop.hidden = window.scrollY <= 500;

    highlightNavigation();

}, { passive: true });

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
    });

});

highlightNavigation();


// ==============================
// COPY EMAIL ADDRESS
// ==============================

const copyButton = document.getElementById("copyEmail");
const emailAddress = document.getElementById("emailAddress");
const copyStatus = document.getElementById("copyStatus");

copyButton.addEventListener("click", async () => {

    try {

        await navigator.clipboard.writeText(
            emailAddress.textContent.trim()
        );

        copyButton.textContent = "Copied!";
        copyStatus.textContent = "Email copied to clipboard.";

        setTimeout(() => {
            copyButton.textContent = "Copy";
            copyStatus.textContent = "";
        }, 2000);

    } catch (error) {

        copyStatus.textContent =
            "Please select and copy the email manually.";

    }

});


// ==============================
// DYNAMIC FOOTER YEAR
// ==============================

document.getElementById("year").textContent =
    new Date().getFullYear();
