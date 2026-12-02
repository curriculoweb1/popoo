const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const overlay = document.getElementById("sidebarOverlay");

function toggleMenu() {
    sidebar.classList.toggle("show");
    overlay.classList.toggle("show");
}

menuToggle.addEventListener("click", toggleMenu);

overlay.addEventListener("click", toggleMenu);

// Fechar menu ao clicar em um link no celular
document.querySelectorAll(".sidebar .nav-link").forEach(link => {
    link.addEventListener("click", () => {
        sidebar.classList.remove("show");
        overlay.classList.remove("show");
    });
});