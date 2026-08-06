const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado:
      "Quando você estava navegando pela internet se deparou com uma nova tecnologia que cria jogos Instantaneamente."
    alternativas: [
      {
        texto: "Que demais!",
        afirmacao: "afirmação",
      },
      {
        texto: "Isso é maravilhoso!",
        afirmacao: "afirmação",
      },
    ],
  },
  {
    enunciado:
      "Com essa novidade, esdutantes da escola bloco azul decidiram criar diferentes jogos de Browser",
    alternativas: [
      {
        texto:
          "Um dos estuantes, chamado Pedro criou um jogo muito interessante e diverdido",
        afirmacao: "afirmação",
      },
      {
        texto:
          "O jogo era um runner com personagens de diferentes filmes e desenhos que desviavam de obstáculos pelo caminho sem um objetivo aparente.",
        afirmacao: "afirmação",
      },
    ],
  },
  {
    enunciado:
      "A escola toda gostou do novo jogo,logo ápos, todos se expiraram e criaram vários games",
    alternativas: [
      },
    ],
  },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
  perguntaAtual = perguntas[atual];
  caixaPerguntas.textContent = perguntaAtual.enunciado;
  mostraAlternativas();
}

function mostraAlternativas() {
  for (const alternativa of perguntaAtual.alternativas) {
    const botaoAlternativas = document.createElement("button");
    botaoAlternativas.textContent = alternativa.texto;
    botaoAlternativas.addEventListener("click", function () {
      atual++;
      mostraPergunta();
    });
    caixaAlternativas.appendChild(botaoAlternativas);
  }
}

function respostaSelecionada(opcaoSelecionada) {
  const afirmacoes = opcaoSelecionada.afirmacoes;
  historiaFinal = afirmacoes;
  atual++;
  mostraPergunta();
}

mostraPergunta();
