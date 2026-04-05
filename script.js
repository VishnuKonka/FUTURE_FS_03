function homeLink() {
    document.getElementById("homeLink").scrollIntoView({ behavior: "smooth" });
}
function aboutSection() {
    document.getElementById("aboutSection").scrollIntoView({ behavior: "smooth" });
}
function productsSection() {
    document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" });
}
function contactSection() {
    document.getElementById("contactSection").scrollIntoView({ behavior: "smooth" });
}
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});