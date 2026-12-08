// Comportamentos compartilhados: barra de leitura, animações e menu lateral.

document.addEventListener("DOMContentLoaded", () => {
    iniciarBarraProgresso();
    iniciarRevelacao();
    iniciarContadores();
    iniciarBtnTopo();
    iniciarCarrosseis();
    iniciarPainelDoacao();
    iniciarCopiaId();
    iniciarMenu();
});

function iniciarBarraProgresso() {
    const barra = document.createElement("div");
    barra.className = "barra-progresso";
    barra.setAttribute("aria-hidden", "true");

    const preenchimento = document.createElement("span");
    barra.appendChild(preenchimento);
    document.body.prepend(barra);

    const atualizar = () => {
        const altura = document.documentElement.scrollHeight - window.innerHeight;
        const progresso = altura > 0 ? (window.scrollY / altura) * 100 : 0;
        preenchimento.style.width = `${Math.min(100, Math.max(0, progresso))}%`;
    };

    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    atualizar();
}

function iniciarRevelacao() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seletor = [
        ".section-heading",
        ".hero-content",
        ".possibilidade-card",
        ".ajuda-card",
        ".categoria-card",
        ".tipo-card",
        ".config-item",
        ".renda-texto",
        ".renda-visual",
        ".instrutor-texto",
        ".instrutor-destaque",
        ".learning-card",
        ".access-card",
        ".welcome-content",
        ".welcome-illustration",
        ".cta-box"
    ].join(", ");

    const elementos = document.querySelectorAll(seletor);

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (!entrada.isIntersecting) return;
            entrada.target.classList.add("revelado");
            observador.unobserve(entrada.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    elementos.forEach((elemento, indice) => {
        elemento.classList.add("revelar");
        if (elemento.dataset.revelar === "esquerda" || elemento.dataset.revelar === "direita") {
            elemento.classList.add(elemento.dataset.revelar);
        }
        elemento.style.transitionDelay = `${(indice % 4) * 60}ms`;
        observador.observe(elemento);
    });
}

function iniciarCopiaId() {
    const copiar = async (texto) => {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(texto);
            return true;
        }
        // Alternativa para quando a área de transferência moderna não está disponível.
        const area = document.createElement("textarea");
        area.value = texto;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        let ok = false;
        try {
            ok = document.execCommand("copy");
        } catch (erro) {
            ok = false;
        }
        area.remove();
        return ok;
    };

    document.querySelectorAll("[data-id]").forEach(botao => {
        botao.addEventListener("click", async () => {
            const ok = await copiar(botao.dataset.id);
            const original = botao.innerHTML;
            botao.innerHTML = ok
                ? 'ID copiado! <i class="bi bi-check2" aria-hidden="true"></i>'
                : 'Não foi possível copiar';
            setTimeout(() => {
                botao.innerHTML = original;
            }, 1600);
        });
    });
}

function iniciarPainelDoacao() {
    const painel = document.createElement("div");
    painel.className = "painel-doacao";
    painel.setAttribute("role", "complementary");
    painel.setAttribute("aria-label", "Apoie o projeto");
    painel.innerHTML = `
        <p class="doacao-texto">💝 Faça sua doação no nosso perfil da Popoo com qualquer presente, se essas informações te ajudaram. <button class="doacao-id" type="button" data-id="29413963" title="Copiar ID">ID: 29413963 <i class="bi bi-copy" aria-hidden="true"></i></button></p>
    `;
    document.body.appendChild(painel);
    document.body.classList.add("tem-painel-doacao");

    if (document.getElementById("sidebar")) {
        document.body.classList.add("tem-sidebar");
    }
}

function iniciarMenu() {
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
}

function iniciarContadores() {
    const elementos = document.querySelectorAll("[data-contador]");
    if (!elementos.length || !("IntersectionObserver" in window)) return;

    const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const formatar = (elemento, valor) => {
        const prefixo = elemento.dataset.prefixo || "";
        const sufixo = elemento.dataset.sufixo || "";
        elemento.textContent = prefixo + Math.round(valor).toLocaleString("pt-BR") + sufixo;
    };

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (!entrada.isIntersecting) return;
            const elemento = entrada.target;
            observador.unobserve(elemento);

            const alvo = Number(elemento.dataset.contador);
            if (!Number.isFinite(alvo) || reduzMovimento) {
                formatar(elemento, alvo);
                return;
            }

            const inicio = performance.now();
            const duracao = 1400;
            const passo = (agora) => {
                const progresso = Math.min(1, (agora - inicio) / duracao);
                const suave = 1 - Math.pow(1 - progresso, 3);
                formatar(elemento, alvo * suave);
                if (progresso < 1) requestAnimationFrame(passo);
            };
            requestAnimationFrame(passo);
        });
    }, { threshold: 0.4 });

    elementos.forEach(elemento => observador.observe(elemento));
}

function iniciarBtnTopo() {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-topo";
    botao.setAttribute("aria-label", "Voltar ao topo");
    botao.innerHTML = '<i class="bi bi-arrow-up" aria-hidden="true"></i>';
    document.body.appendChild(botao);

    const atualizar = () => {
        botao.classList.toggle("mostrar", window.scrollY > 600);
    };

    window.addEventListener("scroll", atualizar, { passive: true });
    atualizar();

    botao.addEventListener("click", () => {
        const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduzMovimento ? "auto" : "smooth" });
    });
}

function iniciarCarrosseis() {
    // Reforço simples: se o Bootstrap não carregar (ex.: sem internet),
    // setas e indicadores continuam trocando os slides.
    document.querySelectorAll(".carousel").forEach(carrossel => {
        const itens = [...carrossel.querySelectorAll(".carousel-item")];
        if (itens.length < 2) return;

        let atual = Math.max(0, itens.findIndex(item => item.classList.contains("active")));

        const mostrar = (indice) => {
            atual = (indice + itens.length) % itens.length;
            itens.forEach((item, i) => item.classList.toggle("active", i === atual));
            carrossel.querySelectorAll(".carousel-indicators [data-bs-slide-to]").forEach((botao, i) => {
                botao.classList.toggle("active", i === atual);
                botao.setAttribute("aria-current", i === atual ? "true" : "false");
            });
        };

        carrossel.querySelectorAll("[data-bs-slide]").forEach(botao => {
            botao.addEventListener("click", () => {
                if (window.bootstrap) return;
                mostrar(atual + (botao.dataset.bsSlide === "prev" ? -1 : 1));
            });
        });

        carrossel.querySelectorAll("[data-bs-slide-to]").forEach(botao => {
            botao.addEventListener("click", () => {
                if (window.bootstrap) return;
                mostrar(Number(botao.dataset.bsSlideTo));
            });
        });
    });
}
