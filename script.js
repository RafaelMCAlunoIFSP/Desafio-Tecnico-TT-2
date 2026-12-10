const telaTexto = document.getElementById("tela-texto");
const telaQuiz = document.getElementById("tela-quiz");
const telaResultado = document.getElementById("tela-resultado");

const btnIniciar = document.getElementById("btn-iniciar");
const btnRecomecar = document.getElementById("btn-recomecar");
const progressoEl = document.getElementById("progresso");
const textoPerguntaEl = document.getElementById("texto-pergunta");
const containerOpcoesEl = document.getElementById("container-opcoes");
const pontuacaoFinalEl = document.getElementById("pontuacao-final");
const botaoAvancar = document.getElementById("proxima-pergunta");
const containerAcertos = document.getElementById("container-acertos");

const perguntas = [
    {
        pergunta: "Pergunta 1. Qual destes itens é uma necessidade para o Lucas?",
        alternativas: ["a) Uma capa nova para o celular", "b) O caderno para as aulas", "c) Um lanche na cantina"],
        correta: 1
    },
    {
        pergunta: "Pergunta 2. Qual atitude ajuda a separar necessidade de desejo antes de comprar?",
        alternativas: ["a) Comprar logo para não perder a promoção", "b) Esperar 48 horas e perguntar se precisa mesmo", "c) Comprar o que os amigos têm"],
        correta: 1
    },
    {
        pergunta: "Pergunta 3. Bianca tem R$ 50,00 de mesada. Ela precisa pagar R$ 20,00 de condução nesta semana e quer um lanche de R$ 35,00. O que faz mais sentido?",
        alternativas: ["a) Comprar o lanche e ver depois como paga a condução", " b) Pagar a condução e usar o que sobra com o lanche ou guardar", "c) Pedir dinheiro emprestado para fazer os dois"],
        correta: 1
    }
]

let questaoAtual = 0;
let respostasUsuario = [];

function mostrarTela(telaAtiva) {
    [telaTexto, telaQuiz, telaResultado].forEach((tela) => {
        tela.classList.add("escondido");
    });
    telaAtiva.classList.remove("escondido");
}

function iniciarQuiz() {
    questaoAtual = 0;
    respostasUsuario = [];
    mostrarTela(telaQuiz);
    renderizarPergunta();
}

function renderizarPergunta() {
    const itemAtual = perguntas[questaoAtual];

    botaoAvancar.classList.add("escondido");
    progressoEl.textContent = `Pergunta ${questaoAtual + 1} de ${perguntas.length}`;
    textoPerguntaEl.textContent = itemAtual.pergunta;
    containerOpcoesEl.innerHTML = "";

    const botoesOpcoes = [];

    itemAtual.alternativas.forEach((opcaoTexto, indiceOpcao) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = opcaoTexto;

        botao.addEventListener("click", () => {
            respostasUsuario[questaoAtual] = indiceOpcao;

            botoesOpcoes.forEach((btn) => {
                btn.disabled = true;
            })

            if (indiceOpcao === itemAtual.correta) {
                botao.classList.add("correta");
            } else {
                botao.classList.add("errada");
                botoesOpcoes[itemAtual.correta].classList.add("correta");
            }

            botaoAvancar.classList.remove("escondido");
        });

        botoesOpcoes.push(botao);
        containerOpcoesEl.appendChild(botao);
  });
}

function mostrarResultado() {
    const totalAcertos = perguntas.reduce((total, item, i) => {
        return respostasUsuario[i] === item.correta ? total + 1 : total;
    }, 0);

    pontuacaoFinalEl.textContent = `Você acertou ${totalAcertos} de ${perguntas.length} perguntas.`;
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
btnIniciar.addEventListener("click", iniciarQuiz);
btnRecomecar.addEventListener("click", iniciarQuiz);