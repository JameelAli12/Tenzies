import Die from './Die.jsx'
import { useState, useEffect, useRef } from 'react'
import {nanoid} from 'nanoid'
import Confetti from 'react-confetti'

export default function App() {

    const [dice, setDice] = useState(() => generateNumbers())
    const focusRef = useRef(null)

    const isWon = dice.every(die => 
        die.isHeld && die.value === dice[0].value
    )

    useEffect(() => {
        focusRef.current.focus()
    }, [isWon])

    function generateNumbers () {
        return Array(10).fill(0).map(die => (
            {
                value: Math.ceil(Math.random() * 6),
                isHeld: false,
                key: nanoid()
            }
        ))
    }

    function handleHold(id) {
        setDice(prevDice => {
            return prevDice.map(die => {
                if(die.key === id) {
                    return ({
                        ...die,
                        isHeld: !die.isHeld
                    })
                } 
                return die  
            })
        })
    }

    function handleDiceRolling() {
        if(!isWon){
            setDice(prevDice => {
                return prevDice.map(die => {
                    if(die.isHeld) {
                        return die
                    }
                    else {
                        return ({
                            ...die,
                            value: Math.ceil(Math.random() * 6),
                        })
                    }
                })
            })
        }
        else {
            setDice(() => generateNumbers())
        }
    }
    
    return (
        <>
        <h1 className='heading'>TENZIES</h1>
        {isWon && <Confetti />}
            <main>
                <div className='dice-container'>
                    <Die 
                    dice={dice}
                    hold={handleHold}
                    />
                </div>
                <button ref={focusRef} className='roll-dice-button' onClick={handleDiceRolling}>{isWon ? 'Play Again' : 'Roll Dice'}</button>
            </main> 
        </>
    )
}