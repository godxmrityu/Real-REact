import { useState,useEffect } from "react";
import './App.css';
import Home from "./Home";
function Login(setLogin){
const [uname,setName]=useState("");
const [pass,setPass]=useState("");
useEffect(()=>{
    localStorage.setItem("name",uname);
    localStorage.setItem("pass",pass);
},[uname,pass]);
function handleLogin(e){
    e.preventDefault();
    console.log("Username:"+uname);
    console.log("Password:"+pass);
    setLogin(true);
    
}


return(
    <>
    <div className="bod">
        <h2 className="headin">Login</h2><br />
        <input type="text" placeholder="Enter Your Username" onChange={(e)=>{setName(e.target.value)}}/> <br />
        <input type="password" placeholder="Enter your Password" min={8} max={20} onChange={(e)=>{setPass(e.target.value)}}/> <br />
        <button className="sbm" onClick={(e)=>handleLogin(e)}>Sign in</button>
    </div>
    </>
)
}
export default Login;