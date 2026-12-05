document.addEventListener("DOMContentLoaded", () => {
    const E = window.estadoJogo;
    const balanceElement = document.getElementById("balance");
    const costElement = document.getElementById("cost");
    const resultElement = document.getElementById("result");
    const sendButton = document.getElementById("sendButton");
    const giftButton = document.getElementById("giftButton");
    function formatarPontos(valor) {
        return valor.toLocaleString("pt-BR");
    }
    function atualizarEstatisticas() {
        const b = E.BALANCEAMENTO;
        const taxa = b.totalJogadas ? (b.vitorias / b.totalJogadas) * 100 : 0;
        const rtp = b.totalInvestido ? (b.totalPremiado / b.totalInvestido) * 100 : 0;
        const liquido = b.totalPremiado - b.totalInvestido;
        document.getElementById("statJogadas").textContent = formatarPontos(b.totalJogadas);
        document.getElementById("statTaxa").textContent = taxa.toFixed(1).replace(".", ",") + "%";
        document.getElementById("statVitorias").textContent = formatarPontos(b.vitorias);
        document.getElementById("statDerrotas").textContent = formatarPontos(b.derrotas);
        document.getElementById("statInvestido").textContent = formatarPontos(b.totalInvestido);
        document.getElementById("statPremiado").textContent = formatarPontos(b.totalPremiado);
        document.getElementById("statRtp").textContent = rtp.toFixed(1).replace(".", ",") + "%";
        const liquidoEl = document.getElementById("statLiquido");
        liquidoEl.textContent = (liquido > 0 ? "+" : "") + formatarPontos(liquido);
        liquidoEl.className = "stat-value " + (liquido > 0 ? "green" : liquido < 0 ? "red" : "");
        document.getElementById("statMaiorPremio").textContent = formatarPontos(b.maiorPremio);
        document.getElementById("statSequencia").textContent = b.sequenciaAtual
            ? `${b.sequenciaAtual} ${b.tipoSequencia}`
            : "—";
        const corpo = document.getElementById("statsPorMultiplicador");
        corpo.innerHTML = [1, 10, 50, 100].map(m => {
            const d = b.porMultiplicador[m];
            return `<tr><td>${m}x</td><td>${formatarPontos(d.jogadas)}</td><td>${formatarPontos(d.ganhos)}</td><td>${formatarPontos(d.perdas)}</td><td>${formatarPontos(d.investido)}</td><td>${formatarPontos(d.premiado)}</td></tr>`;
        }).join("");
    }
    function atualizarInterface() {
        balanceElement.textContent = formatarPontos(E.getSaldo());
        const custo = E.CONFIG.custoPresente * E.getMultiplicador();
        costElement.textContent = formatarPontos(custo) + " pontos";
        sendButton.disabled = E.getSorteando() || !E.getPresenteSelecionado() || E.getSaldo() < custo;
        atualizarEstatisticas();
    }
    giftButton.addEventListener("click", () => {
        if (E.getSorteando()) return;
        E.setPresenteSelecionado(!E.getPresenteSelecionado());
        giftButton.classList.toggle("selected", E.getPresenteSelecionado());
        atualizarInterface();
    });
    document.querySelectorAll(".multiplier").forEach(botao => {
        botao.addEventListener("click", () => {
            if (E.getSorteando()) return;
            document.querySelectorAll(".multiplier").forEach(item => {
                item.classList.remove("active");
            });
            botao.classList.add("active");
            E.setMultiplicador(Number(botao.dataset.value));
            garantirFila(E.getMultiplicador());
            atualizarInterface();
        });
    });
    function mostrarResultado(valor) {
        resultElement.innerHTML = "";
        const mensagem = document.createElement("div");
        mensagem.className = "result-message";
        if (valor >= 100000) {
            mensagem.classList.add("legendary");
        }
        mensagem.textContent = "💰 Você ganhou " + formatarPontos(valor) + " pontos!";
        resultElement.appendChild(mensagem);
    }
    function mostrarDerrota(custo) {
        resultElement.innerHTML = "";
        const mensagem = document.createElement("div");
        mensagem.className = "result-message error";
        mensagem.textContent = "😔 Você perdeu " + formatarPontos(custo) + " pontos.";
        resultElement.appendChild(mensagem);
    }
    function mostrarErro(texto) {
        resultElement.innerHTML = "";
        const mensagem = document.createElement("div");
        mensagem.className = "result-message error";
        mensagem.textContent = texto;
        resultElement.appendChild(mensagem);
    }
    function enviarPresente() {
        if (E.getSorteando()) return;
        if (!E.getPresenteSelecionado()) {
            mostrarErro("Selecione um presente.");
            return;
        }
        const custo = E.CONFIG.custoPresente * E.getMultiplicador();
        if (E.getSaldo() < custo) {
            mostrarErro("Saldo insuficiente.");
            return;
        }
        E.setSorteando(true);
        atualizarInterface();
        try {
            E.setSaldo(E.getSaldo() - custo);
            atualizarInterface();
            resultElement.innerHTML = "";
            giftButton.classList.add("opening");
            sendButton.textContent = "PROCESSANDO...";
            const premioFinal = E.obterPremio(E.getMultiplicador());
            if (!Number.isSafeInteger(premioFinal)) {
                throw new Error("Valor do prêmio inválido.");
            }
            E.setSaldo(E.getSaldo() + premioFinal);
            E.registrarJogada(custo, premioFinal, E.getMultiplicador());
            if (premioFinal > 0) {
                mostrarResultado(premioFinal);
            } else {
                mostrarDerrota(custo);
            }
        } catch (erro) {
            console.error("Erro na jogada:", erro);
            mostrarErro("Não foi possível concluir o sorteio.");
        } finally {
            giftButton.classList.remove("opening");
            sendButton.textContent = "ENVIAR PRESENTE";
            E.setSorteando(false);
            atualizarInterface();
        }
    }
    const TEMPO_SEGURAR = 500;
    const INTERVALO_AUTO = 200;
    let temporizadorPressao = null;
    let intervaloAutomatico = null;
    let pressionandoBotao = false;
    let modoAutomatico = false;
    let ignorarProximoClique = false;
    let limpezaClique = null;
    function pararEnvioAutomatico() {
        if (intervaloAutomatico !== null) {
            clearInterval(intervaloAutomatico);
            intervaloAutomatico = null;
        }
    }
    function enviarProximoAutomatico() {
        if (!pressionandoBotao || !modoAutomatico) {
            pararEnvioAutomatico();
            return;
        }
        if (sendButton.disabled) {
            pararEnvioAutomatico();
            return;
        }
        enviarPresente();
        if (sendButton.disabled) pararEnvioAutomatico();
    }
    function iniciarEnvioAutomatico() {
        if (!pressionandoBotao || modoAutomatico || sendButton.disabled) return;
        modoAutomatico = true;
        ignorarProximoClique = true;
        enviarProximoAutomatico();
        if (pressionandoBotao && modoAutomatico && !sendButton.disabled) {
            intervaloAutomatico = setInterval(enviarProximoAutomatico, INTERVALO_AUTO);
        }
    }
    function limparPressao() {
        if (!pressionandoBotao && temporizadorPressao === null && intervaloAutomatico === null) return;
        pressionandoBotao = false;
        if (temporizadorPressao !== null) {
            clearTimeout(temporizadorPressao);
            temporizadorPressao = null;
        }
        pararEnvioAutomatico();
        modoAutomatico = false;
        if (limpezaClique !== null) clearTimeout(limpezaClique);
        limpezaClique = setTimeout(() => {
            ignorarProximoClique = false;
            limpezaClique = null;
        }, 500);
    }
    sendButton.addEventListener("pointerdown", (event) => {
        if (sendButton.disabled || event.button !== 0) return;
        pressionandoBotao = true;
        modoAutomatico = false;
        if (sendButton.setPointerCapture && event.pointerId !== undefined) {
            try { sendButton.setPointerCapture(event.pointerId); } catch (erro) {}
        }
        if (limpezaClique !== null) {
            clearTimeout(limpezaClique);
            limpezaClique = null;
        }
        temporizadorPressao = setTimeout(() => {
            temporizadorPressao = null;
            iniciarEnvioAutomatico();
        }, TEMPO_SEGURAR);
    });
    sendButton.addEventListener("pointerup", limparPressao);
    sendButton.addEventListener("pointercancel", limparPressao);
    sendButton.addEventListener("lostpointercapture", limparPressao);
    window.addEventListener("blur", limparPressao);
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) limparPressao();
    });
    sendButton.addEventListener("click", () => {
        if (ignorarProximoClique) {
            ignorarProximoClique = false;
            if (limpezaClique !== null) {
                clearTimeout(limpezaClique);
                limpezaClique = null;
            }
            return;
        }
        if (!modoAutomatico) enviarPresente();
    });
    garantirFila(E.getMultiplicador());
    atualizarInterface();
});
