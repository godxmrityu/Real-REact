import React from "react";
import { increment,decrement,reset, incrementByValue } from "./CounterSlice";
import { useDispatch } from "react-redux";

const Counter=()=>{
    const dispatch=useDispatch();
    return(
        <>
        <button onClick={()=>dispatch(increment())}>increment</button>
        <button onClick={()=>dispatch(decrement())}>decrement</button>
        <button onClick={()=>dispatch(reset())}>reset</button>
        <button onClick={()=>dispatch(incrementByValue(5))}>Increment by 5</button>
        </>
    )
}

export default Counter;