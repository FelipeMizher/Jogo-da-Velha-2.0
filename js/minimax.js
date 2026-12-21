// minimax.js
// Minimax puro e Minimax com poda alfa-beta, ambos com contador de nós.
// O computador é o jogador que MAXIMIZA ("O"); o humano MINIMIZA ("X").
//
// Pontuação (do ponto de vista do computador):
//   10 - profundidade  -> computador vence (quanto mais cedo, melhor)
//   profundidade - 10  -> humano vence (quanto mais tarde, melhor)
//   0                  -> empate

const MINIMAX_AI = "O";
const MINIMAX_HUMAN = "X";

// Quantidade de posições avaliadas na busca atual.
let nodeCount = 0;

// Minimax puro: olha todos os ramos.
function minimax(board, depth, isMaximizing) {
  nodeCount++;

  const winner = getWinner(board);
  if (winner === MINIMAX_AI) return 10 - depth;
  if (winner === MINIMAX_HUMAN) return depth - 10;
  if (isDraw(board)) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (const i of getEmptyCells(board)) {
      board[i] = MINIMAX_AI;                       // joga
      best = Math.max(best, minimax(board, depth + 1, false));
      board[i] = null;                             // desfaz
    }
    return best;
  }

  let worst = Infinity;
  for (const i of getEmptyCells(board)) {
    board[i] = MINIMAX_HUMAN;
    worst = Math.min(worst, minimax(board, depth + 1, true));
    board[i] = null;
  }
  return worst;
}

// Minimax com poda alfa-beta: mesmo resultado, menos nós.
//   alpha = melhor valor que o maximizador já garantiu neste caminho
//   beta  = melhor valor que o minimizador já garantiu neste caminho
function minimaxAlphaBeta(board, depth, alpha, beta, isMaximizing) {
  nodeCount++;

  const winner = getWinner(board);
  if (winner === MINIMAX_AI) return 10 - depth;
  if (winner === MINIMAX_HUMAN) return depth - 10;
  if (isDraw(board)) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (const i of getEmptyCells(board)) {
      board[i] = MINIMAX_AI;
      best = Math.max(best, minimaxAlphaBeta(board, depth + 1, alpha, beta, false));
      board[i] = null;
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;                    // poda
    }
    return best;
  }

  let worst = Infinity;
  for (const i of getEmptyCells(board)) {
    board[i] = MINIMAX_HUMAN;
    worst = Math.min(worst, minimaxAlphaBeta(board, depth + 1, alpha, beta, true));
    board[i] = null;
    beta = Math.min(beta, worst);
    if (beta <= alpha) break;                      // poda
  }
  return worst;
}

// Escolhe a melhor jogada para o computador.
// Retorna { move, nodes }: o índice escolhido e quantos nós foram avaliados.
// Quando várias jogadas têm a mesma pontuação, sorteia entre elas.
function getBestMove(board, useAlphaBeta) {
  nodeCount = 0;

  let bestScore = -Infinity;
  let bestMoves = [];

  for (const i of getEmptyCells(board)) {
    board[i] = MINIMAX_AI;
    const score = useAlphaBeta
      ? minimaxAlphaBeta(board, 1, -Infinity, Infinity, false)
      : minimax(board, 1, false);
    board[i] = null;

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [i];
    } else if (score === bestScore) {
      bestMoves.push(i);
    }
  }

  const move = bestMoves[Math.floor(Math.random() * bestMoves.length)];
  return { move, nodes: nodeCount };
}