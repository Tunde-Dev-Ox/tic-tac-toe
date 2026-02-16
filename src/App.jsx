import Player from "./components/Player"
import GameBoard from "./components/GameBoard"
import { useState, useEffect } from "react"
import { WINNING_COMBINATIONS } from "./winning-combinations"
import EndGame from "./components/EndGame"

const initialGameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
]

function App() {
  const [gameBoard, setGameBoard] = useState(initialGameBoard)
  const [currentPlayer, setCurrentPlayer] = useState("X")
  const [players, setPlayers] = useState({
    "X": "Player 1",
    "O": "Player 2"
  })
  const [startTime, setStartTime] = useState(Date.now())
  const [matchDuration, setMatchDuration] = useState(null);
  let winner = null;

  for (const combination of WINNING_COMBINATIONS) {
     const firstSquareSymbol = gameBoard[combination[0].row][combination[0].col];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].col];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].col];

    if (firstSquareSymbol && 
        firstSquareSymbol === secondSquareSymbol && 
        firstSquareSymbol === thirdSquareSymbol) {
          winner = firstSquareSymbol;
    }
  }

  const draw = !winner && gameBoard.every((row) => row.every((cell) => cell !== null));

  useEffect(() => {
    if (winner || draw) {
      const end = Date.now();
      let durationInSeconds = ((end - startTime) / 1000).toFixed(2);
      if(durationInSeconds < 60) {
        setMatchDuration(durationInSeconds + "s");
      } else {
        let durationInMinutes = Math.floor(durationInSeconds / 60);
        durationInSeconds = Math.floor(durationInSeconds % 60);
        setMatchDuration(`${durationInMinutes}m ${durationInSeconds}s`);
      }
    }
  }, [winner, draw]);

  function handleNameChange(symbol, name) {
    setPlayers((prev) => {
      const updatedPlayers = {...prev}
      updatedPlayers[symbol] = name
      return updatedPlayers
    })
  }

  function handleSquareSelect(rowIndex, colIndex) {
    if(gameBoard[rowIndex][colIndex] != null) {
      return;
    }

    if(winner || gameBoard[rowIndex][colIndex]) {
      return;
    }
    
    setGameBoard((prevGameBoard) => {
      const updatedGameBoard = [...prevGameBoard.map(innerRow => [...innerRow])];
      updatedGameBoard[rowIndex][colIndex] = currentPlayer;
      return updatedGameBoard;
    })
    setCurrentPlayer((prev) => prev === "X" ? "O" : "X")
  }

  function handlePlayAgain() {
    setGameBoard(initialGameBoard)
    setCurrentPlayer("X")
    setStartTime(Date.now())
    setMatchDuration(null)
    setPlayers({
      "X": "Player 1",
      "O": "Player 2"
    })
  }

  return (
    <main>
      <header className="header">
        <h1>Tic Tac Toe</h1>
      </header>
      <div id="game-container">
        <ol id="players">
          <Player name={players["X"]} playerSymbol="X" onNameChange={handleNameChange} className={currentPlayer === "X" ? "active" : "player"}/>
          <span className="vs">VS</span>
          <Player name={players["O"]} playerSymbol="O" onNameChange={handleNameChange} className={currentPlayer === "O" ? "active" : "player"}/>
        </ol>
        <GameBoard board={gameBoard} onSquareClick={handleSquareSelect} />
      </div>
      {winner && <EndGame 
       icon="🎉🎊"
       content={`${players[winner]} won. Congratulations!`}
       matchDuration={matchDuration}
       onPlayAgain={handlePlayAgain}
       onClose={handlePlayAgain}
      />}
      {draw && <EndGame 
       icon="🤝"
       content="It's a Draw!"
       matchDuration={matchDuration}
       onPlayAgain={handlePlayAgain}
       onClose={handlePlayAgain}
      />}
    </main>
  )
}

export default App
