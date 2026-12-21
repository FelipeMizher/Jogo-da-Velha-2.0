// board.js
// Regras do jogo da velha. Trabalha com o array do tabuleiro.
// O tabuleiro é um array de 9 posições: null (vazia), "X" ou "O".
//
//  0 | 1 | 2
//  ---------
//  3 | 4 | 5
//  ---------
//  6 | 7 | 8

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas vencedoras
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas vencedoras
  [0, 4, 8], [2, 4, 6]             // diagonais vencedoras
];

// Cria um tabuleiro vazio.
function createBoard(){
  return Array(9).fill(null);
}

// Retorna a linha vencedora (ex.: [0, 1, 2]) ou null se ninguém venceu.
function getWinningLine(board){
    for(const line of WIN_LINES){
        const [a, b, c] = line;

        if(board[a] && board[a] === board[b] && board[a] === board[c]){
            return line;
        }
    }

    return null;
}

// Retorna "X", "O" ou null.
function getWinner(board){
    const line = getWinningLine(board);
    return line ? board[line[0]] : null;
}

// Retorna os índices das posições vazias do tabuleiro.
function getEmptyCells(board){
    const empty = [];

    for(let i = 0; i < board.length; i++){
        if(board[i] === null){
            empty.push(i);
        }
    }
    return empty;
}

// Empate: tabuleiro cheio e sem vencedor definido.
function isDraw(board){
    return getEmptyCells(board).length === 0 && getWinner(board) === null;
}

// Fim de jogo: houve um vencedor definido ou empate.
function isGameOver(board){
    return getWinner(board) !== null || isDraw(board);
}