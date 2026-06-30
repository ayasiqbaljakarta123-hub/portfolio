// ===============================
// Portfolio JavaScript
// Author: Ayyasy Muhammad Iqbal
// ===============================

// Smooth Scroll
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// Shadow Navbar ketika discroll
window.addEventListener("scroll", function () {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";
    } else {
        nav.style.boxShadow = "none";
    }

});

// Animasi muncul saat scroll
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll("section").forEach((section) => {

    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all .8s ease";

    observer.observe(section);

});

// Tahun otomatis pada footer
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Ayyasy Muhammad Iqbal. All Rights Reserved.`;
}

console.log("✅ Portfolio berhasil dimuat.");