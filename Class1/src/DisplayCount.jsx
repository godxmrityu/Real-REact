import React from "react";
import { useSelector } from "react-redux";

const DisplayCount=()=>{
    const count=useSelector((state)=>state.counter.count);
    return (
        <>
        <h1>Display Count</h1>
        <p>{count}</p>
        </>
    )
    
}
export default DisplayCount;