// Menu lateral compartilhado por todas as páginas com sidebar.
document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");
    const sidebarOverlay = document.getElementById("sidebarOverlay");

    if (!sidebar || !menuToggle || !sidebarOverlay) return;

    const isMobile = () => window.innerWidth <= 900;

    const setMenu = (open) => {
        sidebar.classList.toggle("show", open);
        sidebarOverlay.classList.toggle("show", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    };

    menuToggle.addEventListener("click", () => {
        setMenu(!sidebar.classList.contains("show"));
    });

    sidebarOverlay.addEventListener("click", () => setMenu(false));

    document.querySelectorAll(".sidebar .nav-link").forEach(link => {
        link.addEventListener("click", () => {
            if (isMobile()) setMenu(false);
        });
    });

    // Fecha o menu com Esc e devolve o foco ao botão.
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && sidebar.classList.contains("show")) {
            setMenu(false);
            menuToggle.focus();
        }
    });

    // Ao voltar para o tamanho de desktop, limpa o estado do menu mobile.
    window.addEventListener("resize", () => {
        if (!isMobile() && sidebar.classList.contains("show")) setMenu(false);
    });
});
