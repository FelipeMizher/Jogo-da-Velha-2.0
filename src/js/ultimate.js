// ultimate.js
// Regras do Jogo da Velha 2.0 (Ultimate Tic-Tac-Toe). Não mexe na tela.
// Reaproveita getWinner, getWinningLine, isDraw e createBoard do board.js.
//
// game = {
//   cells:   9 tabuleiros pequenos, cada um um array de 9 posições (null, "X" ou "O")
//   results: resultado de cada tabuleiro pequeno: null (aberto), "X", "O" ou "D" (empate)
//   turn:    de quem é a vez ("X" ou "O")
//   forced:  índice do tabuleiro em que a próxima jogada deve acontecer (ou null)
//   winner:  null (em andamento), "X", "O" ou "D" (empate geral)
// }

function createGame(starter) {
  return {
    cells: Array.from({ length: 9 }, () => createBoard()),
    results: Array(9).fill(null),
    turn: starter || "X",
    forced: null,
    winner: null
  };
}

// Tabuleiro grande, com o empate ("D") tratado como casa vazia.
function getMainBoard(game) {
  return game.results.map((r) => (r === "D" ? null : r));
}

// Tabuleiros pequenos em que a próxima jogada pode acontecer.
// Regra: a casa jogada antes define o tabuleiro; se ele já estiver decidido,
// vale qualquer tabuleiro ainda aberto.
function getAllowedBoards(game) {
  if (game.winner) return [];
  if (game.forced !== null && game.results[game.forced] === null) {
    return [game.forced];
  }
  const open = [];
  game.results.forEach((r, i) => { if (r === null) open.push(i); });
  return open;
}

function isLegalMove(game, b, c) {
  return getAllowedBoards(game).includes(b) && game.cells[b][c] === null;
}

// Faz a jogada (b = tabuleiro pequeno, c = casa). Retorna false se for ilegal.
function makeMove(game, b, c) {
  if (!isLegalMove(game, b, c)) return false;

  game.cells[b][c] = game.turn;

  if (getWinner(game.cells[b])) game.results[b] = game.turn;
  else if (isDraw(game.cells[b])) game.results[b] = "D";

  if (getWinner(getMainBoard(game))) game.winner = game.turn;
  else if (game.results.every((r) => r !== null)) game.winner = "D";

  game.turn = game.turn === "X" ? "O" : "X";
  game.forced = c; // a casa jogada manda o adversário para o tabuleiro de mesmo número
  return true;
}