const telaQuiz = document.getElementById("tela-quiz");
const telaResultado = document.getElementById("tela-resultado");

const btnRecomecar = document.getElementById("btn-recomecar");
const progressoEl = document.getElementById("progresso");
const textoPerguntaEl = document.getElementById("texto-pergunta");
const containerOpcoesEl = document.getElementById("container-opcoes");
const pontuacaoFinalEl = document.getElementById("pontuacao-final");
const botaoAvancar = document.getElementById("proxima-pergunta");
const containerAcertos = document.getElementById("container-acertos");
const textoLicao = document.getElementById("texto");
const mensagem = document.getElementById("mensagem");
const containerMesangem = document.getElementById("container-mensagem");
const ilustracaoQuiz = document.getElementById("ilustracao-quiz");
const barraProgressoContainer = document.getElementById("barra-progresso-container");
const barraProgressoPreenchimento = document.getElementById("barra-progresso-preenchimento");

const perguntas = [
    {
        pergunta: "Pergunta 1. Qual destes itens é uma necessidade para o Lucas?",
        alternativas: ["a) Uma capa nova para o celular", "b) O caderno para as aulas", "c) Um lanche na cantina"],
        correta: 1,
        texto: "Necessidades são aquilo de que você precisa para viver e estudar: alimentação, transporte para a escola, material escolar, remédios. Desejos são coisas que deixam a vida mais gostosa, mas que podem esperar: um tênis de marca, um fone novo, um lanche fora de casa.",
        texto_alternativo: "Texto alternativo 1",
        texto_correto: "Acertou! O caderno é essencial para os estudos.",
        texto_errado: "Ainda não. Esse item pode esperar; o caderno é essencial para os estudos."
    },
    {
        pergunta: "Pergunta 2. Qual atitude ajuda a separar necessidade de desejo antes de comprar?",
        alternativas: ["a) Comprar logo para não perder a promoção", "b) Esperar 48 horas e perguntar se precisa mesmo", "c) Comprar o que os amigos têm"],
        correta: 1,
        texto: "A mesma coisa pode ser necessidade para uma pessoa e desejo para outra. Um celular simples pode ser necessário para estudar; trocar de celular só porque saiu um modelo novo é um desejo.",
        texto_alternativo: "Texto alternativo 2",
        texto_correto: "Isso! Esperar ajuda a evitar compras por impulso.",
        texto_errado: "Ainda não. Dar um tempo antes de comprar ajuda a decidir melhor."
    },
    {
        pergunta: "Pergunta 3. Bianca tem R$ 50,00 de mesada. Ela precisa pagar R$ 20,00 de condução nesta semana e quer um lanche de R$ 35,00. O que faz mais sentido?",
        alternativas: ["a) Comprar o lanche e ver depois como paga a condução", " b) Pagar a condução e usar o que sobra com o lanche ou guardar", "c) Pedir dinheiro emprestado para fazer os dois"],
        correta: 1,
        texto: 'Antes de comprar, faça duas perguntas: "Eu preciso disso agora?" e "O que acontece se eu esperar?". Esperar 48 horas antes de uma compra por impulso ajuda a decidir melhor e a guardar dinheiro para o que importa.',
        texto_alternativo: "Texto alternativo 3",
        texto_correto: "Muito bem! Primeiro a necessidade, depois o desejo.",
        texto_errado: "Ainda não. A condução é uma necessidade e vem antes do lanche."
    }
]

let questaoAtual = 0;
let respostasUsuario = [];
iniciarQuiz();

function mostrarTela(telaAtiva) {
    [telaQuiz, telaResultado].forEach((tela) => {
        tela.classList.add("escondido");
    });
    telaAtiva.classList.remove("escondido");
}

function iniciarQuiz() {
    questaoAtual = 0;
    respostasUsuario = [];
    botaoAvancar.textContent = "Próxima pergunta";
    mostrarTela(telaQuiz);
    renderizarPergunta();
}

