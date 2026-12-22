import { useEffect, useState } from "react"


function UseEffectX() {
    console.log('render');
    const [count,setCount]=useState(0);
    // const [isFlag,setFlag]=useState(true);
    useEffect(()=>{
        console.log('useEffect',count);
            document.title=`count: ${count}`;

        return ()=>{
            console.log("UnMounted");
            
        }
    },[count])
  return (
    <>
      <h1>{count}</h1>
      <button onClick={()=>setCount(count+1)} > Increse</button>
    </>
  )
}

export default UseEffectX
