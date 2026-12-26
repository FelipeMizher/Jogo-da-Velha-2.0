// main.js
// Interface do Jogo da Velha 2.0 para dois jogadores (X e O).

const STORAGE_KEY = "jogo-da-velha-2-placar";

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const scoreEls = {
  X: document.getElementById("score-x"),
  D: document.getElementById("score-draw"),
  O: document.getElementById("score-o")
};

let game;
let starter = "X";
const scores = loadScores();

// Monta os 9 tabuleiros pequenos com 9 casas cada.
const smallEls = [];
const cellEls = [];
for (let b = 0; b < 9; b++) {
  const small = document.createElement("div");
  small.className = "small";
  cellEls[b] = [];
  for (let c = 0; c < 9; c++) {
    const cell = document.createElement("button");
    cell.className = "cell";
    cell.dataset.board = b;
    cell.dataset.cell = c;
    cell.setAttribute("aria-label", `Tabuleiro ${b + 1}, casa ${c + 1}`);
    small.appendChild(cell);
    cellEls[b][c] = cell;
  }
  boardEl.appendChild(small);
  smallEls.push(small);
}

function loadScores() {
  const empty = { X: 0, D: 0, O: 0 };
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return s ? { X: s.X | 0, D: s.D | 0, O: s.O | 0 } : empty;
  } catch (error) {
    return empty;
  }
}

function saveScores() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(scores)); } catch (error) { /* sem armazenamento */ }
}

function renderScores() {
  for (const k of ["X", "D", "O"]) scoreEls[k].textContent = scores[k];
}

// Desenha o estado atual do jogo na tela.
function render() {
  const allowed = getAllowedBoards(game);
  const line = getWinningLine(getMainBoard(game));

  for (let b = 0; b < 9; b++) {
    const result = game.results[b];
    smallEls[b].classList.toggle("allowed", allowed.includes(b));
    smallEls[b].classList.toggle("decided", result !== null);
    smallEls[b].classList.toggle("win", !!line && line.includes(b));
    smallEls[b].dataset.result = result === "D" ? "=" : result || "";
    smallEls[b].dataset.owner = result || "";

    for (let c = 0; c < 9; c++) {
      const mark = game.cells[b][c];
      const el = cellEls[b][c];
      el.textContent = mark || "";
      el.classList.toggle("filled", mark !== null);
      el.classList.toggle("x", mark === "X");
      el.classList.toggle("o", mark === "O");
    }
  }

  if (game.winner === "D") statusEl.textContent = "Empate geral.";
  else if (game.winner) statusEl.textContent = `${game.winner} venceu o jogo!`;
  else {
    statusEl.textContent = `Vez de ${game.turn}. ` +
      (allowed.length === 1 ? "Jogue no tabuleiro destacado." : "Jogue em qualquer tabuleiro destacado.");
  }
}

boardEl.addEventListener("click", (event) => {
  const cell = event.target.closest(".cell");
  if (!cell || game.winner) return;

  if (!makeMove(game, Number(cell.dataset.board), Number(cell.dataset.cell))) return;

  render();
  if (game.winner) {
    scores[game.winner]++;
    saveScores();
    renderScores();
  }
});

function newGame() {
  game = createGame(starter);
  starter = starter === "X" ? "O" : "X"; // alterna quem começa
  render();
}

document.getElementById("restart").addEventListener("click", newGame);
document.getElementById("reset-scores").addEventListener("click", () => {
  scores.X = scores.D = scores.O = 0;
  saveScores();
  renderScores();
});

renderScores();
newGame();