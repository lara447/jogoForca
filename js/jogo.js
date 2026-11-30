const bancoPalavras = [
  { palavra: 'JAVASCRIPT', dica: 'Linguagem de programação da web' },
  { palavra: 'ALGORITMO', dica: 'Sequência lógica de passos' },
  { palavra: 'TECLADO', dica: 'Periférico de entrada' },
  { palavra: 'INTERNET', dica: 'Rede mundial de computadores' },
  { palavra: 'VARIAVEL', dica: 'Espaço na memória para guardar dados' },
  { palavra: 'SERVIDOR', dica: 'Computador que fornece recursos na rede' },
  { palavra: 'NAVEGADOR', dica: 'Programa usado para acessar sites' },
  { palavra: 'INTERFACE', dica: 'Camada visual de interação com o usuário' }
];

const estadoJogo = {
  palavraAtual: '',
  letrasCorretas: [],
  erros: 0,
  vitorias: 0,
  derrotas: 0,
  encerrado: false
};

const textoDica = document.getElementById('texto-dica');
const palavraSecretaEl = document.getElementById('palavra-secreta');
const tecladoEl = document.getElementById('teclado');
const mensagemEl = document.getElementById('mensagem');
const vitoriasEl = document.getElementById('vitorias');
const derrotasEl = document.getElementById('derrotas');
const partesBoneco = document.querySelectorAll('.parte-boneco');
const btnReiniciar = document.getElementById('btn-reiniciar');


function iniciarJogo() {
  const sorteio = bancoPalavras[Math.floor(Math.random() * bancoPalavras.length)];
  estadoJogo.palavraAtual = sorteio.palavra;
  estadoJogo.letrasCorretas = [];
  estadoJogo.erros = 0;
  estadoJogo.encerrado = false;

  textoDica.textContent = sorteio.dica;
  mensagemEl.textContent = '';
  mensagemEl.style.color = '#e4e6eb';

  partesBoneco.forEach((parte) => {
    parte.style.display = 'none';
});

  atualizarPalavraNaTela();
  gerarTeclado();
}

function atualizarPalavraNaTela() {
  palavraSecretaEl.innerHTML = '';

  estadoJogo.palavraAtual.split('').forEach((caractere) => {
    const span = document.createElement('span');
    span.classList.add('letra-box');

    if (caractere === ' ') {
      span.style.borderBottom = 'none';
    } else if (estadoJogo.letrasCorretas.includes(caractere)) {
      span.textContent = caractere;
     }
  
    palavraSecretaEl.appendChild(span);
  });
}

function gerarTeclado() {
  tecladoEl.innerHTML = '';
  const alfabeto = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  alfabeto.forEach((letra) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = letra;
    botao.classList.add('tecla');
    botao.dataset.letra = letra;
    tecladoEl.appendChild(botao);
  });
}

iniciarJogo();
function gerarTeclado() {
  tecladoEl.innerHTML = '';
  const alfabeto = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  alfabeto.forEach((letra) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = letra;
    botao.classList.add('tecla');
    botao.dataset.letra = letra;
    botao.addEventListener('click', () => verificarLetra(letra, botao));
    tecladoEl.appendChild(botao);
  });
}

function verificarLetra(letra, botao) {
  if (estadoJogo.encerrado || botao.disabled) return;

  botao.disabled = true;

  if (estadoJogo.palavraAtual.includes(letra)) {
    botao.classList.add('certa');
    estadoJogo.letrasCorretas.push(letra);
    atualizarPalavraNaTela();
    checarVitoria();
  } else {
    botao.classList.add('errada');
    if (estadoJogo.erros < partesBoneco.length) {
      partesBoneco[estadoJogo.erros].style.display = 'block';
    }
    estadoJogo.erros++;
    checarDerrota();
  }
}

function checarVitoria() {
  const letrasUnicas = [...new Set(estadoJogo.palavraAtual.replace(/ /g, '').split(''))];
  const venceu = letrasUnicas.every((letra) => estadoJogo.letrasCorretas.includes(letra));

  if (venceu) {
    estadoJogo.vitorias++;
    vitoriasEl.textContent = estadoJogo.vitorias;
    mensagemEl.textContent = 'Parabéns! Você venceu!';
    mensagemEl.style.color = '#4ade80';
    finalizarJogo();
  }
}

function checarDerrota() {
  if (estadoJogo.erros >= partesBoneco.length) {
    estadoJogo.derrotas++;
    derrotasEl.textContent = estadoJogo.derrotas;
    mensagemEl.textContent = `Fim de jogo! A palavra era: ${estadoJogo.palavraAtual}`;
    mensagemEl.style.color = '#ff595e';
    finalizarJogo();
  }
}

function finalizarJogo() {
  estadoJogo.encerrado = true;
  document.querySelectorAll('.tecla').forEach((btn) => {
    btn.disabled = true;
  });
}

document.addEventListener('keydown', (evento) => {
  const letra = evento.key.toUpperCase();
  if (/^[A-Z]$/.test(letra) && !estadoJogo.encerrado) {
    const botao = document.querySelector(`.tecla[data-letra="${letra}"]`);
    if (botao) verificarLetra(letra, botao);
  }
});

btnReiniciar.addEventListener('click', iniciarJogo);

