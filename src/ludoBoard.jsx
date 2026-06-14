import { useState } from 'react'

export default function LudoBoard() {
    let [moves, setMoves] = useState({
        blue: 0,
        yellow: 0,
        green: 0,
        red: 0
    })
    let updateBlue = () => {
        setMoves((moves) => {
            return { ...moves, blue: moves.blue + 1 }
        })
    }
    let updateYellow = () => {
        setMoves((moves) => {
            return { ...moves, yellow: moves.yellow + 1 }
        })
    }
    let updateGreen = () => {
        setMoves((moves) => {
            return { ...moves, green: moves.green + 1 }
        })
    }
    let updateRed = () => {
        setMoves((moves) => {
            return { ...moves, red: moves.red + 1 }
        })
    }
    return (
        <div>
            <p>Game Begins!</p>
            <div className="board">
                <p>Blue move = {moves.blue}</p>
                <button style={{ backgroundColor: 'lightblue' }} onClick={updateBlue}>
                    +1
                </button>
                <p>Yellow moves = {moves.yellow}</p>
                <button style={{ backgroundColor: 'lightyellow' }} onClick={updateYellow}>
                    +1
                </button>
                <p>Green moves = {moves.green}</p>
                <button style={{ backgroundColor: 'lightgreen' }} onClick={updateGreen}>
                    +1
                </button>
                <p>Red moves = {moves.red}</p>
                <button style={{ backgroundColor: 'lightcoral' }} onClick={updateRed}>
                    +1
                </button>
            </div>
        </div>
    )
}