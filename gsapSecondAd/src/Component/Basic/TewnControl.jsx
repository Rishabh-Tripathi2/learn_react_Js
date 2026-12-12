import gsap from 'gsap'
import React, { useEffect, useRef } from 'react'

export default function TewnControl() {
    const refH=useRef();
   useEffect(()=>{
     refH.current=gsap.to("h1",{
        duration:1,
        delay:1,
        y:100,
        repeat:-1,
        
    });
    return ()=>refH.current?.revert();
   })

  return (
   <> 
    
    <button onClick={()=>{refH.current?.pause()}
    }>Pause</button>
    <button onClick={()=>{refH.current?.play()}
    }>Play</button>
    <button onClick={()=>{refH.current?.seek(2)}
    }>Seek</button>
    <button onClick={()=>{refH.current?.progress(0.5)}
    }>progress</button>
    <button onClick={()=>{refH.current?.reverse()}
    }>reverse</button>
    <button onClick={()=>{refH.current?.kill()}
    }>kill</button>
   
    <h1 id='name' >
        Rishabh -Tripathi
    </h1>
   </>
  )
}
