function Die(props) {
    return (
        <button style={{ backgroundColor: props.isHeld ? "#59E391" : undefined }} onClick={props.hold} >{props.value}</button>
    )
}
export default Die;