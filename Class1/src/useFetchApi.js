import { useState,useEffect } from "react";
function useFetchApi(url){
    const [data, setData]=useState(null);
    const [loading,setLoading]=useState(false);
    useEffect(()=>{
        fetch(url)
        .then(res=>res.json())
        .then(data=>setData(data));
    },[url]);
    
}