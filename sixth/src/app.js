import { useState, useEffect, useRef} from "react"
import Die from "./die"
import {nanoid} from "nanoid"
import Confetti from "react-confetti";

export default function App() {
const [dice, setDice] = useState(() => generatedAllNewDice())

const buttonRef = useRef(null)

const gameWon = dice.every(die => die.isHeld) &&
dice.every(die => die.value === dice[0].value)
useEffect(() => {
    if (gameWon) {
        buttonRef.current.focus()
    }
}, [gameWon]
)

function generatedAllNewDice(){
    const newDice = []
    for (let i=0; i<10; i++){
        const rand = {value: Math.ceil(Math.random() * 6),
            isHeld: false,
            id: nanoid()
        }
        newDice.push(rand)
    }
    return newDice
}

function rollDice() {
    if (gameWon) {
    setDice(generatedAllNewDice())
        }    else 
      { setDice(oldDice => oldDice.map(die =>
        die.isHeld ?
        die : 
        {...die, value: Math.ceil(Math.random() * 6)}
    ))
}}

function hold(id){
   setDice(oldDice => {
    return oldDice.map(die => {
        return die.id === id ?
        {...die, isHeld: !die.isHeld} :
        die
    })
   })
}

const diceElements = dice.map(dieobj => 
<Die 
    key={dieobj.id} 
    value={dieobj.value} 
    isHeld={dieobj.isHeld}
    hold={hold}
    id={dieobj.id} /> )

    return (
        <main className="main">
            <h2>{gameWon && <Confetti/> }</h2>
            <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same.  Click each die to freeze it at its current value between rolls.</p>
            <div className="container">
                {diceElements}
            </div>
            <button ref={buttonRef} className="rollDice" onClick={rollDice}>
                {gameWon ? "New Game" : "Roll"}</button>
        </main>
    )
}