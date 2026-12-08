// =====================================
// MENU LATERAL RESPONSIVO
// =====================================
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const setMenu = (open) => {
 sidebar.classList.toggle("open", open);
 sidebarOverlay.classList.toggle("show", open);
 menuToggle.setAttribute("aria-expanded", String(open));
 menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
menuToggle.addEventListener("click", () => setMenu(!sidebar.classList.contains("open")));
sidebarOverlay.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (event) => {
 if (event.key === "Escape") setMenu(false);
});

// Copiar o ID de perfil (cabeçalho e rodapé de doação).
document.querySelectorAll("[data-id]").forEach(botao => {
 botao.addEventListener("click", async () => {
  const id = botao.dataset.id;
  let ok = false;
  try {
   await navigator.clipboard.writeText(id);
   ok = true;
  } catch (erro) {
   const area = document.createElement("textarea");
   area.value = id;
   area.style.position = "fixed";
   area.style.opacity = "0";
   document.body.appendChild(area);
   area.select();
   ok = document.execCommand("copy");
   area.remove();
  }
  const original = botao.innerHTML;
  botao.innerHTML = ok ? 'ID copiado! <i class="bi bi-check2"></i>' : 'Não foi possível copiar';
  setTimeout(() => { botao.innerHTML = original; }, 1600);
 });
});
document.querySelectorAll(".sidebar .nav-link").forEach(link => link.addEventListener("click", () => {
 if (window.innerWidth <= 850) { sidebar.classList.remove("open"); sidebarOverlay.classList.remove("show"); }
}));


// =====================================
// CONFIGURAÇÕES
// =====================================

const CONFIG = {

    saldoInicial: 90000,

    custoPresente: 100,

    // Ao trocar pontos por moedas rosas, o jogador recebe esta fração do valor.
    taxaTroca: 0.7,

    // Controle temporário: tudo reinicia ao atualizar a página.
    retornoAlvo: 0.85,       // Meta estatística de retorno de 85%
    ajusteMaximo: 0.20,     // Limite de ajuste dos pesos dos prêmios
    minimoJogadasAjuste: 10, // Evita ajustes com poucas jogadas

    // =====================================================
    // AJUSTE MANUAL DAS PERDAS POR MULTIPLICADOR
    // Edite SOMENTE os números abaixo (de 0 a 1).
    // Exemplo: 0.80 = 80% de perdas e 20% de vitórias.
    // Cada lista de 1.000 terá exatamente essa proporção.
    // =====================================================
    perdasPorMultiplicador: {
        1:   0.70, // 1x:   600 perdas / 400 vitórias
        10:  0.70, // 10x:  600 perdas / 400 vitórias
        50:  0.70, // 50x:  700 perdas / 300 vitórias
        100: 0.70  // 100x: 700 perdas / 300 vitórias
    },

    // =====================================================
    // PRÊMIOS RAROS POR MULTIPLICADOR
    // Sorteia uma quantidade entre quantidadeMinima e
    // quantidadeMaxima em cada lista de 1.000 resultados.
    // Os valores abaixo são o prêmio FINAL exibido ao jogador.
    // Para desativar em um multiplicador, use valores: [].
    // =====================================================
    premiosRarosPorMultiplicador: {
        1: {
            quantidadeMinima: 1,
            quantidadeMaxima: 10,
            valores: [
                1000, 2000, 5000, 8000,1000, 2000, 5000, 8000, 1000, 1000, 2000, 5000, 8000,1000, 2000, 5000, 8000,2000, 5000, 8000,10000,
                15000, 20000, 25000, 50000,
                100000
            ]
        },

        10: {
            quantidadeMinima: 1,
            quantidadeMaxima: 10,
            valores: [
                5000,5500,6000,6500,7000,7500,8000,10000,12000,15000,17000,18000,22000,25000,5000,5500,6000,6500,7000,7500,8000,10000,12000,15000,17000,18000,22000,25000,5000,5500,6000,6500,7000,7500,8000,10000,12000,15000,17000,18000,22000,25000,12000,15000,17000,18000,22000,25000,12000,15000,17000,18000,22000,25000,12000,15000,17000,18000,22000,25000,5000,5500,6000,6500,7000,7500,8000,10000,12000,15000,17000,18000,22000,25000,27000,30000,32000,35000,38000,40000,50000,100000, 150000, 200000, 300000
            ]
        },

        50: {
            quantidadeMinima: 1,
            quantidadeMaxima: 10,
            valores: [
                15000,17000,18000,22000,25000,12000,15000,17000,18000,22000,25000,5000,5500,6000,6500,7000,7500,8000,10000,12000,15000,17000,18000,22000,25000,27000,30000,32000,35000,38000,40000,50000,100000, 150000, 200000,15000,17000,18000,22000,25000,12000,15000,17000,18000,22000,25000,5000,5500,6000,6500,7000,7500,8000,10000,12000,15000,17000,18000,22000,25000,27000,30000,32000,35000,38000,40000,50000,100000, 150000, 200000,100000, 150000, 200000, 22000,25000,27000,30000,32000,35000,38000,40000,50000,100000, 150000, 200000, 300000, 500000
            ]
        },

        100: {
            quantidadeMinima: 1,
            quantidadeMaxima: 10,
            valores: [
               15000,17000,18000,22000,25000,12000,15000,17000,18000,22000,25000,5000,5500,6000,6500,7000,7500,8000,10000,12000,15000,17000,18000,22000,25000,27000,30000,32000,35000,38000,40000,50000,100000, 150000, 200000,15000,17000,18000,22000,25000,12000,15000,17000,18000,22000,25000,5000,5500,6000,6500,7000,7500,8000,10000,12000,15000,17000,18000,22000,25000,27000,30000,32000,35000,38000,40000,50000,100000, 150000, 200000, 15000,17000,18000,22000,25000,12000,15000,17000,18000,22000,25000,5000,5500,6000,6500,7000,7500,8000,10000,12000,15000,17000,18000,22000,25000,27000,30000,32000,35000,38000,40000,50000,100000, 150000, 200000,100000, 200000, 300000, 500000,
                750000, 800000, 1000000, 1500000
            ]
        }
    },

    // Pesos internos usados apenas para distribuir os tipos de prêmio.
    pesoPerda: 6500,
    pesoTotalGanhos: 6000

};


