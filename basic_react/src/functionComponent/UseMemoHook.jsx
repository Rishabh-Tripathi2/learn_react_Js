import { Button } from "@mui/material";
import { useEffect, useMemo, useState } from "react"

function UseMemoHook() {
    const [count,setCounter]=useState(0);
    const result=useMemo(()=>{       
        console.log('dhfbhfbs');
        
        let rs=0;
        for(let i=0;i<1000000;i++) rs+=i;
        return rs;
    },[]);

    const user=useMemo(()=>([{
        name:"ram",
        age:12,
    }]),[])

    console.log(user);
    
    useEffect(()=>{
        console.log('log');
        
    },[user])
  return (
    <div>
        <h1>{count} </h1>
        {result}
      <Button onClick={()=>{setCounter(count+1)}} >
        Click
      </Button>
    </div>
  )
}

export default UseMemoHook
