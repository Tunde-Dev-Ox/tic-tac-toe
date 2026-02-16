const Gameboard = ({board, onSquareClick}) => {
    return (
        <ol id="game-board">
            {board.map((row, rowIndex) => (
                <li key={rowIndex} className="gameboard-container">
                    <ol className="gameboard-row">
                        {row.map((playerSymbol, colIndex) => (
                            <li key={colIndex}>
                                <button onClick={() => onSquareClick(rowIndex, colIndex)}
                                    disabled={playerSymbol != null}
                                    className={`player-symbol symbol-${playerSymbol}`}
                                    >
                                    {playerSymbol}
                                </button>
                            </li>
                        ))}
                    </ol>
                </li>
            ))}
        </ol>
    )
}

export default Gameboard