// =====================================
// PROBABILIDADES POR MULTIPLICADOR
// =====================================

const PROBABILIDADES = {

    // 1X - MAIS FÁCIL

    1: [

        { valor: 0, peso: 6500 }, // PERDA

        { valor: 125, peso: 4500 },
        { valor: 250, peso: 2500 },
        { valor: 300, peso: 1500 },
        { valor: 500, peso: 800 },
        { valor: 600, peso: 400 },
        { valor: 750, peso: 200 },
        { valor: 800, peso: 50 },
        { valor: 900, peso: 30 },
        { valor: 1200, peso: 15 },
        { valor: 2400, peso: 4 },
        { valor: 5000, peso: 2 },
        { valor: 8000, peso: 1 },
        { valor: 100000, peso: 0.1 },
        { valor: 200000, peso: 0.05 },
        { valor: 300000, peso: 0.02 },
        { valor: 1000000, peso: 0.005 }

    ],


    // 10X - DIFICULDADE MÉDIA

    10: [

        { valor: 0, peso: 6500 }, // PERDA

        { valor: 125, peso: 3500 },
        { valor: 250, peso: 2500 },
        { valor: 300, peso: 1800 },
        { valor: 500, peso: 1200 },
        { valor: 600, peso: 600 },
        { valor: 750, peso: 300 },
        { valor: 800, peso: 100 },
        { valor: 900, peso: 70 },
        { valor: 1200, peso: 40 },
        { valor: 2400, peso: 15 },
        { valor: 5000, peso: 12},
        { valor: 8000, peso: 10 },


    ],


    // 50X - DIFÍCIL

    50: [

        { valor: 0, peso: 6500 }, // PERDA

        { valor: 125, peso: 3000 },
        { valor: 250, peso: 2500 },
        { valor: 300, peso: 2000 },
        { valor: 500, peso: 1500 },
        { valor: 600, peso: 900 },
        { valor: 750, peso: 600 },
        { valor: 800, peso: 250 },
        { valor: 900, peso: 180 },
        { valor: 1200, peso: 100 },
        { valor: 2400, peso: 30 },
        { valor: 5000, peso: 10 },
        { valor: 8000, peso: 4 },
        


    ],


    // 100X - EXTREMAMENTE DIFÍCIL

    100: [

        { valor: 0, peso: 6500 }, // PERDA

        { valor: 125, peso: 2500 },
        { valor: 250, peso: 2200 },
        { valor: 300, peso: 2000 },
        { valor: 500, peso: 1800 },
        { valor: 600, peso: 1200 },
        { valor: 750, peso: 900 },
        { valor: 800, peso: 500 },
        { valor: 900, peso: 350 },
        { valor: 1200, peso: 200 },
        { valor: 2400, peso: 60 },
        { valor: 5000, peso: 20 },
        { valor: 8000, peso: 8 },
        { valor: 100000, peso: 0.01 },


    ]

};


