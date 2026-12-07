import { useState,useEffect } from 'react'
import './App.css'
import Login from './Login'
import Home from './Home'
function App() {
  const [isLogin,setLogin]=useState(false);
  
  
  return(
    <>
    {isLogin? <Home/>:<Login/>}
    
    </>
  )
}

export default App
