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