// =====================================
// ELEMENTOS
// =====================================

const balanceElement =
    document.getElementById("balance");

const costElement =
    document.getElementById("cost");

const resultElement =
    document.getElementById("result");

const sendButton =
    document.getElementById("sendButton");

const giftButtons =
    document.querySelectorAll(".gift-button");

const trocarButton =
    document.getElementById("trocarButton");

const valorTrocaInput =
    document.getElementById("valorTroca");

const trocaMsgElement =
    document.getElementById("trocaMsg");

// premios (opcional): prêmios possíveis da sessão, multiplicados por x1/x10/x50/x100.
// Sem premios, usa a tabela global proporcional ao custo do presente.
const PRESENTES = [
    { id: "passe-pop", nome: "PASSE POP", emoji: "🎁", custo: 100 },
    { id: "coroa", nome: "COROA", emoji: "👑", custo: 100 },
    { id: "oi-po", nome: "OI PO", emoji: "🦛", custo: 120 },
    { id: "urso", nome: "URSO", emoji: "🐻", custo: 250 },
    { id: "diamante", nome: "DIAMANTE", emoji: "💎", custo: 600 },
    { id: "cisne", nome: "CISNE", emoji: "🦢", custo: 1200 },
    { id: "uva", nome: "UVA", emoji: "🍇", custo: 2400 },
    { id: "cereja", nome: "CEREJA", emoji: "🍒", custo: 2400 },
    { id: "rosa", nome: "ROSA", emoji: "🌹", custo: 100, premios: [450, 850] },
    { id: "beijo", nome: "BEIJO", emoji: "💋", custo: 100, premios: [450, 850] },
    { id: "aplausos", nome: "APLAUSOS", emoji: "👏", custo: 200 },
    { id: "pirulito", nome: "PIRULITO", emoji: "🍭", custo: 250, premios: [1000, 2000] },
    { id: "estrela", nome: "ESTRELA DA SORTE", emoji: "⭐", custo: 500 },
    { id: "lanca-bolhas", nome: "LANÇA BOLHAS", emoji: "🫧", custo: 2000 },
    { id: "sapatos-cristal", nome: "SAPATOS DE CRISTAL", emoji: "👠", custo: 2000 },
    { id: "cristal", nome: "CRISTAL", emoji: "🔮", custo: 2000 }
];

let presenteId = "passe-pop";

function obterPresente() {
    return PRESENTES.find(p => p.id === presenteId) || PRESENTES[0];
}


// =====================================
// ESTADO TEMPORÁRIO DA SESSÃO
// Nenhum dado é salvo no navegador.
let saldo = CONFIG.saldoInicial;
let multiplicador = 1;
let sorteando = false;
let presenteSelecionado = true;
// Moedas rosas: total acumulado das trocas manuais feitas pelo jogador.
let pontosSaque = 0;
// Parte das trocas que vai para o apresentador.
let trocasApresentador = 0;

// Estatísticas reiniciadas sempre que a página é atualizada.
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


// FORMATAÇÃO
// =====================================

function formatarPontos(valor) {

    return valor.toLocaleString("pt-BR");


}

