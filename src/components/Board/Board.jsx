import { useState } from "react";
import Square from "../Square/Square";
import "./Board.css";

const WINNING_LINES = [
  [0, 1, 2], // linha 1
  [3, 4, 5], // linha 2
  [6, 7, 8], // linha 3
  [0, 3, 6], // coluna 1
  [1, 4, 7], // coluna 2
  [2, 5, 8], // coluna 3
  [0, 4, 8], // diagonal principal
  [2, 4, 6], // diagonal secundária
];

function calculateWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return {
        winner: squares[a],
        line: [a, b, c],
      };
    }
  }
  return null;
}

function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winInfo = calculateWinner(squares);
  const winner = winInfo ? winInfo.winner : null;
  const winningLine = winInfo ? winInfo.line : [];
  const isDraw = !winner && squares.every((cell) => cell !== null);
  const isGameOver = Boolean(winner) || isDraw;
  const currentPlayer = xIsNext ? "X" : "O";

  function handleSquareClick(index) {
    // Bloqueia jogada se já houver vencedor/empate ou se a casa já estiver ocupada
    if (isGameOver || squares[index] !== null) {
      return;
    }

    // Cria nova cópia do array respeitando a imutabilidade
    const nextSquares = squares.slice();
    nextSquares[index] = currentPlayer;

    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function handleNewGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  let statusMessage;
  if (winner) {
    statusMessage = `Vencedor: ${winner}`;
  } else if (isDraw) {
    statusMessage = "Empate";
  } else {
    statusMessage = `Próximo jogador: ${currentPlayer}`;
  }

  return (
    <section className="board-wrapper">
      <p className="game-status" role="status" aria-live="polite">
        {statusMessage}
      </p>

      <div className="board-grid" role="group" aria-label="Tabuleiro do Jogo da Velha">
        {squares.map((value, index) => (
          <Square
            key={index}
            index={index}
            value={value}
            onClick={() => handleSquareClick(index)}
            isWinningSquare={winningLine.includes(index)}
            disabled={isGameOver || value !== null}
          />
        ))}
      </div>

      <button
        type="button"
        className="new-game-button"
        onClick={handleNewGame}
      >
        Novo Jogo
      </button>
    </section>
  );
}

export default Board;