function atualizarBarraProgresso(concluido = false) {
    const porcentagem = concluido
        ? 100
        : Math.round(((questaoAtual + 1) / perguntas.length) * 100);

    barraProgressoPreenchimento.style.width = `${porcentagem}%`;
    barraProgressoContainer.setAttribute("aria-valuenow", porcentagem);
}

function renderizarPergunta() {
    const itemAtual = perguntas[questaoAtual];

    botaoAvancar.classList.add("escondido");
    progressoEl.textContent = `Pergunta ${questaoAtual + 1} de ${perguntas.length}`;
    textoPerguntaEl.textContent = itemAtual.pergunta;
    textoLicao.textContent = itemAtual.texto;
    containerOpcoesEl.innerHTML = "";
    mensagem.textContent = "";
    containerMesangem.classList.add("escondido");
    ilustracaoQuiz.setAttribute("aria-label", itemAtual.texto_alternativo);

    atualizarBarraProgresso();

    const botoesOpcoes = [];

    itemAtual.alternativas.forEach((opcaoTexto, indiceOpcao) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = opcaoTexto;
        botao.setAttribute(
            "aria-label",
            `Alternativa ${indiceOpcao + 1} de ${itemAtual.alternativas.length}: ${opcaoTexto}`
        );

        botao.addEventListener("keydown", (evento) => {
            if (["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(evento.key)) {
                evento.preventDefault();
                const proximoIndice =
                    evento.key === "ArrowDown" || evento.key === "ArrowRight"
                        ? (indiceOpcao + 1) % botoesOpcoes.length
                        : (indiceOpcao - 1 + botoesOpcoes.length) % botoesOpcoes.length;
                botoesOpcoes[proximoIndice].focus();
            }
        });

        botao.addEventListener("click", () => {
            respostasUsuario[questaoAtual] = indiceOpcao;
            containerMesangem.classList.remove("escondido");

            botoesOpcoes.forEach((btn) => {
                btn.disabled = true;
            })

            if (indiceOpcao === itemAtual.correta) {
                botao.classList.add("correta");
                mensagem.textContent = itemAtual.texto_correto;
                containerMesangem.style.backgroundColor = "#BAFFD2";
            } else {
                botao.classList.add("errada");
                botoesOpcoes[itemAtual.correta].classList.add("correta");
                mensagem.textContent = itemAtual.texto_errado;
                botao.style.backgroundColor = "#F59D9A";
                botao.style.border = "2px solid #75130F";
                containerMesangem.style.backgroundColor = "#F59D9A";
            }

            if (questaoAtual + 1 == perguntas.length) {
                botaoAvancar.textContent = "Ver resultados";
            }

            botaoAvancar.classList.remove("escondido");
            botaoAvancar.focus();
        });

        botoesOpcoes.push(botao);
        containerOpcoesEl.appendChild(botao);
  });
}

function mostrarResultado() {
    const totalAcertos = perguntas.reduce((total, item, i) => {
        return respostasUsuario[i] === item.correta ? total + 1 : total;
    }, 0);

    atualizarBarraProgresso();

    pontuacaoFinalEl.textContent = `${totalAcertos} de ${perguntas.length}`;
    containerAcertos.innerHTML = "";

    perguntas.forEach((item, i) => {
        const escolhida = respostasUsuario[i];
        const acertou = escolhida === item.correta;

        const bloco = document.createElement("div");
        bloco.classList.add("item-analise", acertou ? "acertou" : "errou");

        const status = document.createElement("p");
        status.textContent = `Pergunta ${i + 1}: ${acertou ? "Acertou" : "Errou"}`;

        const separador = document.createElement("hr");

        bloco.appendChild(status);
        bloco.appendChild(separador);

        containerAcertos.appendChild(bloco);
    });

    mostrarTela(telaResultado);
}

botaoAvancar.addEventListener("click", () => {
    questaoAtual++;

    if(questaoAtual < perguntas.length) {
        renderizarPergunta();
    } else {
        mostrarResultado();
    }
});

btnRecomecar.addEventListener("click", iniciarQuiz);