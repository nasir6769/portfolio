
// ==============================
// SHARED NAVBAR
// ==============================

const header = document.getElementById("header");

header.innerHTML = `
    <nav class="navbar container">

        <a href="index.html" class="logo">
            NASIR<span>.</span>
        </a>

        <ul class="nav-links" id="navLinks">

            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="skills.html">Skills</a></li>
            <li><a href="projects.html">Projects</a></li>
            <li><a href="contact.html">Contact</a></li>

        </ul>

        <a href="assets/resume.pdf"
           download
           class="nav-resume">

            Resume ↗

        </a>

        <button class="menu-toggle"
                id="menuToggle"
                aria-label="Toggle navigation"
                aria-controls="navLinks"
                aria-expanded="false">

            ☰

        </button>

    </nav>
`;


// ==============================
// SHARED FOOTER
// ==============================

const footer = document.getElementById("footer");

footer.innerHTML = `
    <div class="container footer-content">

        <a href="index.html" class="logo">
            NASIR<span>.</span>
        </a>

        <p>
            © ${new Date().getFullYear()} Nasir Ahmad Sadi.
            Designed & Built with HTML, CSS and JavaScript.
        </p>

        <a href="#" class="back-link">
            Back to top ↑
        </a>

    </div>
`;


// ==============================
// ACTIVE PAGE HIGHLIGHT
// ==============================

const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

const navigationLinks =
    document.querySelectorAll(".nav-links a");

navigationLinks.forEach(link => {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");

        link.setAttribute("aria-current", "page");

    }

});


// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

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
// REDUCED MOTION
// ==============================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ==============================
// TYPING ANIMATION
// HOME PAGE ONLY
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

function typeRole() {

    const currentRole = roles[roleIndex];

    characterIndex += isDeleting ? -1 : 1;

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

if (typingText && !reducedMotion) {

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
// BACK TO TOP BUTTON
// ==============================

const backToTop = document.createElement("button");

backToTop.id = "backToTop";
backToTop.className = "back-to-top";
backToTop.textContent = "↑";
backToTop.hidden = true;

backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {

    backToTop.hidden = window.scrollY <= 500;

}, { passive: true });

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: reducedMotion ? "auto" : "smooth"

    });

});


// ==============================
// COPY EMAIL ADDRESS
// CONTACT PAGE ONLY
// ==============================

const copyButton = document.getElementById("copyEmail");

const emailAddress = document.getElementById("emailAddress");

const copyStatus = document.getElementById("copyStatus");

if (copyButton && emailAddress && copyStatus) {

    copyButton.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(
                emailAddress.textContent.trim()
            );

            copyButton.textContent = "Copied!";

            copyStatus.textContent =
                "Email copied to clipboard.";

            setTimeout(() => {

                copyButton.textContent = "Copy";

                copyStatus.textContent = "";

            }, 2000);

        }

        catch (error) {

            copyStatus.textContent =
                "Please select and copy the email manually.";

        }

    });

}
