let saldo = CONFIG.saldoInicial;
let multiplicador = 1;
let sorteando = false;
let presenteSelecionado = true;
const BALANCEAMENTO = {
    totalJogadas: 0,
    vitorias: 0,
    derrotas: 0,
    totalInvestido: 0,
    totalPremiado: 0,
    maiorPremio: 0,
    sequenciaAtual: 0,
    tipoSequencia: "",
    porMultiplicador: {
        1:   { jogadas: 0, ganhos: 0, perdas: 0, investido: 0, premiado: 0 },
        10:  { jogadas: 0, ganhos: 0, perdas: 0, investido: 0, premiado: 0 },
        50:  { jogadas: 0, ganhos: 0, perdas: 0, investido: 0, premiado: 0 },
        100: { jogadas: 0, ganhos: 0, perdas: 0, investido: 0, premiado: 0 }
    }
};
const FILAS_SORTEIO = {
    1: null,
    10: null,
    50: null,
    100: null
};
function numeroAleatorio(maximo) {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    return (array[0] / 4294967296) * maximo;
}
function inteiroAleatorio(minimo, maximo) {
    return minimo + Math.floor(numeroAleatorio(maximo - minimo + 1));
}
function calcularFatorBalanceamento() {
    if (
        BALANCEAMENTO.totalJogadas < CONFIG.minimoJogadasAjuste ||
        BALANCEAMENTO.totalInvestido <= 0
    ) {
        return 1;
    }
    const retornoAtual = BALANCEAMENTO.totalPremiado / BALANCEAMENTO.totalInvestido;
    const diferenca = CONFIG.retornoAlvo - retornoAtual;
    const ajuste = Math.max(
        -CONFIG.ajusteMaximo,
        Math.min(CONFIG.ajusteMaximo, diferenca * 0.5)
    );
    return 1 + ajuste;
}
function sortearPremio(multiplicadorSelecionado, somenteGanho = false) {
    const premios = PROBABILIDADES[multiplicadorSelecionado];
    if (!premios || premios.length === 0) {
        throw new Error("Tabela de sorteio inválida.");
    }
    const pesoPerda = CONFIG.pesoPerda;
    const pesoTotalGanhos = CONFIG.pesoTotalGanhos;
    if (
        !Number.isFinite(pesoPerda) || pesoPerda < 0 ||
        !Number.isFinite(pesoTotalGanhos) || pesoTotalGanhos <= 0
    ) {
        throw new Error("Pesos de sorteio inválidos.");
    }
    const penalidadePorMultiplicador = {
        1: 0.25,
        10: 0.55,
        50: 0.85,
        100: 0.85
    };
    const expoente = penalidadePorMultiplicador[multiplicadorSelecionado] ?? 1.15;
    const configRaros = CONFIG.premiosRarosPorMultiplicador[multiplicadorSelecionado];
    const valoresRaros = Array.isArray(configRaros?.valores) ? configRaros.valores : [];
    const premiosGanhos = premios
        .filter(premio =>
            premio.valor > 0 &&
            premio.peso > 0 &&
            !valoresRaros.includes(premio.valor)
        )
        .map(premio => {
            const fatorValor = Math.pow(125 / premio.valor, expoente);
            return {
                valor: premio.valor,
                peso: premio.peso * fatorValor
            };
        });
    const somaPesosGanhos = premiosGanhos.reduce(
        (total, premio) => total + premio.peso,
        0
    );
    if (!Number.isFinite(somaPesosGanhos) || somaPesosGanhos <= 0) {
        throw new Error("Pesos dos prêmios inválidos.");
    }
    const escala = pesoTotalGanhos / somaPesosGanhos;
    const tabelaSorteio = somenteGanho
        ? premiosGanhos
        : [
            { valor: 0, peso: pesoPerda },
            ...premiosGanhos.map(premio => ({
                valor: premio.valor,
                peso: premio.peso * escala
            }))
        ];
    const pesoTotal = somenteGanho
        ? somaPesosGanhos
        : pesoPerda + pesoTotalGanhos;
    let numero = numeroAleatorio(pesoTotal);
    for (const premio of tabelaSorteio) {
        numero -= premio.peso;
        if (numero < 0) return premio.valor;
    }
    return 0;
}
function gerarResultados(modo, quantidade = CONFIG.tamanhoFila) {
    const taxaPerda = CONFIG.perdasPorMultiplicador[modo];
    if (!Number.isFinite(taxaPerda) || taxaPerda < 0 || taxaPerda > 1) {
        throw new Error(`Taxa de perda inválida para ${modo}x.`);
    }
    const quantidadePerdas = Math.round(quantidade * taxaPerda);
    const quantidadeGanhos = quantidade - quantidadePerdas;
    const resultados = new Array(quantidade);
    for (let i = 0; i < quantidadePerdas; i++) {
        resultados[i] = 0;
    }
    for (let i = 0; i < quantidadeGanhos; i++) {
        resultados[quantidadePerdas + i] = sortearPremio(modo, true) * modo;
    }
    const configRaros = CONFIG.premiosRarosPorMultiplicador[modo];
    const valoresRaros = Array.isArray(configRaros?.valores) ? configRaros.valores : [];
    if (configRaros && valoresRaros.length > 0) {
        const minQtd = Number.isFinite(configRaros.quantidadeMinima)
            ? Math.max(0, Math.floor(configRaros.quantidadeMinima))
            : 0;
        const maxQtd = Number.isFinite(configRaros.quantidadeMaxima)
            ? Math.max(minQtd, Math.floor(configRaros.quantidadeMaxima))
            : minQtd;
        const quantidadeRaros = Math.min(
            inteiroAleatorio(minQtd, maxQtd),
            quantidadeGanhos
        );
        if (quantidadeRaros > 0 && quantidadeGanhos < quantidadeRaros) {
            throw new Error(`A lista ${modo}x precisa ter vitórias suficientes para prêmios raros.`);
        }
        const indicesVitorias = [];
        for (let i = 0; i < quantidadeGanhos; i++) {
            indicesVitorias.push(quantidadePerdas + i);
        }
        for (let i = indicesVitorias.length - 1; i > 0; i--) {
            const j = Math.floor(numeroAleatorio(i + 1));
            [indicesVitorias[i], indicesVitorias[j]] = [indicesVitorias[j], indicesVitorias[i]];
        }
        for (let k = 0; k < quantidadeRaros; k++) {
            const premioRaro = valoresRaros[Math.floor(numeroAleatorio(valoresRaros.length))];
            const indiceAlvo = indicesVitorias[k];
            resultados[indiceAlvo] = premioRaro;
        }
    }
    for (let i = resultados.length - 1; i > 0; i--) {
        const j = Math.floor(numeroAleatorio(i + 1));
        [resultados[i], resultados[j]] = [resultados[j], resultados[i]];
    }
    return resultados;
}
function gerarFila(modo) {
    FILAS_SORTEIO[modo] = {
        resultados: gerarResultados(modo),
        indice: 0,
        proxima: null,
        preparando: false
    };
    return FILAS_SORTEIO[modo];
}
function garantirFila(modo) {
    if (!FILAS_SORTEIO[modo]) {
        gerarFila(modo);
    }
    return FILAS_SORTEIO[modo];
}
function prepararProximaFila(modo, fila) {
    if (fila.preparando || fila.proxima) return;
    fila.preparando = true;
    const executar = () => {
        if (FILAS_SORTEIO[modo] !== fila) return;
        try {
            fila.proxima = gerarResultados(modo);
        } catch (erro) {
            console.error("Erro ao preparar próxima fila:", erro);
        } finally {
            fila.preparando = false;
        }
    };
    if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(executar, { timeout: 1000 });
    } else {
        window.setTimeout(executar, 0);
    }
}
function obterPremio(modo) {
    let fila = garantirFila(modo);
    if (fila.indice >= 800 && !fila.proxima && !fila.preparando) {
        prepararProximaFila(modo, fila);
    }
    if (fila.indice >= fila.resultados.length) {
        if (fila.proxima) {
            FILAS_SORTEIO[modo] = {
                resultados: fila.proxima,
                indice: 0,
                proxima: null,
                preparando: false
            };
            fila = FILAS_SORTEIO[modo];
        } else {
            fila = gerarFila(modo);
        }
    }
    const resultado = fila.resultados[fila.indice++];
    if (fila.indice >= fila.resultados.length && fila.proxima) {
        FILAS_SORTEIO[modo] = {
            resultados: fila.proxima,
            indice: 0,
            proxima: null,
            preparando: false
        };
    }
    return resultado;
}
function registrarJogada(custo, premio, multiplicadorSelecionado) {
    const ganhou = premio > 0;
    const dados = BALANCEAMENTO.porMultiplicador[multiplicadorSelecionado];
    BALANCEAMENTO.totalJogadas++;
    BALANCEAMENTO.totalInvestido += custo;
    BALANCEAMENTO.totalPremiado += premio;
    BALANCEAMENTO.maiorPremio = Math.max(BALANCEAMENTO.maiorPremio, premio);
    if (ganhou) {
        BALANCEAMENTO.sequenciaAtual = BALANCEAMENTO.tipoSequencia === "vitórias"
            ? BALANCEAMENTO.sequenciaAtual + 1 : 1;
        BALANCEAMENTO.tipoSequencia = "vitórias";
    } else {
        BALANCEAMENTO.sequenciaAtual = BALANCEAMENTO.tipoSequencia === "derrotas"
            ? BALANCEAMENTO.sequenciaAtual + 1 : 1;
        BALANCEAMENTO.tipoSequencia = "derrotas";
    }
    dados.jogadas++;
    dados.investido += custo;
    dados.premiado += premio;
    if (ganhou) {
        BALANCEAMENTO.vitorias++;
        dados.ganhos++;
    } else {
        BALANCEAMENTO.derrotas++;
        dados.perdas++;
    }
}
window.estadoJogo = {
    saldo,
    multiplicador,
    sorteando,
    presenteSelecionado,
    setSaldo(v) { saldo = v; },
    getSaldo() { return saldo; },
    setMultiplicador(v) { multiplicador = v; },
    getMultiplicador() { return multiplicador; },
    setSorteando(v) { sorteando = v; },
    getSorteando() { return sorteando; },
    setPresenteSelecionado(v) { presenteSelecionado = v; },
    getPresenteSelecionado() { return presenteSelecionado; },
    BALANCEAMENTO,
    registrarJogada,
    obterPremio,
    CONFIG
};