function atualizarEstatisticas() {
    const b = BALANCEAMENTO;
    const taxa = b.totalJogadas ? (b.vitorias / b.totalJogadas) * 100 : 0;
    const rtp = b.totalInvestido ? (b.totalPremiado / b.totalInvestido) * 100 : 0;
    const liquido = b.totalPremiado - b.totalInvestido;

    document.getElementById("statJogadas").textContent = formatarPontos(b.totalJogadas);
    document.getElementById("statTaxa").textContent = taxa.toFixed(1).replace(".", ",") + "%";
    document.getElementById("statVitorias").textContent = formatarPontos(b.vitorias);
    document.getElementById("statDerrotas").textContent = formatarPontos(b.derrotas);
    document.getElementById("statInvestido").textContent = formatarPontos(b.totalInvestido);
    // Apresentador: 3% dos pontos enviados + 70% de cada troca.
    document.getElementById("statApresentador").textContent = formatarPontos(Math.floor(b.totalInvestido * 0.03) + trocasApresentador);
    document.getElementById("statPremiado").textContent = formatarPontos(b.totalPremiado);
    document.getElementById("statRtp").textContent = rtp.toFixed(1).replace(".", ",") + "%";
    const liquidoEl = document.getElementById("statLiquido");
    liquidoEl.textContent = (liquido > 0 ? "+" : "") + formatarPontos(liquido);
    liquidoEl.className = "stat-value " + (liquido > 0 ? "green" : liquido < 0 ? "red" : "");
    document.getElementById("statMaiorPremio").textContent = formatarPontos(b.maiorPremio);
    // Pontos de saque: todo lucro já convertido em moedas rosas.
    document.getElementById("statSaque").textContent = formatarPontos(pontosSaque);
    document.getElementById("rosas").textContent = formatarPontos(pontosSaque);
    document.getElementById("statSequencia").textContent = b.sequenciaAtual ? `${b.sequenciaAtual} ${b.tipoSequencia}` : "—";

    const corpo = document.getElementById("statsPorMultiplicador");
    corpo.innerHTML = [1, 10, 50, 100].map(m => {
        const d = b.porMultiplicador[m];
        return `<tr><td>${m}x</td><td>${formatarPontos(d.jogadas)}</td><td>${formatarPontos(d.ganhos)}</td><td>${formatarPontos(d.perdas)}</td><td>${formatarPontos(d.investido)}</td><td>${formatarPontos(d.premiado)}</td></tr>`;
    }).join("");
}

// =====================================
// INTERFACE
// =====================================

function atualizarInterface() {

    balanceElement.textContent =
        formatarPontos(saldo);

    const custo =
        obterPresente().custo * multiplicador;

    costElement.textContent =
        formatarPontos(custo) + " pontos";

    sendButton.disabled =
        sorteando ||
        !presenteSelecionado ||
        saldo < custo;

    atualizarEstatisticas();


}

// =====================================
// SELEÇÃO DO PRESENTE
// =====================================

giftButtons.forEach(botao => {

    botao.addEventListener("click", () => {

        if (sorteando) return;

        presenteId = botao.dataset.gift;

        presenteSelecionado = true;

        garantirFila(multiplicador, obterPresente());

        giftButtons.forEach(item => {
            const ativo = item === botao;
            item.classList.toggle("selected", ativo);
            item.setAttribute("aria-pressed", String(ativo));
        });

        atualizarInterface();

    });

});


// =====================================
// TROCA MANUAL POR MOEDAS ROSAS
// =====================================

function trocarPorRosas() {

    if (sorteando) return;

    const valor = Math.floor(Number(valorTrocaInput.value));

    if (!Number.isFinite(valor) || valor <= 0) {

        trocaMsgElement.textContent = "Digite um valor válido para trocar.";

        return;

    }

    if (valor > saldo) {

        trocaMsgElement.textContent = "Você não tem esse saldo para trocar.";

        return;

    }

    saldo -= valor;

    const recebido = Math.floor(valor * CONFIG.taxaTroca);

    pontosSaque += recebido;

    trocasApresentador += recebido;

    trocaMsgElement.textContent =
        `Trocou ${formatarPontos(valor)} pontos: você recebeu ${formatarPontos(recebido)} moedas rosas e o apresentador recebeu ${formatarPontos(recebido)}.`;

    valorTrocaInput.value = "";

    atualizarInterface();

}

