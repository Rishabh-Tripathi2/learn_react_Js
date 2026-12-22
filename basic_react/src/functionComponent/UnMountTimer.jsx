import { useState } from 'react'
import TimerX from './Timer';

function UnMountTimer() {
    const [show,setShow]=useState(true);

  return (
    <>
      <h1>
        Timer Start
      </h1>
      {
            show && <TimerX/>
      }
        <button onClick={()=>setShow(!show)} >Stop </button>
    </>
  )
}

export default UnMountTimer
