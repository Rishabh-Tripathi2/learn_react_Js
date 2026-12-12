import gsap from 'gsap';
import React, { useEffect} from 'react'

function Ramdoml() {
    
    useEffect(()=>{
        const rr=gsap.to("div",{
                x:gsap.utils.random(-100,100,true),
                y:gsap.utils.random(-200,200,true),
                repeat:-1,
                yoyo:true
        });
        return ()=> rr.revert();
    },[])
  return (
    
        
        <div  style={{
            border:'1px solid red',
            backgroundColor:'violet',
            fontSize:"50px",
            fontFamily:'monospace',
            padding:'30px'
        }} >
        RAM
        </div>
    
  )
}

export default Ramdoml