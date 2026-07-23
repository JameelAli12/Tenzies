export default function Die(prop) {
    return (
        <>
            {prop.dice.map(d => 
                <button id="dice-button" className={d.isHeld ? "hold": null}
                        onClick={() => prop.hold(d.key)}
                        key={d.key}>
                        {d.value}
                </button>)}
        </>
    )
}