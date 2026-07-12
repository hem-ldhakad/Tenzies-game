export default function Die(props){
    const styles = {
        backgroundColor: props.isHeld ? "lightgreen" : "rgb(211, 210, 208)"
    }
    return (
        <button style={styles} 
        onClick={() => props.hold(props.id)}>
            {props.value}</button>
        
    )
}