const telaTexto = document.getElementById("tela-texto");
const telaQuiz = document.getElementById("tela-quiz");
const telaResultado = document.getElementById("tela-resultado");

const btnIniciar = document.getElementById("btn-iniciar");
const btnRecomecar = document.getElementById("btn-recomecar");
const progressoEl = document.getElementById("progresso");
const textoPerguntaEl = document.getElementById("texto-pergunta");
const containerOpcoesEl = document.getElementById("container-opcoes");
const pontuacaoFinalEl = document.getElementById("pontuacao-final");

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
let acertos = Array.from({ length: perguntas.length }, () => false);

function mostrarTela(telaAtiva) {
    [telaTexto, telaQuiz, telaResultado].forEach((tela) => {
        tela.classList.add("escondido");
    });
    telaAtiva.classList.remove("escondido");
}

function iniciarQuiz() {
    questaoAtual = 0;
    acertos = Array.from({ length: perguntas.length }, () => false);
    mostrarTela(telaQuiz);
    renderizarPergunta();
}

function renderizarPergunta() {
    const itemAtual = perguntas[questaoAtual];

    progressoEl.textContent = `Pergunta ${questaoAtual + 1} de ${perguntas.length}`;
    textoPerguntaEl.textContent = itemAtual.pergunta;
    containerOpcoesEl.innerHTML = "";

    itemAtual.alternativas.forEach((opcaoTexto, indiceOpcao) => {
        const botao = document.createElement("button");
        botao.textContent = opcaoTexto;

        botao.addEventListener("click", () => {
            if (indiceOpcao === itemAtual.correta) {
                acertos[questaoAtual] = true;
            }

            questaoAtual++;

            if (questaoAtual < perguntas.length) {
                renderizarPergunta();
            } else {
                mostrarResultado();
            }
        });

        containerOpcoesEl.appendChild(botao);
  });
}

function mostrarResultado() {
    pontuacaoFinalEl.textContent = `Você acertou ${acertos.filter(Boolean).length} de ${perguntas.length} perguntas.`;
    mostrarTela(telaResultado);
}

btnIniciar.addEventListener("click", iniciarQuiz);
btnRecomecar.addEventListener("click", iniciarQuiz);