trocarButton.addEventListener("click", trocarPorRosas);

valorTrocaInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") trocarPorRosas();

});


// =====================================
// MULTIPLICADORES
// =====================================

document.querySelectorAll(".multiplier")
    .forEach(botao => {

        botao.addEventListener("click", () => {

            if (sorteando) return;

            document.querySelectorAll(".multiplier")
                .forEach(item => {
                    item.classList.remove("active");
                });

            botao.classList.add("active");

            multiplicador = Number(
                botao.dataset.value
            );

            // Gera a lista desta opção apenas na primeira seleção.
            garantirFila(multiplicador, obterPresente());

            atualizarInterface();

        });

    });


// =====================================
// SORTEIO ALEATÓRIO E BALANCEAMENTO DA SESSÃO
// O ajuste é limitado e baseado no retorno acumulado da sessão.
// Não existe garantia de vitória nem sequência predeterminada.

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

    const retornoAtual =
        BALANCEAMENTO.totalPremiado / BALANCEAMENTO.totalInvestido;

    // Se o retorno estiver abaixo da meta, aumenta moderadamente
    // o peso dos prêmios; se estiver acima, reduz moderadamente.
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

    // A chance total de perda continua em 52%.
    // Os 48% restantes são distribuídos entre os prêmios, mas quanto
    // maior o valor, menor fica seu peso relativo na lista.
    const pesoPerda = CONFIG.pesoPerda;
    const pesoTotalGanhos = CONFIG.pesoTotalGanhos;

    if (
        !Number.isFinite(pesoPerda) || pesoPerda < 0 ||
        !Number.isFinite(pesoTotalGanhos) || pesoTotalGanhos <= 0
    ) {
        throw new Error("Pesos de sorteio inválidos.");
    }

    // Multiplicadores maiores aplicam uma penalização mais forte
    // aos prêmios altos. Isso reduz especialmente os presentes enormes
    // nas opções 50x e 100x.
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

    // Normaliza os ganhos para manter a taxa geral de vitória em 48%
    // e a taxa de perda em 52%. A raridade dos prêmios altos é definida
    // pela proporção entre os pesos dentro da lista de ganhos.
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

// =====================================
// FILAS PRÉ-SORTEADAS POR MULTIPLICADOR
// Cada opção mantém sua própria lista de 1.000 resultados.
// A lista é criada ao selecionar a opção e continua do índice salvo
// enquanto a página permanecer aberta.

const TAMANHO_FILA = 1000;
const FILAS_SORTEIO = {};

// Cada presente tem a própria fila em cada multiplicador.
function chaveFila(modo, presente) {
    return `${presente.id}:${modo}`;
}

