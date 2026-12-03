import "./Square.css";

function Square({ index, value, onClick, isWinningSquare, disabled }) {
  return (
    <button
      type="button"
      className={`square ${value ? `square--${value.toLowerCase()}` : ""} ${
        isWinningSquare ? "square--win" : ""
      }`}
      onClick={onClick}
      disabled={disabled}
      aria-label={`Casa ${index + 1}${value ? `, ${value}` : ", vazia"}`}
    >
      {value}
    </button>
  );
}

export default Square;