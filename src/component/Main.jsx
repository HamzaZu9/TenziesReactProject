import { useState, useRef, useEffect } from "react";
import Die from "./Die";
import confetti from "canvas-confetti";
function Main() {
    const [dice, setDice] = useState(() => generateAllNewDice())
    const buttonRef = useRef(null)
    let gameWon = false
    if (
        dice.every(die => die.isHeld) &&
        dice.every(die => die.value === dice[0].value)
    ) {
        gameWon = true
        console.log("Game won!")
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } })
    }
    function generateAllNewDice() {
        let newDice = [];
        for (let i = 0; i < 10; i++) {
            let rand = ({
                value: Math.floor(Math.random() * 6) + 1,
                isHeld: false,
                id: i
            });
            newDice.push(rand);
        }
        return newDice;
    }
    const diceElements = dice.map(dieObj => <Die value={dieObj.value} isHeld={dieObj.isHeld} key={dieObj.id} hold={() => hold(dieObj.id)} />)

    function Roll() {
        setDice(prev => {
            return prev.map(die => {
                return die.isHeld ? {
                    ...die
                } : {
                    ...die,
                    value: Math.floor(Math.random() * 6) + 1,
                }
            })
        })
    }
    function hold(id) {
        setDice(prevDice => {
            return prevDice.map(die => {
                return die.id === id ?
                    {
                        ...die,
                        isHeld: !die.isHeld
                    } : die
            })
        })
    }
    useEffect(() => {
        if (gameWon) {
            buttonRef.current.focus()
        }
    }, [gameWon])
    return (
        <main >
            <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
            <div className="container">
                {diceElements}
            </div>
            <button ref={buttonRef} className="Roll" onClick={() => {
                if (gameWon) {
                    setDice(generateAllNewDice());
                } else {
                    Roll();
                }
            }}>{gameWon ? "New Game" : "Roll"}</button>
        </main>
    )
}
export default Main;