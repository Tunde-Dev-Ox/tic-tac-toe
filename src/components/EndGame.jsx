const EndGame = ({ content, icon, matchDuration, onPlayAgain, onClose }) => {
  return (
    <div className="game-over-overlay">
      <div className="game-over-modal">
        <button className="close-btn" onClick={onClose}>X</button>
        <span className="game-over-icon">{icon}</span>
        <p>{content}</p>
        <p className="duration">Match lasted for {matchDuration}</p>
        <button className="play-again-btn" onClick={onPlayAgain}>Play Again</button>
      </div>
    </div>
  )
}

export default EndGame;