function gerarResultados(modo, presente, quantidade = TAMANHO_FILA) {
    // TODOS os multiplicadores usam uma quantidade definida de perdas.
    // A proporção é configurada no início do arquivo em
    // CONFIG.perdasPorMultiplicador.
    const taxaPerda = CONFIG.perdasPorMultiplicador[modo];
    const premiosProprios = Array.isArray(presente?.premios) && presente.premios.length
        ? presente.premios
        : null;
    const fatorPresente = presente.custo / PRESENTES[0].custo;

    if (!Number.isFinite(taxaPerda) || taxaPerda < 0 || taxaPerda > 1) {
        throw new Error(`Taxa de perda inválida para ${modo}x. Use um valor entre 0 e 1.`);
    }

    const quantidadePerdas = Math.round(quantidade * taxaPerda);
    const quantidadeGanhos = quantidade - quantidadePerdas;
    const resultados = new Array(quantidade);

    // Preenche primeiro as perdas e depois os resultados vencedores.
    for (let i = 0; i < quantidadePerdas; i++) {
        resultados[i] = 0;
    }

    for (let i = 0; i < quantidadeGanhos; i++) {
        resultados[quantidadePerdas + i] = premiosProprios
            ? premiosProprios[Math.floor(numeroAleatorio(premiosProprios.length))] * modo
            : Math.round(sortearPremio(modo, true) * modo * fatorPresente);
    }

    // Insere uma quantidade sorteada de prêmios raros na lista inteira
    // (entre quantidadeMinima e quantidadeMaxima). Cada prêmio raro já é
    // o valor final, portanto não é multiplicado novamente pelo multiplicador,
    // e substitui posições vencedoras distintas sem alterar as perdas.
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
            throw new Error(`A lista ${modo}x precisa ter vitórias suficientes para incluir os prêmios raros.`);
        }

        // Embaralha os índices das posições vencedoras para escolher sem repetir
        const indicesVitorias = [];
        for (let i = 0; i < quantidadeGanhos; i++) {
            indicesVitorias.push(quantidadePerdas + i);
        }
        for (let i = indicesVitorias.length - 1; i > 0; i--) {
            const j = Math.floor(numeroAleatorio(i + 1));
            [indicesVitorias[i], indicesVitorias[j]] = [indicesVitorias[j], indicesVitorias[i]];
        }

        for (let k = 0; k < quantidadeRaros; k++) {
            const premioRaro = valoresRaros[
                Math.floor(numeroAleatorio(valoresRaros.length))
            ];
            const indiceAlvo = indicesVitorias[k];
            // Raros proporcionais ao valor do presente escolhido.
            resultados[indiceAlvo] = Math.round(premioRaro * fatorPresente);
        }
    }

    // Embaralha para distribuir vitórias, perdas e prêmios raros.
    for (let i = resultados.length - 1; i > 0; i--) {
        const j = Math.floor(numeroAleatorio(i + 1));
        [resultados[i], resultados[j]] = [resultados[j], resultados[i]];
    }

    return resultados;
}

function gerarFila(modo, presente) {
    const chave = chaveFila(modo, presente);
    FILAS_SORTEIO[chave] = {
        resultados: gerarResultados(modo, presente),
        indice: 0,
        proxima: null,
        preparando: false
    };
    return FILAS_SORTEIO[chave];
}

function garantirFila(modo, presente) {
    const chave = chaveFila(modo, presente);
    if (!FILAS_SORTEIO[chave]) {
        gerarFila(modo, presente);
    }
    return FILAS_SORTEIO[chave];
}

