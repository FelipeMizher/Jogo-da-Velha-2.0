// main.js
// Liga as regras (board.js) à tela (index.html).
// O jogador é sempre "X" e o computador é sempre "O".

const PLAYER = "X";
const AI = "O";
const AI_DELAY_MS = 300;

// Elementos da página
const boardEl = document.getElementById("board");
const cellEls = Array.from(document.querySelectorAll(".cell"));
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const scorePlayerEl = document.getElementById("score-player");
const scoreDrawEl = document.getElementById("score-draw");
const scoreAiEl = document.getElementById("score-ai");
const difficultyEl = document.getElementById("difficulty");
const nodesMinimaxEl = document.getElementById("nodes-minimax");
const nodesAlphaBetaEl = document.getElementById("nodes-alphabeta");

// Estado do jogo
let board = createBoard();
let gameOver = false;
let playerTurn = true;
let aiTimer = null;
const scores = { player: 0, draw: 0, ai: 0 };

// Coloca a marca no array e na tela ao mesmo tempo.
function placeMark(index, mark) {
  board[index] = mark;
  const cell = cellEls[index];
  cell.textContent = mark;
  cell.classList.add("filled", mark === PLAYER ? "x" : "o");
}

// Verifica se a partida terminou. Retorna true se terminou.
function checkEnd() {
  const line = getWinningLine(board);

  if (line) {
    line.forEach((i) => cellEls[i].classList.add("win"));
    if (board[line[0]] === PLAYER) {
      scores.player++;
      statusEl.textContent = "Você venceu!";
    } else {
      scores.ai++;
      statusEl.textContent = "O computador venceu.";
    }
    endGame();
    return true;
  }

  if (isDraw(board)) {
    scores.draw++;
    statusEl.textContent = "Deu empate.";
    endGame();
    return true;
  }

  return false;
}

function endGame() {
  gameOver = true;
  boardEl.classList.add("locked");
  updateScoreboard();
}

function updateScoreboard() {
  scorePlayerEl.textContent = scores.player;
  scoreDrawEl.textContent = scores.draw;
  scoreAiEl.textContent = scores.ai;
}

// Jogada aleatória em uma célula vazia.
function randomMove() {
  const empty = getEmptyCells(board);
  return empty[Math.floor(Math.random() * empty.length)];
}

// Escolhe a jogada do computador conforme a dificuldade:
//   fácil  -> sempre aleatória
//   médio  -> metade das vezes aleatória, metade Minimax
//   difícil -> sempre Minimax com poda alfa-beta
function chooseAiMove() {
  const level = difficultyEl.value;

  if (level === "easy" || (level === "medium" && Math.random() < 0.5)) {
    nodesMinimaxEl.textContent = "-";
    nodesAlphaBetaEl.textContent = "-";
    return randomMove();
  }

  // Roda as duas versões na mesma posição para comparar os nós explorados.
  const plain = getBestMove(board, false);
  const pruned = getBestMove(board, true);
  nodesMinimaxEl.textContent = plain.nodes.toLocaleString("pt-BR");
  nodesAlphaBetaEl.textContent = pruned.nodes.toLocaleString("pt-BR");

  return pruned.move;
}

function aiMove() {
  if (gameOver) return;

  placeMark(chooseAiMove(), AI);

  if (!checkEnd()) {
    playerTurn = true;
    statusEl.textContent = "Sua vez.";
  }
}

// Clique em uma célula (delegação de evento no tabuleiro).
function handleCellClick(event) {
  const cell = event.target.closest(".cell");
  if (!cell) return;

  const index = Number(cell.dataset.index);

  // Ignora clique fora da sua vez, após o fim do jogo ou em célula ocupada.
  if (gameOver || !playerTurn || board[index] !== null) return;

  placeMark(index, PLAYER);

  if (checkEnd()) return;

  playerTurn = false;
  statusEl.textContent = "Computador pensando...";
  aiTimer = setTimeout(aiMove, AI_DELAY_MS);
}

// Começa uma nova partida e sorteia quem joga primeiro.
function startGame() {
  clearTimeout(aiTimer);

  board = createBoard();
  gameOver = false;
  boardEl.classList.remove("locked");

  cellEls.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("filled", "x", "o", "win");
  });

  const aiStarts = Math.random() < 0.5;

  if (aiStarts) {
    playerTurn = false;
    statusEl.textContent = "O computador começa.";
    aiTimer = setTimeout(aiMove, AI_DELAY_MS);
  } else {
    playerTurn = true;
    statusEl.textContent = "Você começa.";
  }
}

boardEl.addEventListener("click", handleCellClick);
restartBtn.addEventListener("click", startGame);

updateScoreboard();
startGame();