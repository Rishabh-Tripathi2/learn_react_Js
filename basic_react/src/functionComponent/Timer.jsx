import { useEffect, useState } from "react"


function TimerX() {
    const [count,setCount]=useState(0);
    console.log("render timerd");
    
    useEffect(()=>{
        console.log("mounted ");
        const timerId=setInterval(()=>{
            setCount(count=>count+1);
        },1000);
        return ()=>{
            clearInterval(timerId);
            console.log("Cleanup ");
            
        }
    },[])
  return (
    <h1>
        {count}
    </h1>
  )
}

export default TimerX
