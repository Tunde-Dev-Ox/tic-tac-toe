import { useState } from "react";

const Player = ({name, playerSymbol, onNameChange, className}) => {
    const [isEditing, setIsEditing] = useState(false);

    function handleNameEdit() {
        setIsEditing((prev) => !prev)
    }

    return (
        <li className={className}>
            {isEditing == false ? <span className="player-name">{name}</span> : <input type="text"
            value={name}
            onChange={(e) => onNameChange(playerSymbol, e.target.value)}
            className="player-input"
            placeholder="First Name"
            required
            />}
            <span className={`player-symbol symbol-${playerSymbol}`}>{playerSymbol}</span>
            <button onClick={handleNameEdit}>{isEditing ? "Save" : "Edit"}</button>
        </li>
    )
}

export default Player;