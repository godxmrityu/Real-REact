import { UserContext} from "./UserContext";
import { ReducerContext } from "./ReducerContext";
import { useContext } from "react";
function Countdisplay(){
const [count,dispatch]=useContext(ReducerContext);
    function handledouble(){
        setCount(count*2);
    }

    return(
        <>
        <h1>Count display</h1>
        <h2>{count}</h2>
        <button onClick={()=>dispatch({type:"double"})}>Double the count</button>
        <button onClick={()=>dispatch({type:"plus5"})}>Increase the count by 5</button>
        <button onClick={()=>dispatch({type:"half"})}>Half the count</button>
        </>
    )
}

export default Countdisplay;