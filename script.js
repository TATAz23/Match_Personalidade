const perguntas = [
  {
    texto: "Como você se relaciona com o mundo?",
    opcoes: [
      { texto: "Sonhador(a)", valor: "emocional" },
      { texto: "Realista", valor: "logico" },
      { texto: "Intenso(a)", valor: "energia" },
      { texto: "Reservado(a)", valor: "frio" }
    ]
  },
  {
    texto: "Como você se vê em 5 anos?",
    opcoes: [
      { texto: "Feliz", valor: "emocional" },
      { texto: "Bem-sucedido", valor: "logico" },
      { texto: "Vivendo intensamente", valor: "energia" },
      { texto: "Tranquilo", valor: "frio" }
    ]
  },
  {
    texto: "No amor você é:",
    opcoes: [
      { texto: "Muito emocional", valor: "emocional" },
      { texto: "Racional", valor: "logico" },
      { texto: "Intenso", valor: "energia" },
      { texto: "Reservado", valor: "frio" }
    ]
  },
  {
    texto: "Sob pressão você:",
    opcoes: [
      { texto: "Se emociona", valor: "emocional" },
      { texto: "Analisa", valor: "logico" },
      { texto: "Explode", valor: "energia" },
      { texto: "Se fecha", valor: "frio" }
    ]
  },
  {
    texto: "Sua maior qualidade:",
    opcoes: [
      { texto: "Empatia", valor: "emocional" },
      { texto: "Inteligência", valor: "logico" },
      { texto: "Determinação", valor: "energia" },
      { texto: "Controle", valor: "frio" }
    ]
  },
  {
    texto: "Seu maior defeito:",
    opcoes: [
      { texto: "Sensível demais", valor: "emocional" },
      { texto: "Frio demais", valor: "frio" },
      { texto: "Impulsivo", valor: "energia" },
      { texto: "Racional demais", valor: "logico" }
    ]
  },
  {
    texto: "Você prefere:",
    opcoes: [
      { texto: "Amor", valor: "emocional" },
      { texto: "Razão", valor: "logico" },
      { texto: "Aventura", valor: "energia" },
      { texto: "Paz", valor: "frio" }
    ]
  },
  {
    texto: "Em um grupo você é:",
    opcoes: [
      { texto: "Coração do grupo", valor: "emocional" },
      { texto: "O estrategista", valor: "logico" },
      { texto: "O agitado", valor: "energia" },
      { texto: "O quieto", valor: "frio" }
    ]
  }
];

const personagens = {
  emocional: {
    nome: "Hinata 💜",
    img: "https://upload.wikimedia.org/wikipedia/en/7/79/Hinata_Hyuga.png",
    desc: "Você ama profundamente e valoriza conexões reais."
  },
  logico: {
    nome: "Itachi 🔥",
    img: "https://upload.wikimedia.org/wikipedia/en/4/4f/Itachi_Uchiha.png",
    desc: "Inteligente, estratégico e sempre um passo à frente."
  },
  energia: {
    nome: "Bakugo 💥",
    img: "https://upload.wikimedia.org/wikipedia/en/2/2d/Katsuki_Bakugo.png",
    desc: "Explosivo, intenso e cheio de atitude."
  },
  frio: {
    nome: "Levi 🖤",
    img: "https://upload.wikimedia.org/wikipedia/en/8/8f/Levi_Ackerman.png",
    desc: "Frio, calmo e extremamente protetor."
  }
};

let atual = 0;

let pontuacao = {
  emocional: 0,
  logico: 0,
  energia: 0,
  frio: 0
};

function trocarTela(id) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
}

function comecar() {
  trocarTela("quiz");
  carregarPergunta();
}

function carregarPergunta() {
  if (atual >= perguntas.length) return mostrarResultado();

  const p = perguntas[atual];
  document.getElementById("pergunta").innerText = p.texto;

  const opcoesDiv = document.getElementById("opcoes");
  opcoesDiv.innerHTML = "";

  p.opcoes.forEach(op => {
    const btn = document.createElement("div");
    btn.className = "opcao";
    btn.innerText = op.texto;

    btn.onclick = () => {
      pontuacao[op.valor]++;
      atual++;
      carregarPergunta();
    };

    opcoesDiv.appendChild(btn);
  });
}

function mostrarResultado() {
  trocarTela("resultado");

  let tipo = Object.keys(pontuacao).reduce((a, b) =>
    pontuacao[a] > pontuacao[b] ? a : b
  );

  let p = personagens[tipo];

  document.getElementById("resultado").innerHTML = `
    <h1>✨ Seu Match ✨</h1>
    <h2>${p.nome}</h2>
    <img src="${p.img}">
    <p>${p.desc}</p>
    <button onclick="location.reload()">Refazer</button>
  `;
}