// Prepara a próxima lista antes de a atual acabar, fora do clique.
function prepararProximaFila(modo, fila, presente) {
    if (fila.preparando || fila.proxima) return;
    fila.preparando = true;
    const chave = chaveFila(modo, presente);

    const executar = () => {
        if (FILAS_SORTEIO[chave] !== fila) return;
        try {
            fila.proxima = gerarResultados(modo, presente);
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

function obterPremio(modo, presente) {
    const chave = chaveFila(modo, presente);
    let fila = garantirFila(modo, presente);

    // A fila seguinte já fica pronta antes do último resultado.
    if (fila.indice >= 800 && !fila.proxima && !fila.preparando) {
        prepararProximaFila(modo, fila, presente);
    }

    // Proteção caso a pessoa consuma a lista antes do pré-processamento.
    if (fila.indice >= fila.resultados.length) {
        if (fila.proxima) {
            FILAS_SORTEIO[chave] = {
                resultados: fila.proxima,
                indice: 0,
                proxima: null,
                preparando: false
            };
            fila = FILAS_SORTEIO[chave];
        } else {
            // O caso é raro; a lista é criada imediatamente para não
            // devolver um resultado indefinido.
            fila = gerarFila(modo, presente);
        }
    }

    const resultado = fila.resultados[fila.indice++];

    if (fila.indice >= fila.resultados.length && fila.proxima) {
        FILAS_SORTEIO[chave] = {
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
        BALANCEAMENTO.sequenciaAtual = BALANCEAMENTO.tipoSequencia === "vitórias" ? BALANCEAMENTO.sequenciaAtual + 1 : 1;
        BALANCEAMENTO.tipoSequencia = "vitórias";
    } else {
        BALANCEAMENTO.sequenciaAtual = BALANCEAMENTO.tipoSequencia === "derrotas" ? BALANCEAMENTO.sequenciaAtual + 1 : 1;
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


// =====================================
// RESULTADO
// =====================================

function mostrarResultado(valor) {

    resultElement.innerHTML = "";

    const mensagem =
        document.createElement("div");

    mensagem.className = "result-message";

    if (valor >= 100000) {
        mensagem.classList.add("legendary");
    }

    mensagem.textContent =
        "💰 Você ganhou " +
        formatarPontos(valor) +
        " pontos com " +
        obterPresente().nome +
        "!";

    resultElement.appendChild(mensagem);


}

function mostrarDerrota(custo) {
    resultElement.innerHTML = "";

    const mensagem = document.createElement("div");
    mensagem.className = "result-message error";
    mensagem.textContent =
        "😔 Você perdeu " + formatarPontos(custo) + " pontos.";

    resultElement.appendChild(mensagem);


}

function mostrarErro(texto) {

    resultElement.innerHTML = "";

    const mensagem =
        document.createElement("div");

    mensagem.className =
        "result-message error";

    mensagem.textContent = texto;

    resultElement.appendChild(mensagem);


}


// =====================================
// JOGADA
// =====================================

function enviarPresente() {

    if (sorteando) return;

    if (!presenteSelecionado) {

        mostrarErro("Selecione um presente.");

        return;

    }

    const custo =
        obterPresente().custo * multiplicador;

    if (saldo < custo) {

        mostrarErro("Saldo insuficiente.");

        return;

    }

    sorteando = true;

    atualizarInterface();

    try {

        // DESCONTAR PONTOS

        saldo -= custo;

        atualizarInterface();


        // ANIMAÇÃO

        resultElement.innerHTML = "";

        document.querySelector(".gift-button.selected")?.classList.add("opening");

        // O resultado já está pré-sorteado na fila deste multiplicador.
        // Não há espera, temporizador ou cálculo de sorteio neste clique.
        sendButton.textContent = "PROCESSANDO...";

        const premioFinal = obterPremio(multiplicador, obterPresente());

        if (!Number.isSafeInteger(premioFinal)) {
            throw new Error("Valor do prêmio inválido.");
        }

        // O custo já foi retirado. O prêmio, se houver, é acrescentado.
        saldo += premioFinal;

        // Atualiza os indicadores temporários desta sessão.
        registrarJogada(custo, premioFinal, multiplicador);

        if (premioFinal > 0) {
            mostrarResultado(premioFinal);
        } else {
            mostrarDerrota(custo);
        }

    } catch (erro) {

        console.error("Erro na jogada:", erro);

        mostrarErro("Não foi possível concluir o sorteio.");

    } finally {

        document.querySelector(".gift-button.selected")?.classList.remove("opening");

        sendButton.textContent = "ENVIAR PRESENTE";

        sorteando = false;

        atualizarInterface();

    }

}

// =====================================
// EVENTO
// =====================================

// =====================================
// TOQUE RÁPIDO E ENVIO AUTOMÁTICO
// =====================================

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
    // A sequência só continua enquanto o botão estiver pressionado.
    if (!pressionandoBotao || !modoAutomatico) {
        pararEnvioAutomatico();
        return;
    }

    // Para automaticamente se não houver saldo ou se o botão estiver bloqueado.
    if (sendButton.disabled) {
        pararEnvioAutomatico();
        return;
    }

    enviarPresente();

    // enviarPresente() atualiza o botão sincronamente; se o saldo acabou,
    // a interface o desabilita e a próxima verificação encerra a sequência.
    if (sendButton.disabled) pararEnvioAutomatico();
}

function iniciarEnvioAutomatico() {
    if (!pressionandoBotao || modoAutomatico || sendButton.disabled) return;

    modoAutomatico = true;
    ignorarProximoClique = true;

    // Envia o primeiro presente imediatamente e continua a cada 200 ms,
    // sem limite de quantidade, até o usuário soltar o botão.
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

    // O click sintético após soltar um toque longo não deve gerar jogada extra.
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

    // Mantém o recebimento do pointerup mesmo se o ponteiro se deslocar.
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

// Clique/toque rápido continua enviando apenas um presente.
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

// =====================================
// INICIALIZAÇÃO
// =====================================

// A fila do 1x fica pronta antes da primeira jogada.
garantirFila(multiplicador, obterPresente());
atualizarInterface();



