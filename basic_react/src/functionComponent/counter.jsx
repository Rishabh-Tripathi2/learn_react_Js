import React ,{ useState } from "react"


function Counter() {
    const [count, setCounter]=useState(0);

  return (
    <>
        {count}
        <button onClick={()=>setCounter(count+1)} >Incrense</button>
    </>
  )
}

export default Counter
