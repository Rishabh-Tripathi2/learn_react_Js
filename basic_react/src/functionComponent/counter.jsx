import { useState } from "react"


function Counter() {
    const [count, setCounter]=useState(0);
    function handle(){
      setCounter(count+1);
      setCounter(count+1);
      setCounter(count+1);
    }
  return (
    <>
        {count}
        <button onClick={handle} >Incrense</button>
    </>
  )
}

export default Counter
