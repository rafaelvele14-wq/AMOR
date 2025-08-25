// === Configurações ===
const TOTAL_DIAS = 15;

// Frases do dia
const frases = [
  "Dia 1: Você é meu mundo 🌎💖",
  "Dia 2: Seu sorriso ilumina meu dia 😍",
  "Dia 3: Obrigado por existir 💕",
  "Dia 4: Amo cada detalhe seu 💫",
  "Dia 5: Você é meu sonho real ✨",
  "Dia 6: Quero sempre estar com você 💍",
  "Dia 7: Você me completa ❤️",
  "Dia 8: Cada momento é único ao seu lado 🥰",
  "Dia 9: Prometo sempre te amar 💌",
  "Dia 10: Você é minha melhor escolha 💖",
  "Dia 11: Nosso amor é eterno 🌹",
  "Dia 12: Minha vida faz sentido com você 💞",
  "Dia 13: Obrigado por me amar 💕",
  "Dia 14: Você é minha paz 🌻",
  "Dia 15: Sobrevivemos a tantos dias de saudade… agora quero passar todos os dias da minha vida com você ao meu lado. Liliane, aceita ser minha noiva? 💍💖"
];

// Frases motivacionais
const motivacionais = [
  "Acredite sempre em você mesma 💖",
  "Cada dia é uma nova oportunidade para ser feliz 🌟",
  "Sorria! Você ilumina o mundo 😍",
  "Você é única, com talentos e habilidades que ninguém mais possui. Valorize-se e confie em seu potencial! ✨",
  "Ela é forte, destemida e extraordinariamente corajosa ✨",
  "Brilhe para você e inspire os outros 💞",
];

// Carrossel de fotos
const fotos = [
  "fotos/1.jpg","fotos/2.jpg","fotos/3.jpg","fotos/4.jpg",
  "fotos/5.jpg","fotos/6.jpg","fotos/7.jpg","fotos/8.jpg",
  "fotos/9.jpg","fotos/10.jpg"
];

// === Funções ===

// Atualiza mensagem do dia e barra de progresso
function mostrarMensagemDoDia() {
  const hoje = new Date();
  const dataInicial = new Date("2025-08-25"); // dia 1
  let diffDias = Math.floor((hoje - dataInicial) / (1000*60*60*24)) + 1;
  if(diffDias < 1) diffDias = 1;
  if(diffDias > TOTAL_DIAS) diffDias = TOTAL_DIAS;

  // Cartão
  document.getElementById("cartaoTitulo").textContent = `Dia ${diffDias} • Nosso amor`;
  document.getElementById("cartaoTexto").textContent = frases[diffDias-1];
  document.getElementById("mensagemAutomatica").textContent = frases[diffDias-1];
  document.getElementById("badgeDia").textContent = `${diffDias} / ${TOTAL_DIAS}`;

  // Barra de progresso
  const barra = document.getElementById("barra");
  barra.style.width = `${(diffDias / TOTAL_DIAS) * 100}%`;

  // Confete e noivado no último dia
  if(diffDias === TOTAL_DIAS){
    document.getElementById("noivado").style.display = "block";
    mostrarConfete();
  }
}

// Atualiza frase motivacional
function atualizarFraseMotivacional() {
  const fraseMotiv = motivacionais[Math.floor(Math.random() * motivacionais.length)];
  const motivDiv = document.getElementById("fraseMotivacional");
  motivDiv.textContent = `💬 ${fraseMotiv}`;
}
atualizarFraseMotivacional();
setInterval(atualizarFraseMotivacional, 10000); // muda a cada 10s

// Carrossel automático
let indiceFoto = 0;
function atualizarFoto() {
  const fotoAtual = document.getElementById("fotoAtual");
  fotoAtual.src = fotos[indiceFoto];
  indiceFoto = (indiceFoto + 1) % fotos.length;
}
setInterval(atualizarFoto, 5000);
atualizarFoto();

// Corações animados
function criarCora() {
  const cora = document.createElement("div");
  cora.className = "cora";
  cora.innerHTML = "❤";
  cora.style.left = Math.random() * 100 + "vw";
  cora.style.fontSize = Math.random() * 20 + 10 + "px";
  document.body.appendChild(cora);
  setTimeout(() => cora.remove(), 5000);
}
setInterval(criarCora, 500);

// Confete animado
function mostrarConfete() {
  const confettiCanvas = document.getElementById("confetti");
  confettiCanvas.style.display = "block";
  const ctx = confettiCanvas.getContext("2d");
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  const confetes = [];
  const cores = ["#ff1e56", "#ff8a5c", "#ffd56b", "#a6c1ee", "#fbc2eb"];

  for(let i=0;i<150;i++){
    confetes.push({
      x: Math.random()*confettiCanvas.width,
      y: Math.random()*confettiCanvas.height - confettiCanvas.height,
      r: Math.random()*6+4,
      color: cores[Math.floor(Math.random()*cores.length)],
      speed: Math.random()*3+2,
      tilt: Math.random()*10-10
    });
  }

  function animarConfete(){
    ctx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
    confetes.forEach(c=>{
      ctx.beginPath();
      ctx.fillStyle = c.color;
      ctx.moveTo(c.x + c.tilt, c.y);
      ctx.arc(c.x, c.y, c.r, 0, Math.PI*2);
      ctx.fill();
      c.y += c.speed;
      if(c.y > confettiCanvas.height) c.y = -10;
    });
    requestAnimationFrame(animarConfete);
  }
  animarConfete();
}

// Cronômetro regressivo (dias, horas, minutos, segundos)
function atualizarContador() {
  const dataInicial = new Date("2025-08-25");
  const dataFinal = new Date(dataInicial.getTime() + TOTAL_DIAS*24*60*60*1000);
  const agora = new Date();
  let diff = dataFinal - agora;

  if(diff < 0) diff = 0;

  const dias = Math.floor(diff / (1000*60*60*24));
  const horas = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const minutos = Math.floor((diff % (1000*60*60)) / (1000*60));
  const segundos = Math.floor((diff % (1000*60)) / 1000);

  document.getElementById("contador").textContent = `Faltam ${dias} dias, ${horas}h ${minutos}m ${segundos}s`;
}

// Iniciar funções
setInterval(atualizarContador, 1000);
atualizarContador();

mostrarMensagemDoDia();
setInterval(mostrarMensagemDoDia, 5000);
